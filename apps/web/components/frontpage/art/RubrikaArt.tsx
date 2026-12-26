import { withReadingTime, type Article } from '@/components/common/getArticles';
import CardArt from './CardArt';
import art from './art.module.css';
import styles from './rubrika.module.css';

// Výpis celé rubriky ve vzhledu nové homepage (Kateřina 26. 12. 2026): nadpis v rámečku
// vsazený do linky v barvě rubriky, pod ním karty bez rámečků ve třech sloupcích.
// Nahrazuje na webu DataTimes barevný pás ArticlesSection (ten dál používají ostatní weby).

interface Props {
  title: string;
  articles: Article[];
  /** Barva rubriky: token palety "scale.index" nebo hex. */
  color: string;
  /** Téma, které je už v nadpisu – na kartách se jako štítek neopakuje. */
  skipTag?: string;
  /** h2, když má stránka vlastní h1 nad výpisem (autor/ka, volební speciál). */
  heading?: 'h1' | 'h2';
}

function cssColor(spec: string): string {
  const m = /^([A-Za-z]+)\.(\d)$/.exec(spec.trim());
  return m ? `var(--mantine-color-${m[1]}-${m[2]})` : spec;
}

export default function RubrikaArt({ title, articles, color, skipTag, heading: Heading = 'h1' }: Props) {
  return (
    <section className={art.section} style={{ ['--rubrika' as string]: cssColor(color) }}>
      <header className={`${art.head} ${art.headStred}`}>
        <Heading className={`${art.heading} ${art.verzalky}`}><span>{title}</span></Heading>
      </header>
      <div className={styles.grid}>
        {articles.map((a) => (
          <CardArt key={a.slug} article={withReadingTime(a)} size="mid" skipTag={skipTag}
            titleAs={Heading === 'h1' ? 'h2' : 'h3'} />
        ))}
      </div>
    </section>
  );
}
