import React from 'react';
import { Line } from 'react-chartjs-2';
import { motion } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface PerformanceChartProps {
  data: {
    labels: string[];
    datasets: {
      deployments: number[];
      tickets: number[];
      uptime: number[];
    };
  };
}

const PerformanceChart: React.FC<PerformanceChartProps> = ({ data }) => {
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: 'Déploiements',
        data: data.datasets.deployments,
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderWidth: 2,
        tension: 0.4,
        pointBackgroundColor: '#3B82F6',
        pointRadius: 3,
        fill: false
      },
      {
        label: 'Tickets',
        data: data.datasets.tickets,
        borderColor: '#EF4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderWidth: 2,
        tension: 0.4,
        pointBackgroundColor: '#EF4444',
        pointRadius: 3,
        fill: false
      },
      {
        label: 'Uptime (%)',
        data: data.datasets.uptime,
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        borderWidth: 2,
        tension: 0.4,
        pointBackgroundColor: '#10B981',
        pointRadius: 3,
        fill: false,
        yAxisID: 'y1'
      }
    ]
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
          boxWidth: 10,
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },
      tooltip: {
        backgroundColor: 'rgba(17, 24, 39, 0.8)',
        padding: 12,
        titleFont: {
          size: 14,
          weight: 'bold' as const
        },
        bodyFont: {
          size: 13
        },
        cornerRadius: 4,
        displayColors: true
      }
    },
    scales: {
      y: {
        grid: {
          display: true,
          color: 'rgba(156, 163, 175, 0.1)',
        },
        ticks: {
          precision: 0
        },
        title: {
          display: true,
          text: 'Nombre'
        },
        min: 0
      },
      y1: {
        position: 'right' as const,
        grid: {
          display: false,
        },
        ticks: {
          callback: function(value: any) {
            return value + '%';
          }
        },
        title: {
          display: true,
          text: 'Uptime'
        },
        min: 99,
        max: 100
      },
      x: {
        grid: {
          display: false,
        }
      }
    }
  };

  return (
    <motion.div
      className="bg-white rounded-lg shadow-lg p-6 h-full"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Performance du Système</h3>
      <div className="h-80">
        <Line data={chartData} options={options} />
      </div>
    </motion.div>
  );
};

export default PerformanceChart;
