import {
  Chart as ChartJS,
  LineElement, PointElement, LinearScale,
  CategoryScale, Filler, Tooltip, Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip, Legend);

export default function ECLLineChart({ labels, ecl, threshold }) {
  const data = {
    labels,
    datasets: [
      {
        label: 'ECL (USD M)',
        data: ecl,
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59,130,246,0.08)',
        borderWidth: 2,
        tension: 0.4,
        fill: true,
        pointRadius: 5,
        pointBackgroundColor: '#3b82f6',
        pointBorderColor: '#0b0f1a',
        pointBorderWidth: 2,
      },
      {
        label: 'Threshold',
        data: threshold,
        borderColor: '#ef4444',
        borderDash: [6, 4],
        borderWidth: 1.5,
        pointRadius: 0,
        fill: false,
        tension: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1a2235',
        borderColor: '#1e2d45',
        borderWidth: 1,
        titleColor: '#8fa3c8',
        bodyColor: '#f0f4ff',
        callbacks: {
          label: ctx => ` $${ctx.parsed.y}M`,
        },
      },
    },
    scales: {
      x: {
        grid: { color: '#1e2d45' },
        ticks: { color: '#4a6080', font: { size: 11 } },
        border: { color: '#1e2d45' },
      },
      y: {
        min: 45,
        max: 65,
        grid: { color: '#1e2d45' },
        ticks: {
          color: '#4a6080',
          font: { size: 11, family: "'JetBrains Mono', monospace" },
          callback: v => `$${v}M`,
        },
        border: { color: '#1e2d45' },
      },
    },
  };

  return <Line data={data} options={options} />;
}
