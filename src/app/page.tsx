'use client';

import React, { useState } from 'react';
import styles from './page.module.css';
import Sidebar from '@/components/Sidebar';
import StatCard from '@/components/StatCard';
import ExpenseList from '@/components/ExpenseList';
import DonutChart from '@/components/DonutChart';
import AddExpenseModal from '@/components/AddExpenseModal';
import { useExpense } from '@/context/ExpenseContext';

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { state } = useExpense();

  const totalIncome = state.transactions
    .filter(t => t.type === 'income')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalExpense = state.transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = totalIncome - totalExpense;

  const expensesByCategory = state.transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {} as Record<string, number>);

  const colorMap: Record<string, string> = {
    Food: 'var(--color-yellow-500)',
    Transport: 'var(--color-blue-500)',
    Shopping: 'var(--color-purple-500)',
    Health: 'var(--color-green-500)',
    Entertainment: 'var(--color-red-500)',
    Other: 'var(--color-neutral-500)',
  };

  const chartData = Object.entries(expensesByCategory).map(([category, value]) => ({
    label: category,
    value,
    color: colorMap[category] || 'var(--color-neutral-500)',
  }));

  const chartTotal = chartData.reduce((acc, curr) => acc + curr.value, 0);

  const WalletIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"></path>
      <path d="M4 6v12c0 1.1.9 2 2 2h14v-4"></path>
      <path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z"></path>
    </svg>
  );

  const ArrowUpIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="19" x2="12" y2="5"></line>
      <polyline points="5 12 12 5 19 12"></polyline>
    </svg>
  );

  const ArrowDownIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <polyline points="19 12 12 19 5 12"></polyline>
    </svg>
  );

  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.main}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.greeting}>Overview</h1>
            <p className={styles.date}>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          <button className={styles.addButton} onClick={() => setIsModalOpen(true)}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
            Add Transaction
          </button>
        </div>

        <div className={styles.statsGrid}>
          <StatCard
            title="Total Balance"
            amount={balance}
            icon={<WalletIcon />}
          />
          <StatCard
            title="Total Income"
            amount={totalIncome}
            type="positive"
            icon={<ArrowUpIcon />}
            trend={12}
          />
          <StatCard
            title="Total Expenses"
            amount={totalExpense}
            type="negative"
            icon={<ArrowDownIcon />}
            trend={-4.5}
          />
        </div>

        <div className={styles.contentGrid}>
          <div className={styles.chartSection}>
            <h3 className={styles.sectionTitle}>Expense Breakdown</h3>
            <div className={styles.chartContainer}>
              {chartData.length > 0 ? (
                <>
                  <DonutChart data={chartData} total={chartTotal} />
                  <div className={styles.legend}>
                    {chartData.map((d, i) => (
                      <div key={i} className={styles.legendItem}>
                        <div className={styles.legendColor} style={{ backgroundColor: d.color }}></div>
                        <span className={styles.legendLabel}>{d.label}</span>
                        <span className={styles.legendValue}>
                          ${d.value.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className={styles.emptyChart}>No expenses to show.</div>
              )}
            </div>
          </div>
          <div className={styles.listSection}>
            <ExpenseList />
          </div>
        </div>
      </main>

      <AddExpenseModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
