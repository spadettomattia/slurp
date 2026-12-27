import {
  AccentScope,
  AnimationGroup,
  Bento,
  Bubble,
  Button,
  Chip,
  Dock,
  Flow,
  Menu,
  Progress,
  Rise,
  SwatchGroup,
  Switch,
  Text,
  Tile,
  useMediaQuery,
  useSlurp,
} from '@slurp-ui/react';
import { PauseIcon, PlayIcon } from '@slurp-ui/react/icons';
import type { SlurpAnimation } from '@slurp-ui/react/motion';
import { hue } from '@slurp-ui/react/tokens';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Link } from 'react-router';

import type { Lang } from '../../site.config';
import { useOnScreen } from '~/components/HomeHero';
import { href, useLang } from '~/lib/lang';

const TEXT = {
  it: {
    title: ['Niente compare', 'dal nulla'],
    lead: 'Ogni cosa nasce da quella che hai toccato, e lì ritorna. Si capisce sempre da dove si viene e come tornare indietro.',
    more: 'Come funziona',
    steps: [
      [
        'Le sezioni si fondono',
        'Ne scegli una e le altre confluiscono nella sua briciola, dentro il Dock. Tornando indietro ne escono di nuovo.',
      ],
      [
        'Il pulsante diventa il menu',
        'Nessun riquadro che spunta altrove: è il pulsante ad allargarsi, e si usa tutto da tastiera.',
      ],
      [
        'Il colore diventa il tema',
        'Scegli una tinta: accento, sfondi e contrasto si ricalcolano e restano leggibili, in chiaro e in scuro.',
      ],
    ],
    pause: 'Metti in pausa l’animazione',
    play: 'Riprendi l’animazione',
    sections: ['Viaggi', 'Ricette', 'Letture', 'Musica', 'Sport'],
    search: 'Cerca…',
    actions: 'Azioni',
    items: ['Rinomina', 'Duplica', 'Sposta', 'Elimina'],
    group: 'Documento',
    note: 'Prova: aprilo e muoviti con le frecce.',
    tint: 'Tinta',
    tints: ['Verde acqua', 'Arancione', 'Rosa', 'Blu', 'Viola'],
    save: 'Salva',
    cancel: 'Annulla',
    notify: 'Notifiche',
    progress: 'Completamento',
    chip: 'Preferiti',
  },
  en: {
    title: ['Nothing appears', 'out of nowhere'],
    lead: 'Everything grows out of what you touched, and goes back there. You always know where you came from and how to return.',
    more: 'How it works',
    steps: [
      [
        'Sections merge',
        'Pick one and the others flow into its crumb, inside the Dock. Go back and they come out again.',
      ],
      [
        'The button becomes the menu',
        'No box popping up elsewhere: the button itself grows, and everything works from the keyboard.',
      ],
      [
        'The colour becomes the theme',
        'Pick a tint: accent, grounds and contrast are recomputed and stay readable, in light and dark.',
      ],
    ],
    pause: 'Pause the animation',
    play: 'Play the animation',
    sections: ['Travel', 'Recipes', 'Reading', 'Music', 'Sport'],
    search: 'Search…',
    actions: 'Actions',
    items: ['Rename', 'Duplicate', 'Move', 'Delete'],
    group: 'Document',
    note: 'Try it: open it and move with the arrow keys.',
    tint: 'Tint',
    tints: ['Teal', 'Orange', 'Pink', 'Blue', 'Violet'],
    save: 'Save',
    cancel: 'Cancel',
    notify: 'Notifications',
    progress: 'Progress',
    chip: 'Favourites',
  },
} satisfies Record<Lang, unknown>;

type Copy = (typeof TEXT)[Lang];

const HUES = ['violet', 'blue', 'teal', 'orange', 'pink'] as const;
const TINTS = ['teal', 'orange', 'pink', 'blue', 'violet'] as const;
const PAGES = ['motion/collapse-expand', 'components/menu', 'customization/color'];
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * The signature, playing by itself with the real Tile and Dock: a picture of them, so it is inert. It pauses out of
 * sight and on demand, and does not start by itself when the person prefers less motion.
 */
function Merge({ t, active }: { t: Copy; active: boolean }) {
  const { collapse, expand } = useSlurp();
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [paused, setPaused] = useState<boolean | null>(null);
  const [chosen, setChosen] = useState<number | null>(null);
  /** The section on its way into the Dock: its crumb must be there before the tiles collapse. */
  const [crumb, setCrumb] = useState<number | null>(null);
  /** The section the next round starts from (each round picks another). */
  const from = useRef(1);
  const root = useRef<HTMLDivElement>(null);
  const visible = useOnScreen(root, 0.4);
  const on = !(paused ?? reduced);
  const playing = on && visible && active;

  useEffect(() => {
    if (!playing) return;
    let live = true;
    let run: SlurpAnimation | null = null;
    void (async () => {
      while (live) {
        const i = from.current;
        await wait(1200);
        if (!live) return;
        setCrumb(i);
        // One frame for the crumb to be laid out.
        await wait(50);
        if (!live) return;
        run = collapse({ items: { group: 'story' }, target: 'story-crumb', lead: `story-${i}` });
        if ((await run.finished) !== 'finished' || !live) return;
        setChosen(i);
        await wait(1500);
        if (!live) return;
        setChosen(null);
        run = expand({ source: 'story-crumb', items: { group: 'story' }, lead: `story-${i}` });
        if ((await run.finished) !== 'finished' || !live) return;
        setCrumb(null);
        from.current = (i + 2) % HUES.length;
      }
    })();
    return () => {
      live = false;
      run?.cancel();
      setChosen(null);
      setCrumb(null);
    };
  }, [playing, collapse, expand]);

  return (
    <div className="site-merge" ref={root}>
      <div inert className="site-merge-picture">
        <AnimationGroup id="story">
          <Bento layout="manual" data-hidden={chosen !== null || undefined}>
            {HUES.map((h, i) => (
              <Tile
                key={h}
                as="div"
                title={t.sections[i]}
                color={hue[h]}
                animationId={`story-${i}`}
                style={{ '--slurp-bento-cols': i < 2 ? 6 : 4 } as CSSProperties}
              />
            ))}
          </Bento>
        </AnimationGroup>
        <Dock inline>
          {crumb !== null && (
            <Dock.Crumbs>
              <Dock.Back />
              <Dock.Crumb current animationId="story-crumb">
                {t.sections[crumb]}
              </Dock.Crumb>
            </Dock.Crumbs>
          )}
          <Dock.Search placeholder={t.search} />
        </Dock>
      </div>
      <Bubble
        size="sm"
        appearance="soft"
        tone="neutral"
        className="site-merge-pause"
        label={on ? t.pause : t.play}
        onClick={() => setPaused(on)}
      >
        {on ? <PauseIcon /> : <PlayIcon />}
      </Bubble>
    </div>
  );
}

/** A menu to try. It opens by hand: opened by the page, it would take the focus away from the reader. */
function Grow({ t }: { t: Copy }) {
  const [done, setDone] = useState<string | null>(null);
  return (
    <div className="site-grow">
      <div className="site-paper">
        <Text font="title-l" as="p">
          {t.group}
        </Text>
        <Text muted role="status">
          {done ?? t.note}
        </Text>
        <Menu trigger={t.actions} width={280}>
          {t.items.map((label, i) => (
            <Menu.Item
              key={label}
              tone={i === t.items.length - 1 ? 'danger' : undefined}
              onSelect={() => setDone(label)}
            >
              {label}
            </Menu.Item>
          ))}
        </Menu>
      </div>
    </div>
  );
}

/** One tint recolours everything around it: real controls inside an AccentScope. */
function Tint({ t }: { t: Copy }) {
  const [tint, setTint] = useState<string>('teal');
  return (
    <AccentScope color={`hue-${tint}`} className="site-tint">
      <SwatchGroup
        label={t.tint}
        value={tint}
        onValueChange={setTint}
        options={TINTS.map((h, i) => ({ value: h, color: hue[h], label: t.tints[i] ?? h }))}
      />
      <Progress label={t.progress} value={68} showValue />
      <Flow direction="row" gap={4} align="center" wrap>
        <Chip defaultSelected>{t.chip}</Chip>
        <Switch defaultChecked>{t.notify}</Switch>
      </Flow>
      <Flow direction="row" gap={2} wrap>
        <Button>{t.save}</Button>
        <Button appearance="soft">{t.cancel}</Button>
      </Flow>
    </AccentScope>
  );
}

/**
 * Three steps told by scrolling: the words pass at the left while the screen at the right stays put and changes with
 * them. On narrow windows every step carries its own screen, in the flow.
 */
export function Story() {
  const { lang } = useLang();
  const t = TEXT[lang];
  const wide = useMediaQuery('(min-width: 1001px)');
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (!wide || !list.current) return;
    const steps = [...list.current.children];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(steps.indexOf(e.target));
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    steps.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [wide]);

  const screen = (i: number, shown: boolean): ReactNode =>
    i === 0 ? <Merge t={t} active={shown} /> : i === 1 ? <Grow t={t} /> : <Tint t={t} />;

  return (
    <>
      <Rise className="site-story-head">
        <Text font="display-xl" as="h2" id="story-title">
          {t.title[0]} <mark className="site-mark">{t.title[1]}</mark>
        </Text>
        <Text font="body-l" muted>
          {t.lead}
        </Text>
      </Rise>
      <div className="site-story">
        <ol className="site-story-steps" ref={list}>
          {t.steps.map(([title = '', text = ''], i) => (
            <li key={title} data-active={!wide || i === active || undefined}>
              <span className="site-story-number" aria-hidden="true">
                {i + 1}
              </span>
              <Text font="title-xl" as="h3">
                {title}
              </Text>
              <Text font="body-l" muted>
                {text}
              </Text>
              <Link className="slurp-link" to={href(lang, PAGES[i] ?? '')}>
                {t.more}
                <span className="slurp-visually-hidden">: {title}</span>
              </Link>
              {!wide && <div className="site-story-screen">{screen(i, true)}</div>}
            </li>
          ))}
        </ol>
        {wide && (
          <div className="site-story-stage">
            {t.steps.map(([title = ''], i) => (
              <div
                key={title}
                className="site-story-screen"
                data-active={i === active || undefined}
                inert={i !== active}
              >
                {screen(i, i === active)}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
