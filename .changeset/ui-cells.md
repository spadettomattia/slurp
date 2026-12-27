---
'@slurp-ui/react': minor
'@slurp-ui/tokens': patch
---

Card, Tile, Stage, Empty and Placeholder are redrawn with cells that touch, fuse and part, like the collapse / expand transition. No more glow, ring or drifting blob: at rest nothing moves.

- **Card**: three cells (media, text, value or arrow) that draw together on hover and on press. The value has its own cell. Without `media` it draws a shape from the title. New `mediaFit="cover"` for photos, new `text` and `value` parts. The card no longer has a shadow or a background of its own.
- **Tile**: two cells, stacked when the tile is narrow or tall. The `blob` part is now the cell of the drawing.
- **Stage**: still cells, soft behind content.
- **Empty**: a default illustration; `media={null}` removes it.
- **Placeholder**: new `shape="card"`, tinted by the accent, and a light that moves without repainting.
