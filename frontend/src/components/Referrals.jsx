import React from 'react';

const Referrals = ({ showNotification }) => {
  const referrals = [
    { id: 1, name: 'John Doe', status: 'Active', joins: 45, revenue: '₹36,000', date: '2026-04-10' },
    { id: 2, name: 'Sarah Smith', status: 'Pending', joins: 12, revenue: '₹9,600', date: '2026-04-15' },
    { id: 3, name: 'Mike Johnson', status: 'Active', joins: 89, revenue: '₹71,200', date: '2026-04-20' },
  ];

  return (
    <div className="animate-fade">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2>Referral Management</h2>
          <p style={{ color: 'var(--text-muted)' }}>Track and manage your sub-influencers and network.</p>
        </div>
        <button 
          className="btn-primary" 
          onClick={() => showNotification("Invite modal opened")}
          style={{ padding: '0.75rem 1.5rem', borderRadius: '0.5rem', border: 'none', background: 'var(--primary)', color: 'white', cursor: 'pointer' }}
        >
          Invite Influencer
        </button>
      </div>

      <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem', background: 'linear-gradient(135deg, rgba(110, 64, 255, 0.1), rgba(0, 209, 255, 0.1))', border: '1px solid rgba(110, 64, 255, 0.2)' }}>
        <h3 style={{ marginBottom: '1rem' }}>Your Unique Referral Link</h3>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <input 
            readOnly 
            value="https://influxtrack.com/ref/alex24" 
            style={{ flex: 1, padding: '0.75rem', borderRadius: '0.5rem', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }} 
          />
          <button 
            onClick={() => showNotification("Link copied to clipboard!")}
            style={{ padding: '0.75rem 1.5rem', borderRadius: '0.5rem', border: 'none', background: 'var(--primary)', color: 'white', cursor: 'pointer' }}
          >
            Copy Link
          </button>
        </div>
      </div>

      <div className="card" style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <th style={{ padding: '1.25rem' }}>Name</th>
              <th style={{ padding: '1.25rem' }}>Status</th>
              <th style={{ padding: '1.25rem' }}>Joins</th>
              <th style={{ padding: '1.25rem' }}>Revenue</th>
              <th style={{ padding: '1.25rem' }}>Joined Date</th>
            </tr>
          </thead>
          <tbody>
            {referrals.map((ref) => (
              <tr key={ref.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '1.25rem' }}>{ref.name}</td>
                <td style={{ padding: '1.25rem' }}>
                  <span style={{ 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '1rem', 
                    fontSize: '0.75rem', 
                    background: ref.status === 'Active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                    color: ref.status === 'Active' ? '#10b981' : '#f59e0b'
                  }}>
                    {ref.status}
                  </span>
                </td>
                <td style={{ padding: '1.25rem' }}>{ref.joins}</td>
                <td style={{ padding: '1.25rem', color: 'var(--primary)', fontWeight: 600 }}>{ref.revenue}</td>
                <td style={{ padding: '1.25rem', color: 'var(--text-muted)' }}>{ref.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Referrals;
