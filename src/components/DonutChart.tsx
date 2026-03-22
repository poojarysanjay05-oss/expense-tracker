import React from 'react';
import styles from './DonutChart.module.css';

interface DataPoint {
  label: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  data: DataPoint[];
  total: number;
}

export default function DonutChart({ data, total }: DonutChartProps) {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  let currentOffset = 0;

  return (
    <div className={styles.container}>
      <svg width="200" height="200" viewBox="0 0 200 200">
        <circle
          cx="100"
          cy="100"
          r={radius}
          fill="transparent"
          stroke="var(--color-neutral-700)"
          strokeWidth="20"
        />
        {data.map((point, index) => {
          const dashArray = `${(point.value / total) * circumference} ${circumference}`;
          const dashOffset = -currentOffset;
          currentOffset += (point.value / total) * circumference;

          return (
            <circle
              key={index}
              cx="100"
              cy="100"
              r={radius}
              fill="transparent"
              stroke={point.color}
              strokeWidth="20"
              strokeDasharray={dashArray}
              strokeDashoffset={dashOffset}
              className={styles.segment}
              transform="rotate(-90 100 100)"
            />
          );
        })}
      </svg>
      <div className={styles.centerText}>
        <span className={styles.totalLabel}>Total</span>
        <span className={styles.totalValue}>
          ${total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </span>
      </div>
    </div>
  );
}
