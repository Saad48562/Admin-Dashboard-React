import {
  Chart as ChartJS,
  CategoryScale,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { getSalesSeries } from '../data/dashboardData';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip);

const currency = new Intl.NumberFormat(undefined, {
  style: 'currency',
  currency: 'SAR',
  maximumFractionDigits: 0,
});

const options = {
  maintainAspectRatio: false,
  interaction: { intersect: false, mode: 'index' },
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (context) => ` ${currency.format(context.parsed.y)}`,
      },
    },
  },
  scales: {
    x: {
      grid: { display: false },
      border: { display: false },
      ticks: { color: '#929bab', font: { size: 10 }, maxRotation: 0 },
    },
    y: {
      beginAtZero: true,
      grid: { color: '#f0f2f6', drawTicks: false },
      border: { display: false, dash: [4, 4] },
      ticks: {
        color: '#929bab',
        font: { size: 10 },
        padding: 10,
        callback: (value) => `${Number(value) >= 1000 ? `${Number(value) / 1000}k` : value}`,
      },
    },
  },
};

export default function SalesChart({ orders, period, onPeriodChange }) {
  const series = getSalesSeries(orders, period);
  const chartData = {
    labels: series.labels,
    datasets: [
      {
        data: series.data,
        borderColor: '#635bff',
        backgroundColor: 'rgba(99, 91, 255, 0.1)',
        borderWidth: 2,
        pointRadius: 3,
        pointHoverRadius: 5,
        pointBackgroundColor: '#fff',
        pointBorderColor: '#635bff',
        fill: true,
        tension: 0.35,
      },
    ],
  };

  return (
    <section className="panel overview-chart" aria-label="Sales chart">
      <div className="panel-heading">
        <div>
          <h3>Sales overview</h3>
          <p>Revenue from non-cancelled orders</p>
        </div>
        <label>
          <span className="sr-only">Sales chart time period</span>
          <select
            className="chart-select"
            value={period}
            onChange={(event) => onPeriodChange(event.target.value)}
          >
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>
        </label>
      </div>
      <div className="chart-wrap">
        <Line data={chartData} options={options} />
      </div>
    </section>
  );
}
