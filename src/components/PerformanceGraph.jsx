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
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function PerformanceGraph({ percentages }) {
  const data = {
    labels: percentages.map((p) => p.examName),
    datasets: [
      {
        label: 'Percentage Over Exams',
        data: percentages.map((p) => p.percentage),
        borderColor: 'rgb(75, 192, 192)',
        tension: 0.1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Performance Graph' },
    },
  };

  return <Line options={options} data={data} />;
}

export default PerformanceGraph;