import styles from './EvalCard.module.css';

export default function EvalCard({ evaluation }) {
  const {
    evaluation_id,
    model_info,
    evaluation_results,
    source_metadata,
  } = evaluation;

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.modelName}>{model_info?.name || 'Unknown Model'}</h3>
        <p className={styles.evalId}>{evaluation_id}</p>
      </div>

      {source_metadata?.source_name && (
        <div className={styles.source}>
          <span className={styles.sourceLabel}>Source:</span> {source_metadata.source_name}
        </div>
      )}

      <div className={styles.results}>
        <h4 className={styles.resultsTitle}>Results</h4>
        {evaluation_results && evaluation_results.length > 0 ? (
          <div className={styles.scores}>
            {evaluation_results.map((result, idx) => (
              <div key={idx} className={styles.scoreItem}>
                <span className={styles.scoreName}>{result.evaluation_name}</span>
                <span className={styles.scoreValue}>
                  {result.score_details?.score?.toFixed(4) || 'N/A'}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className={styles.noResults}>No results available</p>
        )}
      </div>

      {model_info?.developer && (
        <div className={styles.footer}>
          <span className={styles.developer}>by {model_info.developer}</span>
        </div>
      )}
    </div>
  );
}
