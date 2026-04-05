// src/components/shared/Toast.jsx
import { useApp } from '../../context/AppContext.jsx';

const kindStyles = {
  success: { background: '#064E3B', color: '#6EE7B7' },
  info:    { background: 'var(--gray-900)', color: 'var(--gray-300)' },
  error:   { background: '#7F1D1D', color: '#FCA5A5' },
};

export function Toast() {
  const { state } = useApp();
  const toast = state.toast;

  if (!toast) return null;

  const k = kindStyles[toast.kind] || kindStyles.info;

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      padding: '12px 20px',
      borderRadius: 'var(--radius-md)',
      fontSize: '13px',
      fontWeight: 500,
      zIndex: 9999,
      boxShadow: 'var(--shadow-xl)',
      animation: 'toastSlide 0.25s ease both',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      maxWidth: '320px',
      ...k,
    }}>
      <span>{toast.kind === 'success' ? '✓' : 'ℹ'}</span>
      {toast.message}
    </div>
  );
}
