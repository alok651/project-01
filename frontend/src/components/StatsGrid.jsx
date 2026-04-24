import React from 'react';

const StatsGrid = ({ stats }) => {
  const items = [
    { label: 'Total Revenue', value: `₹${stats.totalSales.toLocaleString('en-IN')}`, color: 'var(--primary)' },
    { label: 'Your Commission', value: `₹${stats.totalCommission.toLocaleString('en-IN')}`, color: 'var(--success)' },
    { label: 'Active Referrals', value: stats.activeReferrals, color: 'var(--accent)' },
    { label: 'Conversion Rate', value: stats.conversionRate, color: 'var(--warning)' },
  ];

  return (
    <div className="stats-grid">
      {items.map((item, index) => (
        <div key={item.label} className="stat-card animate-fade" style={{ animationDelay: `${index * 0.1}s` }}>
          <div className="stat-label">{item.label}</div>
          <div className="stat-value" style={{ color: item.color }}>{item.value}</div>
        </div>
      ))}
    </div>
  );
};

export default StatsGrid;
