'use client';

import { useState, useMemo } from 'react';
import EvalCard from './EvalCard';
import Filters from './Filters';
import styles from './EvalCardsGrid.module.css';

export default function EvalCardsGrid({ evaluations }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBenchmark, setSelectedBenchmark] = useState('all');

  // Extract unique benchmarks from evaluation_id (format: "benchmark/model/uuid")
  const benchmarks = useMemo(() => {
    const benchmarkSet = new Set();
    evaluations.forEach(item => {
      if (item.evaluation_id) {
        const benchmark = item.evaluation_id.split('/')[0];
        benchmarkSet.add(benchmark);
      }
    });
    return Array.from(benchmarkSet).sort();
  }, [evaluations]);

  // Filter evaluations
  const filteredEvaluations = useMemo(() => {
    return evaluations.filter(evaluation => {
      // Filter by benchmark
      if (selectedBenchmark !== 'all') {
        const evalBenchmark = evaluation.evaluation_id?.split('/')[0];
        if (evalBenchmark !== selectedBenchmark) {
          return false;
        }
      }

      // Filter by model name search
      if (searchQuery.trim()) {
        const modelName = evaluation.model_info?.name?.toLowerCase() || '';
        const query = searchQuery.toLowerCase();
        if (!modelName.includes(query)) {
          return false;
        }
      }

      return true;
    });
  }, [evaluations, selectedBenchmark, searchQuery]);

  return (
    <>
      <Filters
        benchmarks={benchmarks}
        selectedBenchmark={selectedBenchmark}
        onBenchmarkChange={setSelectedBenchmark}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <p className={styles.count}>
        Showing {filteredEvaluations.length} of {evaluations.length} evaluation{evaluations.length !== 1 ? 's' : ''}
      </p>

      {filteredEvaluations.length === 0 ? (
        <div className={styles.empty}>
          <p>No evaluations match your filters.</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {filteredEvaluations.map((evaluation, idx) => (
            <EvalCard key={evaluation.evaluation_id || idx} evaluation={evaluation} />
          ))}
        </div>
      )}
    </>
  );
}
