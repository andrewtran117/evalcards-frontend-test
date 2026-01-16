'use client';

import styles from './Filters.module.css';

export default function Filters({ benchmarks, selectedBenchmark, onBenchmarkChange, searchQuery, onSearchChange }) {
  return (
    <div className={styles.filters}>
      <div className={styles.searchBox}>
        <input
          type="text"
          placeholder="🔍 Search models..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      <div className={styles.dropdownBox}>
        <label className={styles.label}>Benchmark:</label>
        <select
          value={selectedBenchmark}
          onChange={(e) => onBenchmarkChange(e.target.value)}
          className={styles.dropdown}
        >
          <option value="all">All</option>
          {benchmarks.map((benchmark) => (
            <option key={benchmark} value={benchmark}>
              {benchmark}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
