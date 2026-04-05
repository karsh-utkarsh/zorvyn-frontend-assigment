// src/components/transactions/TransactionsPage.jsx
import { useState } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { useFilters } from '../../hooks/useFilters.js';
import { TypeBadge, CategoryBadge } from '../shared/Badge.jsx';
import { EmptyState } from '../shared/EmptyState.jsx';
import { Button } from '../shared/Button.jsx';
import { TransactionModal } from '../shared/TransactionModal.jsx';
import { CATEGORY_META } from '../../data/transactions.js';
import { formatCurrency, formatDate, formatTxnId } from '../../utils/formatters.js';

function SortIcon({ field, sortField, sortDir }) {
  if (sortField !== field) return <span style={{ color: 'var(--gray-300)', marginLeft: '4px' }}>↕</span>;
  return <span style={{ color: 'var(--blue-500)', marginLeft: '4px' }}>{sortDir === 'asc' ? '↑' : '↓'}</span>;
}

export function TransactionsPage({ onAddClick }) {
  const { state, dispatch } = useApp();
  const [editTx, setEditTx] = useState(null);

  const {
    search, setSearch,
    type, setType,
    category, setCategory,
    sortField, sortDir, toggleSort,
    filtered,
    uniqueCategories,
  } = useFilters(state.transactions);

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction? This cannot be undone.')) {
      dispatch({ type: 'DELETE_TRANSACTION', payload: id });
    }
  };

  const isAdmin = state.role === 'admin';

  const thStyle = (field) => ({
    padding: '11px 16px',
    textAlign: field === 'amount' ? 'right' : 'left',
    fontSize: '11px',
    fontWeight: 600,
    color: sortField === field ? 'var(--blue-600)' : 'var(--gray-400)',
    textTransform: 'uppercase',
    letterSpacing: '0.6px',
    cursor: 'pointer',
    userSelect: 'none',
    whiteSpace: 'nowrap',
    transition: 'color 0.15s',
  });

  return (
    <>
      {/* Edit modal */}
      {editTx && (
        <TransactionModal editData={editTx} onClose={() => setEditTx(null)} />
      )}

      {/* Controls bar */}
      <div style={{
        background: '#fff',
        borderRadius: 'var(--radius-lg)',
        padding: '14px 18px',
        boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--gray-100)',
        marginBottom: '16px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        flexWrap: 'wrap',
      }}>
        {/* Search */}
        <div style={{ position: 'relative', flex: 1, minWidth: '160px' }}>
          <svg
            style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
            width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--gray-400)" strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transactions…"
            style={{
              width: '100%',
              padding: '8px 12px 8px 32px',
              border: '1px solid var(--gray-200)',
              borderRadius: 'var(--radius-sm)',
              fontFamily: 'var(--font-sans)',
              fontSize: '13px',
              color: 'var(--gray-800)',
              background: 'var(--gray-50)',
              outline: 'none',
            }}
          />
        </div>

        {/* Type filter */}
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          style={selectStyle}
        >
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {/* Category filter */}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={selectStyle}
        >
          <option value="">All Categories</option>
          {uniqueCategories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        {/* Results count */}
        <span style={{ fontSize: '12px', color: 'var(--gray-400)', whiteSpace: 'nowrap' }}>
          {filtered.length} result{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Table */}
      <div style={{
        background: '#fff',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--gray-100)',
        overflow: 'hidden',
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ background: 'var(--gray-50)' }}>
            <tr>
              <th style={thStyle('desc')} onClick={() => toggleSort('desc')}>
                Description <SortIcon field="desc" sortField={sortField} sortDir={sortDir} />
              </th>
              <th style={thStyle('category')} onClick={() => toggleSort('category')}>
                Category <SortIcon field="category" sortField={sortField} sortDir={sortDir} />
              </th>
              <th style={{ ...thStyle('date'), display: '' }} onClick={() => toggleSort('date')}>
                Date <SortIcon field="date" sortField={sortField} sortDir={sortDir} />
              </th>
              <th style={thStyle('type')}>Type</th>
              <th style={thStyle('amount')} onClick={() => toggleSort('amount')}>
                Amount <SortIcon field="amount" sortField={sortField} sortDir={sortDir} />
              </th>
              {isAdmin && (
                <th style={{ ...thStyle(''), textAlign: 'center' }}>Actions</th>
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => {
              const meta = CATEGORY_META[t.category] || CATEGORY_META.Other;
              return (
                <tr
                  key={t.id}
                  style={{
                    borderTop: '1px solid var(--gray-100)',
                    transition: 'background 0.1s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--blue-50)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = ''}
                >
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
                  <td style={{ padding: '13px 16px', fontSize: '13px', color: 'var(--gray-600)' }}>
                    {formatDate(t.date)}
                  </td>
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
                  {isAdmin && (
                    <td style={{ padding: '13px 16px', textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
                        <Button size="sm" variant="secondary" onClick={() => setEditTx(t)}>
                          Edit
                        </Button>
                        <Button size="sm" variant="danger" onClick={() => handleDelete(t.id)}>
                          Delete
                        </Button>
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <EmptyState
            emoji="🔍"
            title="No results found"
            description="Try adjusting your search or filters"
          />
        )}
      </div>
    </>
  );
}

const selectStyle = {
  padding: '8px 10px',
  border: '1px solid var(--gray-200)',
  borderRadius: 'var(--radius-sm)',
  fontFamily: 'var(--font-sans)',
  fontSize: '13px',
  color: 'var(--gray-700)',
  background: '#fff',
  outline: 'none',
  cursor: 'pointer',
};
