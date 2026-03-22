import React from 'react';
import styles from './StatCard.module.css';
import { classNames } from '@/lib/utils';

interface StatCardProps {
  title: string;
  amount: number;
  trend?: number;
  type?: 'neutral' | 'positive' | 'negative';
  icon?: React.ReactNode;
}

export default function StatCard({ title, amount, trend, type = 'neutral', icon }: StatCardProps) {
  const formattedAmount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {icon && <div className={styles.iconWrapper}>{icon}</div>}
      </div>
      <div className={styles.amount}>{formattedAmount}</div>
      {trend !== undefined && (
        <div className={classNames(styles.trend, styles[type])}>
          {trend > 0 ? '+' : ''}{trend}% from last month
        </div>
      )}
    </div>
  );
}
