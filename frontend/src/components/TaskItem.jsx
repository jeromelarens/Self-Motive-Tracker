function TaskItem({ task, toggleTask }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      padding: '12px',
      margin: '8px 0',
      background: '#f5f5f5',
      borderRadius: '8px',
      borderLeft: task.completed ? '4px solid #4CAF50' : '4px solid #ccc'
    }}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task._id, !task.completed)}
        style={{ marginRight: '12px', width: '20px', height: '20px', cursor: 'pointer' }}
      />
      <span style={{
        textDecoration: task.completed ? 'line-through' : 'none',
        color: task.completed ? '#888' : '#333',
        fontSize: '16px',
        flex: 1
      }}>
        Day {task.day}: {task.title}
      </span>
      {task.completed && <span style={{ color: '#4CAF50', fontWeight: 'bold' }}>✓ Done</span>}
    </div>
  )
}

export default TaskItem