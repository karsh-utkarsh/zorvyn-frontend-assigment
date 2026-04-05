// src/utils/formatters.js

/**
 * Format a number as Indian Rupee currency string.
 * e.g. 85000 → "₹85,000"
 */
export function formatCurrency(amount) {
  return '₹' + Math.abs(amount).toLocaleString('en-IN');
}

/**
 * Format a date string (YYYY-MM-DD) to a readable label.
 * e.g. "2024-03-05" → "05 Mar 2024"
 */
export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

/**
 * Format a YYYY-MM date key to "Mar '24" style label.
 */
export function formatMonthLabel(yyyyMM) {
  const d = new Date(yyyyMM + '-01');
  return d.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' });
}

/**
 * Zero-pad transaction id to 4 digits.
 * e.g. 7 → "TXN0007"
 */
export function formatTxnId(id) {
  return '#TXN' + String(id).padStart(4, '0');
}

/**
 * Clamp a percentage between 0 and 100.
 */
export function clampPct(value, total) {
  if (!total) return 0;
  return Math.min(100, Math.round((value / total) * 100));
}
