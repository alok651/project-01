import React from 'react';

const SalesTable = ({ sales }) => {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Date</th>
            <th>Amount</th>
            <th>Commission</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {sales.map((sale) => (
            <tr key={sale.id}>
              <td>{sale.productName}</td>
              <td>{sale.date}</td>
              <td>₹{sale.amount.toLocaleString('en-IN')}</td>
              <td style={{ color: 'var(--success)', fontWeight: 600 }}>+₹{sale.commission.toLocaleString('en-IN')}</td>
              <td>
                <span style={{ 
                  padding: '4px 8px', 
                  borderRadius: '4px', 
                  fontSize: '0.75rem',
                  backgroundColor: sale.status === 'completed' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                  color: sale.status === 'completed' ? 'var(--success)' : 'var(--warning)'
                }}>
                  {sale.status.toUpperCase()}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SalesTable;
