import Link from 'next/link';
import type { Article } from '@/components/common/getArticles';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
import s from './k.module.css';

// NÁHLED faceliftu „Kleanity“: úvod titulky. Nejnovější článek jako velký obraz
// vlevo a text vpravo (inspirace úvodem šablony: obraz + velký titulek +
// tlačítka-pilulky), za titulkem jemné velké „01“ v pozadí.

export default function LeadK({ a, color = 'var(--mantine-color-brand-6)' }: { a: Article; color?: string }) {
  const href = a.href || `/clanek/${a.slug}`;
  return (
    <section className={`${s.block} ${s.gray}`} style={{ ['--rubrika' as string]: color }}>
      <div className={s.lead}>
        <Link href={href} className={s.leadImg} tabIndex={-1} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={a.coverImage || '/placeholder-image.svg'} alt="" />
        </Link>
        <div className={s.leadText}>
          <span className={s.ghost} aria-hidden="true">01</span>
          <div className={s.eyebrow}>Právě vyšlo</div>
          <h2 className={s.leadTitle}><Link href={href}>{fixCzechTypography(a.title)}</Link></h2>
          <span className={s.dash} aria-hidden="true" />
          {a.excerpt ? <p className={s.leadExcerpt}>{fixCzechTypography(a.excerpt)}</p> : null}
          <div className={s.leadMeta}>
            <span>{new Date(a.date).toLocaleDateString('cs-CZ')}</span>
            {a.author ? <span>{a.author}</span> : null}
            {a.readingTime ? <span>{a.readingTime}&nbsp;min čtení</span> : null}
          </div>
          <div className={s.leadBtns}>
            <Link href={href} className={s.pillSolid}>Číst článek</Link>
            <Link href="/vyber" className={s.pill}>Všechny články</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
