import type { Metadata } from 'next';
import ListaDne from '@/components/frontpage/ListaDne';

// NÁHLED faceliftu (12/2026): porovnání tří návrhů lišty dne pod sebou.
// Pomocná stránka jen pro výběr, ne do vyhledávačů ani do sitemapy.
export const metadata: Metadata = {
  title: 'Lišta dne – návrhy',
  robots: { index: false, follow: false },
};

const NAVRHY = [
  { v: 'ctverce', nazev: '1. Čtverečky', popis: '24 hodin jako čtverečky se zaoblenými rohy; uplynulé jsou vyplněné, aktuální se plní zdola podle minut.' },
  { v: 'pruh', nazev: '2. Tenký pruh', popis: 'Celý den jako jeden tenký pruh, jemné rysky v 6, 12 a 18 hodin.' },
  { v: 'slunce', nazev: '3. Dráha slunce', popis: 'Oblouk od východu do západu slunce v Praze, po kterém se posouvá slunce; v noci je místo slunce měsíc.' },
] as const;

export default function ListaDneNavrhy() {
  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '32px 0 64px', fontFamily: 'var(--mantine-font-family-headings)' }}>
      <h1 style={{ fontSize: '1.6rem', margin: '0 16px 8px' }}>Lišta dne: tři návrhy</h1>
      <p style={{ margin: '0 16px 32px', color: '#6b665c' }}>
        Na titulce jde návrh přepnout adresou <code>/?lista=ctverce</code>, <code>/?lista=pruh</code> nebo <code>/?lista=slunce</code>.
      </p>
      {NAVRHY.map((n) => (
        <section key={n.v} style={{ marginBottom: 40 }}>
          <h2 style={{ fontSize: '1.05rem', margin: '0 16px 4px' }}>{n.nazev}</h2>
          <p style={{ margin: '0 16px 12px', color: '#6b665c', fontSize: 14 }}>{n.popis}</p>
          <ListaDne varianta={n.v} />
        </section>
      ))}
    </div>
  );
}
