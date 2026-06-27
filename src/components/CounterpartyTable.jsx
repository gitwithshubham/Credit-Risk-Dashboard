import styles from './CounterpartyTable.module.css';

const gradeConfig = {
  'A':   { label: 'A',   color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
  'BBB': { label: 'BBB', color: '#3b82f6', bg: 'rgba(59,130,246,0.12)' },
  'BB':  { label: 'BB',  color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  'B':   { label: 'B',   color: '#ef4444', bg: 'rgba(239,68,68,0.12)' },
};

function UtilBar({ pct }) {
  const color = pct > 85 ? '#ef4444' : pct > 65 ? '#f59e0b' : '#10b981';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ flex: 1, height: 5, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 3 }} />
      </div>
      <span style={{ fontSize: 11, color: '#8fa3c8', minWidth: 30, textAlign: 'right', fontFamily: "'JetBrains Mono', monospace" }}>
        {pct}%
      </span>
    </div>
  );
}

export default function CounterpartyTable({ data }) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Counterparty</th>
            <th>Sector</th>
            <th style={{ textAlign: 'right' }}>Exposure</th>
            <th style={{ textAlign: 'right' }}>PD</th>
            <th style={{ textAlign: 'right' }}>LGD</th>
            <th>Grade</th>
            <th style={{ minWidth: 130 }}>Utilization</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => {
            const gc = gradeConfig[row.grade] || gradeConfig['B'];
            return (
              <tr key={i} className={styles.row}>
                <td className={styles.name}>{row.name}</td>
                <td>
                  <span className={styles.sector}>{row.sector}</span>
                </td>
                <td style={{ textAlign: 'right', fontFamily: "'JetBrains Mono', monospace", color: '#f0f4ff' }}>
                  {row.expStr}
                </td>
                <td style={{ textAlign: 'right', fontFamily: "'JetBrains Mono', monospace" }}>
                  <span style={{ color: row.pd > 2 ? '#ef4444' : row.pd > 1 ? '#f59e0b' : '#10b981' }}>
                    {row.pd}%
                  </span>
                </td>
                <td style={{ textAlign: 'right', fontFamily: "'JetBrains Mono', monospace", color: '#8fa3c8' }}>
                  {row.lgd}%
                </td>
                <td>
                  <span style={{
                    fontSize: 11, fontWeight: 600, padding: '3px 10px',
                    borderRadius: 20, background: gc.bg, color: gc.color,
                  }}>
                    {gc.label}
                  </span>
                </td>
                <td><UtilBar pct={row.util} /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
