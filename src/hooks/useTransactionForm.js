// src/hooks/useTransactionForm.js
// Encapsulates all form state and validation for Add/Edit transaction modal.

import { useState } from 'react';

const EMPTY_FORM = {
  desc: '',
  amount: '',
  type: 'expense',
  category: 'Food',
  date: new Date().toISOString().slice(0, 10),
};

export function useTransactionForm(initial = null) {
  const [form, setForm] = useState(initial || EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const setField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.desc.trim())          errs.desc   = 'Description is required';
    if (!form.amount || Number(form.amount) <= 0) errs.amount = 'Enter a valid amount';
    if (!form.date)                 errs.date   = 'Date is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const getPayload = () => ({
    desc: form.desc.trim(),
    amount: parseFloat(form.amount),
    type: form.type,
    category: form.category,
    date: form.date,
  });

  const reset = () => {
    setForm(EMPTY_FORM);
    setErrors({});
  };

  return { form, errors, setField, validate, getPayload, reset };
}
