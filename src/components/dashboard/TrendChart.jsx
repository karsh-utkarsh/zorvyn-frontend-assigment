// src/components/dashboard/TrendChart.jsx
import { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { useApp } from '../../context/AppContext.jsx';
import { computeMonthlyData } from '../../utils/finance.js';

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#fff',
      border: '1px solid var(--gray-200)',
      borderRadius: 'var(--radius-md)',
      padding: '10px 14px',
      boxShadow: 'var(--shadow-md)',
      fontSize: '13px',
    }}>
      <div style={{ fontWeight: 600, color: 'var(--gray-800)', marginBottom: '6px' }}>{label}</div>
      {payload.map((p) => (
        <div key={p.name} style={{ color: p.color, display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span>{p.name}:</span>
          <span style={{ fontWeight: 600 }}>
            ₹{p.value.toLocaleString('en-IN')}
          </span>
        </div>
      ))}
    </div>
  );
}

export function TrendChart() {
  const { state } = useApp();
  const data = useMemo(() => computeMonthlyData(state.transactions), [state.transactions]);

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
          Balance Trend
        </div>
        <div style={{ fontSize: '12px', color: 'var(--gray-400)', marginTop: '1px' }}>
          Monthly income vs expenses
        </div>
      </div>

      <div style={{ height: '240px', marginTop: '16px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="30%" barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-100)" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fill: 'var(--gray-400)', fontSize: 11, fontFamily: 'DM Sans' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'var(--gray-400)', fontSize: 11, fontFamily: 'DM Sans' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => v >= 1000 ? `₹${(v / 1000).toFixed(0)}k` : `₹${v}`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              formatter={(val) => (
                <span style={{ fontSize: '12px', color: 'var(--gray-500)', fontFamily: 'DM Sans' }}>{val}</span>
              )}
            />
            <Bar dataKey="income" name="Income" fill="#2563EB" radius={[5, 5, 0, 0]} fillOpacity={0.9} />
            <Bar dataKey="expense" name="Expenses" fill="#EF4444" radius={[5, 5, 0, 0]} fillOpacity={0.85} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
