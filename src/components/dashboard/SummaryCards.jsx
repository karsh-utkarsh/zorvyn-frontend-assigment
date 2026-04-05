// src/components/dashboard/SummaryCards.jsx
import { useMemo } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { StatCard } from '../shared/StatCard.jsx';
import { computeSummary } from '../../utils/finance.js';
import { formatCurrency } from '../../utils/formatters.js';

export function SummaryCards() {
  const { state } = useApp();
  const stats = useMemo(() => computeSummary(state.transactions), [state.transactions]);

  const cards = [
    {
      label: 'Total Balance',
      value: formatCurrency(stats.balance),
      sub: '↑ 8.2% vs last month',
      subUp: true,
      accentColor: 'var(--blue-600)',
      icon: (
        <svg width="40" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--blue-600)" strokeWidth="2">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
    },
    {
      label: 'Total Income',
      value: formatCurrency(stats.income),
      sub: '↑ 12.5% vs last month',
      subUp: true,
      accentColor: 'var(--green-600)',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--green-600)" strokeWidth="2">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      ),
    },
    {
      label: 'Total Expenses',
      value: formatCurrency(stats.expense),
      sub: '↓ 3.1% vs last month',
      subUp: false,
      accentColor: 'var(--red-600)',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--red-600)" strokeWidth="2">
          <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
          <polyline points="17 18 23 18 23 12" />
        </svg>
      ),
    },
    {
      label: 'Transactions',
      value: stats.count,
      sub: null,
      accentColor: 'var(--amber-600)',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--amber-600)" strokeWidth="2">
          <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
          <line x1="1" y1="10" x2="23" y2="10" />
        </svg>
      ),
    },
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '16px',
      marginBottom: '24px',
    }}>
      {cards.map((c) => (
        <StatCard key={c.label} {...c} />
      ))}
    </div>
  );
}
