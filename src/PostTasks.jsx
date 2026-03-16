function PostTasks({ tasks, onEdit, onDelete }) {
  return (
    <div className="task-list">
      <h2>Tasks</h2>
      <ul className="task-ul">
        {tasks.map(task => (
          <li key={task._id} className="task-item">
            <div className="task-info">
              <h3>{task.name}</h3>
              <p>{task.description}</p>
              <p><strong>Deadline:</strong> {new Date(task.deadline).toLocaleDateString()}</p>
            </div>
            <div className="task-actions">
              <button 
                className="edit-btn" 
                onClick={() => onEdit(task)}
                aria-label={`Edit task ${task.name}`}
              >
                Edit
              </button>
              <button 
                className="delete-btn" 
                onClick={() => onDelete(task._id)}
                aria-label={`Delete task ${task.name}`}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PostTasks;
