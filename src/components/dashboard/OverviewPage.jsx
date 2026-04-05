

import { SummaryCards } from './SummaryCards.jsx';
import { TrendChart } from './TrendChart.jsx';
import { SpendingChart } from './SpendingChart.jsx';
import { RecentTransactions } from './RecentTransactions.jsx';

export function OverviewPage({ onViewTransactions }) {
  return (
    <div>
      <SummaryCards />

      {/* Charts row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: '16px',
        marginBottom: '24px',
      }}>
        <TrendChart />
        <SpendingChart />
      </div>

      <RecentTransactions onViewAll={onViewTransactions} />
    </div>
  );
}
