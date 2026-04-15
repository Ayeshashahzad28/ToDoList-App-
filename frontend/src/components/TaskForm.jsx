import { useState, useEffect } from 'react';

const TaskForm = ({ onSubmit,
  editingTask, 
  onCancelEdit,
  totalTasks,
  completedTasks,
  pendingTasks,
  efficiency }) => {
  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');

  // Update form when editingTask changes safely
 useEffect(() => {
  if (!editingTask) return;

  setTitle(editingTask.title || '');
  setDescription(editingTask.description || '');
  setPriority(editingTask.priority || 'medium');

  const date = editingTask.dueDate ? new Date(editingTask.dueDate) : null;
  setDueDate(date ? date.toISOString().split('T')[0] : '');
}, [editingTask]);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (typeof onSubmit === 'function') {
      onSubmit({
        title: title.trim(),
        description: description.trim(),
        priority,
        dueDate: dueDate || null,
      });
    }

    resetForm();
  };

  // Reset form fields
  const resetForm = () => {
    setTitle('');
    setDescription('');
    setPriority('medium');
    setDueDate('');
  };

  // Cancel edit
  const handleCancel = () => {
    resetForm();
    if (typeof onCancelEdit === 'function') onCancelEdit();
  };

  return (
    <>
  <div className="stats-board">
  <div className="stat-card">
    <h4>Total Tasks</h4>
    <p>{totalTasks}</p>
  </div>

  <div className="stat-card">
    <h4>Completed</h4>
    <p>{completedTasks}</p>
  </div>

  <div className="stat-card">
    <h4>Pending</h4>
    <p>{pendingTasks}</p>
  </div>

  <div className="stat-card">
    <h4>Efficiency</h4>
    <p>{efficiency}%</p>
  </div>
</div>

    <div className="form-wrapper">
      <div className="form-header">
        <h3 className="form-title">
          {editingTask ? ' Edit Task' : ' New Task'}
        </h3>
        {editingTask && (
          <button type="button" className="btn-cancel" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          {/* Title */}
          <div className="form-group">
            <label>Task Title </label>
            <input
              type="text"
              className="input"
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Priority */}
          <div className="form-group">
            <label>Priority Level</label>
            <select
              className="input"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          {/* Due Date */}
          <div className="form-group">
            <label>Deadline</label>
            <input
              type="date"
              className="input"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>
        </div>

        {/* Description */}
        <div className="form-group">
          <label>Description (optional_)</label>
          <textarea
            className="input textarea"
            placeholder="Details about this task..."
            maxLength={250}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
          />
        </div>

        {/* Submit button */}
        <button type="submit" className="btn-submit">
          {editingTask ? 'Update Task' : ' Add Task'}
        </button>
      </form>
    </div>
    </>
  );
};

export default TaskForm;