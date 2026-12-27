import { Card, Shelf } from '@slurp-ui/react';

export default function Basic() {
  return (
    <Shelf>
      {['Prima', 'Seconda', 'Terza', 'Quarta'].map((name, i) => (
        <Card
          key={name}
          href="#scheda"
          title={`Scheda ${name}`}
          description="Descrizione breve"
          value={8 + i * 4}
          color="#ef1cac"
        />
      ))}
    </Shelf>
  );
}
