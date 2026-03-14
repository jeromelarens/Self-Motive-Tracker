import { Pie } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

function ProgressChart({ completed, remaining }) {
  const data = {
    labels: ['Completed', 'Remaining'],
    datasets: [
      {
        data: [completed, remaining],
        backgroundColor: ['#4CAF50', '#e0e0e0'],
        borderColor: ['#45a049', '#d0d0d0'],
        borderWidth: 1,
      },
    ],
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
      },
    },
  }

  return (
    <div style={{ maxWidth: '300px', margin: '0 auto' }}>
      <Pie data={data} options={options} />
    </div>
  )
}

export default ProgressChart