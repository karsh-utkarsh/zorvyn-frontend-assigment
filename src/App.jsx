// src/App.jsx
import { useState } from 'react';
import { useApp } from './context/AppContext.jsx';
import { Sidebar } from './components/layout/Sidebar.jsx';
import { Topbar } from './components/layout/Topbar.jsx';
import { OverviewPage } from './components/dashboard/OverviewPage.jsx';
import { TransactionsPage } from './components/transactions/TransactionsPage.jsx';
import { InsightsPage } from './components/insights/InsightsPage.jsx';
import { TransactionModal } from './components/shared/TransactionModal.jsx';
import { Toast } from './components/shared/Toast.jsx';

export function App() {
  const { state, dispatch } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const navigateTo = (page) => dispatch({ type: 'SET_PAGE', payload: page });

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar */}
      <Sidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(15,23,42,0.4)',
            zIndex: 98,
            backdropFilter: 'blur(2px)',
          }}
        />
      )}

      {/* Main content */}
      <div style={{
        marginLeft: 'var(--sidebar-width)',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
      }}>
        <Topbar
          onMenuClick={() => setSidebarOpen(true)}
          onAddClick={() => setAddModalOpen(true)}
        />

        <main style={{
          padding: '28px',
          flex: 1,
          animation: 'fadeIn 0.3s ease both',
        }}>
          {state.activePage === 'overview' && (
            <OverviewPage onViewTransactions={() => navigateTo('transactions')} />
          )}
          {state.activePage === 'transactions' && (
            <TransactionsPage />
          )}
          {state.activePage === 'insights' && (
            <InsightsPage />
          )}
        </main>
      </div>

      {/* Global Add Transaction Modal */}
      {addModalOpen && (
        <TransactionModal onClose={() => setAddModalOpen(false)} />
      )}

      {/* Toast notifications */}
      <Toast />
    </div>
  );
}
