import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export function LineChart() {
  const weeks = Array.from({ length: 52 }, (_, i) => i + 1);

  // Generate data for multiple years (2016-2025)
  const years = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
  const colors = [
    'rgba(139, 69, 19, 0.8)',
    'rgba(128, 0, 0, 0.8)',
    'rgba(75, 0, 130, 0.8)',
    'rgba(148, 0, 211, 0.8)',
    'rgba(138, 43, 226, 0.8)',
    'rgba(153, 50, 204, 0.8)',
    'rgba(186, 85, 211, 0.8)',
    'rgba(221, 160, 221, 0.8)',
    'rgba(218, 112, 214, 0.8)',
    'rgba(255, 165, 0, 1)',
  ];

  const datasets = years.map((year, index) => {
    const weeklyData = weeks.map((week) => {
      // Create seasonal pattern
      const seasonal = 8 + Math.sin((week - 10) / 52 * Math.PI * 2) * 6;
      const peak = week > 8 && week < 25 ? (20 - Math.abs(week - 16)) / 2 : 0;
      const variation = Math.random() * 3;
      return Math.max(2, seasonal + peak + variation);
    });

    return {
      label: year.toString(),
      data: weeklyData,
      borderColor: colors[index],
      backgroundColor: colors[index],
      borderWidth: index === years.length - 1 ? 3 : 2,
      pointRadius: 0,
      tension: 0.3,
    };
  });

  const data = {
    labels: weeks,
    datasets: datasets,
  };

  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: '#000',
          font: {
            size: 10,
          },
        },
      },
      title: {
        display: true,
        text: 'Dengue Seasonal Patterns (2016-2025)',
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
      <Line data={data} options={options} />
    </div>
  );
}
