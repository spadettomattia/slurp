import {
  AccentScope,
  AvatarGroup,
  Button,
  Checkbox,
  Chip,
  Flow,
  NumberField,
  Range,
  Rating,
  Rise,
  Score,
  Steps,
} from '@slurp-ui/react';
import { ChevronRightIcon } from '@slurp-ui/react/icons';
import type { ReactNode } from 'react';
import { Link } from 'react-router';

import type { Lang } from '../../site.config';
import { href, useLang } from '~/lib/lang';
import { useLinkProps } from '~/lib/link';

const TEXT = {
  it: {
    unit: 'componenti',
    lead: 'Questi sono veri: toccali.',
    all: 'Vedi tutti',
    vote: 'Il tuo voto',
    people: ['Ada Neri', 'Leo Riva', 'Mia Sala', 'Ugo Conti', 'Eva Longo', 'Ivo Greco'],
    team: 'Gruppo',
    score: 'Valutazione',
    steps: ['Scelta', 'Dati', 'Conferma'],
    chips: ['Nuovi', 'Preferiti'],
    level: 'Intensità',
    guests: 'Persone',
    check: 'Ricordami',
    save: 'Salva',
  },
  en: {
    unit: 'components',
    lead: 'These are real: touch them.',
    all: 'See them all',
    vote: 'Your rating',
    people: ['Ada Neri', 'Leo Riva', 'Mia Sala', 'Ugo Conti', 'Eva Longo', 'Ivo Greco'],
    team: 'Group',
    score: 'Score',
    steps: ['Choice', 'Details', 'Confirm'],
    chips: ['New', 'Starred'],
    level: 'Intensity',
    guests: 'People',
    check: 'Remember me',
    save: 'Save',
  },
} satisfies Record<Lang, unknown>;

/**
 * The library as one shape: cells that touch, like those of Card and Tile, each holding a component that works and
 * its name, which opens its page. The first cell counts them all. Nothing moves until it is touched.
 */
export function Mosaic({ count }: { count: number }) {
  const { lang } = useLang();
  const t = TEXT[lang];
  const all = useLinkProps(href(lang, 'components'));
  const cells: [name: string, hue: string, span: number, demo: ReactNode][] = [
    ['Rating', 'orange', 2, <Rating key="r" label={t.vote} defaultValue={4} size="lg" />],
    [
      'AvatarGroup',
      'pink',
      1,
      <AvatarGroup key="a" label={t.team} max={2} people={t.people.map((name) => ({ name }))} />,
    ],
    ['Score', 'teal', 1, <Score key="s" score={9.1} size={72} label={t.score} />],
    [
      'Steps',
      'violet',
      3,
      <Steps
        key="p"
        defaultValue="1"
        navigable="all"
        steps={t.steps.map((label, i) => ({ value: String(i), label }))}
      />,
    ],
    [
      'Chip',
      'blue',
      1,
      <Flow key="c" direction="row" gap={2} wrap>
        {t.chips.map((c, i) => (
          <Chip key={c} defaultSelected={i === 0}>
            {c}
          </Chip>
        ))}
      </Flow>,
    ],
    ['Range', 'teal', 2, <Range key="g" label={t.level} defaultValue={60} showValue />],
    [
      'NumberField',
      'blue',
      2,
      <NumberField key="n" label={t.guests} defaultValue={2} min={1} max={9} />,
    ],
    [
      'Checkbox',
      'orange',
      1,
      <Checkbox key="k" defaultChecked>
        {t.check}
      </Checkbox>,
    ],
    ['Button', 'pink', 1, <Button key="b">{t.save}</Button>],
  ];
  return (
    <Rise>
      <div className="site-mosaic">
        <div className="site-mosaic-count">
          <h2 id="mosaic-title">
            <span>{count}</span> {t.unit}
          </h2>
          <p>{t.lead}</p>
          <Button tone="neutral" {...all} endIcon={<ChevronRightIcon />}>
            {t.all}
          </Button>
        </div>
        {cells.map(([name, tone, span, demo]) => (
          <AccentScope
            key={name}
            color={`hue-${tone}`}
            className="site-mosaic-cell"
            data-span={span}
            data-name={name}
          >
            <Link className="site-mosaic-name" to={href(lang, `components/${name.toLowerCase()}`)}>
              {name}
            </Link>
            <div className="site-mosaic-demo">{demo}</div>
          </AccentScope>
        ))}
      </div>
    </Rise>
  );
}
