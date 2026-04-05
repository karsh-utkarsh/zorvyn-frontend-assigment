// src/components/shared/StatCard.jsx

export function StatCard({ label, value, sub, subUp, icon, accentColor = 'var(--blue-500)' }) {
  return (
    <div style={{
      background: '#fff',
      borderRadius: 'var(--radius-lg)',
      padding: '20px 22px',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--gray-100)',
      position: 'relative',
      overflow: 'hidden',
      animation: 'fadeIn 0.4s ease both',
    }}>
      {/* Top accent bar */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: '3px',
        background: accentColor,
      }} />

      {/* Icon */}
      {icon && (
        <div style={{
          position: 'absolute',
          top: '18px',
          right: '18px',
          width: '40px',
          height: '40px',
          borderRadius: 'var(--radius-sm)',
          background: accentColor + '18',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {icon}
        </div>
      )}

      <div style={{
        fontSize: '11px',
        fontWeight: 600,
        color: 'var(--gray-400)',
        textTransform: 'uppercase',
        letterSpacing: '0.7px',
        marginBottom: '8px',
      }}>
        {label}
      </div>

      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: '26px',
        fontWeight: 700,
        color: 'var(--gray-900)',
        lineHeight: 1.1,
      }}>
        {value}
      </div>

      {sub && (
        <div style={{
          fontSize: '12px',
          marginTop: '6px',
          color: subUp ? 'var(--green-600)' : 'var(--red-600)',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
        }}>
          {sub}
        </div>
      )}
    </div>
  );
}
