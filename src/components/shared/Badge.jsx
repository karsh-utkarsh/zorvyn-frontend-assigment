// src/components/shared/Badge.jsx
import { CATEGORY_META } from '../../data/transactions.js';

const styles = {
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '3px 10px',
    borderRadius: '99px',
    fontSize: '11px',
    fontWeight: 600,
    whiteSpace: 'nowrap',
    letterSpacing: '0.2px',
  },
};

export function TypeBadge({ type }) {
  const isIncome = type === 'income';
  return (
    <span style={{
      ...styles.base,
      background: isIncome ? 'var(--green-100)' : 'var(--red-100)',
      color: isIncome ? 'var(--green-700)' : 'var(--red-600)',
    }}>
      {isIncome ? '↑ Income' : '↓ Expense'}
    </span>
  );
}

export function CategoryBadge({ category }) {
  const meta = CATEGORY_META[category] || CATEGORY_META.Other;
  return (
    <span style={{
      ...styles.base,
      background: meta.bg,
      color: meta.color,
    }}>
      {meta.emoji} {category}
    </span>
  );
}
