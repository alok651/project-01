import React from 'react';
import SalesTable from './SalesTable';

const MySales = ({ sales, showNotification }) => {
  return (
    <div className="animate-fade">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2>Sales History</h2>
          <p style={{ color: 'var(--text-muted)' }}>Detailed breakdown of your performance and earnings.</p>
        </div>
        <button 
          className="btn-primary" 
          onClick={() => showNotification("Exporting sales data as CSV...")}
          style={{ padding: '0.75rem 1.5rem', borderRadius: '0.5rem', border: 'none', background: 'var(--primary)', color: 'white', cursor: 'pointer' }}
        >
          Export CSV
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card" style={{ padding: '1.5rem' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Current Month</p>
          <h3 style={{ fontSize: '1.5rem', marginTop: '0.5rem' }}>₹99,200</h3>
          <p style={{ color: '#10b981', fontSize: '0.75rem', marginTop: '0.25rem' }}>↑ 12% from last month</p>
        </div>
        <div className="card" style={{ padding: '1.5rem' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Avg. Order Value</p>
          <h3 style={{ fontSize: '1.5rem', marginTop: '0.5rem' }}>₹6,760.00</h3>
        </div>
        <div className="card" style={{ padding: '1.5rem' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Top Product</p>
          <h3 style={{ fontSize: '1.5rem', marginTop: '0.5rem' }}>Premium Course</h3>
        </div>
      </div>

      <SalesTable sales={sales} />
    </div>
  );
};

export default MySales;
