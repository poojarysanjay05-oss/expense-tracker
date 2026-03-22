'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';

export type Category = 'Food' | 'Transport' | 'Shopping' | 'Health' | 'Entertainment' | 'Income' | 'Other';
export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  category: Category;
  date: string;
  type: TransactionType;
}

interface ExpenseState {
  transactions: Transaction[];
}

type ExpenseAction =
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'DELETE_TRANSACTION'; payload: string };

const initialState: ExpenseState = {
  transactions: [
    { id: '1', title: 'Salary', amount: 5000, category: 'Income', date: '2026-03-01', type: 'income' },
    { id: '2', title: 'Groceries', amount: 150, category: 'Food', date: '2026-03-05', type: 'expense' },
    { id: '3', title: 'Uber', amount: 25, category: 'Transport', date: '2026-03-08', type: 'expense' },
    { id: '4', title: 'Netflix', amount: 15, category: 'Entertainment', date: '2026-03-10', type: 'expense' },
    { id: '5', title: 'Gym Membership', amount: 50, category: 'Health', date: '2026-03-12', type: 'expense' },
    { id: '6', title: 'Dinner at Mario\'s', amount: 80, category: 'Food', date: '2026-03-15', type: 'expense' },
    { id: '7', title: 'Freelance work', amount: 800, category: 'Income', date: '2026-03-20', type: 'income' },
  ],
};

const expenseReducer = (state: ExpenseState, action: ExpenseAction): ExpenseState => {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions].sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        ),
      };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };
    default:
      return state;
  }
};

const ExpenseContext = createContext<{
  state: ExpenseState;
  dispatch: React.Dispatch<ExpenseAction>;
} | null>(null);

export const ExpenseProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(expenseReducer, initialState);

  return (
    <ExpenseContext.Provider value={{ state, dispatch }}>
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpense = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpense must be used within an ExpenseProvider');
  }
  return context;
};
