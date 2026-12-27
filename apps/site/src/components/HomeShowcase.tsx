import {
  AccentScope,
  AnimationGroup,
  Bento,
  Card,
  Dock,
  Fact,
  Flow,
  List,
  ListRow,
  Score,
  Segmented,
  Stage,
  SwatchGroup,
  Tabs,
  Text,
  Tile,
  useMediaQuery,
  useSlurp,
} from '@slurp-ui/react';
import type { SlurpAnimation } from '@slurp-ui/react/motion';
import { hue } from '@slurp-ui/react/tokens';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { flushSync } from 'react-dom';

import type { Lang } from '../../site.config';
import { DeviceArt, type Kind } from '~/components/DeviceArt';
import { useOnScreen } from '~/components/HomeHero';
import { useLang } from '~/lib/lang';

/**
 * The sample site is Techspace, a guide to choosing tech products: you pick a type, compare what it offers and open one
 * to read the verdict and where to find it. The structure and the flow are the project's own; the products, brands and
 * stores are invented (no real brands, no prices) and every piece is a real component.
 */

type Variant = [name: string, hex: string];
type Store = [name: string, shipping: string, availability: string, available: boolean];
type Product = {
  id: string;
  kind: Kind;
  brand: string;
  name: string;
  tagline: string;
  variants: Variant[];
  specs: [string, string][];
  score: number;
  verdict: string;
  pros: string[];
  cons: string[];
  stores: Store[];
};

const TONES: Record<Kind, keyof typeof hue> = {
  smartphone: 'orange',
  computer: 'blue',
  monitor: 'teal',
  tablet: 'violet',
  audio: 'pink',
  wearable: 'sky',
};

const COPY = {
  it: {
    screens: 'Schermate del sito di esempio',
    navigation: 'Navigazione del sito di esempio',
    tabs: ['Tipologie', 'Elenco', 'Dettaglio'],
    searchAll: 'Cerca prodotti, marche, caratteristiche…',
    searchIn: (label: string) => `Cerca in ${label}…`,
    items: (n: number) => (n === 1 ? '1 prodotto' : `${n} prodotti`),
    sort: 'Ordina per',
    byScore: 'Valutazione',
    byName: 'Nome',
    score: 'Valutazione',
    finish: 'Finitura',
    opinion: 'Il parere',
    pros: 'A favore',
    cons: 'Da considerare',
    where: 'Dove te lo consiglio',
    categories: [
      ['smartphone', 'Smartphone', 'Top di gamma e pieghevoli'],
      ['computer', 'Computer', 'Portatili leggeri e potenti'],
      ['monitor', 'Monitor', 'OLED e curvi per gioco e lavoro'],
      ['tablet', 'Tablet', 'Per studio, disegno e relax'],
      ['audio', 'Audio', 'Cuffie con cancellazione del rumore'],
      ['wearable', 'Wearable', 'Smartwatch e fascette'],
    ] as [Kind, string, string][],
    products: [
      {
        id: 'zelto-one',
        kind: 'smartphone',
        brand: 'Zelto',
        name: 'Zelto One',
        tagline: 'Fotocamera luminosa, batteria da due giorni',
        variants: [
          ['Arancio', '#E8762D'],
          ['Grafite', '#4A4F5C'],
        ],
        specs: [
          ['Schermo', '6,3"'],
          ['Batteria', '5000 mAh'],
          ['Memoria', '256 GB'],
        ],
        score: 9.1,
        verdict: 'Il più equilibrato della categoria.',
        pros: ['Foto nitide anche di sera', 'Batteria che dura due giorni'],
        cons: ['Il caricatore non è incluso'],
        stores: [
          ['Negozio online', 'Spedizione in 2 giorni', 'Disponibile', true],
          ['Negozio di quartiere', 'Ritiro in giornata', 'Ultimi pezzi', false],
        ],
      },
      {
        id: 'zelto-fold',
        kind: 'smartphone',
        brand: 'Zelto',
        name: 'Zelto Fold',
        tagline: 'Si apre come un piccolo tablet',
        variants: [
          ['Verde', '#3F8F73'],
          ['Notte', '#2C3350'],
        ],
        specs: [
          ['Schermo', '7,6" interno'],
          ['Batteria', '4400 mAh'],
          ['Memoria', '512 GB'],
        ],
        score: 8.6,
        verdict: 'Per chi vuole uno schermo grande in tasca.',
        pros: ['Schermo interno ampio', 'Cerniera robusta'],
        cons: ['Più spesso da chiuso'],
        stores: [['Negozio online', 'Spedizione in 3 giorni', 'Su ordinazione', false]],
      },
      {
        id: 'kivra-air',
        kind: 'computer',
        brand: 'Kivra',
        name: 'Kivra Air',
        tagline: 'Portatile sottile per studio e viaggio',
        variants: [
          ['Azzurro', '#A7C3D9'],
          ['Argento', '#C9CDD4'],
        ],
        specs: [
          ['Schermo', '13,6"'],
          ['Peso', '1,2 kg'],
          ['Autonomia', '18 ore'],
        ],
        score: 9.0,
        verdict: 'Leggero, silenzioso e abbastanza veloce.',
        pros: ['Peso minimo', 'Nessuna ventola'],
        cons: ['Solo due porte'],
        stores: [
          ['Negozio online', 'Spedizione in 2 giorni', 'Disponibile', true],
          ['Negozio di quartiere', 'Ritiro in giornata', 'Disponibile', true],
        ],
      },
      {
        id: 'kivra-pro',
        kind: 'computer',
        brand: 'Kivra',
        name: 'Kivra Pro',
        tagline: 'Potenza per montaggio e sviluppo',
        variants: [
          ['Grafite', '#4A4F5C'],
          ['Azzurro', '#7FA3C4'],
        ],
        specs: [
          ['Schermo', '16"'],
          ['Peso', '2,1 kg'],
          ['Autonomia', '14 ore'],
        ],
        score: 8.8,
        verdict: 'Per chi lavora con file pesanti.',
        pros: ['Schermo molto luminoso', 'Tastiera comoda'],
        cons: ['Ingombrante in borsa'],
        stores: [['Negozio online', 'Spedizione in 2 giorni', 'Disponibile', true]],
      },
      {
        id: 'mondra-wide',
        kind: 'monitor',
        brand: 'Mondra',
        name: 'Mondra Wide',
        tagline: 'Curvo, ideale per lavorare',
        variants: [['Nero', '#2E3340']],
        specs: [
          ['Diagonale', '34"'],
          ['Risoluzione', '3440 × 1440'],
          ['Frequenza', '100 Hz'],
        ],
        score: 8.7,
        verdict: 'Due finestre affiancate senza sforzo.',
        pros: ['Spazio per più finestre', 'Colori fedeli'],
        cons: ['Poco adatto ai giochi veloci'],
        stores: [['Negozio online', 'Spedizione in 4 giorni', 'Disponibile', true]],
      },
      {
        id: 'mondra-oled',
        kind: 'monitor',
        brand: 'Mondra',
        name: 'Mondra OLED',
        tagline: 'Neri profondi per giocare',
        variants: [['Nero', '#2E3340']],
        specs: [
          ['Diagonale', '27"'],
          ['Risoluzione', '2560 × 1440'],
          ['Frequenza', '240 Hz'],
        ],
        score: 9.2,
        verdict: 'Il più reattivo che abbiamo provato.',
        pros: ['Contrasto altissimo', 'Risposta immediata'],
        cons: ['Luminosità più bassa a pieno schermo'],
        stores: [['Negozio online', 'Spedizione in 4 giorni', 'Ultimi pezzi', false]],
      },
      {
        id: 'teliq-tab',
        kind: 'tablet',
        brand: 'Teliq',
        name: 'Teliq Tab',
        tagline: 'Per leggere e prendere appunti',
        variants: [
          ['Lilla', '#9A86F0'],
          ['Grigio', '#B7BAC3'],
        ],
        specs: [
          ['Schermo', '11"'],
          ['Peso', '460 g'],
          ['Memoria', '128 GB'],
        ],
        score: 8.9,
        verdict: 'Il compagno giusto per studiare.',
        pros: ['Leggero da tenere in mano', 'Penna precisa'],
        cons: ['La tastiera si compra a parte'],
        stores: [['Negozio online', 'Spedizione in 2 giorni', 'Disponibile', true]],
      },
      {
        id: 'teliq-studio',
        kind: 'tablet',
        brand: 'Teliq',
        name: 'Teliq Studio',
        tagline: 'Per disegnare con la penna',
        variants: [
          ['Grafite', '#4A4F5C'],
          ['Lilla', '#9A86F0'],
        ],
        specs: [
          ['Schermo', '13"'],
          ['Peso', '580 g'],
          ['Memoria', '256 GB'],
        ],
        score: 9.0,
        verdict: 'Superficie piacevole, ritardo quasi nullo.',
        pros: ['Superficie opaca al tatto', 'Penna senza ritardo'],
        cons: ['Più pesante del modello base'],
        stores: [['Negozio di quartiere', 'Ritiro in giornata', 'Disponibile', true]],
      },
      {
        id: 'nuvio-quiet',
        kind: 'audio',
        brand: 'Nuvio',
        name: 'Nuvio Quiet',
        tagline: 'Cuffie con cancellazione del rumore',
        variants: [
          ['Rosa', '#E0489E'],
          ['Nero', '#2E3340'],
        ],
        specs: [
          ['Autonomia', '30 ore'],
          ['Peso', '250 g'],
          ['Cancellazione', 'Adattiva'],
        ],
        score: 9.1,
        verdict: 'Silenzio vero anche in treno.',
        pros: ['Cancellazione efficace', 'Comode per ore'],
        cons: ['Non si piegano'],
        stores: [
          ['Negozio online', 'Spedizione in 2 giorni', 'Disponibile', true],
          ['Negozio di quartiere', 'Ritiro in giornata', 'Ultimi pezzi', false],
        ],
      },
      {
        id: 'nuvio-go',
        kind: 'audio',
        brand: 'Nuvio',
        name: 'Nuvio Go',
        tagline: 'Auricolari per ogni giorno',
        variants: [
          ['Bianco', '#E9E9EE'],
          ['Rosa', '#E0489E'],
        ],
        specs: [
          ['Autonomia', '8 ore'],
          ['Custodia', '+24 ore'],
          ['Resistenza', 'Agli schizzi'],
        ],
        score: 8.4,
        verdict: 'Pratici, leggeri, senza pretese.',
        pros: ['Entrano in tasca', 'Connessione stabile'],
        cons: ['Cancellazione del rumore base'],
        stores: [['Negozio online', 'Spedizione in 2 giorni', 'Disponibile', true]],
      },
      {
        id: 'plexo-watch',
        kind: 'wearable',
        brand: 'Plexo',
        name: 'Plexo Watch',
        tagline: 'Allenamento e sonno',
        variants: [
          ['Azzurro', '#4FA8E8'],
          ['Grafite', '#4A4F5C'],
        ],
        specs: [
          ['Schermo', '1,9"'],
          ['Autonomia', '2 giorni'],
          ['Sensori', 'Cuore e sonno'],
        ],
        score: 8.8,
        verdict: 'Una buona guida per chi inizia a correre.',
        pros: ['Schermo leggibile al sole', 'Misura bene il sonno'],
        cons: ['Si scarica in due giorni'],
        stores: [['Negozio online', 'Spedizione in 2 giorni', 'Disponibile', true]],
      },
      {
        id: 'plexo-band',
        kind: 'wearable',
        brand: 'Plexo',
        name: 'Plexo Band',
        tagline: 'Leggera, dieci giorni di batteria',
        variants: [
          ['Verde', '#3F8F73'],
          ['Nera', '#2E3340'],
        ],
        specs: [
          ['Schermo', '1,4"'],
          ['Autonomia', '10 giorni'],
          ['Peso', '24 g'],
        ],
        score: 8.2,
        verdict: 'Si dimentica al polso, e dura.',
        pros: ['Batteria lunghissima', 'Quasi non si sente'],
        cons: ['Schermo piccolo'],
        stores: [['Negozio di quartiere', 'Ritiro in giornata', 'Disponibile', true]],
      },
    ] as Product[],
  },
  en: {
    screens: 'Screens of the sample site',
    navigation: 'Navigation of the sample site',
    tabs: ['Types', 'List', 'Detail'],
    searchAll: 'Search products, brands, features…',
    searchIn: (label: string) => `Search in ${label}…`,
    items: (n: number) => (n === 1 ? '1 product' : `${n} products`),
    sort: 'Sort by',
    byScore: 'Rating',
    byName: 'Name',
    score: 'Rating',
    finish: 'Finish',
    opinion: 'The verdict',
    pros: 'In its favour',
    cons: 'To consider',
    where: 'Where I recommend it',
    categories: [
      ['smartphone', 'Phones', 'Flagships and foldables'],
      ['computer', 'Computers', 'Light and powerful laptops'],
      ['monitor', 'Monitors', 'OLED and curved, for play and work'],
      ['tablet', 'Tablets', 'For study, drawing and rest'],
      ['audio', 'Audio', 'Noise-cancelling headphones'],
      ['wearable', 'Wearables', 'Smartwatches and bands'],
    ] as [Kind, string, string][],
    products: [
      {
        id: 'zelto-one',
        kind: 'smartphone',
        brand: 'Zelto',
        name: 'Zelto One',
        tagline: 'Bright camera, two-day battery',
        variants: [
          ['Orange', '#E8762D'],
          ['Graphite', '#4A4F5C'],
        ],
        specs: [
          ['Screen', '6.3"'],
          ['Battery', '5000 mAh'],
          ['Storage', '256 GB'],
        ],
        score: 9.1,
        verdict: 'The most balanced of its kind.',
        pros: ['Sharp photos after dark', 'A battery that lasts two days'],
        cons: ['The charger is not included'],
        stores: [
          ['Online shop', 'Delivery in 2 days', 'Available', true],
          ['Local shop', 'Same-day pickup', 'Last pieces', false],
        ],
      },
      {
        id: 'zelto-fold',
        kind: 'smartphone',
        brand: 'Zelto',
        name: 'Zelto Fold',
        tagline: 'Opens like a small tablet',
        variants: [
          ['Green', '#3F8F73'],
          ['Night', '#2C3350'],
        ],
        specs: [
          ['Screen', '7.6" inside'],
          ['Battery', '4400 mAh'],
          ['Storage', '512 GB'],
        ],
        score: 8.6,
        verdict: 'For a big screen in your pocket.',
        pros: ['Wide inner screen', 'Sturdy hinge'],
        cons: ['Thicker when closed'],
        stores: [['Online shop', 'Delivery in 3 days', 'Made to order', false]],
      },
      {
        id: 'kivra-air',
        kind: 'computer',
        brand: 'Kivra',
        name: 'Kivra Air',
        tagline: 'Thin laptop for study and travel',
        variants: [
          ['Sky', '#A7C3D9'],
          ['Silver', '#C9CDD4'],
        ],
        specs: [
          ['Screen', '13.6"'],
          ['Weight', '1.2 kg'],
          ['Battery life', '18 hours'],
        ],
        score: 9.0,
        verdict: 'Light, silent and fast enough.',
        pros: ['Minimal weight', 'No fan'],
        cons: ['Only two ports'],
        stores: [
          ['Online shop', 'Delivery in 2 days', 'Available', true],
          ['Local shop', 'Same-day pickup', 'Available', true],
        ],
      },
      {
        id: 'kivra-pro',
        kind: 'computer',
        brand: 'Kivra',
        name: 'Kivra Pro',
        tagline: 'Power for editing and development',
        variants: [
          ['Graphite', '#4A4F5C'],
          ['Sky', '#7FA3C4'],
        ],
        specs: [
          ['Screen', '16"'],
          ['Weight', '2.1 kg'],
          ['Battery life', '14 hours'],
        ],
        score: 8.8,
        verdict: 'For people who work with heavy files.',
        pros: ['Very bright screen', 'Comfortable keyboard'],
        cons: ['Bulky in a bag'],
        stores: [['Online shop', 'Delivery in 2 days', 'Available', true]],
      },
      {
        id: 'mondra-wide',
        kind: 'monitor',
        brand: 'Mondra',
        name: 'Mondra Wide',
        tagline: 'Curved, ideal for work',
        variants: [['Black', '#2E3340']],
        specs: [
          ['Diagonal', '34"'],
          ['Resolution', '3440 × 1440'],
          ['Refresh rate', '100 Hz'],
        ],
        score: 8.7,
        verdict: 'Two windows side by side, effortlessly.',
        pros: ['Room for several windows', 'Faithful colours'],
        cons: ['Not ideal for fast games'],
        stores: [['Online shop', 'Delivery in 4 days', 'Available', true]],
      },
      {
        id: 'mondra-oled',
        kind: 'monitor',
        brand: 'Mondra',
        name: 'Mondra OLED',
        tagline: 'Deep blacks for gaming',
        variants: [['Black', '#2E3340']],
        specs: [
          ['Diagonal', '27"'],
          ['Resolution', '2560 × 1440'],
          ['Refresh rate', '240 Hz'],
        ],
        score: 9.2,
        verdict: 'The most responsive we have tried.',
        pros: ['Very high contrast', 'Instant response'],
        cons: ['Lower brightness at full screen'],
        stores: [['Online shop', 'Delivery in 4 days', 'Last pieces', false]],
      },
      {
        id: 'teliq-tab',
        kind: 'tablet',
        brand: 'Teliq',
        name: 'Teliq Tab',
        tagline: 'For reading and taking notes',
        variants: [
          ['Lilac', '#9A86F0'],
          ['Grey', '#B7BAC3'],
        ],
        specs: [
          ['Screen', '11"'],
          ['Weight', '460 g'],
          ['Storage', '128 GB'],
        ],
        score: 8.9,
        verdict: 'The right companion for studying.',
        pros: ['Light to hold', 'Precise pen'],
        cons: ['The keyboard is sold apart'],
        stores: [['Online shop', 'Delivery in 2 days', 'Available', true]],
      },
      {
        id: 'teliq-studio',
        kind: 'tablet',
        brand: 'Teliq',
        name: 'Teliq Studio',
        tagline: 'For drawing with the pen',
        variants: [
          ['Graphite', '#4A4F5C'],
          ['Lilac', '#9A86F0'],
        ],
        specs: [
          ['Screen', '13"'],
          ['Weight', '580 g'],
          ['Storage', '256 GB'],
        ],
        score: 9.0,
        verdict: 'A pleasant surface, almost no lag.',
        pros: ['Matte feel under the pen', 'No pen lag'],
        cons: ['Heavier than the base model'],
        stores: [['Local shop', 'Same-day pickup', 'Available', true]],
      },
      {
        id: 'nuvio-quiet',
        kind: 'audio',
        brand: 'Nuvio',
        name: 'Nuvio Quiet',
        tagline: 'Noise-cancelling headphones',
        variants: [
          ['Pink', '#E0489E'],
          ['Black', '#2E3340'],
        ],
        specs: [
          ['Battery life', '30 hours'],
          ['Weight', '250 g'],
          ['Cancelling', 'Adaptive'],
        ],
        score: 9.1,
        verdict: 'Real silence, even on the train.',
        pros: ['Effective cancelling', 'Comfortable for hours'],
        cons: ['They do not fold'],
        stores: [
          ['Online shop', 'Delivery in 2 days', 'Available', true],
          ['Local shop', 'Same-day pickup', 'Last pieces', false],
        ],
      },
      {
        id: 'nuvio-go',
        kind: 'audio',
        brand: 'Nuvio',
        name: 'Nuvio Go',
        tagline: 'Earbuds for every day',
        variants: [
          ['White', '#E9E9EE'],
          ['Pink', '#E0489E'],
        ],
        specs: [
          ['Battery life', '8 hours'],
          ['Case', '+24 hours'],
          ['Resistance', 'Splash-proof'],
        ],
        score: 8.4,
        verdict: 'Practical, light, no frills.',
        pros: ['Fit in a pocket', 'Stable connection'],
        cons: ['Basic noise cancelling'],
        stores: [['Online shop', 'Delivery in 2 days', 'Available', true]],
      },
      {
        id: 'plexo-watch',
        kind: 'wearable',
        brand: 'Plexo',
        name: 'Plexo Watch',
        tagline: 'Workouts and sleep',
        variants: [
          ['Sky blue', '#4FA8E8'],
          ['Graphite', '#4A4F5C'],
        ],
        specs: [
          ['Screen', '1.9"'],
          ['Battery life', '2 days'],
          ['Sensors', 'Heart and sleep'],
        ],
        score: 8.8,
        verdict: 'A good guide for new runners.',
        pros: ['Readable in sunlight', 'Tracks sleep well'],
        cons: ['Needs charging every two days'],
        stores: [['Online shop', 'Delivery in 2 days', 'Available', true]],
      },
      {
        id: 'plexo-band',
        kind: 'wearable',
        brand: 'Plexo',
        name: 'Plexo Band',
        tagline: 'Light, ten-day battery',
        variants: [
          ['Green', '#3F8F73'],
          ['Black', '#2E3340'],
        ],
        specs: [
          ['Screen', '1.4"'],
          ['Battery life', '10 days'],
          ['Weight', '24 g'],
        ],
        score: 8.2,
        verdict: 'You forget it is there, and it lasts.',
        pros: ['Very long battery', 'Barely noticeable'],
        cons: ['Small screen'],
        stores: [['Local shop', 'Same-day pickup', 'Available', true]],
      },
    ] as Product[],
  },
} satisfies Record<Lang, unknown>;

type Copy = (typeof COPY)[Lang];
type Screen = 'types' | 'list' | 'detail';

function Types({ t, open }: { t: Copy; open: (kind: Kind) => void }) {
  return (
    <AnimationGroup id="sample-types">
      <Bento layout="manual">
        {t.categories.map(([kind, label, tagline]) => {
          const count = t.products.filter((p) => p.kind === kind).length;
          return (
            <Tile
              key={kind}
              title={label}
              subtitle={tagline}
              badge={t.items(count)}
              color={hue[TONES[kind]]}
              animationId={`sample-type-${kind}`}
              style={{ '--slurp-bento-cols': 4 } as CSSProperties}
              onClick={() => open(kind)}
            >
              <DeviceArt kind={kind} color={hue[TONES[kind]]} />
            </Tile>
          );
        })}
      </Bento>
    </AnimationGroup>
  );
}

function ProductList({ t, kind, open }: { t: Copy; kind: Kind; open: (id: string) => void }) {
  const [order, setOrder] = useState<'score' | 'name'>('score');
  const label = t.categories.find(([k]) => k === kind)?.[1] ?? '';
  const products = t.products
    .filter((p) => p.kind === kind)
    .sort((a, b) => (order === 'score' ? b.score - a.score : a.name.localeCompare(b.name)));
  return (
    <div className="site-sample">
      <Flow direction="row" gap={4} align="center" wrap>
        <Text font="title-l" as="h3" tabIndex={-1}>
          {label}
        </Text>
        <Segmented
          label={t.sort}
          value={order}
          onValueChange={(v) => setOrder(v as 'score' | 'name')}
          options={[
            { value: 'score', label: t.byScore },
            { value: 'name', label: t.byName },
          ]}
        />
      </Flow>
      <AnimationGroup id="sample-products">
        <div className="site-pieces">
          {products.map((p) => {
            const color = p.variants[0]?.[1] ?? hue[TONES[kind]];
            return (
              <Card
                key={p.id}
                className="site-piece-card"
                title={p.name}
                description={p.tagline}
                valuePrefix={t.score}
                value={p.score.toFixed(1)}
                color={color}
                animationId={`sample-product-${p.id}`}
                media={<DeviceArt kind={p.kind} color={color} />}
                onClick={() => open(p.id)}
              />
            );
          })}
        </div>
      </AnimationGroup>
    </div>
  );
}

function Detail({
  t,
  product,
  variant,
  setVariant,
}: {
  t: Copy;
  product: Product;
  variant: number;
  setVariant: (i: number) => void;
}) {
  const color = product.variants[variant]?.[1] ?? product.variants[0]?.[1] ?? '#7C5CFF';
  return (
    <div className="site-sample">
      <div className="site-sample-detail">
        <Flow gap={4}>
          <Stage color={color}>
            <DeviceArt kind={product.kind} color={color} className="site-stage-art" />
          </Stage>
          {product.variants.length > 1 && (
            <SwatchGroup
              label={t.finish}
              value={String(variant)}
              onValueChange={(v) => setVariant(Number(v))}
              options={product.variants.map(([name, hex], i) => ({
                value: String(i),
                color: hex,
                label: name,
              }))}
            />
          )}
        </Flow>
        <Flow gap={5}>
          <Flow gap={1}>
            <Text font="eyebrow" muted>
              {product.brand}
            </Text>
            <Text font="title-xl" as="h3" tabIndex={-1}>
              {product.name}
            </Text>
            <Text muted>{product.tagline}</Text>
          </Flow>
          <Flow direction="row" gap={2} wrap>
            {product.specs.map(([l, v]) => (
              <Fact key={l} label={l} value={v} />
            ))}
          </Flow>
          <Flow gap={2}>
            <Text font="title-s" as="h4">
              {t.opinion}
            </Text>
            <Flow direction="row" gap={4} align="center" wrap>
              <Score score={product.score} size={72} label={t.score} />
              <Text>{product.verdict}</Text>
            </Flow>
            <Text font="body-s" muted>
              {t.pros}: {product.pros.join(' · ')}
            </Text>
            <Text font="body-s" muted>
              {t.cons}: {product.cons.join(' · ')}
            </Text>
          </Flow>
          <Flow gap={2}>
            <Text font="title-s" as="h4">
              {t.where}
            </Text>
            <List>
              {product.stores.map(([name, shipping, availability, available]) => (
                <ListRow
                  key={name}
                  title={name}
                  meta={shipping}
                  tag={available ? availability : undefined}
                  value={available ? undefined : availability}
                />
              ))}
            </List>
          </Flow>
        </Flow>
      </div>
    </div>
  );
}

/** Where you are: nothing chosen, a type, or a type and one of its products. */
type Place = { kind?: Kind; product?: string };

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * The sample site: three connected screens (types, list, detail) you can walk through, with the library's transition:
 * the choices merge into the crumb of what you picked and come back out of it. The accent is the colour of what you are
 * looking at — the type, then the finish of the product — as in the project itself. The tabs are the accessible way to
 * jump between the screens. With `playing` it opens a section and comes back once, unless someone gets there first.
 */
export function SampleSite({ playing = false }: { playing?: boolean }) {
  const { lang } = useLang();
  const t = COPY[lang];
  const { collapse, expand } = useSlurp();
  /** What the Dock shows: it leads the view while the choices merge into its new crumb. */
  const [path, setPath] = useState<Place>({});
  /** What the screen shows. */
  const [view, setView] = useState<Place>({});
  const [last, setLast] = useState<Required<Place>>({ kind: 'smartphone', product: 'zelto-one' });
  const [variant, setVariant] = useState(0);
  const run = useRef<SlurpAnimation | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [touched, setTouched] = useState(false);
  const visible = useOnScreen(panel, 0.3);

  const kindLabel = t.categories.find(([k]) => k === path.kind)?.[1] ?? '';
  const product = t.products.find((p) => p.id === last.product);
  const productCrumb = t.products.find((p) => p.id === path.product);

  /** Resolves to true when the transition played to its end and is still the current one. */
  const play = async (animation: SlurpAnimation) => {
    run.current = animation;
    const result = await animation.finished;
    if (run.current !== animation) return null;
    run.current = null;
    return result;
  };

  /** After a step made by hand: the focus follows to the title of the screen, and on phones its top comes into view. */
  const arrive = () => {
    const el = panel.current;
    if (!el) return;
    const focus = document.activeElement;
    if (focus === document.body || el.contains(focus))
      (el.querySelector<HTMLElement>('h3[tabindex]') ?? el).focus({ preventScroll: true });
    if (el.getBoundingClientRect().top < 0 && matchMedia('(max-width: 860px)').matches)
      el.scrollIntoView({ block: 'start' });
  };

  const enter = async (to: Place, group: string, target: string, lead: string) => {
    const from = view;
    // The crumb is the target: it has to be on screen before the choices merge into it.
    flushSync(() => setPath(to));
    const result = await play(collapse({ items: { group }, target, lead }));
    if (result === 'finished') flushSync(() => setView(to));
    else if (result) setPath(from);
    return result === 'finished';
  };

  const openKind = (kind: Kind) => {
    setLast((l) => ({
      kind,
      product: t.products.find((p) => p.kind === kind)?.id ?? l.product,
    }));
    return enter({ kind }, 'sample-types', 'sample-crumb-kind', `sample-type-${kind}`);
  };

  const openProduct = (kind: Kind, id: string) => {
    setLast({ kind, product: id });
    setVariant(0);
    return enter(
      { kind, product: id },
      'sample-products',
      'sample-crumb-product',
      `sample-product-${id}`,
    );
  };

  /** One level up: the crumb being left opens into the choices it came from. */
  const back = async () => {
    const { kind, product: id } = path;
    if (!kind) return false;
    const to: Place = id ? { kind } : {};
    flushSync(() => setView(to));
    const result = await play(
      expand({
        source: id ? 'sample-crumb-product' : 'sample-crumb-kind',
        items: { group: id ? 'sample-products' : 'sample-types' },
        lead: id ? `sample-product-${id}` : `sample-type-${kind}`,
      }),
    );
    if (result && result !== 'reversed') setPath(to);
    return result === 'finished';
  };

  const byHand = (step: Promise<boolean>) => void step.then((done) => done && arrive());

  /** The tabs jump, without the transition. */
  const jump = (to: Place) => {
    const r = run.current;
    run.current = null;
    r?.cancel();
    setPath(to);
    setView(to);
  };

  // The tour: once, in and out. The steps are read through a ref so that the effect only depends on when to play.
  const steps = useRef({ openKind, back });
  useEffect(() => {
    steps.current = { openKind, back };
  });
  const toured = useRef(false);
  // Not on narrow windows: the screens have different heights, and what follows would move under the reader.
  const wide = useMediaQuery('(min-width: 861px)');
  const tour = playing && wide && visible && !touched;
  useEffect(() => {
    if (!tour || toured.current) return;
    let live = true;
    void (async () => {
      await wait(1800);
      if (!live) return;
      toured.current = true;
      if (!(await steps.current.openKind('audio'))) return;
      await wait(2000);
      if (live) await steps.current.back();
    })();
    return () => {
      live = false;
    };
  }, [tour]);

  if (!product) return null;
  const screen: Screen = view.product ? 'detail' : view.kind ? 'list' : 'types';
  const accent = productCrumb
    ? (productCrumb.variants[variant]?.[1] ?? hue[TONES[last.kind]])
    : path.kind
      ? hue[TONES[path.kind]]
      : hue.violet;
  const [typesLabel, listLabel, detailLabel] = t.tabs;
  const touch = () => setTouched(true);
  return (
    <div
      className="site-panel"
      ref={panel}
      tabIndex={-1}
      onPointerEnter={touch}
      onPointerDown={touch}
      onFocus={touch}
    >
      <AccentScope color={accent} className="site-sample-frame">
        <Tabs
          label={t.screens}
          value={screen}
          onValueChange={(v) =>
            jump(v === 'types' ? {} : v === 'list' ? { kind: last.kind } : { ...last })
          }
          items={[
            {
              value: 'types',
              label: typesLabel ?? '',
              content: <Types t={t} open={(k) => byHand(openKind(k))} />,
            },
            {
              value: 'list',
              label: listLabel ?? '',
              content: (
                <ProductList
                  t={t}
                  kind={last.kind}
                  open={(id) => byHand(openProduct(last.kind, id))}
                />
              ),
            },
            {
              value: 'detail',
              label: detailLabel ?? '',
              content: <Detail t={t} product={product} variant={variant} setVariant={setVariant} />,
            },
          ]}
        />
        <div className="site-sample-dock">
          <Dock inline aria-label={t.navigation}>
            {path.kind && (
              <Dock.Crumbs>
                <Dock.Back onClick={() => byHand(back())} />
                <Dock.Crumb
                  current={!productCrumb}
                  animationId="sample-crumb-kind"
                  onClick={productCrumb ? () => byHand(back()) : undefined}
                >
                  {kindLabel}
                </Dock.Crumb>
                {productCrumb && (
                  <Dock.Crumb current animationId="sample-crumb-product">
                    {productCrumb.name}
                  </Dock.Crumb>
                )}
              </Dock.Crumbs>
            )}
            <Dock.Search
              placeholder={
                productCrumb
                  ? t.searchIn(productCrumb.name)
                  : path.kind
                    ? t.searchIn(kindLabel)
                    : t.searchAll
              }
            />
          </Dock>
        </div>
      </AccentScope>
    </div>
  );
}
