import { useState, useEffect } from 'react';

export default function LiveData() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = () => {
      fetch('http://localhost:3000/api/live-data')
        .then(res => res.json())
        .then(d => setData(d))
        .catch(err => console.error("Error fetching live data:", err));
    };
    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  if (!data) return null;

  return (
    <div style={{ background: '#111010', color: '#fff', padding: '10px 32px', display: 'flex', gap: '24px', fontSize: '0.85rem', alignItems: 'center', borderBottom: '1px solid #3D3A36', overflowX: 'auto', whiteSpace: 'nowrap' }}>
      <div style={{ fontWeight: 700, color: '#E8621A', display: 'flex', alignItems: 'center', gap: '6px', letterSpacing: '0.05em' }}>
        <div style={{ width: 8, height: 8, background: '#E8621A', borderRadius: '50%', boxShadow: '0 0 8px #E8621A', animation: 'livepulse 1.5s infinite' }} /> 
        LIVE POLLING DATA
      </div>
      <div>National Turnout: <strong style={{color: '#5DCF8A'}}>{data.turnoutPercentage}%</strong></div>
      <div style={{display: 'flex', gap: '16px', background: 'rgba(255,255,255,0.05)', padding: '4px 12px', borderRadius: '100px'}}>
        {data.leadingParties.map(p => (
          <div key={p.name}>{p.name}: <strong style={{fontSize: '0.9rem'}}>{p.seats}</strong> <span style={{color: p.trend.startsWith('+') ? '#5DCF8A' : '#FF8C50', fontSize: '0.75rem'}}>{p.trend}</span></div>
        ))}
      </div>
      <div style={{ color: 'rgba(255,255,255,0.6)', marginLeft: 'auto', fontStyle: 'italic', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span>📰 {data.recentEvents[0]}</span>
      </div>
    </div>
  );
}
