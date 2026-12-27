import { Stage } from '@slurp-ui/react';
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';

import type { Lang } from '../../site.config';
import { useLang } from '~/lib/lang';

/**
 * The sentence of the hero: what turns into what. The words of a column have nearly the same width, as their crumb is
 * as wide as the longest. The first pair is the page's title for assistive tech.
 */
const SENTENCE: Record<Lang, { from: string; to: string; pairs: [string, string][] }> = {
  it: {
    from: 'Trasforma',
    to: 'in',
    pairs: [
      ['le sezioni', 'una briciola'],
      ['un tasto', 'il suo menu'],
      ['un colore', 'tutto il tema'],
    ],
  },
  en: {
    from: 'Turn',
    to: 'into',
    pairs: [
      ['sections', 'a crumb'],
      ['a button', 'a menu'],
      ['a colour', 'a theme'],
    ],
  },
};

const EVERY = 2800;

/** True while the element is on screen and the tab is in front. */
export function useOnScreen(ref: RefObject<HTMLElement | null>, threshold = 0): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    let inside = false;
    const update = () => setOn(inside && !document.hidden);
    const io = new IntersectionObserver(
      ([e]) => {
        inside = !!e?.isIntersecting;
        update();
      },
      { threshold },
    );
    io.observe(el);
    document.addEventListener('visibilitychange', update);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, [ref, threshold]);
  return on;
}

/** A crumb whose word changes: every word is laid out, so the width never moves. */
function Swap({ words, index, end }: { words: string[]; index: number; end: 'from' | 'to' }) {
  const last = (index + words.length - 1) % words.length;
  return (
    <span className="site-swap" data-end={end}>
      {words.map((w, i) => (
        <span key={w} data-state={i === index ? 'on' : i === last ? 'out' : undefined}>
          {w}
        </span>
      ))}
    </span>
  );
}

/** The title: a sentence with two crumbs that change together. It holds still when paused or with reduced motion. */
export function HeroTitle({ playing }: { playing: boolean }) {
  const { lang } = useLang();
  const s = SENTENCE[lang];
  const ref = useRef<HTMLHeadingElement>(null);
  const visible = useOnScreen(ref);
  const [index, setIndex] = useState(0);
  const run = playing && visible;
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % s.pairs.length), EVERY);
    return () => clearInterval(id);
  }, [run, s.pairs.length]);
  const [from = '', to = ''] = s.pairs[0] ?? [];
  return (
    <h1 className="site-hero-title" tabIndex={-1} ref={ref}>
      <span className="slurp-visually-hidden">{`${s.from} ${from} ${s.to} ${to}`}</span>
      <span aria-hidden="true" className="site-hero-sentence">
        <span className="site-hero-line">
          {s.from} <Swap words={s.pairs.map((p) => p[0])} index={index} end="from" />
        </span>
        <span className="site-hero-line">
          {s.to} <Swap words={s.pairs.map((p) => p[1])} index={index} end="to" />
        </span>
      </span>
    </h1>
  );
}

/**
 * A coloured band with the library's cells drawn large behind it (a still Stage). It keeps the light theme's neutrals
 * in both themes: what sits on it always reads on the accent.
 */
export function Band({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={`site-band ${className ?? ''}`} data-theme="light">
      <Stage className="site-band-back" aria-hidden="true" />
      <div className="site-band-content">{children}</div>
    </div>
  );
}
