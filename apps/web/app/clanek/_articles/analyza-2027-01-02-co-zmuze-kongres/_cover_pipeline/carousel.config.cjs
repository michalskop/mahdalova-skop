// Instagram carousel (tools/COVER-VIZUALNI-IDENTITA.md → kapitola 8). Čísla jsou stejná jako v článku,
// hlasování přepočítává _data_pipeline/overeni_hlasovani.py.
const path = require('path');
// bez pro a rozlozeni: jinak by se do slidů propsal titulek a rozvržení coveru
const cover = { ...require('./cover.config.cjs'), pro: undefined, rozlozeni: undefined };
const { kresli, BARVY, DEM } = require('./motiv.cjs');
const { IKONY } = require('../../../../../../../tools/cover-tecky.cjs');
const { svg, T, pruhy, legenda } = require('../../../../../../../tools/carousel-grafy.cjs');
const TEXT = '#f8f6f0', POPIS = '#d2d8e9';
const senat = (styl) => kresli('', [540, 1080, 465], styl);
const stred = (a, b, barva) => T(540, 1000, a, `font-size="96" font-weight="700" fill="${barva}" text-anchor="middle"`) + T(540, 1045, b, `font-size="28" fill="${TEXT}" text-anchor="middle"`);

// Sněmovna: vodorovný pruh 259 + 31 chybí + zbytek ze 435 křesel
const X = (n) => 70 + n / 435 * 940;
const snemovna = svg(`<rect x="70" y="700" width="940" height="150" rx="8" fill="${BARVY.rep}"/><rect x="${X(259)}" y="700" width="${X(290) - X(259)}" height="150" fill="${BARVY.chybi}"/><path d="M78 700H${X(259)}V850H78Q70 850 70 842V708Q70 700 78 700Z" fill="${BARVY.dem}"/>`
  + T(90, 795, '259 demokratů', `font-size="44" font-weight="700" fill="#101432"`) + T(X(274.5), 675, 'chybí 31', `font-size="40" font-weight="700" fill="${BARVY.chybi}" text-anchor="middle"`)
  + `<line x1="${X(290)}" x2="${X(290)}" y1="690" y2="905" stroke="${TEXT}" stroke-width="4"/>` + T(X(290), 950, 'dvě třetiny: 290 hlasů', `font-size="34" font-weight="600" fill="${TEXT}" text-anchor="middle"`));

// deset republikánů, zůstává jeden
const deset = svg(Array.from({ length: 10 }, (_, i) => { const x = 90 + (i % 5) * 185, y = 570 + Math.floor(i / 5) * 270, z = i === 9;
  return `<g transform="translate(${x} ${y}) scale(160)" fill="${z ? BARVY.chybi : BARVY.rep}">${IKONY.osoba}</g>`; }).join('')
  + T(910, 1050, 'Warren Davidson', `font-size="30" font-weight="700" fill="${BARVY.chybi}" text-anchor="middle"`));

const hlasovani = svg(pruhy({ max: 23, top: 590, krok: 112, x0: 340, radky: [['Írán', 23], ['Venezuela', 5], ['Libanon', 2], ['útoky na čluny', 2], ['Kuba', 1]].map(([nazev, v]) => ({ nazev, v, t: String(v), barva: nazev === 'Kuba' ? BARVY.chybi : BARVY.dem })) }));

module.exports = {
  vystup: path.join(__dirname, '..', 'social', 'carousel'), cover, obsahOd: 520,
  slidy: [
    { titulek: 'Kolik hlasů chybí demokratům v&nbsp;Senátu, aby přehlasovali Trumpovo veto?', velikost: 60, pod: 'Tipněte si. Odpověď je na dalším slidu.',
      svg: svg(senat((i) => ({ fill: i < DEM ? BARVY.dem : '#4c4f8e' })) + stred('?', 'hlasů', BARVY.chybi)) },
    { titulek: 'V&nbsp;Senátu jich chybí 11', pod: 'Demokraté mají se spojenci 56 křesel ze sta, potřebují 67.', svg: svg(senat() + stred('11', 'hlasů chybí', BARVY.chybi)), zdroj: 'Zdroj: States Newsroom, ústava USA, výpočet DataTimes' },
    { titulek: 'Ve Sněmovně jich<br>chybí 31', pod: 'Veto přehlasují jen dvě třetiny hlasujících v&nbsp;obou komorách.', svg: snemovna, zdroj: 'Počítáme s plnou účastí. Zdroj: States Newsroom, výpočet DataTimes' },
    { titulek: 'Z&nbsp;deseti republikánů<br>zůstává jediný', pod: 'Tolik jich ve Sněmovně aspoň jednou hlasovalo pro omezení Trumpových válek.', svg: deset, zdroj: 'Zdroj: záznamy Sněmovny reprezentantů, výpočet DataTimes' },
    { titulek: 'Kongres hlasoval třiatřicetkrát', velikost: 60, pod: 'O omezení vojenských zásahů, 2025 a&nbsp;2026, obě komory', svg: hlasovani, zdroj: 'Zdroj: záznamy Sněmovny, Voteview, výpočet DataTimes' },
    { titulek: 'Co můžou demokraté udělat', velikost: 60, obsahOd: 460,
      html: `<div class="bod" style="font-size:44px"><b>1</b><div>Vyslýchat ministry a chtít dokumenty. Na to prezidentovo veto neplatí.</div></div>
        <div class="bod" style="font-size:44px"><b>2</b><div>Omezit peníze na válku. Tak v roce 1973 skončilo bombardování Kambodže. Současný rozpočet platí do 19. března.</div></div>
        <div class="bod" style="font-size:44px"><b>3</b><div>Schválit usnesení proti válce. Trump ho ale může vetovat.</div></div>` },
    { titulek: 'Jak to počítáme', obsahOd: 420,
      html: `<p class="velke" style="font-size:50px">Zahrnuli jsme 33 jmenovitých hlasování od června 2025 do prosince 2026: 12 ve Sněmovně a 21 v Senátu.</p><p class="velke" style="font-size:50px">Noví republikáni se mohou rozhodnout jinak. Zatím to neměli kde ukázat.</p>` },
    { titulek: 'Kdo by měl rozhodovat o válce?', velikost: 60, obsahOd: 460,
      html: `<p class="velke" style="font-size:50px">Má mít poslední slovo prezident, nebo parlament? Napište nám do komentářů.</p><p class="velke" style="font-size:50px;color:${POPIS}">Celý článek najdete na DataTimes.cz</p>` },
  ],
};
