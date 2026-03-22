# Antigravity Expense Tracker

A beautiful, responsive, completely custom expense tracker web application built entirely around the `design-tokens.ts` color, typography, and spacing system.

## Features
- **Custom Design System**: Uses 100% vanilla CSS variables powered by design tokens for colors, spacing, radius, and fonts.
- **Dynamic Dashboard**: Responsive grid layout with overview statistics.
- **Transaction Management**: Add expense/income entries with categories.
- **Status Cards**: Real-time totals for balance, income, and expenses with trend tracking.
- **Interactive SVG Charts**: Pure SVG donut charts showing expenses broken down by category (Food, Transport, Shopping, Health, Entertainment, Other).
- **Dark Mode UI**: Clean, modern dark aesthetic.

## Tech Stack
- Next.js 14 (App Router)
- React
- TypeScript
- Vanilla CSS Modules (No Tailwind)

## Setup and Running

Since Node.js via NVM might not be available in all your terminal sessions automatically, make sure you've loaded `nvm` if your terminal says `command not found: npm`.

1. **Initialize NVM in your terminal** (if needed):
   ```bash
   export NVM_DIR="$HOME/.nvm"
   [ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
   ```

2. **Install modules**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **View**: Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure
- `src/app/page.tsx`: Main dashboard and layout.
- `src/components/`: Reusable, modular UI components (`StatCard`, `ExpenseList`, `DonutChart`, `CategoryBadge`, `AddExpenseModal`, `Sidebar`).
- `src/context/ExpenseContext.tsx`: React Context for managing application state.
- `src/lib/tokens.ts` / `src/app/globals.css`: Core design definitions.
