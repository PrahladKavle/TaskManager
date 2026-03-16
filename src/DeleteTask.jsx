import { useState } from "react";
import axios from "axios";

function DeleteTaskTab() {
  const [taskId, setTaskId] = useState("");
  const [task, setTask] = useState(null);
  const [message, setMessage] = useState("");

  const getTaskById = async () => {
    if (!taskId) {
      setMessage("Please enter a task ID");
      return;
    }

    try {
      const response = await axios.get(`http://localhost:5050/tasks/${taskId}`);
      setTask(response.data);
      setMessage("");
    } catch (err) {
      console.error(err);
      setTask(null);
      setMessage(err.response?.status === 404 ? "Task not found." : "Error fetching task.");
    }
  };

  const handleDeleteTask = async () => {
    try {
      await axios.delete(`http://localhost:5050/tasks/${taskId}`);
      await fetchTasks();
      setTask(null);
      setTaskId("");
      setMessage("Task deleted successfully!");
    } catch (err) {
      console.error(err);
      setMessage("Error deleting task.");
    }
  };

  return (
    <div className="delete-task-container">
      <h2>Delete Task</h2>

      <div className="task-input">
        <input
          type="text"
          value={taskId}
          onChange={(e) => setTaskId(e.target.value)}
          placeholder="Enter Task ID"
        />
        <button onClick={getTaskById}>Find Task</button>
        {task && (
          <button onClick={handleDeleteTask} className="delete-button">
            Delete Task
          </button>
        )}
      </div>

      {message && <p className="message">{message}</p>}

      {task && (
        <div className="task-details">
          <h3>Task Details</h3>
          <p><strong>Name:</strong> {task.name}</p>
          <p><strong>Description:</strong> {task.description}</p>
          <p><strong>Deadline:</strong> {new Date(task.deadline).toLocaleDateString()}</p>
          <p><strong>Status:</strong> {task.status}</p>
          <p><strong>ID:</strong> {task._id}</p>
        </div>
      )}
    </div>
  );
}

export default DeleteTaskTab;
