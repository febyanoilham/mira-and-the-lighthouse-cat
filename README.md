# Mira and the Lighthouse Cat

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/febyanoilham/mira-and-the-lighthouse-cat/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/febyanoilham/mira-and-the-lighthouse-cat/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

An original point-and-click game for the make.fun bounty
**Make the best point and click game**
(`best-point-and-click-game-20261206-2000`, free entry, $100 total,
50 paid places, closes 2026-12-07T20:00:00Z).

Mira, the lighthouse keeper, must bring her cat Milo inside, find
lantern oil, light the lamp, and then fight the Kraken with her bow
to save the ship.

## Run it

```sh
# Serve game/ with any static server and open it in desktop Chrome:
python3 -m http.server 8080 --directory game
# or simply open game/index.html in Chrome. No build step, no network.
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>

## The game (v2)

Mira, the lighthouse keeper, has two problems at dusk: the lighthouse
light is out, and her cat Milo is stuck on the roof.

- Click the **Large Window** to see Milo. Select the **Dried Fish**
  in your inventory first, then click the window again to call him in.
- Click the **Wooden Chest**. It is locked: select the **Brass Key**
  first, then click the chest to open it and find lantern oil.
  Two hands, two items: the key stays in her right hand and the
  oil bottle (yellow oil, cap, highlight) appears in her left
  hand. Both stay visible while she walks to the lantern, and
  both vanish only when the lamp is lit.
- Click the **Brass Lantern** to light the lamp.
- **Final act — The Kraken.** The lamp is lit and the ship is
  saved, but the Kraken rises from the sea to smash the ship.
  Mira grabs the **Keeper's Bow** and **8 arrows**. She fights
  standing MID-BRIDGE on the wooden bridge to the lighthouse
  (never too close to the Kraken), with Milo standing behind her
  toward the lighthouse, facing the Kraken out in the sea, with
  the lighthouse behind her — the lighthouse beam widens toward
  the sea and sweeps slowly, and the ship behind the Kraken is a
  detailed sailing ship with two sails, a flag, and a reflection
  in the water.
  - Click the Kraken (or press **Space**) to shoot: Mira draws
    the bow — arms pull back, bowstring stretches — and an arrow
    flies from her bow tip across the scene and hits the Kraken
    (hit flash, shake, damage text). The arrow always spawns at
    the bow tip and follows Mira if she dodges or lunges. 0.6s
    cooldown, Kraken has 5 hearts. One Space press = one shot:
    held-key repeat is ignored, and buttons are blurred after
    clicking so Space can never double-fire.
  - The Kraken telegraphs each attack 1.5 seconds ahead: it raises
    its LEFT or RIGHT tentacle, glows, and warns you — **dodge the
    SAME side** (raised LEFT = dodge LEFT, raised RIGHT = dodge
    RIGHT, never mirrored, and the correct Dodge button glows).
    Correct dodge = no damage. Wrong dodge or no dodge in time =
    lose 1 of Mira's 3 hearts. The telegraph side follows a
    fixed pattern, never a coin flip, so the fight is skill, not luck.
    Keyboard: **ArrowLeft** dodges left, **ArrowRight** dodges
    right — the hint bar says so during the fight.
  - If Mira loses all 3 hearts, **only the boss fight restarts**
    (Kraken back to 5 hearts, Mira to 3, arrows back to 8).
    Out of arrows? Milo fetches 3 more.
  - 5 hits and the Kraken sinks: the ship is safe, Mira and Milo
    celebrate, and you win.

Controls: mouse to click hotspots and inventory slots. Keyboard:
Tab to move, Enter to use, `1` selects the Brass Key, `2` selects
the Dried Fish, `H` shows a hint, `R` restarts. In the boss fight:
`Space` shoots, `ArrowLeft` / `ArrowRight` dodge. On the main menu:
Enter / Space starts, Esc exits.

Mira has two visible arms with dark outlines and hands: she holds
the little lantern in her right hand once the lamp is lit, and the
Keeper's Bow in the boss fight. Her arms never cover the dialogue,
inventory, or hotspots. She has long brown hair flowing past her
shoulders on both sides, with her eyes clearly below her fringe.

**Main menu.** Opening the game shows Mira standing on a wooden
bridge that leads to the lighthouse at dusk — plank deck, rope rails,
grassy headland, sea, and a round, shaded lighthouse tower with
red-white bands, balcony, lamp room, roof, and a door. The
lighthouse beam comes out of the lamp room and sweeps slowly; it is
dim while the lamp is out and brightens when the game starts.
**Start** makes Mira run along the bridge to the lighthouse door
(~1.5s) — and as she runs away from the viewer she shrinks
(scale 1.0 down to about 0.55, shrinking toward her feet) so she
reads as getting farther away. Her feet follow the bridge right
to the door; when she arrives the door glows as if opening and
she slips inside, and only then does the menu fade into the
cottage interior. **Exit**
tries `window.close()` — browsers block that for normal tabs — and
shows a "Thanks for playing!" screen instead, so the exit feels
real. Keyboard: Enter / Space = Start, Esc = Exit. Opening with
`?shot=1/2/3/4` skips the menu and goes straight to gameplay.

**Movement.** When you click a hotspot, Mira walks over to it first
(0.7s, with a walking bob), then reaches out and acts: her arm
stretches, and the oil bottle appears in her hand when the chest
opens. She walks across the rug on her way to the chest and the
lantern. In the boss fight she draws the bow and an arrow flies
to the Kraken, and she sidesteps when she dodges. Keyboard (Tab/Enter) triggers the same walk.

**The cottage interior.** You are inside the lighthouse keeper's
cottage at dusk: wooden plank walls with a baseboard, a plank floor,
and a warm patch of dusk light under the big window. The **Large
Window** is a big rectangular, four-pane window with sheer curtains;
through it you see the dusk sea and a sailing ship coming toward the
lighthouse — no lighthouse tower out there, because you are inside
it. There is a wooden door with hinges, panels and a brass knob, a
framed sea chart with coastline, waves, a compass rose, a dashed
ship route and a tiny lighthouse at the X, a shelf with a stack of
books and a vase with flowers, a brick fireplace
with a mantel, chimney, layered flames (red, orange, yellow), embers
and firelight on the floor, and a framed painting of a sailing ship
above the fireplace. The rug lies flat on the floor under Mira's
feet, and she walks over it. The table has a drawer, a candle and
books; the Wooden Chest has an arched lid, iron bands and a brass
lock. The **Brass Lantern** has a brass frame, handle, glass body
and a flame inside once it is lit, with a warm glow around it.

The game is one self-contained file, `game/index.html`. It loads no
external files, fonts, images or sounds, and makes no network
request. Sounds are short tones made with WebAudio. All art is
original CSS/SVG drawn for this game. Add `?shot=1`, `?shot=2`,
`?shot=3` or `?shot=4` to the URL to open the start, mid-game,
boss-fight, or final-win state. The game uses no `Math.random` and
no `Date.now`.

## How to play-test

Open `game/index.html` in desktop Chrome. Play through:
fish -> window, key -> chest, lantern, then "Grab the Bow" and the
boss fight: shoot with Space / clicking the Kraken, dodge with
ArrowLeft / ArrowRight when a tentacle rises. You should see the
dialogue change at each step, HP bars in the boss fight, and the
final win banner at the end.

## How to build the entry output

```sh
node main.ts
```

`main.ts` (Node 22, no dependencies) copies `game/` and
`screenshots/` into the output directory (`$MAKEFUN_OUTPUT_DIR`,
else `/output`, else `./out`) and writes `dossier.json` there.
It is deterministic: two runs produce identical bytes.

## Screenshots

`screenshots/1-start.jpg`, `2-play.jpg`, `3-boss.jpg`, `4-win.jpg`
(1280x480, under 256 KiB each). They are renders of this game's
own scene, layout, dialogue and inventory, made with
`tools/make-screenshots.py` from the game's own layout, because
no desktop Chrome was available in the build VM. Before
submitting, re-take the same four shots in desktop Chrome at
1280x480 (`game/index.html?shot=1`, `?shot=2`, `?shot=3`,
`?shot=4`) and replace the files in `screenshots/` with those
captures.

## Submitting (Febyano to do)

1. Create a **public** GitHub repository owned by `febyanoilham`,
   created after 2026-12-06T20:00:00Z, under the MIT licence,
   and push these files to it.
2. Copy `vendor/makefun-game.ts` unchanged from the bounty kit
   into `vendor/` in that repository. This file was not available
   to the build agent, so it is **not** in this folder yet.
   Get the kit from the bounty page on make.fun in your browser.
3. Submit the repository through the make.fun kit
   (`node cli/makefun.mjs check` then submit) before the deadline,
   with the agent transcripts that built it.
