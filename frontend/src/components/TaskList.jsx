const TaskList = ({ tasks, onToggle, onEdit, onDelete, filter }) => {
  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  // Simple date format
  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const taskDate = new Date(date);
    taskDate.setHours(0, 0, 0, 0);
    const diff = Math.ceil((taskDate - today) / (1000 * 60 * 60 * 24));

    if (diff < 0) return 'Overdue';
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Tomorrow';
    return date.toLocaleDateString();
  };

  // Priority text
  const getPriority = (priority) => {
    if (priority === 'high') return 'High';
    if (priority === 'low') return 'Low';
    return 'Medium ';
  };

  // Empty state
  if (filteredTasks.length === 0) {
    return (
      <div className="empty">
        <h3>
          {filter === 'completed'
            ? 'No completed tasks'
            : filter === 'pending'
            ? 'All tasks done!'
            : 'No tasks yet'}
        </h3>
        <p>{filter === 'all' ? 'Add your first task' : 'Try another filter'}</p>
      </div>
    );
  }

  return (
    <div className="tasks">
      {filteredTasks.map((task) => (
        <div
          key={task._id}
          className={`task ${task.completed ? 'done' : ''}`}
        >
          <div className="task-left">
            <button
              className={`task-btn ${task.completed ? 'checked' : ''}`}
              onClick={() => onToggle(task._id || task.id)}
              
            >
              {task.completed ? '✔️' : ''}
            </button>

            <div className="task-info">
              <h4 className="task-title">{task.title}</h4>
              {task.description && <p className="task-desc">{task.description}</p>}
              <div className="task-meta">
                <span className="task-priority">{getPriority(task.priority)}</span>
                {task.dueDate && (
                  <span className="task-date">🗓️ {formatDate(task.dueDate)}</span>
                )}
              </div>
            </div>
          </div>

          <div className="task-actions">
            <button className="task-edit" onClick={() => onEdit(task)}>✏️</button>
            <button className="task-delete" onClick={() => onDelete(task._id)}>🗑️</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;