import type { Metadata } from 'next';
import './globals.css';
import { ExpenseProvider } from '@/context/ExpenseContext';

export const metadata: Metadata = {
  title: 'Expense Tracker',
  description: 'Manage your finances beautifully.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ExpenseProvider>
          {children}
        </ExpenseProvider>
      </body>
    </html>
  );
}
