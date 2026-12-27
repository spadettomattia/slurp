# @slurp-ui/tokens

## 1.2.1

### Patch Changes

- f72618f: One distance inside every bar: from the edge to the pieces, border included, and between the pieces.

  - **Dock**: the edge was 1px wider than the gaps, and drifted further when resized. The new `--slurp-dock-gap` (8px) and `--slurp-dock-piece` (48px) set the padding, the cuts, the pieces and a concentric radius together.
  - **Segmented**: the edge is now 4px like the gap (it was 5px).
  - **Search**: the clear button is as far from the end as from the top.
  - **ListRow**: the same 16px on every side (it was 14px above and below).
  - **AvatarGroup**: the avatars no longer cover each other's initials, nor show through one another.
  - **Menu**, **Choice**, **Suggest**, **Settings**: the rows of the panel start where the text of the closed control does.
  - **Code**: without a file name, one line is centred with the copy button, and a long line no longer runs under it.

- 948cddf: Card, Tile, Stage, Empty and Placeholder are redrawn with cells that touch, fuse and part, like the collapse / expand transition. No more glow, ring or drifting blob: at rest nothing moves.

  - **Card**: three cells (media, text, value or arrow) that draw together on hover and on press. The value has its own cell. Without `media` it draws a shape from the title. New `mediaFit="cover"` for photos, new `text` and `value` parts. The card no longer has a shadow or a background of its own.
  - **Tile**: two cells, stacked when the tile is narrow or tall. The `blob` part is now the cell of the drawing.
  - **Stage**: still cells, soft behind content.
  - **Empty**: a default illustration; `media={null}` removes it.
  - **Placeholder**: new `shape="card"`, tinted by the accent, and a light that moves without repainting.

## 1.2.0

### Minor Changes

- fc030e1: Add the motion tokens: the `ease-settle` curve and a duration scale (`duration-press` 120ms, `duration-quick` 200ms, `duration-base` 250ms, `duration-move` 350ms, `duration-panel` 450ms, `duration-surface` 600ms, `duration-signature` 650ms, `duration-tint` 900ms), as CSS custom properties and as the `duration` and `ease` TypeScript constants.

## 1.1.0

### Minor Changes

- f3d9909: Add `--slurp-font-family-mono` (the system monospace stack) for code snippets.

## 1.0.1

### Patch Changes

- 9aec3d3: The package now includes its CHANGELOG.md.

## 1.0.0

### Major Changes

- da26ea0: First stable release: the Slurp design system's tokens, icons, collapse / expand engine and React components, with a documentation page per component (props, accessibility, classes, variables and states). From here on the public API follows semver.

### Minor Changes

- 56e94d4: First release of the Slurp design tokens: `--slurp-*` custom properties for the light and dark themes (`tokens.css`, inside `@layer slurp.base`), Poppins `@font-face` rules (`fonts.css`) and typed TS constants (`color`, `hue`, `space`, `radius`, `font`, `vars`, `cssVar()`, `COMPACT_QUERY`). `@slurp-ui/react` re-exports them from `@slurp-ui/react/tokens`, `@slurp-ui/react/tokens.css` and `@slurp-ui/react/styles.css`.

### Patch Changes

- 228b034: Wrap every selector of `tokens.css` in `:where()` (zero specificity), so theme overrides win whatever the stylesheet order.
