// src/components/shared/EmptyState.jsx

export function EmptyState({ emoji = '📭', title = 'Nothing here', description }) {
  return (
    <div style={{
      textAlign: 'center',
      padding: '56px 20px',
      color: 'var(--gray-400)',
    }}>
      <div style={{ fontSize: '40px', marginBottom: '12px' }}>{emoji}</div>
      <div style={{ fontWeight: 600, fontSize: '14px', color: 'var(--gray-600)', marginBottom: '4px' }}>
        {title}
      </div>
      {description && (
        <div style={{ fontSize: '13px' }}>{description}</div>
      )}
    </div>
  );
}
