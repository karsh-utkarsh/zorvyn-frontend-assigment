// src/components/insights/InsightsPage.jsx
import { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts';
import { useApp } from '../../context/AppContext.jsx';
import {
  computeSummary,
  computeCategoryTotals,
  computeMonthlyData,
  computeSavingsRate,
} from '../../utils/finance.js';
import { CATEGORY_META } from '../../data/transactions.js';
import { formatCurrency, clampPct } from '../../utils/formatters.js';

function InsightCard({ emoji, label, value, desc, accentBg = 'var(--blue-50)', accentColor = 'var(--blue-600)' }) {
  return (
    <div style={{
      background: '#fff',
      borderRadius: 'var(--radius-lg)',
      padding: '20px',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--gray-100)',
      animation: 'fadeIn 0.4s ease both',
    }}>
      <div style={{
        width: '44px', height: '44px',
        borderRadius: 'var(--radius-md)',
        background: accentBg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '22px',
        marginBottom: '12px',
      }}>
        {emoji}
      </div>
      <div style={{ fontSize: '11px', fontWeight: 600, color: 'var(--gray-400)', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '4px' }}>
        {label}
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 700, color: 'var(--gray-900)', lineHeight: 1.1 }}>
        {value}
      </div>
      <div style={{ fontSize: '12px', color: 'var(--gray-500)', marginTop: '5px' }}>{desc}</div>
    </div>
  );
}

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
      <div style={{ fontWeight: 600, color: 'var(--gray-800)', marginBottom: '4px' }}>{label}</div>
      {payload.map((p) => (
        <div key={p.name} style={{ color: p.stroke }}>
          {p.name}: <strong>₹{p.value.toLocaleString('en-IN')}</strong>
        </div>
      ))}
    </div>
  );
}

export function InsightsPage() {
  const { state } = useApp();

  const { income, expense, balance } = useMemo(
    () => computeSummary(state.transactions),
    [state.transactions]
  );

  const categoryTotals = useMemo(
    () => computeCategoryTotals(state.transactions),
    [state.transactions]
  );

  const monthlyData = useMemo(
    () => computeMonthlyData(state.transactions),
    [state.transactions]
  );

  const sortedCategories = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
  const totalExpense = sortedCategories.reduce((s, [, v]) => s + v, 0);
  const topCat = sortedCategories[0] || ['None', 0];
  const savingsRate = computeSavingsRate(income, balance);
  const maxExpMonth = [...monthlyData].sort((a, b) => b.expense - a.expense)[0];
  const maxIncMonth = [...monthlyData].sort((a, b) => b.income - a.income)[0];

  return (
    <div>
      {/* Insight summary cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px',
        marginBottom: '24px',
      }}>
        <InsightCard
          emoji={CATEGORY_META[topCat[0]]?.emoji || '📦'}
          label="Top Spending Category"
          value={topCat[0]}
          desc={`${formatCurrency(topCat[1])} total spent`}
          accentBg="var(--red-100)"
        />
        <InsightCard
          emoji="💰"
          label="Savings Rate"
          value={`${savingsRate}%`}
          desc={savingsRate >= 20 ? '✓ Above 20% target' : 'Aim for at least 20%'}
          accentBg="var(--green-100)"
        />
        <InsightCard
          emoji="📈"
          label="Best Income Month"
          value={maxIncMonth?.label || '—'}
          desc={maxIncMonth ? `${formatCurrency(maxIncMonth.income)} earned` : 'No data'}
          accentBg="var(--blue-50)"
        />
        <InsightCard
          emoji="⚠️"
          label="Highest Expense Month"
          value={maxExpMonth?.label || '—'}
          desc={maxExpMonth ? `${formatCurrency(maxExpMonth.expense)} spent` : 'No data'}
          accentBg="var(--amber-100)"
        />
      </div>

      {/* Area chart + category breakdown */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr',
        gap: '16px',
        marginBottom: '24px',
      }}>
        {/* Area chart */}
        <div style={{
          background: '#fff',
          borderRadius: 'var(--radius-lg)',
          padding: '20px 22px',
          boxShadow: 'var(--shadow-sm)',
          border: '1px solid var(--gray-100)',
        }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '15px', fontWeight: 600, color: 'var(--gray-900)', marginBottom: '4px' }}>
            Monthly Cash Flow
          </div>
          <div style={{ fontSize: '12px', color: 'var(--gray-400)', marginBottom: '16px' }}>
            Income vs expenses over time
          </div>
          <div style={{ height: '230px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--gray-100)" vertical={false} />
                <XAxis dataKey="label" tick={{ fill: 'var(--gray-400)', fontSize: 11, fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'var(--gray-400)', fontSize: 11, fontFamily: 'DM Sans' }} axisLine={false} tickLine={false}
                  tickFormatter={(v) => v >= 1000 ? `₹${(v / 1000).toFixed(0)}k` : `₹${v}`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="income" name="Income" stroke="#2563EB" strokeWidth={2} fill="url(#incomeGrad)" dot={{ fill: '#2563EB', strokeWidth: 0, r: 3 }} />
                <Area type="monotone" dataKey="expense" name="Expenses" stroke="#EF4444" strokeWidth={2} fill="url(#expenseGrad)" dot={{ fill: '#EF4444', strokeWidth: 0, r: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category breakdown */}
        <div style={{
          background: '#fff',
          borderRadius: 'var(--radius-lg)',
          padding: '20px 22px',
          boxShadow: 'var(--shadow-sm)',
          border: '1px solid var(--gray-100)',
        }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '15px', fontWeight: 600, color: 'var(--gray-900)', marginBottom: '4px' }}>
            Category Breakdown
          </div>
          <div style={{ fontSize: '12px', color: 'var(--gray-400)', marginBottom: '16px' }}>Expense distribution</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {sortedCategories.map(([cat, val]) => {
              const meta = CATEGORY_META[cat] || CATEGORY_META.Other;
              const pct = clampPct(val, totalExpense);
              return (
                <div key={cat}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '5px' }}>
                    <span style={{ fontSize: '13px', color: 'var(--gray-600)', display: 'flex', alignItems: 'center', gap: '5px' }}>
                      {meta.emoji} {cat}
                    </span>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--gray-700)' }}>
                      {formatCurrency(val)}{' '}
                      <span style={{ fontWeight: 400, color: 'var(--gray-400)' }}>{pct}%</span>
                    </span>
                  </div>
                  <div style={{ background: 'var(--gray-100)', borderRadius: '4px', height: '6px', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${pct}%`,
                      background: meta.color,
                      borderRadius: '4px',
                      transition: 'width 0.6s ease',
                    }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
