# Pipeline overview

```
story/scenes.json ──► plan ──► matrix: 8 runners, one scene each ──► aggregate ──► output/story/
motion/pieces.json ─► plan ──► matrix: 9 runners, one piece each ──► aggregate ──► output/motion/
```

| Stage | What happens | Script |
|---|---|---|
| plan | manifest → matrix JSON | `tools/cfg.py` |
| render (parallel) | `story/scenes/<id>.html` + shared lib → self-contained `build/<id>/index.html` → `hyperframes render` | `tools/build-scene.mjs`, `tools/render.sh` |
| aggregate | normalise clips, xfade chain, generated ambient score, fades, posters, preview GIF, manifest | `tools/aggregate.sh`, `tools/make-score.sh` |
| commit | `git add output/<kind>` → rebase-retry push (`[skip ci]`) | in the workflow |

## Output layout
```
output/story/final/pip-and-the-fallen-star.mp4     output/motion/final/motion-graphics-reel.mp4
output/story/clips/<scene>.mp4                      output/motion/clips/<piece>.mp4 (+ .webm alpha)
output/story/posters/<scene>.jpg  poster.jpg        output/motion/posters/…
output/story/preview.gif  manifest.json             output/motion/preview.gif  manifest.json
```

## Editing
* Add a scene: drop `story/scenes/09-name.html`, add `{ "id": "09-name", "duration": 6 }` to `story/scenes.json`.
* Characters live in `story/shared/lib.js` (`HF.C.pip()`, `luna()`, `owl()`, `octo()`, `nimbus()`, `star()`, `boat()`).
* Determinism rules followed everywhere: one paused GSAP timeline per composition registered on
  `window.__timelines[id]`, seeded RNG only, no timers / `Date.now()` / `repeat:-1`.
* Fonts: scenes use `Inter` with generic fallbacks. If a render shows a fallback font, add an `@font-face`
  pointing at a file in `assets/fonts/` (HyperFrames only resolves its bundled families by name).

## Local preview
```bash
node tools/build-scene.mjs story 03-forest
cd story/build/03-forest && npx hyperframes preview
```
