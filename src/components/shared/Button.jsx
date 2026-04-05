// src/components/shared/Button.jsx

const variants = {
  primary: {
    background: 'var(--blue-600)',
    color: '#fff',
    border: 'none',
  },
  secondary: {
    background: 'var(--gray-50)',
    color: 'var(--gray-700)',
    border: '1px solid var(--gray-200)',
  },
  danger: {
    background: 'var(--red-100)',
    color: 'var(--red-600)',
    border: '1px solid var(--red-100)',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--gray-600)',
    border: '1px solid var(--gray-200)',
  },
};

export function Button({ children, variant = 'secondary', size = 'md', disabled, onClick, style, ...rest }) {
  const sz = size === 'sm'
    ? { padding: '5px 12px', fontSize: '12px', borderRadius: 'var(--radius-xs)' }
    : { padding: '8px 18px', fontSize: '13px', borderRadius: 'var(--radius-sm)' };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        fontFamily: 'var(--font-sans)',
        fontWeight: 500,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.45 : 1,
        transition: 'background 0.15s, opacity 0.15s',
        whiteSpace: 'nowrap',
        ...variants[variant],
        ...sz,
        ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
