// src/components/dashboard/RecentTransactions.jsx
import { useMemo } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { TypeBadge, CategoryBadge } from '../shared/Badge.jsx';
import { EmptyState } from '../shared/EmptyState.jsx';
import { Button } from '../shared/Button.jsx';
import { CATEGORY_META } from '../../data/transactions.js';
import { formatCurrency, formatDate, formatTxnId } from '../../utils/formatters.js';

export function RecentTransactions({ onViewAll }) {
  const { state } = useApp();

  const recent = useMemo(
    () => [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5),
    [state.transactions]
  );

  return (
    <div style={{
      background: '#fff',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--gray-100)',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 20px',
        borderBottom: '1px solid var(--gray-100)',
      }}>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '15px', fontWeight: 600, color: 'var(--gray-900)' }}>
            Recent Transactions
          </div>
          <div style={{ fontSize: '12px', color: 'var(--gray-400)' }}>Latest 5 entries</div>
        </div>
        <Button variant="ghost" size="sm" onClick={onViewAll}>View All →</Button>
      </div>

      {recent.length === 0 ? (
        <EmptyState emoji="💸" title="No transactions yet" description="Add your first transaction to get started" />
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--gray-50)' }}>
              {['Description', 'Category', 'Date', 'Type', 'Amount'].map((h) => (
                <th key={h} style={{
                  padding: '10px 16px',
                  textAlign: h === 'Amount' ? 'right' : 'left',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: 'var(--gray-400)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.6px',
                  whiteSpace: 'nowrap',
                }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {recent.map((t) => {
              const meta = CATEGORY_META[t.category] || CATEGORY_META.Other;
              return (
                <tr key={t.id} style={{ borderTop: '1px solid var(--gray-100)' }}>
                  <td style={{ padding: '13px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{
                        width: '34px', height: '34px',
                        borderRadius: '10px',
                        background: meta.bg,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '16px', flexShrink: 0,
                      }}>
                        {meta.emoji}
                      </div>
                      <div>
                        <div style={{ fontWeight: 500, fontSize: '13.5px', color: 'var(--gray-800)' }}>{t.desc}</div>
                        <div style={{ fontSize: '11px', color: 'var(--gray-400)' }}>{formatTxnId(t.id)}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '13px 16px' }}><CategoryBadge category={t.category} /></td>
                  <td style={{ padding: '13px 16px', fontSize: '13px', color: 'var(--gray-600)' }}>{formatDate(t.date)}</td>
                  <td style={{ padding: '13px 16px' }}><TypeBadge type={t.type} /></td>
                  <td style={{
                    padding: '13px 16px',
                    textAlign: 'right',
                    fontWeight: 600,
                    fontSize: '14px',
                    color: t.type === 'income' ? 'var(--green-600)' : 'var(--red-600)',
                  }}>
                    {t.type === 'income' ? '+' : '−'}{formatCurrency(t.amount)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
