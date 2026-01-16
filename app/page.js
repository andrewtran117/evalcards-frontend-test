import { getEvaluations } from '@/lib/dataset';
import EvalCardsGrid from '@/components/EvalCardsGrid';
import styles from './page.module.css';

export default async function Home() {
  const evaluations = await getEvaluations();

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>EvalCards</h1>
          <p className={styles.subtitle}>
            AI Evaluation Results from the EvalEval Coalition
          </p>
        </header>

        {evaluations.length === 0 ? (
          <div className={styles.empty}>
            <p>No evaluations found. Check your dataset connection.</p>
          </div>
        ) : (
          <EvalCardsGrid evaluations={evaluations} />
        )}
      </div>
    </main>
  );
}
