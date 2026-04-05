// src/context/AppContext.jsx
import { createContext, useContext, useReducer, useEffect } from 'react';
import { SEED_TRANSACTIONS } from '../data/transactions.js';

// ─── Initial State ────────────────────────────────────────────────────────────

const loadFromStorage = () => {
  try {
    const txns = localStorage.getItem('ff_transactions');
    const role = localStorage.getItem('ff_role');
    return {
      transactions: txns ? JSON.parse(txns) : SEED_TRANSACTIONS,
      role: role || 'admin',
      nextId: txns
        ? Math.max(...JSON.parse(txns).map(t => t.id)) + 1
        : SEED_TRANSACTIONS.length + 1,
      toast: null,          // { message, type }
      activePage: 'overview',
    };
  } catch {
    return {
      transactions: SEED_TRANSACTIONS,
      role: 'admin',
      nextId: SEED_TRANSACTIONS.length + 1,
      toast: null,
      activePage: 'overview',
    };
  }
};

// ─── Reducer ──────────────────────────────────────────────────────────────────

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TRANSACTION': {
      const tx = { ...action.payload, id: state.nextId };
      return {
        ...state,
        transactions: [tx, ...state.transactions],
        nextId: state.nextId + 1,
        toast: { message: 'Transaction added successfully ✓', kind: 'success' },
      };
    }
    case 'UPDATE_TRANSACTION': {
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? action.payload : t
        ),
        toast: { message: 'Transaction updated ✓', kind: 'success' },
      };
    }
    case 'DELETE_TRANSACTION': {
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload),
        toast: { message: 'Transaction deleted', kind: 'info' },
      };
    }
    case 'SET_ROLE':
      return { ...state, role: action.payload };
    case 'SET_PAGE':
      return { ...state, activePage: action.payload };
    case 'CLEAR_TOAST':
      return { ...state, toast: null };
    case 'RESET_DATA':
      return {
        ...state,
        transactions: SEED_TRANSACTIONS,
        nextId: SEED_TRANSACTIONS.length + 1,
        toast: { message: 'Data reset to defaults', kind: 'info' },
      };
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, loadFromStorage);

  // Persist to localStorage whenever transactions or role changes
  useEffect(() => {
    localStorage.setItem('ff_transactions', JSON.stringify(state.transactions));
  }, [state.transactions]);

  useEffect(() => {
    localStorage.setItem('ff_role', state.role);
  }, [state.role]);

  // Auto-clear toast after 3 s
  useEffect(() => {
    if (!state.toast) return;
    const id = setTimeout(() => dispatch({ type: 'CLEAR_TOAST' }), 3000);
    return () => clearTimeout(id);
  }, [state.toast]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
