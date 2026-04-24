import React from 'react';

const Sidebar = ({ activeTab, setActiveTab, onLogout }) => {
  const menuItems = [
    { name: 'Dashboard', icon: '📊' },
    { name: 'My Sales', icon: '💰' },
    { name: 'Referrals', icon: '🔗' },
    { name: 'Payments', icon: '💳' },
    { name: 'Analytics', icon: '📈' },
    { name: 'Settings', icon: '⚙️' },
  ];

  return (
    <aside className="sidebar">
      <div className="logo">InfluxTrack</div>
      <nav className="nav-links">
        {menuItems.map((item) => (
          <div 
            key={item.name} 
            className={`nav-item ${activeTab === item.name ? 'active' : ''}`}
            onClick={() => setActiveTab(item.name)}
            style={{ cursor: 'pointer' }}
          >
            <span style={{ marginRight: '10px' }}>{item.icon}</span>
            {item.name}
          </div>
        ))}
      </nav>
      
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ padding: '1rem', background: 'var(--glass)', borderRadius: '0.5rem' }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Referral Link</p>
          <p style={{ fontSize: '0.875rem', fontWeight: 600, marginTop: '0.25rem' }}>influx.me/alex24</p>
        </div>
        
        <button 
          onClick={onLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.875rem',
            borderRadius: '0.5rem',
            border: '1px solid rgba(239, 68, 68, 0.2)',
            background: 'rgba(239, 68, 68, 0.05)',
            color: '#ef4444',
            cursor: 'pointer',
            fontSize: '0.875rem',
            fontWeight: '600',
            transition: 'all 0.2s',
            justifyContent: 'center'
          }}
        >
          <span>🚪</span> Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
