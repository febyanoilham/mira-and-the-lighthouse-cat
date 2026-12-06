// Mira and the Lighthouse Cat — make.fun program/v1 entry.
// main.ts (Node 22, no dependencies, no network, deterministic).
// Reads game/ and screenshots/ from its own repository directory and
// writes them plus dossier.json to the output directory:
//   MAKEFUN_OUTPUT_DIR, else /output when it exists, else ./out
// Two runs produce identical bytes: no timestamps, no randomness,
// files copied in sorted order, and dossier.json is exactly what
// buildDossier from vendor/makefun-game.ts writes from the copied
// game/ and screenshots/ (the scorer rebuilds it the same way).
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const repoRoot = path.dirname(fileURLToPath(import.meta.url));
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  (fs.existsSync("/output") ? "/output" : path.join(repoRoot, "out"));

function sha256(file: string): string {
  return createHash("sha256").update(fs.readFileSync(file)).digest("hex");
}
function ensureDir(dir: string): void {
  fs.mkdirSync(dir, { recursive: true });
  fs.chmodSync(dir, 0o755);
}
function copyFile(src: string, dest: string): void {
  ensureDir(path.dirname(dest));
  fs.copyFileSync(src, dest);
  fs.chmodSync(dest, 0o644);
}
function listFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const out: string[] = [];
  for (const name of fs.readdirSync(dir).sort()) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) for (const f of listFiles(p)) out.push(path.join(name, f));
    else if (st.isFile()) out.push(name);
  }
  return out.sort();
}

// The scorer's own caps: only text_max_bytes shapes the bytes; the
// others refuse an entry the scorer would refuse (more than 4
// screenshots or one over 256 KiB; more than 993 files in game/ or
// 48 MiB of game files in all, or a path under game/ over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function main(): void {
  ensureDir(outDir);
  // Clear only the entries inside the output directory, never /output itself.
  for (const name of fs.readdirSync(outDir)) {
    const p = path.join(outDir, name);
    fs.rmSync(p, { recursive: true, force: true });
  }
  const gameFiles = listFiles(path.join(repoRoot, "game"));
  const shotFiles = listFiles(path.join(repoRoot, "screenshots"));
  if (gameFiles.length === 0) throw new Error("game/ is empty");
  if (!gameFiles.includes("index.html")) throw new Error("game/index.html is missing");
  if (shotFiles.length < 3 || shotFiles.length > 4)
    throw new Error("expected 3 or 4 screenshots under screenshots/");
  let count = 0;
  for (const rel of gameFiles) {
    const src = path.join(repoRoot, "game", rel);
    copyFile(src, path.join(outDir, "game", rel));
    count++;
  }
  for (const rel of shotFiles) {
    const src = path.join(repoRoot, "screenshots", rel);
    const size = fs.statSync(src).size;
    if (size > 256 * 1024) throw new Error("screenshot over 256 KiB: " + rel);
    copyFile(src, path.join(outDir, "screenshots", rel));
    count++;
  }
  // Dossier must be byte for byte what buildDossier writes from the
  // copied game/ and screenshots/; write its bytes unchanged.
  try {
    const dossierPath = path.join(outDir, "dossier.json");
    fs.writeFileSync(dossierPath, buildDossier(outDir, caps));
    fs.chmodSync(dossierPath, 0o644);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error("main.ts: no dossier.json written: " + err.message);
      process.exitCode = 1;
      return;
    }
    throw err;
  }
  console.log("wrote " + count + " files and dossier.json to " + outDir);
}
main();
