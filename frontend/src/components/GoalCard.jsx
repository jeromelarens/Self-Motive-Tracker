function GoalCard({ goal, onClick }) {
  const progress = goal.totalTasks > 0 
    ? Math.round((goal.completedTasks / goal.totalTasks) * 100) 
    : 0

  return (
    <div 
      onClick={onClick}
      style={{
        border: '2px solid #ddd',
        borderRadius: '12px',
        padding: '20px',
        margin: '10px',
        cursor: 'pointer',
        background: 'white',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        transition: 'transform 0.2s',
        width: '300px'
      }}
      onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
      onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
    >
      <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>{goal.title}</h3>
      <p style={{ color: '#666', margin: '5px 0' }}>Duration: {goal.duration} days</p>
      <div style={{ marginTop: '15px' }}>
        <div style={{
          height: '10px',
          background: '#e0e0e0',
          borderRadius: '5px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${progress}%`,
            height: '100%',
            background: progress === 100 ? '#4CAF50' : '#2196F3',
            transition: 'width 0.3s'
          }} />
        </div>
        <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: '#666' }}>
          Progress: {goal.completedTasks || 0}/{goal.totalTasks || goal.duration} ({progress}%)
        </p>
      </div>
    </div>
  )
}

export default GoalCard