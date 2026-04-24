import React, { useState, useEffect } from 'react';
import './index.css';
import Sidebar from './components/Sidebar';
import StatsGrid from './components/StatsGrid';
import SalesTable from './components/SalesTable';
import AIInsights from './components/AIInsights';
import MySales from './components/MySales';
import Referrals from './components/Referrals';
import Payments from './components/Payments';
import Analytics from './components/Analytics';
import Settings from './components/Settings';
import Login from './components/Login';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [notification, setNotification] = useState(null);
  const [sales, setSales] = useState([
    { id: 1, productName: 'Premium Course', amount: 15900, commission: 1600, status: 'completed', date: '2026-04-24' },
    { id: 2, productName: 'E-Book Bundle', amount: 3900, commission: 400, status: 'completed', date: '2026-04-23' },
    { id: 3, productName: 'SaaS Subscription', amount: 23900, commission: 2400, status: 'pending', date: '2026-04-22' },
  ]);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleLogin = (email) => {
    setIsAuthenticated(true);
    showNotification(`Successfully logged in as ${email}`);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveTab('Dashboard'); // Reset tab on logout
  };

  const stats = {
    totalSales: sales.reduce((acc, sale) => acc + sale.amount, 0),
    totalCommission: sales.reduce((acc, sale) => acc + sale.commission, 0),
    activeReferrals: 124,
    conversionRate: '4.2%'
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'Dashboard':
        return (
          <>
            <AIInsights salesData={sales} influencerName="Alex" />
            <StatsGrid stats={stats} />
            <div className="animate-fade" style={{ animationDelay: '0.2s' }}>
              <h2 style={{ marginBottom: '1.5rem' }}>Recent Sales</h2>
              <SalesTable sales={sales} />
            </div>
          </>
        );
      case 'My Sales':
        return <MySales sales={sales} showNotification={showNotification} />;
      case 'Referrals':
        return <Referrals showNotification={showNotification} />;
      case 'Payments':
        return <Payments showNotification={showNotification} />;
      case 'Analytics':
        return <Analytics showNotification={showNotification} />;
      case 'Settings':
        return <Settings showNotification={showNotification} />;
      default:
        return <div>Section not found</div>;
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app-container">
      {notification && (
        <div className={`notification ${notification.type} animate-fade`} style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          padding: '1rem 2rem',
          borderRadius: '0.5rem',
          background: notification.type === 'success' ? '#10b981' : '#ef4444',
          color: 'white',
          zIndex: 1000,
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          fontWeight: 600
        }}>
          {notification.message}
        </div>
      )}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
      <main className="main-content">
        <header className="header animate-fade">
          <div>
            <h1>{activeTab}</h1>
            <p style={{ color: 'var(--text-muted)' }}>Welcome back, Alex!</p>
          </div>
          <div className="user-profile">
            <span style={{ marginRight: '1rem' }}>Alex Rivera</span>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', display: 'inline-block', verticalAlign: 'middle' }}></div>
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
}

export default App;
