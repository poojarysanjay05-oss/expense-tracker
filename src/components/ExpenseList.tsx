'use client';

import React from 'react';
import styles from './ExpenseList.module.css';
import { useExpense } from '@/context/ExpenseContext';
import CategoryBadge from './CategoryBadge';
import { classNames } from '@/lib/utils';

export default function ExpenseList() {
  const { state, dispatch } = useExpense();

  const handleDelete = (id: string) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  };

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const formatAmount = (amount: number, type: 'income' | 'expense') => {
    const sign = type === 'income' ? '+' : '-';
    const formattedAmount = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
    return `${sign}${formattedAmount}`;
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Recent Transactions</h3>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th className={styles.amountHeader}>Amount</th>
              <th className={styles.actionHeader}>Action</th>
            </tr>
          </thead>
          <tbody>
            {state.transactions.length === 0 ? (
              <tr>
                <td colSpan={5} className={styles.emptyState}>
                  No transactions yet. Add one to get started!
                </td>
              </tr>
            ) : (
              state.transactions.map((t) => (
                <tr key={t.id} className={styles.row}>
                  <td className={styles.date}>{formatDate(t.date)}</td>
                  <td className={styles.description}>{t.title}</td>
                  <td>
                    <CategoryBadge category={t.category} />
                  </td>
                  <td
                    className={classNames(
                      styles.amount,
                      t.type === 'income' ? styles.income : styles.expense
                    )}
                  >
                    {formatAmount(t.amount, t.type)}
                  </td>
                  <td className={styles.actionCell}>
                    <button
                      className={styles.deleteButton}
                      onClick={() => handleDelete(t.id)}
                      aria-label="Delete transaction"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M3 6h18"></path>
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                      </svg>
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
