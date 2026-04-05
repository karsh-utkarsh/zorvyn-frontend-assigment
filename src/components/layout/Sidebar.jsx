// src/components/layout/Sidebar.jsx
import { useApp } from '../../context/AppContext.jsx';

const NAV_ITEMS = [
  {
    id: 'overview',
    label: 'Overview',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    id: 'transactions',
    label: 'Transactions',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M8 6l4-4 4 4M16 18l-4 4-4-4" />
        <line x1="12" y1="2" x2="12" y2="22" />
      </svg>
    ),
  },
  {
    id: 'insights',
    label: 'Insights',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M18 20V10M12 20V4M6 20v-6" />
      </svg>
    ),
  },
];

export function Sidebar({ mobileOpen, onClose }) {
  const { state, dispatch } = useApp();

  const navigate = (page) => {
    dispatch({ type: 'SET_PAGE', payload: page });
    onClose?.();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div
          onClick={onClose}
          style={{
            display: 'none',
            position: 'fixed', inset: 0,
            background: 'rgba(15,23,42,0.4)',
            zIndex: 98,
            backdropFilter: 'blur(2px)',
          }}
          className="mobile-backdrop"
        />
      )}

      <nav style={{
        width: 'var(--sidebar-width)',
        minHeight: '100vh',
        background: 'var(--blue-900)',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        left: 0, top: 0, bottom: 0,
        zIndex: 100,
        transition: 'transform 0.3s ease',
      }}>
        {/* Logo */}
        <div style={{
          padding: '24px 20px 18px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
        }}>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: '22px',
            fontWeight: 800,
            color: '#fff',
            letterSpacing: '-0.5px',
          }}>
            Fin<span style={{ color: 'var(--blue-400)' }}>flow</span>
          </div>
          <div style={{
            fontSize: '10px',
            fontWeight: 600,
            color: 'rgba(255,255,255,0.3)',
            letterSpacing: '1.2px',
            textTransform: 'uppercase',
            marginTop: '3px',
          }}>
            Personal Finance
          </div>
        </div>

        {/* Nav */}
        <div style={{ padding: '16px 12px', flex: 1, display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <div style={{
            fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.28)',
            letterSpacing: '1.1px', textTransform: 'uppercase',
            padding: '6px 10px 4px',
          }}>
            Menu
          </div>

          {NAV_ITEMS.map(item => {
            const active = state.activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  color: active ? '#fff' : 'rgba(255,255,255,0.6)',
                  background: active ? 'var(--blue-600)' : 'transparent',
                  border: 'none',
                  width: '100%',
                  textAlign: 'left',
                  fontSize: '13.5px',
                  fontWeight: active ? 500 : 400,
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                  boxShadow: active ? '0 2px 8px rgba(37,99,235,0.4)' : 'none',
                }}
              >
                {item.icon}
                {item.label}
              </button>
            );
          })}
        </div>

        {/* User */}
        <div style={{
          padding: '14px 16px',
          borderTop: '1px solid rgba(255,255,255,0.07)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}>
          <div style={{
            width: '36px', height: '36px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--blue-500), var(--blue-700))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-display)',
            fontSize: '13px', fontWeight: 700, color: '#fff',
            flexShrink: 0,
          }}>
            UK
          </div>
          <div>
            <div style={{ fontSize: '13px', fontWeight: 500, color: '#fff' }}>Utkarsh</div>
            <span style={{
              fontSize: '10px',
              padding: '1px 7px',
              borderRadius: '4px',
              fontWeight: 600,
              letterSpacing: '0.5px',
              textTransform: 'uppercase',
              background: state.role === 'admin'
                ? 'rgba(96,165,250,0.2)'
                : 'rgba(148,163,184,0.18)',
              color: state.role === 'admin'
                ? 'var(--blue-400)'
                : 'var(--gray-400)',
            }}>
              {state.role}
            </span>
          </div>
        </div>
      </nav>
    </>
  );
}
