import { Line } from 'react-chartjs-2';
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
} from 'chart.js';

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

function LineAdvance() {
    const labels = Array.from({ length: 60 }, (_, i) => i);

    const casesTarget = [
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 50, 100, 150, 200, 250, 200, 150, 100, 80, 60, 50, 40, 30, 20, 20, 20, 20, 30, 40, 60, 80, 70, 60, 50, 40, 30, 20, 10, 10, 10, 10, 10, 10, 15, 20, 25, 30, 40, 50, 60, 50, 40, 30, 20, 10, 0, 0, 50, 50, 50
    ];

    const casesPred = [
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 45, 90, 140, 190, 230, 190, 145, 95, 75, 58, 48, 38, 28, 22, 20, 20, 20, 28, 38, 58, 78, 68, 58, 48, 38, 28, 18, 12, 10, 10, 10, 10, 10, 14, 19, 24, 29, 38, 48, 58, 48, 38, 28, 18, 8, 2, 2, 48, 48, 48
    ];

    const predSpike = [
        null, null, null, null, null, null, null, null, null, 20, 30, 30, 30, 50, 180, 150, 140, 130, 50, 30, 20, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 40, 60, 70, 80, 30, 20, 10, null, null, null, null, null, null, null
    ];

    const predSpikeRegion = [
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 30, 30, 30, 30, 250, 200, 180, 160, 60, 40, 30, 20, 20, 20, 20, 20, 20, 20, 20, 20, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 50, 80, 100, 100, 40, 30, 20, 0, 0, 0, 0, 0, 0, 0
    ];

    const spikeProb = [
        0.05, 0.05, 0.05, 0.1, 0.05, 0.05, 0.05, 0.15, 0.1, 0.05, 0.1, 0.15, 0.2, 0.4, 0.95, 0.85, 0.7, 0.6, 0.3, 0.2, 0.15, 0.1, 0.1, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.05, 0.1, 0.15, 0.2, 0.25, 0.25, 0.2, 0.75, 0.8, 0.2, 0.15, 0.1, 0.05, 0.05, 0.1, 0.15, 0.6, 0.5, 0.2
    ];

    const data = {
        labels,
        datasets: [
            {
                label: 'Cases (Target)',
                data: casesTarget,
                borderColor: 'rgb(0, 0, 0)',
                backgroundColor: 'rgb(0, 0, 0)',
                pointStyle: 'circle',
                pointRadius: 4,
                borderWidth: 2,
                yAxisID: 'y',
            },
            {
                label: 'Cases (Pred, M=1)',
                data: casesPred,
                borderColor: 'rgb(255, 0, 0)',
                backgroundColor: 'rgb(255, 0, 0)',
                pointStyle: 'crossRot',
                pointRadius: 5,
                borderWidth: 2,
                yAxisID: 'y',
            },
            {
                label: 'Pred Spike',
                data: predSpike,
                borderColor: 'rgb(255, 165, 0)',
                backgroundColor: 'rgb(255, 165, 0)',
                pointStyle: 'star',
                pointRadius: 6,
                borderWidth: 2,
                yAxisID: 'y',
                spanGaps: false,
            },
            {
                label: 'Pred Spike Region',
                data: predSpikeRegion,
                borderColor: 'rgba(255, 165, 0, 0)',
                backgroundColor: 'rgba(255, 165, 0, 0.2)',
                fill: true,
                pointRadius: 0,
                borderWidth: 0,
                yAxisID: 'y',
            },
            {
                label: 'Spike Prob',
                data: spikeProb,
                borderColor: 'rgb(138, 43, 226)',
                backgroundColor: 'rgb(138, 43, 226)',
                borderWidth: 1,
                borderDash: [5, 5],
                pointRadius: 0,
                yAxisID: 'y1',
            },
        ],
    };

    const options = {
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
                    usePointStyle: true,
                    boxWidth: 8,
                    boxHeight: 8,
                },
            },
            title: {
                display: true,
                text: 'ED_AN_GIANG_AN_PHU_DISTRICT — Horizon 1',
                font: {
                    size: 16,
                    weight: 'bold' as const,
                },
            },
        },
        scales: {
            y: {
                type: 'linear' as const,
                display: true,
                position: 'left' as const,
                title: {
                    display: true,
                    text: 'Cases',
                },
                min: 0,
                max: 250,
                grid: {
                    color: 'rgba(200, 200, 200, 0.3)',
                },
            },
            y1: {
                type: 'linear' as const,
                display: true,
                position: 'right' as const,
                title: {
                    display: true,
                    text: 'Spike Probability',
                },
                min: 0,
                max: 1.0,
                grid: {
                    drawOnChartArea: false,
                },
            },
            x: {
                grid: {
                    color: 'rgba(200, 200, 200, 0.3)',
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

export default LineAdvance;
