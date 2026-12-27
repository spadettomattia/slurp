import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card } from '@slurp-ui/react';

const meta = {
  title: 'Firma/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    href: '#scheda',
    title: 'Titolo della scheda',
    description: 'Descrizione breve',
    value: '24',
    badge: 'Nuovo',
    color: '#ef1cac',
  },
  argTypes: {
    color: { control: 'color' },
    mediaFit: { control: 'inline-radio', options: ['contain', 'cover'] },
  },
  render: (args) => (
    <div style={{ width: 260 }}>
      <Card {...args} />
    </div>
  ),
  parameters: {
    slurp: {
      a11y: [
        'Con `href` è un link, con `onClick` un bottone, senza nessuno dei due un semplice contenitore.',
        'Il nome è il contenuto testuale (titolo, descrizione, valore): tienilo breve e senza frasi come “scopri di più”.',
        'Il media è decorativo; il testo ha una cella sua e non lo copre mai.',
      ],
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const drawing = (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <rect x="26" y="8" width="48" height="84" rx="12" fill="#23232b" />
    <rect x="31" y="13" width="38" height="74" rx="8" fill="#f6f5ff" />
    <rect x="37" y="24" width="26" height="18" rx="5" fill="#8b6fff" />
  </svg>
);
const landscape = (
  <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="200" height="200" fill="#dfe6ee" />
    <path d="M0 80Q50 46 100 80T200 70V200H0Z" fill="#9fb3c4" />
    <path d="M0 114Q60 84 120 118T200 104V200H0Z" fill="#5f7a8c" />
    <path d="M0 152Q70 124 130 154T200 140V200H0Z" fill="#2d4656" />
  </svg>
);
const cards = (
  <>
    <Card href="#a" title="Senza valore" description="Mostra una freccia" color="#f96909" />
    <Card
      href="#b"
      title="Un titolo molto più lungo del solito"
      description="Una descrizione che va su due righe"
      value="128"
      badge="Nuovo"
      color="#1aa594"
    />
    <Card href="#c" title="Disegno" value="12.480" valuePrefix="fino a" media={drawing} />
    <Card
      href="#d"
      title="Foto"
      description="Riempie la cella"
      value="24"
      badge="Nuovo"
      media={landscape}
      mediaFit="cover"
      color="#5882fe"
    />
    <Card title="Solo contenitore" description="Non si apre" color="#ef1cac" />
  </>
);
const grid = (width: number) => ({
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fill, ${width}px)`,
  gap: 16,
});

/** With and without media, value, badge and link. */
export const Contenuti: Story = { render: () => <div style={grid(240)}>{cards}</div> };

/** Two columns on a phone: the value moves beside the media. */
export const Strette: Story = { render: () => <div style={grid(168)}>{cards}</div> };

export const DaDestra: Story = {
  name: 'Da destra a sinistra',
  render: () => (
    <div dir="rtl" style={grid(240)}>
      {cards}
    </div>
  ),
};
