import {
  AccentScope,
  Button,
  Fact,
  Flow,
  Kbd,
  Notice,
  Pages,
  Progress,
  Rise,
  Segmented,
  Switch,
  Text,
} from '@slurp-ui/react';
import { useState, type ReactNode } from 'react';

import type { Lang } from '../../site.config';
import { useLang } from '~/lib/lang';

const TEXT = {
  it: {
    keys: 'Prova: Tab, poi le frecce',
    view: 'Vista',
    views: ['Griglia', 'Elenco', 'Mappa'],
    weight: ['Pulsante e provider', 'Tutta la libreria'],
    under: 'meno di',
    language: 'Lingua dei componenti',
    light: 'Chiaro',
    dark: 'Scuro',
    fact: ['Contrasto', 'AA'],
    action: 'Continua',
    sync: 'Avvisi',
  },
  en: {
    keys: 'Try it: Tab, then the arrows',
    view: 'View',
    views: ['Grid', 'List', 'Map'],
    weight: ['Button and provider', 'The whole library'],
    under: 'under',
    language: 'Language of the components',
    light: 'Light',
    dark: 'Dark',
    fact: ['Contrast', 'AA'],
    action: 'Continue',
    sync: 'Alerts',
  },
} satisfies Record<Lang, unknown>;

type Copy = (typeof TEXT)[Lang];

/** What the same two components say in each language (their own texts, passed by hand to show both). */
const SPOKEN: Record<Lang, { success: string; status: (n: number, of: number) => string }> = {
  it: { success: 'Fatto', status: (n, of) => `${n} di ${of}` },
  en: { success: 'Done', status: (n, of) => `${n} of ${of}` },
};

function Keys({ t }: { t: Copy }) {
  return (
    <Flow gap={4}>
      <Flow direction="row" gap={2} align="center" wrap>
        <Kbd>Tab</Kbd>
        <Kbd>←</Kbd>
        <Kbd>→</Kbd>
        <Text font="body-s">{t.keys}</Text>
      </Flow>
      <Segmented
        label={t.view}
        defaultValue="0"
        options={t.views.map((label, i) => ({ value: String(i), label }))}
      />
    </Flow>
  );
}

function Weight({ t }: { t: Copy }) {
  return (
    <Flow gap={4}>
      {[8, 50].map((kb, i) => (
        <div key={kb} className="site-weight">
          <Text font="label" aria-hidden="true">
            {t.weight[i]}
          </Text>
          <Progress
            label={t.weight[i] ?? ''}
            value={kb}
            max={50}
            showValue
            formatValue={(v) => `${t.under} ${v} kB`}
          />
        </div>
      ))}
    </Flow>
  );
}

function Languages({ t, lang }: { t: Copy; lang: Lang }) {
  const [spoken, setSpoken] = useState<Lang>(lang);
  const s = SPOKEN[spoken];
  return (
    <Flow gap={4}>
      <Segmented
        label={t.language}
        value={spoken}
        onValueChange={(v) => setSpoken(v)}
        options={[
          { value: 'it' as Lang, label: 'Italiano' },
          { value: 'en' as Lang, label: 'English' },
        ]}
      />
      <div lang={spoken} className="site-spoken">
        <Notice tone="success" labels={{ success: s.success }} />
        <Pages count={12} defaultPage={5} labels={{ status: s.status }} />
      </div>
    </Flow>
  );
}

function Themes({ t }: { t: Copy }) {
  return (
    <div className="site-themes">
      {(['light', 'dark'] as const).map((scheme) => (
        <AccentScope key={scheme} color="hue-pink" data-theme={scheme} className="site-theme">
          <Text font="label">{t[scheme]}</Text>
          <Fact label={t.fact[0]} value={t.fact[1]} />
          <Switch defaultChecked>{t.sync}</Switch>
          <Button>{t.action}</Button>
        </AccentScope>
      ))}
    </div>
  );
}

/** The benefits as uneven coloured cells, each proving itself with something to try. */
export function Features({ items }: { items: readonly (readonly [string, string])[] }) {
  const { lang } = useLang();
  const t = TEXT[lang];
  const demos: [string, ReactNode][] = [
    ['violet', <Keys key="k" t={t} />],
    ['pink', <Themes key="t" t={t} />],
    ['orange', <Weight key="w" t={t} />],
    ['teal', <Languages key="l" t={t} lang={lang} />],
  ];
  return (
    <ul className="site-features">
      {items.map(([title, text], i) => {
        const [tone = 'violet', demo] = demos[i] ?? [];
        return (
          <Rise as="li" key={title} delay={(i % 2) * 70}>
            <AccentScope color={`hue-${tone}`} className="site-feature">
              <Flow gap={2}>
                <Text font="title-l" as="h3">
                  {title}
                </Text>
                <Text>{text}</Text>
              </Flow>
              {demo}
            </AccentScope>
          </Rise>
        );
      })}
    </ul>
  );
}
