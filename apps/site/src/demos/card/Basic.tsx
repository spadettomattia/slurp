import { Card } from '@slurp-ui/react';

export default function Basic() {
  return (
    <div style={{ width: 260 }}>
      <Card
        href="#scheda"
        title="Titolo della scheda"
        description="Descrizione breve"
        value="24"
        badge="Nuovo"
        color="#ef1cac"
      />
    </div>
  );
}
