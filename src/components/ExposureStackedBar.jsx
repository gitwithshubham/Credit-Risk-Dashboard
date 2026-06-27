import {
  Chart as ChartJS,
  BarElement, CategoryScale, LinearScale, Tooltip, Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function ExposureStackedBar({ labels, performing, watchlist, nonPerforming }) {
  const data = {
    labels,
    datasets: [
      {
        label: 'Performing',
        data: performing,
        backgroundColor: 'rgba(59,130,246,0.85)',
        borderRadius: { topLeft: 0, topRight: 0, bottomLeft: 4, bottomRight: 4 },
        stack: 'exp',
      },
      {
        label: 'Watchlist',
        data: watchlist,
        backgroundColor: 'rgba(245,158,11,0.85)',
        stack: 'exp',
      },
      {
        label: 'Non-Performing',
        data: nonPerforming,
        backgroundColor: 'rgba(239,68,68,0.85)',
        borderRadius: { topLeft: 4, topRight: 4, bottomLeft: 0, bottomRight: 0 },
        stack: 'exp',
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
          label: ctx => ` ${ctx.dataset.label}: $${ctx.parsed.y}M`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#4a6080', font: { size: 11 } },
        border: { color: '#1e2d45' },
        stacked: true,
      },
      y: {
        stacked: true,
        grid: { color: '#1e2d45' },
        ticks: {
          color: '#4a6080',
          font: { size: 11, family: "'JetBrains Mono', monospace" },
          callback: v => `$${(v / 1000).toFixed(1)}B`,
        },
        border: { color: '#1e2d45' },
      },
    },
  };

  return <Bar data={data} options={options} />;
}
