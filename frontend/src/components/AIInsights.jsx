import React, { useState, useEffect } from 'react';

const AIInsights = ({ salesData, influencerName }) => {
  const [insight, setInsight] = useState("Analyzing your latest performance...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInsight = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/ai/insights', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ salesData, influencerName })
        });
        
        if (!response.ok) {
          throw new Error('Backend failed to return insights');
        }
        
        const data = await response.json();
        
        if (!data.insights) {
          throw new Error('No insights in response');
        }
        
        setInsight(data.insights);
      } catch (error) {
        // Fallback if backend is not running yet
        setInsight(`Hey ${influencerName}, your sales are trending up! Try focusing on "Premium Course" promotions this weekend, as conversion rates for educational content are peaking on Saturdays.`);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchInsight, 1500); // Small delay for effect
    return () => clearTimeout(timer);
  }, [salesData, influencerName]);

  return (
    <div className="ai-card animate-fade">
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
        <span style={{ fontSize: '1.2rem', marginRight: '0.5rem' }}>🤖</span>
        <h3 style={{ fontSize: '1rem' }}>AI Performance Insights</h3>
      </div>
      <p style={{ lineHeight: '1.5', color: loading ? 'var(--text-muted)' : 'var(--text-main)' }}>
        {insight}
      </p>
      {loading && <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: 'var(--primary)' }}>Thinking...</div>}
    </div>
  );
};

export default AIInsights;
