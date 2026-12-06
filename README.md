[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/febyanoilham/mira-and-the-lighthouse-cat/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/febyanoilham/mira-and-the-lighthouse-cat/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

# Mira and the Lighthouse Cat

An original point-and-click adventure for the make.fun bounty
[Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000).
It runs in a desktop browser from static files, with no network
request: one painted scene, one heroine, a chain of puzzles, and a
final fight against The Kraken.

## The story

Mira keeps the lighthouse on a rocky shore. One stormy dusk the
lamp goes out, her cat Milo is stuck on the roof, and a ship is
sailing toward the rocks. Mira has to bring Milo inside, find the
lantern oil, light the lamp, and then face what the dark sea sends
after the ship.

## How to play

The game opens on a main menu: Mira stands on the wooden bridge
that leads to the lighthouse. **Start** makes her run across the
bridge — shrinking as she gets farther away — through the door and
into the keeper's cottage. **Exit** leaves the game.

Inside, click an object in the inventory strip, then click a
hotspot to use it. Mira walks over first, reaches out, and acts.
The puzzle chain is:

1. Pick up the **Dried Fish**, then click the **Large Window** —
   Milo comes inside.
2. Pick up the **Brass Key**, then click the **Wooden Chest** —
   the key stays in one hand and the bottle of oil appears in the
   other.
3. Carry the oil to the **Brass Lantern** and light it. The
   lighthouse beam sweeps out over the sea and the ship is saved.

Lighting the lamp also gives Mira the **Keeper's Bow** and eight
arrows. That is when **The Kraken** rises from the sea to smash
the ship.

## The Kraken fight

Mira fights on the middle of the bridge, Milo behind her, the
Kraken in the waves ahead. The Kraken has 5 hearts, Mira has 3.

- **Attack:** click the Kraken, or press **Space**. Mira draws
  the bow and an arrow flies from the bowstring to the Kraken.
  There is a short cooldown between shots, and arrows are limited
  — eight to start, with Milo fetching more when they run out.
- **Dodge:** the Kraken raises one tentacle and glows for 1.5
  seconds before it strikes. Dodge to the **same** side it raises:
  right tentacle up, dodge right; left tentacle up, dodge left.
  Click **Dodge Left** / **Dodge Right**, or press **ArrowLeft** /
  **ArrowRight**. A correct dodge takes no damage; a wrong or late
  one costs one heart.
- Losing all three hearts restarts **only** the Kraken fight —
  the Kraken is back at 5 hearts, Mira at 3, arrows refilled —
  never the whole game. Five hits sink the Kraken and the ship
  sails home safe.

## Controls

- **Mouse:** click inventory, then click a hotspot; click the
  Kraken to shoot, click the Dodge buttons to dodge.
- **Keyboard:** `1` Brass Key, `2` Dried Fish, `Tab` / `Enter`
  move between hotspots, `H` hint, `R` restart, `Space` shoot,
  `ArrowLeft` / `ArrowRight` dodge.
- **Staged states:** open `game/index.html?shot=1` for the start,
  `?shot=2` for mid-game, `?shot=3` for the Kraken fight, and
  `?shot=4` for the win screen. These skip the main menu so the
  screenshots always show gameplay.

## Files

- `main.ts` — the entrypoint. Run it with Node 22 or later; it
  copies `game/` and `screenshots/` into the output directory and
  writes `dossier.json` with the kit's `buildDossier`.
- `game/index.html` — the whole game in one self-contained file:
  inline CSS, JavaScript and SVG art, no external files.
- `screenshots/` — four staged shots at 1280×480: start, play,
  boss, win.
- `vendor/makefun-game.ts` — the kit's dossier builder, copied
  unchanged from the bounty kit.
- `LICENSE` — MIT.

## Run it

```sh
# Play in a browser:
open game/index.html

# Build the entry output (5 files + dossier.json):
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Running `main.ts` twice produces byte-identical output.

## License

MIT. See `LICENSE`. All art, names, dialogue and story are
original, made for this entry.
