'use client';

import { useState } from 'react';
import styles from './newsletter.module.css';

// NÁHLED facelift podle ČT Art (12/2026): newsletter jako klidný světlý pruh
// (ikona obálky v kolečku, nadpis a jedna věta vlevo, pole + tlačítko vpravo)
// místo vínového bloku. Formulář je stejný jako v SubscribeNewsletter
// (POST na Ecomail, pole `email`, nové okno).

export default function NewsletterArt({ actionUrl }: { actionUrl: string }) {
  const [sending, setSending] = useState(false);

  return (
    <section className={styles.strip}>
      <div className={styles.inner}>
        <div className={styles.icon} aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <rect x="3.5" y="6" width="17" height="12" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          </svg>
        </div>
        <div className={styles.text}>
          <h2 className={styles.title}>Odebírejte newsletter</h2>
          <p className={styles.lead}>To hlavní z našich článků přímo do vašeho e-mailu.</p>
        </div>
        <form
          className={styles.form}
          method="post"
          action={actionUrl}
          target="_blank"
          onSubmit={(e) => {
            setSending(true);
            const form = e.currentTarget;
            setTimeout(() => { setSending(false); form.reset(); }, 1000);
          }}
        >
          <input
            className={styles.input}
            type="email"
            name="email"
            required
            placeholder="Váš e-mail"
            aria-label="Váš e-mail"
          />
          <button className={styles.button} type="submit" disabled={sending}>
            {sending ? 'Posílám…' : 'Odebírat'}
          </button>
        </form>
      </div>
    </section>
  );
}
