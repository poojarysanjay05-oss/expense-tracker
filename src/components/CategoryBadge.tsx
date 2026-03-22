import React from 'react';
import styles from './CategoryBadge.module.css';
import { Category } from '@/context/ExpenseContext';
import { classNames } from '@/lib/utils';

interface CategoryBadgeProps {
  category: Category;
}

export default function CategoryBadge({ category }: CategoryBadgeProps) {
  const categoryColorClass = {
    Food: styles.yellow,
    Transport: styles.blue,
    Shopping: styles.purple,
    Health: styles.green,
    Entertainment: styles.red,
    Income: styles.green,
    Other: styles.neutral,
  }[category] || styles.neutral;

  return (
    <span className={classNames(styles.badge, categoryColorClass)}>
      {category}
    </span>
  );
}
