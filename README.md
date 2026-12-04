# Typurr Quest

A cozy pixel-art cat RPG that teaches touch typing.

- **Adaptive lessons.** You start with six letters. The game invents pronounceable practice words from the letters you know and leans on your slowest key. When every learned key reaches your target speed (35 wpm by default, adjustable), the next letter unlocks.
- **Typing is combat.** Each finished word is an attack. Faster words hit harder, perfect words and words with your weak key deal bonus damage, and every typo lets the enemy strike back.
- **RPG layer.** Five cat breeds with different perks, XP and levels, nine zones from the Kitchen to the Laser Dimension, bosses, loot, a shop and collectible hats. Later zones add capitals, punctuation and numbers.
- **Stats.** Per-key speeds, a keyboard heatmap and a speed chart.
- Progress is saved in your browser (localStorage). Sound effects are synthesized and can be toggled.

## Play offline

Download the repo (Code > Download ZIP), unzip it, and double-click `index.html`. No server needed.

## Editing

The source is in `src/`. The page loads the bundled `typurr-quest.js`, so after changing anything in `src/` run:

```
node build.mjs
```
