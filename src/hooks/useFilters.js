// src/hooks/useFilters.js
// Manages search / filter / sort state for the transactions table.

import { useState, useMemo } from 'react';
import { filterAndSort } from '../utils/finance.js';

export function useFilters(transactions) {
  const [search, setSearch]     = useState('');
  const [type, setType]         = useState('');
  const [category, setCategory] = useState('');
  const [sortField, setSortField] = useState('date');
  const [sortDir, setSortDir]   = useState('desc');

  const toggleSort = (field) => {
    if (sortField === field) setSortDir(d => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortField(field); setSortDir('desc'); }
  };

  const filtered = useMemo(
    () => filterAndSort(transactions, { search, type, category, sortField, sortDir }),
    [transactions, search, type, category, sortField, sortDir]
  );

  const uniqueCategories = useMemo(
    () => [...new Set(transactions.map(t => t.category))].sort(),
    [transactions]
  );

  return {
    search, setSearch,
    type, setType,
    category, setCategory,
    sortField, sortDir, toggleSort,
    filtered,
    uniqueCategories,
  };
}
