// src/components/dashboard/SpendingChart.jsx
import { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../../context/AppContext.jsx';
import { computeCategoryTotals } from '../../utils/finance.js';
import { CATEGORY_META } from '../../data/transactions.js';
import { formatCurrency, clampPct } from '../../utils/formatters.js';

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div style={{
      background: '#fff',
      border: '1px solid var(--gray-200)',
      borderRadius: 'var(--radius-md)',
      padding: '9px 13px',
      boxShadow: 'var(--shadow-md)',
      fontSize: '13px',
    }}>
      <div style={{ fontWeight: 600, color: 'var(--gray-800)' }}>{d.name}</div>
      <div style={{ color: d.payload.color, fontWeight: 600 }}>{formatCurrency(d.value)}</div>
    </div>
  );
}

export function SpendingChart() {
  const { state } = useApp();

  const data = useMemo(() => {
    const totals = computeCategoryTotals(state.transactions);
    return Object.entries(totals)
      .sort((a, b) => b[1] - a[1])
      .map(([name, value]) => ({
        name,
        value,
        color: CATEGORY_META[name]?.color || '#94A3B8',
        emoji: CATEGORY_META[name]?.emoji || '📦',
      }));
  }, [state.transactions]);

  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div style={{
      background: '#fff',
      borderRadius: 'var(--radius-lg)',
      padding: '20px 22px',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--gray-100)',
    }}>
      <div style={{ marginBottom: '4px' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '15px', fontWeight: 600, color: 'var(--gray-900)' }}>
          Spending Breakdown
        </div>
        <div style={{ fontSize: '12px', color: 'var(--gray-400)', marginTop: '1px' }}>By category</div>
      </div>

      <div style={{ height: '180px', marginTop: '12px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={52}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} strokeWidth={0} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', marginTop: '12px' }}>
        {data.slice(0, 5).map((d) => (
          <div key={d.name} style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '12px',
          }}>
            <span style={{
              width: '8px', height: '8px',
              borderRadius: '2px',
              background: d.color,
              flexShrink: 0,
            }} />
            <span style={{ color: 'var(--gray-600)', flex: 1 }}>{d.emoji} {d.name}</span>
            <span style={{ fontWeight: 600, color: 'var(--gray-700)' }}>
              {clampPct(d.value, total)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
