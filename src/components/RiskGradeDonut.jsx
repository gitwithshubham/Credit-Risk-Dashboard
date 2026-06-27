import { Chart as ChartJS, ArcElement, Tooltip } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip);

export default function RiskGradeDonut({ labels, data, colors }) {
  const total = data.reduce((a, b) => a + b, 0);

  const chartData = {
    labels,
    datasets: [{
      data,
      backgroundColor: colors,
      borderColor: '#0b0f1a',
      borderWidth: 3,
      hoverOffset: 6,
    }],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1a2235',
        borderColor: '#1e2d45',
        borderWidth: 1,
        titleColor: '#8fa3c8',
        bodyColor: '#f0f4ff',
        callbacks: {
          label: ctx => ` ${ctx.label}: ${ctx.parsed}%`,
        },
      },
    },
  };

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ height: 200, position: 'relative' }}>
        <Doughnut data={chartData} options={options} />
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          textAlign: 'center', pointerEvents: 'none',
        }}>
          <div style={{ fontSize: 22, fontWeight: 600, color: '#f0f4ff', fontFamily: "'JetBrains Mono', monospace" }}>
            {total}%
          </div>
          <div style={{ fontSize: 10, color: '#4a6080', marginTop: 2 }}>TOTAL</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '1rem' }}>
        {labels.map((l, i) => (
          <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 10, height: 10, borderRadius: 2, background: colors[i], flexShrink: 0 }} />
            <span style={{ fontSize: 11, color: '#8fa3c8' }}>{l}</span>
            <span style={{ fontSize: 11, fontWeight: 600, color: '#f0f4ff', marginLeft: 'auto', fontFamily: "'JetBrains Mono', monospace" }}>
              {data[i]}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
