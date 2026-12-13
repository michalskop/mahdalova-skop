'use client';

import { useState } from 'react';
import { BsFillPostageHeartFill } from 'react-icons/bs';
import s from './vox.module.css';

// NÁHLED faceliftu „DataTimes“ (Kateřina 10. 12. 2026): newsletter jako kompaktní
// karta pod „Další články“ v pravém sloupci (podobně jako Voxpot má pod články
// svůj klub). Vzhled převzatý z původního bloku SubscribeNewsletter: vínová,
// čárkovaný rámeček, známka. Formulář stejný (POST na Ecomail, pole email, nové okno).

export default function NewsletterBox({ actionUrl }: { actionUrl: string }) {
  const [sending, setSending] = useState(false);
  return (
    <div className={s.nlBox}>
      <div className={s.nlInner}>
        <BsFillPostageHeartFill className={s.nlStamp} aria-hidden="true" />
        <div className={s.nlTitle}>Newsletter</div>
        <p className={s.nlText}>To hlavní z&nbsp;našich článků přímo do <span style={{ whiteSpace: 'nowrap' }}>vašeho e-mailu</span>.</p>
        <form
          method="post"
          action={actionUrl}
          target="_blank"
          onSubmit={(e) => {
            setSending(true);
            const f = e.currentTarget;
            setTimeout(() => { setSending(false); f.reset(); }, 1000);
          }}
        >
          <input className={`${s.nlInput} dt-newsletter-input`} type="email" name="email" required
            placeholder="vas.email@example.com" aria-label="Váš e-mail" />
          <button className={s.nlButton} type="submit" disabled={sending}>
            {sending ? 'Posílám…' : 'Odebírat'}
          </button>
        </form>
      </div>
    </div>
  );
}
