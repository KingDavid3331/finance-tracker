# Finance Tracker

A personal finance tracker to log income and expenses and visualize spending habits.

## Features

- Email/password authentication (NextAuth.js)
- Log income and expense transactions with category, date, and notes
- Dashboard: balance summary, monthly income vs expenses bar chart, spending by category pie chart
- Filter transactions by date range and category
- Edit and delete transactions
- Custom categories with color coding (6 defaults seeded on registration)

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Auth:** NextAuth.js (JWT sessions, credentials provider)
- **ORM:** Prisma
- **Database:** PostgreSQL

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL running locally

### Setup

```bash
npm install
cp .env.example .env  # fill in DATABASE_URL and NEXTAUTH_SECRET
npx prisma migrate dev
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Environment Variables

```
DATABASE_URL=postgresql://user@localhost:5432/finance_tracker
NEXTAUTH_SECRET=your_random_secret
NEXTAUTH_URL=http://localhost:3000
```

## Project Structure

```
app/
  page.jsx                        # Dashboard (protected)
  transactions/page.jsx           # Transaction list with filters
  transactions/new/page.jsx       # Add transaction
  transactions/[id]/edit/page.jsx # Edit transaction
  categories/page.jsx             # Manage categories
  auth/signin/page.jsx            # Login/Register
  api/                            # API routes
components/
  Nav.jsx, SummaryCards.jsx, MonthlyChart.jsx
  CategoryPieChart.jsx, TransactionForm.jsx
  TransactionList.jsx, TransactionFilters.jsx
lib/
  prisma.js, auth.js, getSession.js
prisma/schema.prisma
```
