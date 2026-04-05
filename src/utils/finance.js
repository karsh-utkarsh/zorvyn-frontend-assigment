// src/utils/finance.js
// Pure functions that compute derived financial data from transactions array.

import { formatMonthLabel } from './formatters.js';

/**
 * Returns { income, expense, balance, count }
 */
export function computeSummary(transactions) {
  let income = 0, expense = 0;
  for (const t of transactions) {
    if (t.type === 'income') income += t.amount;
    else expense += t.amount;
  }
  return { income, expense, balance: income - expense, count: transactions.length };
}

/**
 * Returns spending per category (expense only).
 * { Food: 3200, Shopping: 1200, … }
 */
export function computeCategoryTotals(transactions) {
  const totals = {};
  for (const t of transactions) {
    if (t.type !== 'expense') continue;
    totals[t.category] = (totals[t.category] || 0) + t.amount;
  }
  return totals;
}

/**
 * Returns an array of { month, label, income, expense } sorted ascending by month.
 */
export function computeMonthlyData(transactions) {
  const map = {};
  for (const t of transactions) {
    const key = t.date.slice(0, 7); // "YYYY-MM"
    if (!map[key]) map[key] = { month: key, label: formatMonthLabel(key), income: 0, expense: 0 };
    if (t.type === 'income') map[key].income += t.amount;
    else map[key].expense += t.amount;
  }
  return Object.values(map).sort((a, b) => a.month.localeCompare(b.month));
}

/**
 * Savings rate as a percentage (0–100).
 */
export function computeSavingsRate(income, balance) {
  if (!income) return 0;
  return Math.max(0, Math.round((balance / income) * 100));
}

/**
 * Sort + filter transactions for the transactions table.
 */
export function filterAndSort(transactions, { search, type, category, sortField, sortDir }) {
  let list = transactions.filter(t => {
    const q = search.toLowerCase();
    const matchSearch = !q || t.desc.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
    const matchType = !type || t.type === type;
    const matchCat = !category || t.category === category;
    return matchSearch && matchType && matchCat;
  });

  list = [...list].sort((a, b) => {
    let av, bv;
    if (sortField === 'amount') { av = a.amount; bv = b.amount; }
    else if (sortField === 'date') { av = a.date; bv = b.date; }
    else if (sortField === 'category') { av = a.category; bv = b.category; }
    else { av = a.desc.toLowerCase(); bv = b.desc.toLowerCase(); }

    if (av < bv) return sortDir === 'asc' ? -1 : 1;
    if (av > bv) return sortDir === 'asc' ? 1 : -1;
    return 0;
  });

  return list;
}

/**
 * Export transactions to CSV and trigger download.
 */
export function exportToCSV(transactions) {
  const header = 'ID,Description,Amount,Type,Category,Date\n';
  const rows = transactions
    .map(t => `${t.id},"${t.desc}",${t.amount},${t.type},${t.category},${t.date}`)
    .join('\n');
  const blob = new Blob([header + rows], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'finflow-transactions.csv';
  a.click();
  URL.revokeObjectURL(url);
}
