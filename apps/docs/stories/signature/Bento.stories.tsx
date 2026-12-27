import type { Meta, StoryObj } from '@storybook/react-vite';
import { Bento, Tile } from '@slurp-ui/react';

const SECTIONS = [
  { id: 'overview', title: 'Panoramica', color: '#8b6fff', weight: 9, subtitle: 'Otto voci' },
  { id: 'projects', title: 'Progetti', color: '#3d7bf7', weight: 6 },
  { id: 'notes', title: 'Appunti', color: '#ef1cac', weight: 7, badge: 'Novità' },
  { id: 'ideas', title: 'Idee', color: '#16a34a', weight: 5 },
  { id: 'tasks', title: 'Attività', color: '#f97316', weight: 4 },
  { id: 'collections', title: 'Raccolte', color: '#14b8a6', weight: 6 },
  { id: 'archive', title: 'Archivio', color: '#e29b03', weight: 3 },
];

const meta = {
  title: 'Firma/Bento',
  component: Bento,
  tags: ['autodocs'],
  args: { layout: 'auto' },
  argTypes: { layout: { control: 'inline-radio', options: ['auto', 'manual'] } },
  render: (args) => (
    <Bento {...args}>
      {SECTIONS.map((s) => (
        <Tile
          key={s.id}
          title={s.title}
          subtitle={s.subtitle}
          badge={s.badge}
          color={s.color}
          weight={s.weight}
        />
      ))}
    </Bento>
  ),
  parameters: {
    slurp: {
      a11y: [
        'La griglia cambia solo la disposizione: l’ordine di lettura e di Tab resta quello dei figli, cioè l’ordine di priorità.',
        'Sotto 860px passa a due colonne; le tile restano bersagli grandi.',
      ],
    },
  },
} satisfies Meta<typeof Bento>;

export default meta;
type Story = StoryObj<typeof meta>;

/** `layout="auto"`: spans from bentoLayout(), the first section tall on the left; two columns below 860px. */
export const Playground: Story = {};
