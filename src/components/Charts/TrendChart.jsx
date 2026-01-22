import React from 'react';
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
import { format, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';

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

const TrendChart = ({ habit, logs }) => {
    if (!habit) return null;

    const today = new Date();
    const daysInMonth = eachDayOfInterval({
        start: startOfMonth(today),
        end: endOfMonth(today)
    });

    const labels = daysInMonth.map(date => format(date, 'd'));
    const dataPoints = daysInMonth.map(date => {
        const dateKey = format(date, 'yyyy-MM-dd');
        const val = logs[habit.id]?.[dateKey];
        return val ? val : 0;
    });

    const data = {
        labels,
        datasets: [
            {
                label: habit.name,
                data: dataPoints,
                borderColor: habit.color || '#8B5CF6',
                backgroundColor: (context) => {
                    const ctx = context.chart.ctx;
                    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
                    gradient.addColorStop(0, habit.color || '#8B5CF6'); // Start color
                    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)'); // End color (transparent)
                    return gradient;
                },
                tension: 0.4, // Smooth curves
                fill: true,
                pointRadius: 0, // Hide points for cleaner look, show on hover usually
                pointHoverRadius: 6,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false,
            },
            tooltip: {
                mode: 'index',
                intersect: false,
            },
        },
        scales: {
            x: {
                grid: {
                    display: false,
                },
                ticks: {
                    font: {
                        size: 10
                    }
                }
            },
            y: {
                beginAtZero: true,
                grid: {
                    color: '#F3F4F6', // light gray
                },
                border: {
                    display: false
                }
            },
        },
        interaction: {
            intersect: false,
        }
    };

    return (
        <div style={{ height: '300px', width: '100%' }}>
            <Line data={data} options={options} />
        </div>
    );
};

export default TrendChart;
