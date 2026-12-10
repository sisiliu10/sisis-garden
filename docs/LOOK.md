# The look: Garden 72

Sisi, 10 Dec 2026: "a unified look instead of single decisions". One palette and six rules, so every new thing fits on
its own and Vera has something firm to judge against.

## The palette
72 colours in ramps, light to dark, fitted on 10 Dec to the colours the game really draws (the big surfaces, every avatar
choice and a few vivid materials kept exactly; a first try with 64 colours on 6 Dec no longer fitted the grown game).
Measured over all places: mean shift 2.64 (Lab), 90.7 % of the places where two colours touch stay two colours.

- **Ink** (Outlines, night, deep shadows): `2d2d35` `2a2430` `1d1a22` `1d1924`
- **Paper** (Text, paper, clouds, stone): `ffffff` `fffdf7` `eef3f2` `cfd6da` `9f9ca2`
- **Skin** (The six skin tones): `fde4d0` `f7d3b5` `eab892` `cf9670` `a06c48` `6e4632`
- **Wood** (Floors, furniture, bark, bread): `e9b9a9` `f2a03a` `cf7652` `d9483b` `8a5a36` `6b4430` `5a3420` `4a3830` `3b2a22`
- **Sun** (Gold, honey, straw, light wood): `f6ead2` `ffd23f` `f2d16b` `d9c4a3` `dab78c` `dfa868` `b5aa93` `caa476` `c69f72` `c99b5c` `bc966c`
- **Leaf** (Lawn, trees, hedges): `b8e0a8` `8fd17c` `7dc46c` `84bc52` `82b05a` `79a852` `6f9f4a` `4f9e43` `5f9a50` `6f9474` `5c9a3c` `3c8a3a` `4a7a32` `2f7a3a` `1f5a2e` `10241a`
- **Mint** (Glass, mountains, the café green): `a8e0da`
- **Water** (Sky, pond, sea, night blue): `9fc4ef` `7fb2e8` `6fa6e3` `8fa0d6` `52a3b4` `4b9bd6` `7a90c2` `4796a8` `2f7590`
- **Lilac and indigo** (Lilac, deep blue, purple, arcade nights, potions): `c9a6e8` `6a3aa0` `1f3fa8` `221a42` `17132e`
- **Rose** (Pink, red, roof tiles, signs): `f4a7b9` `eba3bb` `ff5fa8` `b97a8c` `c96f6f` `e8506c`

The source of truth is `tools/garden-palette.json`. `build.py` (`GARDEN_PALETTE`) sets every colour written in the game's
code, CSS and page to its palette colour: the nearest one, or the one named in `over` where the nearest would merge two
colours that touch (outlines, grass tufts, wood joints), or the one set by hand in `manual` (after Vera's review). Night, winter, shading and gradients are computed in code from
palette colours, so they stay smooth. The built page contains no other colour (journey "palette" checks it).

## The six rules
1. **Ink draws every outline.** Outlines are `#2a2430`; behind rooms one step darker, `#1d1924`, so room edges still show.
2. **Ramps, not single colours.** Every material has its ramp from light to dark with visible steps between.
3. **Shadow in its own ramp.** Shadow is one step darker, light one step lighter, in the same material. Never grey or black
   to darken (muddy); night and depth are tinted in code, not drawn in new colours.
4. **Ground calm, things strong.** Lawn, floors, water and sky take the middle and light steps. Things on them use the whole
   ramp plus the outline, so they always stand out.
5. **Player colours stay exact.** All six skin tones, the hair colours and the clothes colours to choose from are in the
   palette as they are. Avatars look exactly as chosen.
6. **Only these 72.** New things (clothes, potions, menu items, props) take colours from these ramps. Write the palette
   colour in the code; anything else gets moved to the nearest one at build time anyway, and may then look duller than
   meant. Need a colour that isn't there? Ask Sisi before adding one: the palette grows on purpose, not by accident.

## Changing the palette
`tools/garden-palette.json` was fitted from a tour of all places at noon (every colour the game sets on a canvas, weighted by
how much of the screen it covers, vivid colours a little more; which colours touch). Fixed points: ink, paper, every
avatar choice, the big surfaces (lawn, sky, café parquet, forest floor, clearing, pond, sea, cottage floor, arcade night) and
a few materials (red, orange, roof, stone greys, deep blue, purple, teal). A colour is never moved onto grey to keep it apart
from a neighbour. Refit only with Sisi's OK, then compare every place before and after and ask Vera.
