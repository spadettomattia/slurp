---
'@slurp-ui/react': patch
'@slurp-ui/tokens': patch
---

One distance inside every bar: from the edge to the pieces, border included, and between the pieces.

- **Dock**: the edge was 1px wider than the gaps, and drifted further when resized. The new `--slurp-dock-gap` (8px) and `--slurp-dock-piece` (48px) set the padding, the cuts, the pieces and a concentric radius together.
- **Segmented**: the edge is now 4px like the gap (it was 5px).
- **Search**: the clear button is as far from the end as from the top.
- **ListRow**: the same 16px on every side (it was 14px above and below).
- **AvatarGroup**: the avatars no longer cover each other's initials, nor show through one another.
- **Menu**, **Choice**, **Suggest**, **Settings**: the rows of the panel start where the text of the closed control does.
- **Code**: without a file name, one line is centred with the copy button, and a long line no longer runs under it.
