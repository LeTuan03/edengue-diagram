import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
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
  Legend,
  Filler
);

export function AreaChart() {
  // Generate weekly data points from 2019 to 2024
  const startYear = 2019;
  const endYear = 2024;
  const weeks: any = [];
  const dates = [];

  for (let year = startYear; year <= endYear; year++) {
    for (let week = 1; week <= 52; week++) {
      weeks.push(`${year}-W${week.toString().padStart(2, '0')}`);
      const date = new Date(year, 0, 1 + (week - 1) * 7);
      dates.push(date);
    }
  }

  // Generate observed data with strong seasonal oscillation
  const observedData = dates.map((date) => {
    const weekOfYear = Math.floor((date.getTime() - new Date(date.getFullYear(), 0, 1).getTime()) / (7 * 24 * 60 * 60 * 1000));
    // const year = date.getFullYear() - startYear;

    // Create multiple oscillations per year
    const fastCycle = Math.sin((weekOfYear / 52) * Math.PI * 4) * 12;
    const slowCycle = Math.sin((weekOfYear / 52) * Math.PI * 2) * 8;
    const base = 25;
    const noise = (Math.random() - 0.5) * 6;

    return Math.max(5, base + fastCycle + slowCycle + noise);
  });

  // Generate forecast starting from 70% through the data
  const forecastStart = Math.floor(dates.length * 0.7);
  const forecastData = dates.map((date, index) => {
    if (index < forecastStart) return null;

    const weekOfYear = Math.floor((date.getTime() - new Date(date.getFullYear(), 0, 1).getTime()) / (7 * 24 * 60 * 60 * 1000));
    const fastCycle = Math.sin((weekOfYear / 52) * Math.PI * 4) * 11;
    const slowCycle = Math.sin((weekOfYear / 52) * Math.PI * 2) * 7;
    const base = 24;

    return Math.max(5, base + fastCycle + slowCycle);
  });

  // Confidence intervals - wider bands
  const upperBound95 = forecastData.map((val, index) => {
    if (val === null) return null;
    const expansion = (index - forecastStart) * 0.03;
    return val + 10 + expansion;
  });

  const lowerBound95 = forecastData.map((val, index) => {
    if (val === null) return null;
    const expansion = (index - forecastStart) * 0.03;
    return Math.max(0, val - 10 - expansion);
  });

  const upperBound75 = forecastData.map((val, index) => {
    if (val === null) return null;
    const expansion = (index - forecastStart) * 0.02;
    return val + 6 + expansion;
  });

  const lowerBound75 = forecastData.map((val, index) => {
    if (val === null) return null;
    const expansion = (index - forecastStart) * 0.02;
    return Math.max(0, val - 6 - expansion);
  });

  const data = {
    labels: weeks,
    datasets: [
      {
        label: '95% CI',
        data: upperBound95,
        borderColor: 'rgba(0, 100, 0, 0.3)',
        backgroundColor: 'rgba(0, 150, 0, 0.15)',
        fill: '+1',
        tension: 0.3,
        pointRadius: 0,
        borderWidth: 0,
      },
      {
        label: '95% CI Lower',
        data: lowerBound95,
        borderColor: 'rgba(0, 100, 0, 0.3)',
        backgroundColor: 'rgba(0, 150, 0, 0.15)',
        fill: false,
        tension: 0.3,
        pointRadius: 0,
        borderWidth: 0,
      },
      {
        label: '75% CI',
        data: upperBound75,
        borderColor: 'rgba(0, 150, 0, 0.5)',
        backgroundColor: 'rgba(0, 200, 0, 0.3)',
        fill: '+1',
        tension: 0.3,
        pointRadius: 0,
        borderWidth: 0,
      },
      {
        label: '75% CI Lower',
        data: lowerBound75,
        borderColor: 'rgba(0, 150, 0, 0.5)',
        backgroundColor: 'rgba(0, 200, 0, 0.3)',
        fill: false,
        tension: 0.3,
        pointRadius: 0,
        borderWidth: 0,
      },
      {
        label: 'Observed',
        data: observedData,
        borderColor: 'rgba(255, 215, 0, 1)',
        backgroundColor: 'transparent',
        fill: false,
        tension: 0.3,
        pointRadius: 0,
        borderWidth: 2,
      },
      {
        label: '1-month Forecast',
        data: forecastData,
        borderColor: 'rgba(0, 255, 0, 1)',
        backgroundColor: 'transparent',
        fill: false,
        tension: 0.3,
        pointRadius: 0,
        borderWidth: 2,
        borderDash: [5, 5],
      },
      {
        label: 'Epidemic Threshold',
        data: Array(weeks.length).fill(35),
        borderColor: 'rgba(255, 0, 0, 1)',
        backgroundColor: 'transparent',
        borderWidth: 2,
        pointRadius: 0,
        borderDash: [10, 5],
      },
    ],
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
        align: 'end' as const,
        labels: {
          color: '#000',
          font: {
            size: 11,
          },
          boxWidth: 12,
          boxHeight: 12,
          padding: 10,
        },
      },
      title: {
        display: true,
        text: 'Dengue Forecast vs Observed — 1-month',
        color: '#000',
        font: {
          size: 16,
          weight: 'normal',
        },
        padding: {
          bottom: 20,
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Date',
          color: '#000',
          font: {
            size: 12,
          },
        },
        ticks: {
          color: '#000',
          maxTicksLimit: 8,
          callback: function (_: any, index: number) {
            const label = weeks[index];
            if (label && label.includes('-W1') && !label.includes('-W10')) {
              return label.split('-')[0];
            }
            return '';
          },
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.15)',
        },
      },
      y: {
        title: {
          display: true,
          text: 'Weekly Dengue Cases',
          color: '#000',
          font: {
            size: 12,
          },
        },
        min: 0,
        max: 50,
        ticks: {
          color: '#000',
          stepSize: 10,
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.15)',
        },
      },
    },
  };

  return (
    <div style={{ height: '500px', width: '100%' }}>
      <Line data={data} options={options} />
    </div>
  );
}
