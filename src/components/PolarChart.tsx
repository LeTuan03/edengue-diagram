import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  ChartOptions,
} from 'chart.js';
import { Radar } from 'react-chartjs-2';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export function PolarChart() {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // Generate data for multiple years with realistic seasonal patterns
  const generateYearData = (yearOffset: number) => {
    return months.map((_, monthIndex) => {
      // Peak in Oct-Nov-Dec-Jan (months 9, 10, 11, 0)
      let value: number = 0;
      if (monthIndex >= 9 || monthIndex <= 1) {
        // High season (Oct-Jan)
        value = 15 + Math.random() * 8;
      } else if (monthIndex >= 2 && monthIndex <= 4) {
        // Transition down (Feb-Apr)
        value = 12 - (monthIndex - 2) * 2 + Math.random() * 4;
      } else if (monthIndex >= 5 && monthIndex <= 8) {
        // Low season (May-Aug)
        value = 3 + Math.random() * 4;
      }
      return value + yearOffset * 0.5;
    });
  };

  const datasets = [
    {
      label: '2020',
      data: generateYearData(0),
      backgroundColor: 'rgba(139, 69, 19, 0.15)',
      borderColor: 'rgba(139, 69, 19, 0.8)',
      borderWidth: 2,
      pointRadius: 0,
      fill: true,
    },
    {
      label: '2021',
      data: generateYearData(1),
      backgroundColor: 'rgba(160, 82, 45, 0.15)',
      borderColor: 'rgba(160, 82, 45, 0.8)',
      borderWidth: 2,
      pointRadius: 0,
      fill: true,
    },
    {
      label: '2022',
      data: generateYearData(2),
      backgroundColor: 'rgba(128, 0, 128, 0.15)',
      borderColor: 'rgba(128, 0, 128, 0.8)',
      borderWidth: 2,
      pointRadius: 0,
      fill: true,
    },
    {
      label: '2023',
      data: generateYearData(3),
      backgroundColor: 'rgba(186, 85, 211, 0.15)',
      borderColor: 'rgba(186, 85, 211, 0.8)',
      borderWidth: 2,
      pointRadius: 0,
      fill: true,
    },
    {
      label: '2024',
      data: generateYearData(4),
      backgroundColor: 'rgba(218, 112, 214, 0.15)',
      borderColor: 'rgba(218, 112, 214, 0.8)',
      borderWidth: 2,
      pointRadius: 0,
      fill: true,
    },
    {
      label: '2025',
      data: generateYearData(5),
      backgroundColor: 'rgba(255, 165, 0, 0.2)',
      borderColor: 'rgba(255, 165, 0, 1)',
      borderWidth: 3,
      pointRadius: 0,
      fill: true,
    },
  ];

  const data = {
    labels: months,
    datasets: datasets,
  };

  const options: ChartOptions<'radar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right' as const,
        align: 'center' as const,
        labels: {
          color: '#000',
          font: {
            size: 11,
          },
          boxWidth: 15,
          boxHeight: 2,
          padding: 15,
        },
      },
      title: {
        display: true,
        text: 'Seasonal Cycle of Dengue Hotspots (Polar View)',
        color: '#000',
        font: {
          size: 18,
          weight: 'bold',
        },
        padding: {
          bottom: 20,
        },
      },
    },
    scales: {
      r: {
        min: 0,
        max: 25,
        ticks: {
          stepSize: 5,
          color: '#000',
          backdropColor: 'transparent',
          font: {
            size: 10,
          },
        },
        angleLines: {
          color: 'rgba(167, 15, 15, 0.3)',
          lineWidth: 1,
        },
        grid: {
          color: 'rgba(167, 15, 15, 0.3)',
          circular: true,
        },
        pointLabels: {
          color: '#000',
          font: {
            size: 13,
          },
        },
      },
    },
  };

  return (
    <div style={{ height: '650px', width: '100%' }}>
      <Radar data={data} options={options} />
    </div>
  );
}
