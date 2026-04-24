import React from 'react';

const Payments = ({ showNotification }) => {
  const transactions = [
    { id: 'TXN-901', amount: '₹36,000.00', status: 'Completed', date: '2026-04-01', method: 'PayPal' },
    { id: 'TXN-902', amount: '₹25,600.00', status: 'Completed', date: '2026-03-01', method: 'Bank Transfer' },
    { id: 'TXN-903', amount: '₹22,400.00', status: 'Completed', date: '2026-02-01', method: 'PayPal' },
  ];

  return (
    <div className="animate-fade">
      <div style={{ marginBottom: '2rem' }}>
        <h2>Payments & Payouts</h2>
        <p style={{ color: 'var(--text-muted)' }}>Manage your earnings and withdrawal history.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card" style={{ padding: '2rem', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, right: 0, padding: '1rem', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderBottomLeftRadius: '1rem', fontSize: '0.75rem', fontWeight: 600 }}>AVAILABLE</div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Current Balance</p>
          <h3 style={{ fontSize: '2.5rem', marginTop: '1rem' }}>₹36,000.00</h3>
          <button 
            className="btn-primary" 
            onClick={() => showNotification("Withdrawal request sent! Processed in 24-48h.")}
            style={{ marginTop: '1.5rem', width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: 'none', background: 'var(--primary)', color: 'white', cursor: 'pointer', fontWeight: 600 }}
          >
            Withdraw Funds
          </button>
        </div>
        
        <div className="card" style={{ padding: '2rem' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Lifetime Earnings</p>
          <h3 style={{ fontSize: '2.5rem', marginTop: '1rem' }}>₹99,200.00</h3>
          <div style={{ marginTop: '1.5rem', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }}>
            <div style={{ width: '70%', height: '100%', background: 'var(--primary)', borderRadius: '2px' }}></div>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.5rem' }}>₹60,800 until next milestone</p>
        </div>
      </div>

      <h3 style={{ marginBottom: '1.5rem' }}>Recent Payouts</h3>
      <div className="card" style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <th style={{ padding: '1.25rem' }}>Transaction ID</th>
              <th style={{ padding: '1.25rem' }}>Date</th>
              <th style={{ padding: '1.25rem' }}>Method</th>
              <th style={{ padding: '1.25rem' }}>Amount</th>
              <th style={{ padding: '1.25rem' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx) => (
              <tr key={tx.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1.25rem', fontWeight: 500 }}>{tx.id}</td>
                <td style={{ padding: '1.25rem', color: 'var(--text-muted)' }}>{tx.date}</td>
                <td style={{ padding: '1.25rem' }}>{tx.method}</td>
                <td style={{ padding: '1.25rem', color: '#10b981', fontWeight: 600 }}>{tx.amount}</td>
                <td style={{ padding: '1.25rem' }}>
                  <span style={{ padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>
                    {tx.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Payments;
