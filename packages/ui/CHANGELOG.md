# @slurp-ui/react

## 1.8.0

### Minor Changes

- 948cddf: Card, Tile, Stage, Empty and Placeholder are redrawn with cells that touch, fuse and part, like the collapse / expand transition. No more glow, ring or drifting blob: at rest nothing moves.

  - **Card**: three cells (media, text, value or arrow) that draw together on hover and on press. The value has its own cell. Without `media` it draws a shape from the title. New `mediaFit="cover"` for photos, new `text` and `value` parts. The card no longer has a shadow or a background of its own.
  - **Tile**: two cells, stacked when the tile is narrow or tall. The `blob` part is now the cell of the drawing.
  - **Stage**: still cells, soft behind content.
  - **Empty**: a default illustration; `media={null}` removes it.
  - **Placeholder**: new `shape="card"`, tinted by the accent, and a light that moves without repainting.

### Patch Changes

- f72618f: One distance inside every bar: from the edge to the pieces, border included, and between the pieces.

  - **Dock**: the edge was 1px wider than the gaps, and drifted further when resized. The new `--slurp-dock-gap` (8px) and `--slurp-dock-piece` (48px) set the padding, the cuts, the pieces and a concentric radius together.
  - **Segmented**: the edge is now 4px like the gap (it was 5px).
  - **Search**: the clear button is as far from the end as from the top.
  - **ListRow**: the same 16px on every side (it was 14px above and below).
  - **AvatarGroup**: the avatars no longer cover each other's initials, nor show through one another.
  - **Menu**, **Choice**, **Suggest**, **Settings**: the rows of the panel start where the text of the closed control does.
  - **Code**: without a file name, one line is centred with the copy button, and a long line no longer runs under it.

- Updated dependencies [f72618f]
- Updated dependencies [948cddf]
  - @slurp-ui/tokens@1.2.1

## 1.7.0

### Minor Changes

- 1264d1a: Dock: new `side="top"` prop for a header. The bar belongs to the top edge and its panel opens below it, after the bar in the reading and Tab order. The default (`bottom`) is unchanged.

## 1.6.0

### Minor Changes

- 18186b8: `Toast` can be swiped away sideways (it follows the finger, leaves past 80px or with a quick flick, else returns) and a bottom `Sheet` has a grab handle that closes it when dragged down. Fixes the way out of a dismissed `Toast`, whose height and padding no longer collapsed.
- 795e0bc: New components: `TimeField` (the browser's time input as a Field), `FocusTrap` (Tab stays inside, focus goes in and comes back) and `Blobs` (slow ambient gradients, decorative). `Table` gains a loading state (`loading`, `loadingRows`) and `Menu` gains `Menu.CheckboxItem`, `Menu.RadioGroup` and `Menu.RadioItem`. `Field` passes `min`, `max` and `step` to the input.

### Patch Changes

- f099d4f: Right-to-left: the connector lines of `Steps`, the fill of `Progress` (and its indeterminate bar), the track of `Range` and the hit area of `Checkbox`, `Radio` and `Switch` now mirror with the writing direction.

## 1.5.0

### Minor Changes

- a72bcde: New component: `Rise`, which reveals what it wraps when it scrolls into view: it rises 32px and fades in over 650ms, once; with reduced motion it only fades; without script it is just there.

## 1.4.0

### Minor Changes

- b386d97: New component: `Reveal`, a large sentence whose words go from the secondary colour to the full one as the page scrolls. Colour only, lit with reduced motion and without script.

## 1.3.0

### Minor Changes

- 82f0410: New components: `MultiSuggest` (Suggest with several choices and removable tags), `Timeline`, `AvatarGroup` and `Consent` (a banner where refusing is as easy as accepting). `Table` gains row selection (`selectable`) and a fixed header (`maxHeight`). `Menu` gains `Menu.Group`, `Menu.Separator` and a `shortcut` on each item. `Sheet` can slide in from a side with `side="end"` or `"start"`.
- a38bda7: New components: `Tree` (nested list with full keyboard support), `Compare` (before and after slider) and `Lightbox` (pictures at full size in a modal). Right-to-left: every component stylesheet now uses logical properties (start/end instead of left/right), and the Switch, Toast and Lightbox movements mirror.

### Patch Changes

- 56a8957: The last `Fold` of a group no longer draws a line under itself, so it does not meet the corners of a rounded container.
- 04c84d6: `Prose` paragraphs and list items use `text-wrap: pretty`, so a line never ends on a single word.
- Updated dependencies [efe26ec]
  - @slurp-ui/icons@1.3.0

## 1.2.0

### Minor Changes

- f6b705d: New components for content and navigation, for any site:

  - `Prose`: typography for long text that arrives as HTML (Markdown, MDX, a CMS), on the design system's scale.
  - `Code`: a code block with an optional file name and a copy button that confirms; takes plain text or HTML from any highlighter (`--slurp-code-*` colours, shiki variables mapped).
  - `Contents`: "on this page" links that follow the section being read.
  - `Rail` (`Rail.Group`, `Rail.Link`): vertical navigation in groups for wide screens, the current page highlighted.
  - `PageNav`: previous and next page at the end of a sequence, with your router's link.
  - `SkipLink`: "skip to content", visible on keyboard focus.
  - `Hairline`: a 1px separator, decorative by default.
  - Hooks `useClipboard` and `useScrollSpy`. English texts for the new components in `labelsEn`.

- feeffe9: New components: `Calendar` and `DateField` (a day or a period, in the theme's language), `NumberField`, `SecretField`, `PinField`, `FileDrop`, `ErrorSummary`, `Media`, `Footer`, `Tag`, `Quote` and `Kbd`. English texts in `labelsEn`. A panel element marked `data-autofocus` takes focus first when a Bloom opens.
- a5cdf08: Texts in other languages and components that hold up in narrow spaces:

  - `SlurpProvider` takes `labels`: `'en'` switches every component's texts to English, `'it'` keeps the Italian defaults, or pass your own texts by component (`{ Dialog: { close: 'Dismiss' } }`). The string presets can be passed from a server component. A component's own `labels` prop still wins. `labelsEn` and `labelsIt` are exported to build on.
  - Dock: on phones, a bar with only the search shows it as a pill with its placeholder instead of a lone round icon (`Dock.Action` takes `text`).
  - Steps: below 480px of its own width (not only on phones) the other steps keep only their marker, so labels never collide in a narrow card.
  - Tile: long titles break with a hyphen where the page language allows it, instead of anywhere.

- b3a055b: - `ListRow` with `href` and no `actionLabel` is a link as a whole: its title becomes the link and covers the row (one target, one focus stop, no extra "Open" button). A router link goes in `parts={{ link: … }}`.
  - `Code`: the scrollable block is a named group instead of a region, so a page with many code blocks keeps unique landmarks.
  - Dock: the phone search pill's accessible name includes its visible placeholder (WCAG 2.5.3).

### Patch Changes

- 6557e10: Finish the motion of panels and notifications:

  - Dialog and Sheet now play their way out (200ms: back toward the control that opened them, a sheet back down) before closing; reopening during the exit keeps them open. Dialog grows from its opener with a uniform scale, so its text no longer stretches. Reduced motion: a 150ms fade in and out.
  - Toast leaves with a short exit and the stack closes the gap instead of jumping; its entrance is now a transition, so a toast dismissed while it appears turns back from where it is.
  - Hint: after one hint closes, the next one within 300ms shows at once and without its entrance, so moving along a row of icons only waits once.
  - Reduced motion keeps colour, opacity and shadow transitions in every component and drops only movement and size changes.

- fc030e1: Take every transition curve and duration from the new motion tokens (`--slurp-ease-settle`, `--slurp-duration-*`), in the stylesheets and in Dialog and Bloom. Timings are unchanged except where they snap to the scale (for example 0.3s → 350ms, 0.4s and 0.5s → 450ms, 0.7s → 600ms).
- Updated dependencies [f6b705d]
- Updated dependencies [fc030e1]
  - @slurp-ui/icons@1.2.0
  - @slurp-ui/tokens@1.2.0

## 1.1.1

### Patch Changes

- 75167a1: Use context-neutral examples in the props documentation (no prices or product names).
- 239f077: Fix motion on touch screens and on narrow Docks:

  - Button, Chip, Tile, Card and Rating lift, grow or tilt on hover only with a fine pointer (`(hover: hover) and (pointer: fine)`), so they no longer stay raised after a tap. Colour changes on hover are unchanged.
  - Button, Tile and Card press in 120ms and release more softly (240ms for Button and Chip, 300ms for Tile and Card) instead of using one slow transition both ways.
  - On phones, Dock crumbs before the current one shrink first (to a 44px target), so the current page keeps its name instead of collapsing to a letter.

- Updated dependencies [f3d9909]
  - @slurp-ui/tokens@1.1.0

## 1.1.0

### Minor Changes

- 1bdb695: Add the extended components: `Suggest` (text field with suggestions, the field grows into the list), `Pages` (pagination, buttons or links), `Steps` (the steps of a flow of choices), `Rating` (stars, as an input or read-only), `Table` (sortable data table) and `Carousel` (media carousel on a scroll-snap track).

### Patch Changes

- Updated dependencies [9e6f907]
  - @slurp-ui/icons@1.1.0

## 1.0.1

### Patch Changes

- 9aec3d3: The package now includes its CHANGELOG.md.
- Updated dependencies [9aec3d3]
  - @slurp-ui/motion@1.0.1
  - @slurp-ui/tokens@1.0.1
  - @slurp-ui/icons@1.0.1

## 1.0.0

### Major Changes

- da26ea0: First stable release: the Slurp design system's tokens, icons, collapse / expand engine and React components, with a documentation page per component (props, accessibility, classes, variables and states). From here on the public API follows semver.

### Minor Changes

- 56e94d4: First release of the Slurp design tokens: `--slurp-*` custom properties for the light and dark themes (`tokens.css`, inside `@layer slurp.base`), Poppins `@font-face` rules (`fonts.css`) and typed TS constants (`color`, `hue`, `space`, `radius`, `font`, `vars`, `cssVar()`, `COMPACT_QUERY`). `@slurp-ui/react` re-exports them from `@slurp-ui/react/tokens`, `@slurp-ui/react/tokens.css` and `@slurp-ui/react/styles.css`.
- 3b1c343: Add `AccentScope`: scopes `accent`, `on-accent`, `accent-soft`, `accent-ink` and `focus` to a `hue-*` preset or any colour (through `vivid()`), with a 0.9s cross-fade.
- 5e42219: Add `Avatar`: round photo with initials as fallback.
- cec612b: Add `Bento` (12 fluid columns, two below 860px) and `bentoLayout()`: with `layout="auto"` the children's `weight` shapes the spans, the first section tall on the left.
- 5e42219: Add `Bloom`: the button becomes the panel. One surface grows from the trigger (width, height, radius) and shrinks back, flipping when there is no room; built on `useDismiss` and `focusFirst`.
- 5e42219: Add `Bubble`, the round icon-only button with a required `label`.
- 5e42219: Add `Button`: `fill`, `soft`, `outline` or `plain` appearance, `accent` or `neutral` tone, sizes `sm`/`md`/`lg` (44px minimum), icons and `href`.
- cec612b: Add `Card` (one tinted surface, title and description pills inside, link or button) and `Shelf`, the auto-fill list of cards.
- 3b1c343: Add `Cell`, the base primitive: any element (`as`) styled with `css`.
- 5e42219: Add `Checkbox` on a native input, with the indeterminate state.
- 5e42219: Add `Chip`, a toggle with `aria-pressed`: selected is an accent fill plus a check.
- 5e42219: Add `Choice`, the select whose trigger becomes the list (Bloom), with full keyboard support and a hidden form input.
- 551769e: Add the colour utilities of the design system: `vivid()`, `contrast()`, `meetsContrast()`, `onColor()`, `alpha()`.
- 5e42219: Add `Count`, a badge whose `label` joins the accessible name of the control around it.
- 3b1c343: Add the `css` prop runtime: design tokens (`p: 4`, `bg: 'accent-soft'`, `radius: 'card'`, `font: 'title-l'`), nested selectors and `{ base, compact, wide }` breakpoints, compiled to hashed atomic classes in `@layer slurp.utilities` and hoisted with React 19 `<style>` (SSR included).
- 5e42219: Add `Dialog` (native modal `<dialog>`, grows out of the control that opened it) and `Sheet` (from the bottom edge).
- cec612b: Add `Dock`, the single navigation: `Dock.Crumbs` with `Dock.Back` and `Dock.Crumb` drawn as interlocking SVG pieces (`crumbPath()`), `Dock.Search` with the find-in-page counter, `Dock.Actions` / `Dock.Action`, and panels that grow above the bar. On phones earlier crumbs become icons and search becomes an action.
- cec612b: Add `Empty`: a message and a single way out, announced politely.
- cec612b: Add `Fact` (label and value as one pill) and `Score` (one decimal in an accent-ink ring, fully named for assistive tech).
- 5e42219: Add `Field`: label, input or textarea with a 3:1 boundary, hint and error wired with aria-describedby.
- cec612b: Add `Filters` and `Filters.Group`: the filter panel with "Azzera filtri", off when nothing is active.
- 3b1c343: Add `Flow`: column or row with a gap from the space scale; `direction`, `gap`, `align`, `justify` accept breakpoints.
- 5e42219: Add `Fold`, a disclosure that grows in height; closed content is inert.
- 3b1c343: Add `Frame`: centred page column, max 1280px, gutter 24px (16px on phones).
- 3b1c343: Add `Ground`: opt-in page baseline (box-sizing, Poppins body text, `bg` tinted 7% by the accent, 2px focus ring) in `@layer slurp.reset`.
- 5e42219: Add `Hint`, a tooltip in the top layer: hover (with delay) and focus, Escape, stays while hovered.
- cec612b: Add `List` and `ListRow`: mark, title with a highlight tag (with a check), meta, value and one action link named after its row; `Link` for text links.
- cec612b: Add `Mark` and `useFindInPage()` for find in page (case- and accent-insensitive, the active match filled and scrolled to the middle), with `matchesAll`, `matchRanges` and `focusHit`.
- 5e42219: Add `Menu` and `MenuItem` on Bloom: looping arrow keys, items close the menu and give focus back.
- f8991cf: Add opt-in motion: every component accepts `animationId`, `animationGroup`, `animationLead`, `animationDisabled` and `animationGhost` and only registers its root (nothing is allocated without them). `useSlurp()` starts collapse / expand transitions with the theme defaults (`createTheme({ motion })` now covers duration, stagger, curve, swell, drop, goo, ghost, order, reduced motion and interruptions), `<AnimationGroup>` groups descendants, `useAnimationTarget()` registers custom elements. The engine is re-exported from `@slurp-ui/react/motion`.
- 4b675d4: Add `useSlurpNavigate` and `useSlurpEnter` for transitions across routes: the first wraps any router's navigate function (no router is imported) and measures the source before navigating, the second plays the transition in the route that mounts and, with `content`, fades the rest of the page in while the droplets land. A stale handoff or missing targets fade; a direct visit or the browser's history only render the route.
- 5e42219: Add `Notice`: icon plus word for each tone, optional close button.
- 5e42219: Add `Placeholder`, rounded loading shapes (circle, capsule, soft square).
- 5e42219: Add `VisuallyHidden` and `Portal`.
- 5e42219: Add `Progress` as a bar or a ring, with value or indeterminate.
- 5e42219: Add `Radio` and `RadioGroup` (fieldset and legend, native arrow keys).
- 5e42219: Add `Range`, a slider on a native range input with a 44px target and a formatted value text.
- cec612b: Add `ResultRow`, a search result whose rows move with the arrow keys.
- 5e42219: Add `Search`: contextual placeholder, result count in a polite live region, clear button, Enter to search.
- 5e42219: Add `Segmented`, a single choice among a few: one tab stop, arrow keys move and select, the selected segment is filled and checked.
- cec612b: Add `Settings`: the round button that grows into its panel, with Tema always and Lingua when configured; `RadioGroup` gains `appearance="rows"` and `Radio` an `icon`.
- cec612b: Add `Stage`, the media stage with one breathing glow and one ring.
- 3b1c343: Add `Surface`: floating surface with `level` (`surface`, `dock`, `solid`) and `radius`.
- 5e42219: Add `Swatch` and `SwatchGroup`: colour choices with a ring for the selected one, arrow keys in the group.
- 5e42219: Add `Switch` (`role="switch"`): on shows the thumb at the end with a check.
- 5e42219: Add `Tabs`: the pill indicator moves on a spring (CSS `linear()` easing), arrow keys move and select.
- 3b1c343: Add `Text`: the 13 type styles of the design system (`font`), element chosen from the style, `tone` and `muted`.
- 3b1c343: Add `createTheme()`, `SlurpProvider`, `useTheme()`, `useColorScheme()` and `ColorSchemeScript`: accent, token overrides, per-component defaults and `css`, light / dark / system colour scheme remembered in localStorage. Nested providers theme only their subtree.
- cec612b: Add `Tile`, the entry grid cell tinted by its colour, with a drifting blob and container-scaled text and media; a collapse saturates toward its colour.
- 5e42219: Add `ToastProvider` and `useToast()`: toasts in a polite live region above the Dock, paused while hovered or focused.
- 5e42219: Add the shared behaviour of the components, also at `@slurp-ui/react/utils`: `useDismiss` (press outside, Escape, Tab out, focus back), `focusFirst`, `moveFocus`, `useRovingFocus`, `useControlled`, `useForkRef`, `useMediaQuery` with `COMPACT_QUERY`.

### Patch Changes

- Updated dependencies [5cac9b1]
- Updated dependencies [201df15]
- Updated dependencies [878fd91]
- Updated dependencies [8b092aa]
- Updated dependencies [da26ea0]
- Updated dependencies [56e94d4]
- Updated dependencies [228b034]
  - @slurp-ui/icons@1.0.0
  - @slurp-ui/motion@1.0.0
  - @slurp-ui/tokens@1.0.0
