import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, Shelf } from '@slurp-ui/react';

const meta = {
  title: 'Firma/Shelf',
  component: Shelf,
  tags: ['autodocs'],
  render: (args) => (
    <Shelf {...args}>
      {['Raccolta', 'Appunti', 'Idee', 'Forme'].map((title, i) => (
        <Card
          key={title}
          href="#scheda"
          title={title}
          description="Descrizione breve"
          value={8 + i * 4}
          badge={i === 2 ? 'Nuovo' : undefined}
          color="#ef1cac"
        />
      ))}
    </Shelf>
  ),
  parameters: {
    slurp: {
      a11y: [
        'Una lista (`ul`, ogni Card in un `li`): i lettori di schermo dicono quanti elementi contiene.',
        'Colonne da almeno 220px che si adattano allo spazio; l’ordine resta quello dei figli.',
      ],
    },
  },
} satisfies Meta<typeof Shelf>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
