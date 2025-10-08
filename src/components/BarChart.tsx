import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
  ChartData,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);

export function BarChart() {
  const weeks = Array.from({ length: 52 }, (_, i) => i + 1);

  // Generate sample data for weekly hotspots
  const weeklyData = weeks.map((week) => {
    const base = 15 + Math.sin(week / 8) * 10;
    return base + Math.random() * 8;
  });

  // Generate 5-year average line
  const fiveYearAvg = weeks.map((week) => {
    return 12 + Math.sin(week / 8) * 6 + Math.random() * 3;
  });

  const data: ChartData<'bar' | 'line', number[], unknown> = {
    labels: weeks,
    datasets: [
      {
        type: 'bar' as const,
        label: 'Weekly Hotspots (This Year)',
        data: weeklyData,
        backgroundColor: 'rgba(255, 165, 0, 0.8)',
        borderColor: 'rgba(255, 165, 0, 1)',
        borderWidth: 1,
      },
      {
        type: 'line' as const,
        label: '5-Year Average',
        data: fiveYearAvg,
        borderColor: 'rgba(0, 174, 239, 1)',
        backgroundColor: 'rgba(0, 174, 239, 0.1)',
        borderWidth: 2,
        pointRadius: 0,
        tension: 0.4,
      },
    ],
  };

  const options: ChartOptions<'bar' | 'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: '#000',
          font: {
            size: 12,
          },
        },
      },
      title: {
        display: true,
        text: 'Weekly Dengue Hotspots vs 5-Year Average',
        color: '#000',
        font: {
          size: 18,
          weight: 'bold',
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Week of Year',
          color: '#000',
        },
        ticks: {
          color: '#000',
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
      y: {
        title: {
          display: true,
          text: 'Number of Hotspots',
          color: '#000',
        },
        ticks: {
          color: '#000',
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
    },
  };

  return (
    <div style={{ height: '400px' }}>
      <Bar data={data} options={options} />
    </div>
  );
}
