// components/clanek/ArticleRenderer.tsx

'use client';

import { Anchor, Paper, Title, Text, Container, Stack, useMantineTheme } from '@mantine/core';
import type { MDXRemoteSerializeResult } from 'next-mdx-remote';
import { MdxClient } from '@repo/ui/components/MdxClient';
import type { MDXComponents } from 'mdx/types';
import { CodeBlock } from './MediaBox';
import { InfoBox } from './InfoBox'; // Import the InfoBox component
import VideoClanek from '@/components/video/VideoClanek'; // krátké video z lib/videa.ts
import { Figure } from './Figure'; // Floated photo that bleeds out of the reading column
import PredPo from './PredPo'; // posuvník před a po (dva zarovnané snímky)
import { AccreditationScale } from './AccreditationScale'; // One-off outlier-scale viz
import TrueSizeGame from './TrueSizeGame/TrueSizeGame'; // "Skutečná velikost" map guessing game
import DpbpPromo from './DpbpPromo'; // inline pointer into the DPBP special (dotted head + title)
import { TestComponent } from '@/components/mdx/TestComponent';
import { FlourishEmbed } from '@/components/mdx/FlourishEmbed';
import ScrollyTelling from '@/components/common/ScrollyTelling';
import GlobusScrolly from '@/components/charts/GlobusScrolly';
import PulnocGlobus from '@/components/charts/PulnocGlobus';
import Timeline from '@/components/common/Timeline';
import RouteTimelineFromYaml from '@/components/common/RouteTimeline/RouteTimelineFromYaml';
import { PartyFace } from '@/components/politics/PartyFace';
import { Person } from '@/components/politics/Person';
import { MotionsStancesTable } from '@/components/politics/MotionsStancesTable';
import ArticleByline from '@/components/dpbp/ArticleByline';
import PreferredSource from '@/components/clanek/PreferredSource';
import RawHtmlEmbed from '@/components/common/RawHtmlEmbed';
import SupportBanner from '@/components/common/SupportBanner';
import HtmlEmbed from '@/components/clanek/HtmlEmbed';
import AttendanceSwarm from '@/components/mdx/AttendanceSwarm';
import VegaChart from '@/components/charts/VegaChart';
import ChartRow from '@/components/charts/ChartRow';
import ChartCard from '@/components/charts/ChartCard';
import AnimatedBars from '@/components/charts/AnimatedBars';
import { CduPredictionTimeline, CduThresholdDots } from '@/components/charts/CduPredictionCharts'; // one-off: CDU M-V 2026
import { BrazilCandidatesBars, BrazilPredictionTimeline, BrazilRunoffAggregators, BrazilRunoffDots } from '@/components/charts/BrazilPredictionCharts'; // one-off: Brazílie 2026
import { BrazilRunoffStates, BrazilRunoffTimeline } from '@/components/charts/BrazilRunoffCharts'; // one-off: Brazílie 2026, 2. kolo
import { BrazilGainsChart, BrazilRegionsChart } from '@/components/charts/BrazilProcCharts'; // one-off: Brazílie 2026, proč vyhrál Lula
import BrazilMunicipalMap from '@/components/charts/BrazilMunicipalMap';
import { SerbiaNightTimeline, SerbiaVotesChart } from '@/components/charts/SerbiaElectionCharts'; // one-off: Srbsko 2026
import VanocniOkna from '@/components/clanek/VanocniOkna'; // one-off: Vánoce 2026, adventní okénka dárkonošů
import VanocniMapa from '@/components/clanek/VanocniMapa'; // one-off: Vánoce 2026, mapa s popupy jídel a receptů
import ObceKandidatkyMap from '@/components/charts/ObceKandidatkyMap'; // mapa obcí s jedinou kandidátkou (KV 1994–2026)
import ObceStranyMap from '@/components/charts/ObceStranyMap'; // mapa obcí: zastupitelé SPD, ANO, Motoristů 2022 → 2026
import ObceVoliciMap from '@/components/charts/ObceVoliciMap'; // mapa obcí: kolik voličů zastupují zastupitelé strany (KV 2026)
import ObceHodnotaMap from '@/components/charts/ObceHodnotaMap'; // kartogram obcí podle hodnoty (např. znečištění ovzduší)
import Tipovacka from '@/components/specialy/jaciJsme/Tipovacka'; // speciál 1989 × 2026: tipněte si, než to ukážeme
import PosuvnikTehdyDnes from '@/components/specialy/jaciJsme/PosuvnikTehdyDnes'; // speciál 1989 × 2026: pruhy přelité posuvníkem
import OdNarozeni from '@/components/specialy/jaciJsme/OdNarozeni'; // speciál 1989 × 2026: Česko od vašeho narození
import OkresyMalemapy from '@/components/specialy/jaciJsme/OkresyMalemapy'; // speciál 1989 × 2026: malé mapy okresů 1991 × 2021
import Demonstrace1989Map from '@/components/specialy/jaciJsme/Demonstrace1989Map'; // speciál 1989 × 2026: animovaná mapa demonstrací 11–12/1989
import ObceKvPredikceMapa from '@/components/charts/ObceKvPredikceMapa'; // komunální volby 2026 – odhad pro 184 zastupitelstev
import ObceKvVysledkyMapa from '@/components/charts/ObceKvVysledkyMapa'; // komunální volby 2026 – výsledky a průběh predikce
import OkrskyKvMapa from '@/components/charts/OkrskyKvMapa'; // komunální volby 2026 – kdo vyhrál v okrscích (jak volili vaši sousedé)
import ObceUcastMap from '@/components/charts/ObceUcastMap'; // mapa obcí: změna účasti v komunálních volbách 2022 → 2026
import SenatVysledkyMapa from '@/components/charts/SenatVysledkyMapa'; // Senát 2026 – výsledky 1. kola a průběh predikce
import SenatPredikceMapa from '@/components/charts/SenatPredikceMapa'; // Senát 2026 – průběžná predikce po obvodech
import SenatTecky from '@/components/charts/SenatTecky'; // tečkové pruhy: postoje 27 nových senátorů z Volební kalkulačky (tečka = senátor)
import SenatSlozeni from '@/components/charts/SenatSlozeni'; // Senát 2026 – nové složení (statický amfiteátr 81 křesel)
import SenatDruheKolo from '@/components/charts/SenatDruheKolo'; // Senát 2026 – 2. kolo: amfiteátr, rafičky, „už víme“
import SenatVitezoveMapa from '@/components/charts/SenatVitezoveMapa'; // Senát 2026 – mapa vítězů 27 obvodů (1./2. kolo)
import ZivyPrenos from '@/components/clanek/ZivyPrenos'; // online reportáž z JSON
import KalkulackaMapa from '@/components/charts/KalkulackaMapa'; // mapa-rozcestník Volební kalkulačky 2026 (Senát / 73 měst)
import RelatedArticlesComponent from '@repo/ui/components/RelatedArticles';
import { KeyNumbers } from '@repo/ui/components/KeyNumbers';
import { Gauge } from '@repo/ui/components/Gauge';
import { PhotoGallery } from '@repo/ui/components/PhotoGallery';
import type { GalleryImage } from '@repo/ui/components/PhotoGallery';
import { Flag } from '@repo/ui/components/Flag';
import type { Article } from '@repo/ui/lib/getArticles';
import { fixCzechTypography } from '@/lib/remark-czech-typography';
// import yaml from 'js-yaml';

// Article layout constants (see packages/ui/DESIGN.md → Article layout).
// Fonts themselves come from the theme (IBM Plex Serif body / IBM Plex Sans
// headings, set in ThemeProvider). These control the reading column and text
// sizing, applied to every article.
const ARTICLE_MAX_WIDTH = 800;            // reading column width (px)
const ARTICLE_BODY_FONT_SIZE = '1.0625rem'; // body copy = 17px
const ARTICLE_TITLE_WEIGHT = 600;         // H1 weight (IBM Plex Sans SemiBold)

interface ArticleProps {
  mdxSource: MDXRemoteSerializeResult;
  title?: string;
  date?: string;
  author?: string;
  translator?: string;
  shareUrl?: string;
  slug: string;
  scrollyContent?: any;     // Add scrollyContent to the ArticleProps
  htmlContent?: string | null;
  backgroundColor?: string;  // Optional background color
  textColor?: string;       // Optional text color
  linkColor?: string;       // Optional link colour only (frontmatter linkColor, e.g. gold in the Christmas special)
  withContainer?: boolean;  // Optional flag to control Container wrapper
  withSupportBanner?: boolean; // Full-width donate strip below the article (default true)
  readingMinutes?: number; // NÁHLED facelift: doba čtení v byline
  leadBig?: boolean; // NÁHLED facelift: první odstavec větším písmem (ČT Art)
  hideTitle?: boolean; // H1 už je v hero hlavičce nad článkem (řada Profily – ProfilHero); title zůstává pro sdílení
}

export function ArticleRenderer({ 
  mdxSource,
  title,
  date,
  author,
  translator,
  shareUrl,
  slug = '',
  scrollyContent,
  htmlContent,
  backgroundColor,
  textColor,
  linkColor,
  withContainer = true,  // Default to true for backward compatibility
  withSupportBanner = true,
  hideTitle = false,
  readingMinutes,
  leadBig = false
}: ArticleProps) {

  const theme = useMantineTheme();

  const resolveThemeColor = (spec: unknown): string | undefined => {
    if (typeof spec !== 'string') return undefined;
    const s = spec.trim();
    if (!s) return undefined;

    const m = /^([A-Za-z0-9_-]+)\.(\d)$/.exec(s);
    if (m) {
      const key = m[1];
      const shade = Number(m[2]);
      const scale = (theme.colors as Record<string, readonly string[] | undefined>)[key];
      if (Array.isArray(scale) && shade >= 0 && shade <= 9) return scale[shade];
      return s;
    }

    const scale = (theme.colors as Record<string, readonly string[] | undefined>)[s];
    if (Array.isArray(scale)) return scale[6];

    return s;
  };

  const Tr = ({ bg, style, children, ...rest }: any) => (
    <tr
      style={{
        borderBottom: '1px solid #ddd',
        background: resolveThemeColor(bg),
        ...(style || {}),
      }}
      {...rest}
    >
      {children}
    </tr>
  );

  const Td = ({ bg, style, children, ...rest }: any) => (
    <td
      style={{
        padding: '8px',
        textAlign: 'left',
        background: resolveThemeColor(bg),
        ...(style || {}),
      }}
      {...rest}
    >
      {children}
    </td>
  );

  const Th = ({ bg, style, children, ...rest }: any) => (
    <th
      style={{
        padding: '8px',
        fontWeight: 'bold',
        textAlign: 'left',
        background: resolveThemeColor(bg),
        ...(style || {}),
      }}
      {...rest}
    >
      {children}
    </th>
  );

  const Swatch = ({ color, size = '1.2em', style, ...rest }: any) => (
    <span
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        background: resolveThemeColor(color),
        borderRadius: 3,
        border: '1px solid rgba(0,0,0,.15)',
        verticalAlign: 'middle',
        ...(style || {}),
      }}
      {...rest}
    />
  );

  const StyledTable = ({ csvFile, bgColumn = 'bg-color' }: any) => {
    const data = (mdxSource.scope as any)?.styledTableData as
      | Record<string, { headers: string[]; rows: Record<string, string>[] }>
      | undefined;
    const table = csvFile ? data?.[csvFile] : undefined;

    if (!csvFile) return <div className="text-red-500">StyledTable: missing csvFile</div>;
    if (!table) return <div className="text-red-500">StyledTable: data not found for {csvFile}</div>;

    const headers = (table.headers || []).filter((h) => h !== bgColumn);
    const rows = table.rows || [];

    return (
      <div style={{ overflowX: 'auto', margin: '20px 0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ backgroundColor: theme.colors.background[2] }}>
            <tr style={{ borderBottom: '1px solid #ddd' }}>
              {headers.map((h) => (
                <th key={h} style={{ padding: '8px', fontWeight: 'bold', textAlign: 'left' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => {
              const bg = r?.[bgColumn];
              return (
                <Tr key={idx} bg={bg}>
                  {headers.map((h) => (
                    <Td key={h}>{r?.[h] ?? ''}</Td>
                  ))}
                </Tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  const components: MDXComponents = {
    InfoBox,  // Register InfoBox for info/data boxes (covers box, mediabox, infobox fences)
    Figure: (props: any) => <Figure slug={slug} {...props} />,
    Video: VideoClanek,
    PredPo: (props: any) => <PredPo slug={slug} {...props} />,
    // Mid-article donate strip. Author places it manually in a text-heavy
    // paragraph, usually bleeding: <SupportBanner float="right" />. The
    // full-width end-of-article banner is added automatically below.
    SupportBanner: (props: any) => <SupportBanner {...props} />,
    AccreditationScale: () => <AccreditationScale />,
    TrueSizeGame: () => <TrueSizeGame />,
    DpbpPromo: (props: any) => <DpbpPromo {...props} />,
    KeyNumbers: ({ yamlFile, ...props }) => {
      // If yamlFile is provided, use pre-loaded data from server
      if (yamlFile) {
        const keyNumbersData = (mdxSource.scope as any)?.keyNumbersData as Record<string, any> | undefined;
        const data = yamlFile ? keyNumbersData?.[yamlFile] : undefined;
        
        if (!data) {
          return <div className="text-red-500">KeyNumbers data not found for {yamlFile}</div>;
        }
        
        return <KeyNumbers label={data.label} numbers={data.numbers} {...props} />;
      }
      
      // Otherwise use inline data
      return <KeyNumbers {...props} />;
    },
    Gauge: (props) => <Gauge {...(props as any)} />,
    PhotoGallery: ({ images, previewCount, grafika, nadpis }: any) => {
      const parsed: GalleryImage[] =
        typeof images === 'string' ? JSON.parse(images) : Array.isArray(images) ? images : [];
      const resolved = parsed.map((img) => ({
        ...img,
        src: img.src?.startsWith('http')
          ? img.src
          : `/clanek/_articles/${slug}/images/${img.src.replace('images/', '')}`,
      }));
      return <PhotoGallery images={resolved} previewCount={previewCount ? Number(previewCount) : undefined} grafika={grafika === 'true' || grafika === true} nadpis={nadpis} />;
    },
    TestComponent,
    FlourishEmbed,
    Flag: (props: any) => <Flag {...props} size={props.size ? Number(props.size) : undefined} />,
    PartyFace,
    Person: (props) => <Person {...props} data={(mdxSource.scope as any)?.personsData} />,
    MotionsStancesTable: (props) => <MotionsStancesTable {...props} fileData={mdxSource.scope.tableData as any} />,
    code: CodeBlock,  // This handles the ```box syntax

    Tr,
    Td,
    Th,
    Swatch,

    StyledTable,

    h1: ({ children }) => (
      <Title 
        order={1}
        mt="xs"
        mb="md"
        c={textColor} // Use provided text color
        styles={(theme) => ({
          root: {
            color: theme.colors.brand[6],  // normal shade for light mode
          }
        })}
      >
        {children}
      </Title>
    ),
    
    h2: ({ children }) => (
      <Title order={2} mt="xl" mb="md"
        c={textColor}
        styles={(theme) => ({
          root: {
            color: theme.colors.brand[6],
            // No `clear`: headings and following text keep flowing around a
            // bleeding/floated element (Figure, side InfoBox, "Napsali jsme")
            // until it ends — no forced gap. See DESIGN.md → Bleed.
          },
        })}
      >
        {children}
      </Title>
    ),

    h3: ({ children }) => (
      <Title order={3} mt="lg" mb="md"
        c={textColor}>
        {children}
      </Title>
    ),
    
    p: ({ children }) => (
      <Text component="div" className="md-p" mb="md" size="lg" fz={ARTICLE_BODY_FONT_SIZE} c={textColor}>
        {children}
      </Text>
    ),

    a: ({ children, href }) => (
      <Anchor
        href={href}
        underline='always'
        target="_blank"
        rel="noopener noreferrer"
        c={textColor || linkColor || theme.colors.brand[6]}
      > 
        {children}
      </Anchor>
    ),
    
    img: (props) => {
      const imageSrc = props.src
        ? props.src.startsWith('http')
          ? props.src
          : `/clanek/_articles/${slug}/images/${props.src.replace('images/', '')}`
        : '';

      // Nativní responzivní obrázek: drží PŘIROZENÝ poměr stran (žádné vnucené
      // 800×400 → 2:1, které deformovalo čtvercové/na výšku obrázky). Export má
      // images.unoptimized, takže next/image tu stejně nic nepřidával.
      return (
        <img
          src={imageSrc}
          alt={props.alt || ''}
          loading="lazy"
          style={{ display: 'block', maxWidth: '100%', height: 'auto', margin: '24px auto' }}
        />
      );
    },

    // Table components
    table: ({ children }) => (
      <div style={{ overflowX: 'auto', margin: '20px 0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          {children}
        </table>
      </div>
    ),
    thead: ({ children }) => (
      <thead style={{ backgroundColor: theme.colors.background[2] }}>
        {children}
      </thead>
    ),
    tr: ({ children }) => (
      <tr style={{ borderBottom: '1px solid #ddd' }}>
        {children}
      </tr>
    ),
    th: ({ children }) => (
      <th style={{ padding: '8px', fontWeight: 'bold', textAlign: 'left' }}>
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td style={{ padding: '8px', textAlign: 'left' }}>
        {children}
      </td>
    ),

    ScrollyTelling: (props) => {
      const { yamlFile, ...rest } = props as any;
      // scrollytelling.yaml = výchozí; další soubory jsou ve scope.scrollyData (víc scrollytellingů v jednom článku)
      const extra = (mdxSource.scope as any)?.scrollyData as Record<string, any> | undefined;
      const data = (yamlFile && extra?.[yamlFile]) || scrollyContent;
      if (!data) {
        return <div className="text-red-500">Scrollytelling content not found</div>;
      }

      return (
        <ScrollyTelling
          steps={data.steps}
          defaultContent={data.defaultContent}
          textAlignment={data.textAlignment}
          className="my-8"
          slug={slug}
          {...rest}
        />
      );
    },

    // Rolovací glóbus, který se mezi zeměmi plynule otáčí a jde chytit: <GlobusScrolly dataFile="svet.json" /> (texty ve scrollytelling.yaml)
    GlobusScrolly: ({ dataFile }) => (
      scrollyContent ? <GlobusScrolly content={scrollyContent as any} dataFile={dataFile} slug={slug} /> : <div className="text-red-500">Scrollytelling content not found</div>
    ),

    // Glóbus s příchodem nového roku podle časových pásem, na Silvestra živě: <PulnocGlobus />
    PulnocGlobus: () => <PulnocGlobus slug={slug} />,

    Timeline: ({ yamlFile }) => {
      const timelineData = (mdxSource.scope as any)?.timelineData as Record<string, any> | undefined;
      const content = yamlFile ? timelineData?.[yamlFile] : undefined;

      if (!content) {
        return <div className="text-red-500">Timeline content not found</div>;
      }

      return <Timeline content={content} slug={slug} className="my-8" />;
    },

    // Wavy alternative to Timeline (same YAML): <RouteTimeline yamlFile="…" />
    RouteTimeline: ({ yamlFile }) => {
      const timelineData = (mdxSource.scope as any)?.timelineData as Record<string, any> | undefined;
      const content = yamlFile ? timelineData?.[yamlFile] : undefined;

      if (!content) {
        return <div className="text-red-500">RouteTimeline content not found</div>;
      }

      return <RouteTimelineFromYaml content={content} slug={slug} />;
    },

    RelatedArticles: (props) => {
      const pool = ((mdxSource.scope as any)?.relatedArticlesPool as Article[] | undefined) ?? [];
      // Dolní box přes celou šíři (karty po třech): vždy celé řady bez děr – aspoň 6 karet, při delším ručním
      // bez rucniho seznamu 6). Chybějící místa doplní nejpříbuznější články z poolu (seřazeného podle
      // společných tagů v lib/articles.ts). Boční box (position/float) a jiné presety necháváme beze změny.
      const plny = !props.position && !props.float && (!props.preset || props.preset === 'cards');
      let extra: Record<string, unknown> = {};
      if (plny && !props.filter && !props.tag) {
        const known = new Set(pool.map((a) => a.slug));
        const rucni: string[] = (props.slugs ?? []).filter((s: string) => known.has(s));
        const cil = Math.max(6, Math.ceil(rucni.length / 3) * 3);
        const doplnek = pool.map((a) => a.slug).filter((s) => !rucni.includes(s)).slice(0, cil - rucni.length);
        extra = { slugs: [...rucni, ...doplnek], count: cil };
      }
      return (
        <RelatedArticlesComponent
          pool={pool}
          articleBasePath="/clanek"
          authorBasePath="/autor"
          locale="cs-CZ"
          {...props}
          {...extra}
        />
      );
    },

    // S titulkem (title/subtitle/source) se vložené HTML – typicky statický SVG graf – zabalí do ChartCard
    // (stejný rámeček, logo a zdroj jako ostatní grafy); bez titulku zůstává holý embed (mapy, iframy).
    // `wide` = graf vyčnívá z textového sloupce do okrajů na obě strany (sdílené --dt-bleed-pull jako fotky;
    // na mobilu se nic nemění). Pro grafy, kterým sloupec nestačí (Sankey v článku o koalicích, 5. 11. 2026).
    HtmlEmbed: ({ file, title, subtitle, source, wide, ...rest }) => {
      const htmlEmbedData = (mdxSource.scope as any)?.htmlEmbedData as Record<string, string> | undefined;
      const htmlContent = file ? htmlEmbedData?.[file] : undefined;
      const embed = <HtmlEmbed file={file} slug={slug} htmlContent={htmlContent} {...rest} />;
      const out = title || subtitle || source ? <ChartCard title={title} subtitle={subtitle} source={source}>{embed}</ChartCard> : embed;
      return wide ? <div className="dt-wide">{out}</div> : out;
    },

    AttendanceSwarm: ({ dataFile, title, subtitle, source }: { dataFile?: string; title?: string; subtitle?: string; source?: string }) => {
      const attendanceSwarmData = (mdxSource.scope as any)?.attendanceSwarmData as Record<string, any[]> | undefined;
      return <AttendanceSwarm attendanceSwarmData={attendanceSwarmData} dataFile={dataFile} title={title} subtitle={subtitle} source={source} />;
    },

    VegaChart: ({ dataFile }: { dataFile?: string }) => {
      const vegaChartData = (mdxSource.scope as any)?.vegaChartData as Record<string, any> | undefined;
      const spec = dataFile ? vegaChartData?.[dataFile] : undefined;
      if (!dataFile || !spec) {
        return <div className="text-red-500">VegaChart data not found for {dataFile}</div>;
      }
      return <VegaChart spec={spec} />;
    },

    ChartRow,
    AnimatedBars,
    CduPredictionTimeline,
    CduThresholdDots,
    BrazilPredictionTimeline,
    BrazilRunoffDots,
    BrazilCandidatesBars,
    BrazilRunoffAggregators,
    BrazilRunoffTimeline,
    BrazilRunoffStates,
    BrazilGainsChart,
    BrazilRegionsChart,
    BrazilMunicipalMap,
    SerbiaNightTimeline,
    VanocniOkna,
    VanocniMapa,
    SerbiaVotesChart,
    ObceKandidatkyMap,
    ObceStranyMap,
    ObceVoliciMap,
    ObceHodnotaMap: (props: any) => (
      <ObceHodnotaMap {...props} data={((mdxSource.scope as any)?.obceHodnotaData as Record<string, any> | undefined)?.[props.dataFile]} />
    ),
    Tipovacka: (props: any) => <Tipovacka {...props} data={((mdxSource.scope as any)?.jaciJsmeData as Record<string, any> | undefined)?.[props.dataFile]} />,
    PosuvnikTehdyDnes: (props: any) => <PosuvnikTehdyDnes {...props} data={((mdxSource.scope as any)?.jaciJsmeData as Record<string, any> | undefined)?.[props.dataFile]} />,
    OdNarozeni: (props: any) => <OdNarozeni {...props} data={((mdxSource.scope as any)?.jaciJsmeData as Record<string, any> | undefined)?.[props.dataFile]} />,
    OkresyMalemapy: (props: any) => <OkresyMalemapy {...props} data={((mdxSource.scope as any)?.jaciJsmeData as Record<string, any> | undefined)?.[props.dataFile]} />,
    Demonstrace1989Map: (props: any) => <Demonstrace1989Map {...props} data={((mdxSource.scope as any)?.jaciJsmeData as Record<string, any> | undefined)?.[props.dataFile]} />,
    KalkulackaMapa,
    SenatPredikceMapa,
    SenatDruheKolo,
    SenatSlozeni,
    SenatTecky,
    SenatVitezoveMapa,
    ObceKvPredikceMapa,
    ObceKvVysledkyMapa,
    OkrskyKvMapa,
    ObceUcastMap,
    SenatVysledkyMapa,
    ZivyPrenos: (props: any) => <ZivyPrenos slug={slug} {...props} />,

  };

  const content = (
    <Paper
      shadow="0"
      p="md"
      pt="xl"
      className={leadBig ? 'markdown-content article-lead-big' : 'markdown-content'}
      c="brandNavy.9"
      styles={{
        root: {
          backgroundColor: backgroundColor || theme.colors.background[1],
        }
      }}
    >
      <Stack gap="md">
        {title && !hideTitle && (
          <Title
            order={1}
            size="h1"
            fw={ARTICLE_TITLE_WEIGHT}
            c={textColor}
            className="article-hero-title"
            styles={{
              root: {
                color: textColor || theme.colors.brand[6],
                // Size is responsive via .article-hero-title in globals.css
                // (2.625rem ≥769px / 2rem ≤768px); no inline fontSize here –
                // inline would beat the media query.
              }
            }}
          >
            {fixCzechTypography(title)}
          </Title>
        )}

        {date && author ? (
          <ArticleByline
            author={author}
            translator={translator}
            date={date}
            shareUrl={shareUrl ?? ''}
            shareTitle={title ?? ''}
            readingMinutes={readingMinutes}
          />
        ) : date ? (
          <>
            <Text size="sm" c={textColor || 'dimmed'}>
              {new Date(date).toLocaleDateString('cs-CZ')}
            </Text>
            <PreferredSource />
          </>
        ) : null}

        <div className="article-content">
          {htmlContent ? <RawHtmlEmbed html={htmlContent} assetBasePath={`/clanek/_articles/${slug}`} /> : null}
          <MdxClient {...mdxSource} components={components} />
        </div>

        {withSupportBanner ? (
          <div style={{ clear: 'both', marginTop: '0.5rem' }}>
            <SupportBanner />
          </div>
        ) : null}
      </Stack>
    </Paper>
  );

  // Conditionally wrap with Container. Link colours for the article body come
  // from `.article-links` rules in app/globals.css; the optional per-article
  // textColor is passed down as a CSS custom property.
  return withContainer ? (
    <Container
      size="md"
      // Narrower reading column (800px) after The Nerve, vs. Mantine size="md"
      // (960px). Text ends up ~736px wide after the container + Paper padding.
      maw={ARTICLE_MAX_WIDTH}
      pb="lg"
      className="article-links"
      style={{
        overflow: 'visible',
        ...(textColor || linkColor ? ({ '--article-link-color': textColor || linkColor } as React.CSSProperties) : {}),
      }}
    >
      {content}
    </Container>
  ) : content;
}
