import {
  AccentScope,
  AnimationGroup,
  Bento,
  Button,
  Code,
  Flow,
  Reveal,
  Rise,
  Text,
  useMediaQuery,
  useSlurpEnter,
} from '@slurp-ui/react';
import { ChevronRightIcon, PauseIcon, PlayIcon } from '@slurp-ui/react/icons';
import apiIndex from 'virtual:slurp-api-index';
import { useRef, useState } from 'react';

import type { Lang } from '../../site.config';
import { Faq } from '~/components/Faq';
import { Features } from '~/components/HomeFeatures';
import { Band, HeroTitle } from '~/components/HomeHero';
import { SampleSite } from '~/components/HomeShowcase';
import { Mosaic } from '~/components/HomeMosaic';
import { Story } from '~/components/HomeStory';
import { TileLink } from '~/components/Links';
import { AVAILABLE } from '~/lib/available';
import { href, useLang } from '~/lib/lang';
import { motionIds, useLinkProps } from '~/lib/link';
import { API_SECTION, NAV, tint } from '~/lib/nav';

const INSTALL = 'npm install @slurp-ui/react';

const TEXT = {
  it: {
    eyebrow: 'Design system React open source',
    lead: (components: number) =>
      `Slurp UI è una libreria di ${components} componenti React accessibili, in chiaro e in scuro. Le sezioni si fondono in una briciola e tutta la navigazione vive in un unico Dock.`,
    start: 'Inizia',
    explore: 'Esplora i componenti',
    pause: 'Pausa',
    play: 'Riprendi',
    sampleTitle: 'Techspace, un sito vero fatto solo di Slurp',
    sampleLead:
      'Una guida alla scelta di prodotti tech: scegli una tipologia, confronta, apri un prodotto e scopri il parere e dove trovarlo. Cambia la finitura e l’interfaccia ne prende il colore.',
    explore2: 'Scegli da dove partire',
  },
  en: {
    eyebrow: 'Open source React design system',
    lead: (components: number) =>
      `Slurp UI is a library of ${components} accessible React components, in light and dark. Sections merge into a crumb and all the navigation lives in one Dock.`,
    start: 'Get started',
    explore: 'Explore the components',
    pause: 'Pause',
    play: 'Play',
    sampleTitle: 'Techspace, a real site made only of Slurp',
    sampleLead:
      'A guide to choosing tech products: pick a type, compare, open a product and read the verdict and where to find it. Change the finish and the interface takes its colour.',
    explore2: 'Choose where to start',
  },
} satisfies Record<Lang, Record<string, string | string[] | ((n: number) => string | string[])>>;

/** The argument of the page: what you get (outcomes, from what the repository checks), how to start, the last invitation. */
const ARGUMENT = {
  it: {
    eyebrows: {
      benefits: 'Perché Slurp',
      steps: 'Per iniziare',
      explore: 'Documentazione',
    },
    benefitsLead: 'Ciò che ottieni senza lavoro in più, verificato dai test.',
    benefits: [
      [
        'Si usano da tastiera e da lettore di schermo',
        'Ogni componente ha nomi e ruoli corretti e un test automatico di accessibilità: non devi aggiungere nulla.',
      ],
      [
        'Un tema da pochi valori',
        'Accento, caratteri e raggio in createTheme: i token si generano da soli, in chiaro e in scuro.',
      ],
      [
        'Poco codice da scaricare',
        'Pulsante e provider pesano meno di 8 kB compressi, l’intera libreria meno di 50 kB.',
      ],
      [
        'Italiano e inglese, e i tuoi testi',
        'I componenti parlano due lingue; per altre passi i tuoi testi con una sola proprietà del provider.',
      ],
    ],
    tagline:
      'Un solo posto per navigare, controlli che restano accessibili e un tema che segue il tuo colore.',
    stepsTitle: 'Inizia in tre passi',
    stepsLead: 'Dall’installazione al primo componente in pochi minuti.',
    exploreLead:
      'Gratuita, licenza MIT, senza registrazione. Apri una sezione e guardala fondersi nel Dock.',
    steps: [
      ['Installa il pacchetto', 'npm install @slurp-ui/react', 'bash'],
      [
        'Importa lo stile e avvolgi l’app',
        'import \'@slurp-ui/react/styles.css\';\n\n<SlurpProvider labels="it">\n  <Ground />\n  <App />\n</SlurpProvider>',
        'tsx',
      ],
      [
        'Usa un componente',
        "import { Button } from '@slurp-ui/react';\n\n<Button>Salva</Button>",
        'tsx',
      ],
    ],
    ctaTitle: 'Prova Slurp UI nel tuo progetto',
    ctaLead: 'Gratuita e con licenza MIT: la installi e la provi senza registrarti.',
  },
  en: {
    eyebrows: {
      benefits: 'Why Slurp',
      steps: 'Getting started',
      explore: 'Documentation',
    },
    benefitsLead: 'What you get with no extra work, checked by the tests.',
    benefits: [
      [
        'Works with the keyboard and screen readers',
        'Every component has correct names and roles and an automated accessibility test: you add nothing.',
      ],
      [
        'A theme from a few values',
        'Accent, typefaces and radius in createTheme: the tokens generate themselves, in light and dark.',
      ],
      [
        'Little code to download',
        'Button and the provider weigh under 8 kB compressed, the whole library under 50 kB.',
      ],
      [
        'Italian and English, and your own texts',
        'Components speak two languages; for others you pass your texts with one provider property.',
      ],
    ],
    tagline:
      'One place to navigate, controls that stay accessible and a theme that follows your colour.',
    stepsTitle: 'Start in three steps',
    stepsLead: 'From installing to your first component in a few minutes.',
    exploreLead: 'Free, MIT licensed, no sign-up. Open a section and watch it merge into the Dock.',
    steps: [
      ['Install the package', 'npm install @slurp-ui/react', 'bash'],
      [
        'Import the style and wrap the app',
        'import \'@slurp-ui/react/styles.css\';\n\n<SlurpProvider labels="en">\n  <Ground />\n  <App />\n</SlurpProvider>',
        'tsx',
      ],
      [
        'Use a component',
        "import { Button } from '@slurp-ui/react';\n\n<Button>Save</Button>",
        'tsx',
      ],
    ],
    ctaTitle: 'Try Slurp UI in your project',
    ctaLead: 'Free and MIT licensed: install it and try it without signing up.',
  },
} as const;

/**
 * The head every section of the home shares (tailwindcss.com's): a small label, the title and a line under it, then the
 * content across the full width.
 */
function SectionHead({
  id,
  eyebrow,
  title,
  lead,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <Rise data-effect="curtain" className="site-section-head">
      <Flow gap={2}>
        <p className="site-eyebrow">{eyebrow}</p>
        <Text font="title-xl" as="h2" id={id}>
          {title}
        </Text>
        <Text font="body-l" muted>
          {lead}
        </Text>
      </Flow>
    </Rise>
  );
}

/**
 * The home: a coloured opening with the sentence of the library and, in it, a real site to use; some of its
 * components in a mosaic; how things turn into each other, told by scrolling; what you get; how to start; the questions; the
 * sections of the documentation as an entry grid; the last invitation.
 */
export default function Landing() {
  const { lang, copy } = useLang();
  const t = TEXT[lang];
  const arg = ARGUMENT[lang];
  const intro = useRef<HTMLDivElement>(null);
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  /** One switch for what moves by itself in the opening; null follows the system. */
  const [paused, setPaused] = useState<boolean | null>(null);
  const playing = !(paused ?? reduced);
  const start = useLinkProps(href(lang, 'getting-started/installation'));
  const explore = useLinkProps(href(lang, 'components'));
  // Back from a section: its crumb bursts into the tiles (its own tile first); the rest fades in.
  useSlurpEnter({ group: motionIds.tiles }, { content: intro });

  const sections = NAV.map((s) => ({
    ...s,
    count: s.groups.reduce(
      (n, g) => n + g.pages.filter((p) => AVAILABLE.has(`${lang}/${p.slug}`)).length,
      0,
    ),
  })).filter((s) => s.count > 0);
  const modules = new Set(apiIndex.map((c) => c.module)).size;
  const open = (id: string) => ({
    from: { group: motionIds.tiles },
    lead: motionIds.tile(id),
    to: motionIds.sectionCrumb(id),
  });

  return (
    <div className="site-landing">
      <title>{`Slurp UI · ${copy.tagline}`}</title>
      <div ref={intro}>
        <Band className="site-opening site-bleed">
          <p className="site-hero-eyebrow">{t.eyebrow}</p>
          <HeroTitle playing={playing} />
          <p className="site-hero-lead">{t.lead(modules)}</p>
          <Flow direction="row" gap={3} wrap className="site-hero-actions">
            <Button size="lg" tone="neutral" {...start} endIcon={<ChevronRightIcon />}>
              {t.start}
            </Button>
            <Button size="lg" tone="neutral" appearance="plain" {...explore}>
              {t.explore}
            </Button>
            <Button
              size="lg"
              tone="neutral"
              appearance="plain"
              icon={playing ? <PauseIcon /> : <PlayIcon />}
              onClick={() => setPaused(playing)}
            >
              {playing ? t.pause : t.play}
            </Button>
          </Flow>
        </Band>

        <section className="site-live" aria-labelledby="sample-title">
          <div className="site-live-head">
            <Text font="title-l" as="h2" id="sample-title">
              {t.sampleTitle}
            </Text>
            <Text muted>{t.sampleLead}</Text>
          </div>
          <SampleSite playing={playing} />
        </section>

        <section className="site-section" aria-labelledby="mosaic-title">
          <Mosaic count={modules} />
        </section>

        <section className="site-section" aria-labelledby="story-title">
          <Story />
        </section>

        <section className="site-section" aria-labelledby="benefits-title">
          <Flow gap={2} className="site-section-head site-tagline-head">
            <p className="site-eyebrow">{arg.eyebrows.benefits}</p>
            <Reveal as="h2" id="benefits-title">
              {arg.tagline}
            </Reveal>
            <Text font="body-l" muted>
              {arg.benefitsLead}
            </Text>
          </Flow>
          <Features items={arg.benefits} />
        </section>

        <AccentScope
          as="section"
          color="hue-violet"
          data-theme="dark"
          className="site-section site-dark site-bleed"
          aria-labelledby="steps-title"
        >
          <SectionHead
            id="steps-title"
            eyebrow={arg.eyebrows.steps}
            title={arg.stepsTitle}
            lead={arg.stepsLead}
          />
          <ol className="site-how">
            {arg.steps.map(([title, code, language], i) => (
              <Rise as="li" key={title} delay={i * 80} className="site-how-step">
                <span className="site-how-number" aria-hidden="true">
                  {i + 1}
                </span>
                <Text font="title-s" as="h3">
                  {title}
                </Text>
                <Code code={code} language={language} />
              </Rise>
            ))}
          </ol>
        </AccentScope>

        <section className="site-section" aria-labelledby="faq-title">
          <Faq />
        </section>
      </div>
      <section className="site-section" aria-labelledby="explore-title">
        <SectionHead
          id="explore-title"
          eyebrow={arg.eyebrows.explore}
          title={t.explore2}
          lead={arg.exploreLead}
        />
        <AnimationGroup id={motionIds.tiles}>
          <Bento>
            {sections.map((s) => (
              <TileLink
                key={s.id}
                to={href(lang, s.id)}
                title={s.title[lang]}
                subtitle={s.subtitle[lang]}
                badge={copy.pages(s.count)}
                color={tint(s.hue)}
                weight={s.count}
                animationId={motionIds.tile(s.id)}
                slurp={open(s.id)}
              />
            ))}
            <TileLink
              to={href(lang, API_SECTION.id)}
              title={API_SECTION.title[lang]}
              subtitle={API_SECTION.subtitle[lang]}
              badge={copy.pages(modules)}
              color={tint(API_SECTION.hue)}
              weight={modules}
              animationId={motionIds.tile(API_SECTION.id)}
              slurp={open(API_SECTION.id)}
            />
          </Bento>
        </AnimationGroup>
      </section>
      <Band className="site-closing">
        <h2 className="site-closing-title">{arg.ctaTitle}</h2>
        <p className="site-hero-lead">{arg.ctaLead}</p>
        <Code className="site-install" code={INSTALL} language="bash" />
        <Flow direction="row" gap={3} wrap className="site-hero-actions">
          <Button size="lg" tone="neutral" {...start} endIcon={<ChevronRightIcon />}>
            {t.start}
          </Button>
          <Button size="lg" tone="neutral" appearance="plain" {...explore}>
            {t.explore}
          </Button>
        </Flow>
      </Band>
    </div>
  );
}
