import {
  Chart as ChartJS,
  BarElement, CategoryScale, LinearScale, Tooltip,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip);

export default function ScoreDistBar({ labels, data, colors }) {
  const chartData = {
    labels,
    datasets: [{
      label: 'Borrowers',
      data,
      backgroundColor: colors,
      borderRadius: 5,
      borderSkipped: false,
    }],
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
          label: ctx => ` ${ctx.parsed.y.toLocaleString()} borrowers`,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#4a6080', font: { size: 10 } },
        border: { color: '#1e2d45' },
      },
      y: {
        grid: { color: '#1e2d45' },
        ticks: {
          color: '#4a6080',
          font: { size: 11 },
          callback: v => v >= 1000 ? `${v / 1000}k` : v,
        },
        border: { color: '#1e2d45' },
      },
    },
  };

  return <Bar data={chartData} options={options} />;
}
