import React from 'react';

const Analytics = () => {
  return (
    <div className="animate-fade">
      <div style={{ marginBottom: '2rem' }}>
        <h2>Performance Analytics</h2>
        <p style={{ color: 'var(--text-muted)' }}>Advanced insights into your traffic and conversion rates.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        {[
          { label: 'Clicks', value: '1,240', trend: '+12%', color: 'var(--primary)' },
          { label: 'Conversions', value: '52', trend: '+5%', color: '#10b981' },
          { label: 'Conv. Rate', value: '4.2%', trend: '-2%', color: '#f59e0b' },
          { label: 'EPC', value: '₹172', trend: '+8%', color: '#8b5cf6' },
        ].map((item, idx) => (
          <div key={idx} className="card" style={{ padding: '1.5rem' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{item.label}</p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginTop: '0.5rem' }}>
              <h3 style={{ fontSize: '1.5rem' }}>{item.value}</h3>
              <span style={{ fontSize: '0.75rem', color: item.trend.startsWith('+') ? '#10b981' : '#ef4444' }}>{item.trend}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: '2rem', minHeight: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: 'rgba(255,255,255,0.02)' }}>
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📊</div>
        <h3>Traffic Overview</h3>
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', maxWidth: '400px', marginTop: '0.5rem' }}>
          Interactive charts and detailed traffic source analysis are being prepared for your account.
        </p>
        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <div style={{ width: '40px', height: '100px', background: 'var(--primary)', opacity: 0.3, borderRadius: '4px' }}></div>
          <div style={{ width: '40px', height: '150px', background: 'var(--primary)', opacity: 0.5, borderRadius: '4px' }}></div>
          <div style={{ width: '40px', height: '120px', background: 'var(--primary)', opacity: 0.4, borderRadius: '4px' }}></div>
          <div style={{ width: '40px', height: '180px', background: 'var(--primary)', opacity: 0.8, borderRadius: '4px' }}></div>
          <div style={{ width: '40px', height: '200px', background: 'var(--primary)', borderRadius: '4px' }}></div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
