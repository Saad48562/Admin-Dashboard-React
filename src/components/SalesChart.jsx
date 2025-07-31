import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const data = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr'],
  datasets: [
    {
      label: 'Monthly Sales (SAR)',
      data: [12000, 15000, 18000, 22000],
      fill: true,
      borderColor: '#B45309',
      backgroundColor: 'rgba(180, 83, 9, 0.1)',
    },
  ],
};

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
    },
    title: {
      display: true,
      text: 'Sales Over Time',
    },
  },
};

export default function SalesChart() {
  return (
    <div style={{ maxWidth: '700px', margin: 'auto', padding: '20px' }}>
      <Line data={data} options={options} />
    </div>
  );
}