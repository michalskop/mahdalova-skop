'use client';
// One-off: Vánoce 2026 (kontext-2026-12-24-jak-se-slavi-vanoce) – interaktivní mapa Evropy:
// barvy podle toho, kdo nosí dárky (paleta coveru), po najetí jméno země, po kliknutí popup
// s vánočním jídlem, číslem z průzkumu a krátkým receptem. Data: <článek>/mapa-jidla.json,
// generuje _data_pipeline/mapa/interaktivni.cjs z mapa.config.cjs a jidla-popupy.json.

import React, { useEffect, useMemo, useRef, useState } from 'react';

type Pruzkum = { text: string; zdroj: string; url: string | null } | null;
type Recept = { nazev: string; suroviny: string[]; postup: string[]; url: string | null; zdroj?: string | null };
type Zeme = { kod: string; zeme: string; vecere: string; jidlo: string; pruzkum: Pruzkum; recept: Recept | null; zajimavost?: string; kdo: string | null };
type Data = {
  w: number; h: number;
  kategorie: Record<string, { nazev: string; barva: string }>;
  jednotky: { z: string; k: string | null; d: string }[];
  okoli: string[]; hranice: string[];
  zeme: Record<string, Zeme>;
};

const SLUG = 'kontext-2026-12-24-jak-se-slavi-vanoce';
const VLAJKA: Record<string, string> = { EL: 'gr', UK: 'gb' };
const vlajka = (kod: string) => `/flags/rectangle/${VLAJKA[kod] ?? kod.toLowerCase()}.svg`;

export default function VanocniMapa() {
  const [data, setData] = useState<Data | null>(null);
  const [najeto, setNajeto] = useState<{ kod: string; x: number; y: number } | null>(null);
  const [vybrano, setVybrano] = useState<string | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const kartaRef = useRef<HTMLDivElement>(null);

  // načíst až když se mapa blíží k obrazovce
  useEffect(() => {
    const el = boxRef.current; if (!el) return;
    const io = new IntersectionObserver((e) => {
      if (e.some((x) => x.isIntersecting)) {
        io.disconnect();
        fetch(`/clanek/_articles/${SLUG}/mapa-jidla.json`).then((r) => r.json()).then(setData).catch(() => {});
      }
    }, { rootMargin: '600px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!vybrano) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setVybrano(null); };
    window.addEventListener('keydown', esc);
    if (window.innerWidth < 769) kartaRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return () => window.removeEventListener('keydown', esc);
  }, [vybrano]);

  const poradi = useMemo(() => data ? Object.values(data.zeme).sort((a, b) => a.zeme.localeCompare(b.zeme, 'cs')) : [], [data]);

  const pohyb = (e: React.MouseEvent, kod: string) => {
    const r = boxRef.current!.getBoundingClientRect();
    setNajeto({ kod, x: e.clientX - r.left, y: e.clientY - r.top });
  };
  const z = vybrano && data ? data.zeme[vybrano] : null;
  const hover = najeto && data ? data.zeme[najeto.kod] : null;

  return (
    <figure className="vm">
      <div className="vm-hlava">
        <strong>Co se jí o Vánocích</strong>
        <span>Klikněte na zemi: dozvíte se, co je na stole, kolik lidí to opravdu jí a jak to uvařit.</span>
      </div>
      <div className="vm-mapa" ref={boxRef} onMouseLeave={() => setNajeto(null)}>
        {!data && <div className="vm-nacitam">Načítám mapu…</div>}
        {data && (
          <svg viewBox={`0 0 ${data.w} ${data.h}`} role="img" aria-label="Mapa Evropy: kdo nosí dárky a co se jí o Vánocích">
            <g fill="#1b1f45">{data.okoli.map((d, i) => <path key={i} d={d} />)}</g>
            {data.jednotky.map((j, i) => {
              const ma = !!data.zeme[j.z];
              return (
                <path key={i} d={j.d}
                  className={`vm-j${ma ? ' vm-klik' : ''}${najeto?.kod === j.z ? ' vm-najeto' : ''}`}
                  fill={j.k ? data.kategorie[j.k].barva : '#2f325c'}
                  onMouseMove={(e) => pohyb(e, j.z)}
                  onClick={() => ma && setVybrano(j.z)} />
              );
            })}
            <g fill="none" stroke="#101432" strokeWidth={1.1} pointerEvents="none">{data.hranice.map((d, i) => <path key={i} d={d} />)}</g>
            {vybrano && (
              <g fill="none" stroke="#ffcf02" strokeWidth={3} pointerEvents="none">
                {data.jednotky.filter((j) => j.z === vybrano).map((j, i) => <path key={i} d={j.d} />)}
              </g>
            )}
          </svg>
        )}
        {najeto && data && (
          <div className="vm-tip" style={{ left: najeto.x, top: najeto.y }}>
            {hover ? <><img src={vlajka(hover.kod)} alt="" width={18} height={13} /> <b>{hover.zeme}</b><small>{hover.jidlo.split(/[,;]/)[0]}</small></> : <b>{najeto.kod}</b>}
          </div>
        )}
        {data && (
          <ul className="vm-legenda">
            {Object.entries(data.kategorie).map(([id, k]) => <li key={id}><i style={{ background: k.barva }} />{k.nazev}</li>)}
          </ul>
        )}
      </div>

      {data && (
        <label className="vm-vyber">
          <span>nebo vyberte zemi:</span>
          <select value={vybrano ?? ''} onChange={(e) => setVybrano(e.target.value || null)}>
            <option value="">…</option>
            {poradi.map((p) => <option key={p.kod} value={p.kod}>{p.zeme}</option>)}
          </select>
        </label>
      )}

      {z && (
        <div className="vm-karta" ref={kartaRef} role="dialog" aria-label={z.zeme}>
          <button className="vm-zavrit" onClick={() => setVybrano(null)} aria-label="Zavřít">×</button>
          <div className="vm-k-hlava"><img src={vlajka(z.kod)} alt="" width={28} height={21} /><h3>{z.zeme}</h3></div>
          <dl>
            {z.kdo && <><dt>Dárky nosí</dt><dd>{z.kdo}</dd></>}
            <dt>Hlavní sváteční jídlo</dt><dd>{z.vecere}</dd>
            <dt>Na stole</dt><dd>{z.jidlo}</dd>
          </dl>
          {z.pruzkum && (
            <p className="vm-pruzkum">
              {z.pruzkum.text}
              <small> {z.pruzkum.url ? <a href={z.pruzkum.url} target="_blank" rel="noopener noreferrer">{z.pruzkum.zdroj}</a> : z.pruzkum.zdroj}</small>
            </p>
          )}
          {z.recept && (
            <div className="vm-recept">
              <h4>Recept: {z.recept.nazev}</h4>
              <ul className="vm-suroviny">{z.recept.suroviny.map((s) => <li key={s}>{s}</li>)}</ul>
              <ol>{z.recept.postup.map((s) => <li key={s}>{s}</li>)}</ol>
              {z.recept.url && <a className="vm-odkaz" href={z.recept.url} target="_blank" rel="noopener noreferrer">Celý recept{z.recept.zdroj ? ` (${z.recept.zdroj})` : ''} →</a>}
            </div>
          )}
          {z.zajimavost && <p className="vm-zajimavost">{z.zajimavost}</p>}
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: CSS }} />
    </figure>
  );
}

// Styly jako řetězec přes dangerouslySetInnerHTML: text uvnitř <style> jinak React na serveru
// escapuje (apostrofy) a hydratace v prohlížeči hlásí neshodu.
const CSS = `
        .vm { margin: 2.2rem 0; font-family: 'IBM Plex Sans', sans-serif; }
        .vm-hlava { display: flex; flex-direction: column; gap: .2rem; margin-bottom: .6rem; }
        .vm-hlava strong { font-size: 1.25rem; color: #101432; }
        .vm-hlava span { color: #4c4f8e; font-size: .95rem; }
        .vm-mapa { position: relative; background: #101432; border-radius: 6px; overflow: hidden; }
        .vm-mapa svg { display: block; width: 100%; height: auto; }
        .vm-nacitam { aspect-ratio: 1000 / 860; display: grid; place-items: center; color: #bcc4df; }
        .vm-j { stroke: none; transition: filter .15s; }
        .vm-klik { cursor: pointer; }
        .vm-najeto { filter: brightness(1.18); }
        .vm-tip { position: absolute; transform: translate(12px, -110%); pointer-events: none; background: #f8f6f0; color: #101432; border-left: 4px solid #e8412c; padding: .35rem .6rem; border-radius: 3px; font-size: .85rem; white-space: nowrap; box-shadow: 0 4px 14px rgba(16,20,50,.35); display: flex; align-items: center; gap: .35rem; }
        .vm-tip small { color: #4c4f8e; margin-left: .3rem; }
        .vm-legenda { position: absolute; left: .8rem; bottom: .7rem; margin: 0; padding: .5rem .7rem; list-style: none; background: rgba(16,20,50,.82); border-radius: 4px; color: #f8f6f0; font-size: .78rem; display: grid; gap: .15rem; }
        .vm-legenda i { display: inline-block; width: 11px; height: 11px; border-radius: 2px; margin-right: .4rem; vertical-align: -1px; }
        .vm-vyber { display: flex; gap: .5rem; align-items: center; margin-top: .6rem; font-size: .9rem; color: #4c4f8e; }
        .vm-vyber select { font: inherit; padding: .25rem .4rem; border: 1px solid #bcc4df; border-radius: 3px; color: #101432; background: #fff; }
        .vm-karta { position: relative; margin-top: .8rem; background: #101432; color: #f8f6f0; border-top: 4px solid #ffcf02; border-radius: 6px; padding: 1.1rem 1.3rem 1.2rem; box-shadow: 0 10px 30px rgba(16,20,50,.25); }
        @media (min-width: 769px) {
          .vm-karta { position: absolute; z-index: 5; right: 1rem; width: 380px; max-height: calc(100% - 2rem); overflow: auto; }
          .vm { position: relative; }
          .vm-karta { top: 4.2rem; }
        }
        .vm-zavrit { position: absolute; top: .4rem; right: .6rem; background: none; border: 0; color: #efb704; font-size: 1.6rem; line-height: 1; cursor: pointer; }
        .vm-k-hlava { display: flex; align-items: center; gap: .6rem; margin-bottom: .6rem; }
        .vm-k-hlava h3 { margin: 0; font-family: 'IBM Plex Serif', serif; font-size: 1.35rem; color: #f8f6f0; }
        .vm-karta dl { margin: 0 0 .7rem; display: grid; grid-template-columns: auto 1fr; gap: .25rem .8rem; font-size: .9rem; }
        .vm-karta dt { color: #efb704; font-weight: 600; }
        .vm-karta dd { margin: 0; }
        .vm-pruzkum { background: rgba(232,65,44,.22); border-left: 3px solid #e8412c; padding: .5rem .7rem; margin: 0 0 .8rem; font-size: .9rem; font-weight: 600; }
        .vm-pruzkum small { font-weight: 400; color: #d2d8e9; }
        .vm-karta a { color: #ffcf02; }
        .vm-recept h4 { margin: 0 0 .4rem; color: #efb704; font-size: 1rem; }
        .vm-suroviny { list-style: none; padding: 0; margin: 0 0 .5rem; display: flex; flex-wrap: wrap; gap: .3rem; }
        .vm-suroviny li { background: rgba(239,183,4,.14); border: 1px solid rgba(239,183,4,.4); border-radius: 999px; padding: .1rem .55rem; font-size: .8rem; }
        .vm-recept ol { margin: 0 0 .5rem; padding-left: 1.2rem; font-size: .88rem; }
        .vm-recept ol li { margin-bottom: .2rem; }
        .vm-odkaz { font-size: .88rem; font-weight: 600; text-decoration: none; }
        .vm-zajimavost { margin: .8rem 0 0; padding-top: .6rem; border-top: 1px solid rgba(239,183,4,.3); font-size: .86rem; font-style: italic; color: #d2d8e9; }
        @media (max-width: 768px) { .vm-legenda { font-size: .68rem; padding: .35rem .5rem; } .vm-tip { display: none; } }
      `;
