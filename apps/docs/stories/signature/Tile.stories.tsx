import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tile } from '@slurp-ui/react';

const meta = {
  title: 'Firma/Tile',
  component: Tile,
  tags: ['autodocs'],
  args: { title: 'Sezione', subtitle: 'Otto voci', color: '#8b6fff', badge: 'Nuovo' },
  argTypes: {
    color: { control: 'color' },
    size: { control: 'inline-radio', options: ['large', 'small'] },
  },
  render: (args) => (
    <div style={{ width: 320, height: 220 }}>
      <Tile {...args} />
    </div>
  ),
  parameters: {
    slurp: {
      a11y: [
        'Un `<button>`: il nome è il titolo con sottotitolo e badge. Con `as` (un link del router) diventa un link.',
        'Il colore della sezione tinge le due celle, mentre il testo usa `fg` e `muted` del tema. Con colori molto scuri o molto saturi controlla il contrasto.',
        'Disegno, illustrazioni e media sono decorativi. Le celle si avvicinano in hover e alla pressione; con `prefers-reduced-motion` restano ferme.',
      ],
    },
  },
} satisfies Meta<typeof Tile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Side by side when wide, stacked when narrow or tall. */
export const Proporzioni: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
      {(
        [
          [420, 220],
          [280, 420],
          [168, 124],
          [240, 160],
        ] as const
      ).map(([width, height]) => (
        <div key={width} style={{ width, height }}>
          <Tile title="Personalizzazione" subtitle="Otto voci" badge="Nuovo" color="#1aa594" />
        </div>
      ))}
    </div>
  ),
};
