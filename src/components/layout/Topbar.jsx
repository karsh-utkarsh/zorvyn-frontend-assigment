// src/components/layout/Topbar.jsx
import { useApp } from '../../context/AppContext.jsx';
import { Button } from '../shared/Button.jsx';
import { exportToCSV } from '../../utils/finance.js';

const PAGE_META = {
  overview:     { title: 'Overview',     sub: 'Welcome back, Utkarsh 👋' },
  transactions: { title: 'Transactions', sub: 'Manage your financial records' },
  insights:     { title: 'Insights',     sub: 'Understand your spending patterns' },
};

export function Topbar({ onMenuClick, onAddClick }) {
  const { state, dispatch } = useApp();
  const meta = PAGE_META[state.activePage] || PAGE_META.overview;

  const handleRoleChange = (e) => {
    dispatch({ type: 'SET_ROLE', payload: e.target.value });
  };

  return (
    <header style={{
      height: 'var(--topbar-height)',
      background: '#fff',
      borderBottom: '1px solid var(--gray-200)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 28px',
      gap: '14px',
      position: 'sticky',
      top: 0,
      zIndex: 50,
    }}>
      {/* Mobile hamburger */}
      <button
        onClick={onMenuClick}
        className="menu-btn"
        style={{
          display: 'none',
          alignItems: 'center',
          justifyContent: 'center',
          width: '36px',
          height: '36px',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid var(--gray-200)',
          background: '#fff',
          cursor: 'pointer',
          flexShrink: 0,
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {/* Title */}
      <div style={{ flex: 1 }}>
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: '17px',
          fontWeight: 700,
          color: 'var(--gray-900)',
        }}>
          {meta.title}
        </div>
        <div style={{ fontSize: '12px', color: 'var(--gray-400)', marginTop: '1px' }}>
          {meta.sub}
        </div>
      </div>

      {/* Role switcher */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '7px',
        background: 'var(--gray-50)',
        border: '1px solid var(--gray-200)',
        borderRadius: 'var(--radius-sm)',
        padding: '6px 10px',
      }}>
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--gray-400)" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
        <label style={{ fontSize: '12px', color: 'var(--gray-500)', fontWeight: 500 }}>Role:</label>
        <select
          value={state.role}
          onChange={handleRoleChange}
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '13px',
            fontWeight: 600,
            border: 'none',
            background: 'none',
            color: 'var(--blue-700)',
            cursor: 'pointer',
            outline: 'none',
          }}
        >
          <option value="admin">Admin</option>
          <option value="viewer">Viewer</option>
        </select>
      </div>

      {/* Export */}
      <Button
        variant="ghost"
        onClick={() => exportToCSV(state.transactions)}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        Export CSV
      </Button>

      {/* Add transaction — admin only */}
      <Button
        variant="primary"
        onClick={onAddClick}
        disabled={state.role !== 'admin'}
        title={state.role !== 'admin' ? 'Viewers cannot add transactions' : ''}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        Add Transaction
      </Button>
    </header>
  );
}
