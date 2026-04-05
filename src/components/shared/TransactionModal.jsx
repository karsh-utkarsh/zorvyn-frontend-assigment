// src/components/shared/TransactionModal.jsx
import { useEffect } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { useTransactionForm } from '../../hooks/useTransactionForm.js';
import { CATEGORIES } from '../../data/transactions.js';
import { Button } from './Button.jsx';

function Field({ label, error, children }) {
  return (
    <div style={{ marginBottom: '14px' }}>
      <label style={{
        display: 'block',
        fontSize: '12px',
        fontWeight: 500,
        color: 'var(--gray-600)',
        marginBottom: '5px',
      }}>
        {label}
      </label>
      {children}
      {error && (
        <div style={{ fontSize: '11px', color: 'var(--red-500)', marginTop: '4px' }}>
          {error}
        </div>
      )}
    </div>
  );
}

const inputStyle = (hasError) => ({
  width: '100%',
  padding: '9px 12px',
  border: `1px solid ${hasError ? 'var(--red-400)' : 'var(--gray-200)'}`,
  borderRadius: 'var(--radius-sm)',
  fontFamily: 'var(--font-sans)',
  fontSize: '14px',
  color: 'var(--gray-800)',
  background: '#fff',
  outline: 'none',
  transition: 'border-color 0.15s, box-shadow 0.15s',
});

export function TransactionModal({ editData, onClose }) {
  const { dispatch } = useApp();
  const { form, errors, setField, validate, getPayload, reset } = useTransactionForm(
    editData
      ? { desc: editData.desc, amount: editData.amount, type: editData.type, category: editData.category, date: editData.date }
      : null
  );

  const isEdit = Boolean(editData);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const handleSave = () => {
    if (!validate()) return;
    const payload = getPayload();
    if (isEdit) {
      dispatch({ type: 'UPDATE_TRANSACTION', payload: { ...editData, ...payload } });
    } else {
      dispatch({ type: 'ADD_TRANSACTION', payload });
      reset();
    }
    onClose();
  };

  return (
    /* Overlay */
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15,23,42,0.45)',
        backdropFilter: 'blur(3px)',
        zIndex: 200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
    >
      {/* Modal panel */}
      <div style={{
        background: '#fff',
        borderRadius: 'var(--radius-2xl)',
        padding: '28px',
        width: '100%',
        maxWidth: '460px',
        boxShadow: 'var(--shadow-xl)',
        animation: 'scaleIn 0.2s ease both',
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '22px',
        }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '18px',
            fontWeight: 700,
            color: 'var(--gray-900)',
          }}>
            {isEdit ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <button
            onClick={onClose}
            style={{
              width: '30px', height: '30px',
              borderRadius: '50%',
              border: '1px solid var(--gray-200)',
              background: 'var(--gray-50)',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--gray-500)',
              fontSize: '16px',
            }}
          >
            ✕
          </button>
        </div>

        {/* Description */}
        <Field label="Description" error={errors.desc}>
          <input
            style={inputStyle(errors.desc)}
            placeholder="e.g. Netflix Subscription"
            value={form.desc}
            onChange={(e) => setField('desc', e.target.value)}
          />
        </Field>

        {/* Amount + Type row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <Field label="Amount (₹)" error={errors.amount}>
            <input
              style={inputStyle(errors.amount)}
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              value={form.amount}
              onChange={(e) => setField('amount', e.target.value)}
            />
          </Field>
          <Field label="Type">
            <select
              style={inputStyle(false)}
              value={form.type}
              onChange={(e) => setField('type', e.target.value)}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </Field>
        </div>

        {/* Category + Date row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <Field label="Category">
            <select
              style={inputStyle(false)}
              value={form.category}
              onChange={(e) => setField('category', e.target.value)}
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </Field>
          <Field label="Date" error={errors.date}>
            <input
              style={inputStyle(errors.date)}
              type="date"
              value={form.date}
              onChange={(e) => setField('date', e.target.value)}
            />
          </Field>
        </div>

        {/* Actions */}
        <div style={{
          display: 'flex',
          gap: '10px',
          justifyContent: 'flex-end',
          marginTop: '20px',
          paddingTop: '16px',
          borderTop: '1px solid var(--gray-100)',
        }}>
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>
            {isEdit ? 'Save Changes' : 'Add Transaction'}
          </Button>
        </div>
      </div>
    </div>
  );
}
