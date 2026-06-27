export default function SectorBars({ sectors }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {sectors.map((s) => (
        <div key={s.name}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontSize: 12, color: '#8fa3c8' }}>{s.name}</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#f0f4ff', fontFamily: "'JetBrains Mono', monospace" }}>
              {s.pct}%
            </span>
          </div>
          <div style={{ height: 6, background: '#1e2d45', borderRadius: 3, overflow: 'hidden' }}>
            <div
              style={{
                width: `${s.pct * 3.2}%`,
                height: '100%',
                background: s.color,
                borderRadius: 3,
                opacity: 0.85,
                transition: 'width 0.6s ease',
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
