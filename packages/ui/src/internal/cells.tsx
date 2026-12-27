// The decorative cells of Card, Tile and Stage: a fused group, a second group behind it and one loose cell that joins
// the first on hover or press. Generated from a text, so the same title always gets the same drawing (server-safe).
import type { CSSProperties, ReactNode } from 'react';

type Cell = readonly [x: number, y: number];

/** Side of a cell and radius of its corners, in the drawing's units (4 × 4 cells plus a margin). */
const UNIT = 50;
const RADIUS = 17;
const MARGIN = 14;
const SIZE = UNIT * 4 + MARGIN * 2;

/**
 * Fused group, group behind, loose cell, and the step that brings the loose cell against the group. The group fills three
 * of the four central cells, so a concave joint is always in sight however the parent crops the drawing.
 */
type Layout = readonly [group: readonly Cell[], back: readonly Cell[], loose: Cell, step: Cell];
export const LAYOUTS: readonly [Layout, ...Layout[]] = [
  [
    [
      [0, 1],
      [1, 1],
      [1, 2],
      [2, 2],
    ],
    [
      [2, 0],
      [3, 0],
      [3, 1],
    ],
    [0, 3],
    [0, -1],
  ],
  [
    [
      [1, 0],
      [1, 1],
      [2, 1],
      [2, 2],
    ],
    [
      [0, 2],
      [0, 3],
      [1, 3],
    ],
    [3, 0],
    [0, 1],
  ],
  [
    [
      [0, 2],
      [1, 2],
      [1, 1],
      [2, 1],
    ],
    [
      [2, 3],
      [3, 3],
      [3, 2],
    ],
    [3, 0],
    [0, 1],
  ],
  [
    [
      [0, 1],
      [1, 1],
      [2, 1],
      [1, 2],
    ],
    [
      [2, 3],
      [3, 3],
      [3, 2],
    ],
    [3, 0],
    [0, 1],
  ],
  [
    [
      [0, 0],
      [0, 1],
      [1, 1],
      [1, 2],
      [2, 2],
    ],
    [
      [3, 0],
      [3, 1],
    ],
    [2, 0],
    [0, 1],
  ],
];

/** A small stable number from a text (FNV-1a). */
function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return (h ^ (h >>> 15)) >>> 0;
}

/** One path for cells that share sides: outer corners are rounded, inner ones get a concave fillet. */
export function fuse(cells: readonly Cell[]): string {
  const has = (x: number, y: number) => cells.some((c) => c[0] === x && c[1] === y);
  let d = '';
  for (const [x, y] of cells) {
    const [left, right, top, bottom] = [has(x - 1, y), has(x + 1, y), has(x, y - 1), has(x, y + 1)];
    const tl = top || left ? 0 : RADIUS;
    const tr = top || right ? 0 : RADIUS;
    const br = bottom || right ? 0 : RADIUS;
    const bl = bottom || left ? 0 : RADIUS;
    const X = x * UNIT;
    const Y = y * UNIT;
    d +=
      `M${X + tl} ${Y}H${X + UNIT - tr}a${tr} ${tr} 0 0 1 ${tr} ${tr}V${Y + UNIT - br}a${br} ${br} 0 0 1 ${-br} ${br}` +
      `H${X + bl}a${bl} ${bl} 0 0 1 ${-bl} ${-bl}V${Y + tl}a${tl} ${tl} 0 0 1 ${tl} ${-tl}Z`;
    // The empty cell beside this one, (x + i, y), when (x, y + j) … (x + i, y + j) close the corner around it.
    for (const i of [-1, 1]) {
      for (const j of [-1, 1]) {
        if (has(x + i, y) || !has(x, y + j) || !has(x + i, y + j)) continue;
        const cx = (x + (i > 0 ? 1 : 0)) * UNIT;
        const cy = (y + (j > 0 ? 1 : 0)) * UNIT;
        d += `M${cx} ${cy}h${i * RADIUS}A${RADIUS} ${RADIUS} 0 0 ${i * j > 0 ? 1 : 0} ${cx} ${cy - j * RADIUS}Z`;
      }
    }
  }
  return d;
}

const percent = (cell: number) => `${Math.round(((cell * UNIT + MARGIN) / SIZE) * 1e4) / 100}%`;

/** Fills its (positioned) parent. The parent sets the three tones: `--slurp-cells-back`, `-group`, `-loose`. */
export function Cells({ seed }: { seed: ReactNode }) {
  const h = hash(typeof seed === 'string' || typeof seed === 'number' ? String(seed) : '');
  const [group, back, loose, step] = LAYOUTS[h % LAYOUTS.length] ?? LAYOUTS[0];
  const flip = (h >>> 8) % 2 === 1;
  const place = ([x, y]: Cell): Cell => [flip ? 3 - x : x, y];
  const [lx, ly] = place(loose);
  return (
    <span className="slurp-cells" aria-hidden="true">
      <svg viewBox={`${-MARGIN} ${-MARGIN} ${SIZE} ${SIZE}`}>
        <path className="slurp-cells-back" d={fuse(back.map(place))} />
        <path className="slurp-cells-group" d={fuse(group.map(place))} />
      </svg>
      {/* An HTML element, not an SVG shape: a transform inside an SVG costs a layout on every frame. */}
      <span
        className="slurp-cells-loose"
        style={
          {
            left: percent(lx),
            top: percent(ly),
            '--slurp-cells-join': `translate(${(flip ? -1 : 1) * step[0] * 100}%, ${step[1] * 100}%)`,
          } as CSSProperties
        }
      />
    </span>
  );
}
