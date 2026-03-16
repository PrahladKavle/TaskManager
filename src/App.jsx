import { useState, useEffect } from "react";
import PostTasks from "./PostTasks.jsx";
import TaskForm from "./TaskForm.jsx";
import axios from "axios";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [formData, setFormData] = useState({ name: "", description: "", deadline: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5050/tasks");
      setTasks(res.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  const handleEdit = (task) => {
    setFormData({
      name: task.name,
      description: task.description,
      deadline: task.deadline?.slice(0, 10) || ""
    });
    setIsEditing(true);
    setEditingTaskId(task._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5050/tasks/${id}`);
      await fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const handleSubmit = async (data) => {
    try {
      if (isEditing) {
        await axios.put(`http://localhost:5050/tasks/${editingTaskId}`, { status: "D" });
        await axios.post("http://localhost:5050/tasks", {
          ...data,
          status: "A",
          completion: false
        });
        
      } else {
        await axios.post("http://localhost:5050/tasks", {
          ...data,
          status: "A",
          completion: false,
        });
      }

      setFormData({ name: "", description: "", deadline: "" });
      setIsEditing(false);
      setEditingTaskId(null);
      setShowForm(false);
      await fetchTasks();
    } catch (error) {
      console.error("Error creating task:", error);
    }
  };

  const handleCancel = () => {
    setFormData({ name: "", description: "", deadline: "" });
    setIsEditing(false);
    setEditingTaskId(null);
    setShowForm(false);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Task Manager</h1>
        <div className="header-actions">
          <button onClick={() => setShowForm(true)}>➕ Add Task</button>
        </div>
      </header>

      <main className="app-main">
          <>
            <section className="task-list-section">
              <PostTasks
                tasks={tasks}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            </section>

            {showForm && (
              <section className="task-form-section">
                <TaskForm
                  formData={formData}
                  setFormData={setFormData}
                  onSubmit={handleSubmit}
                  onCancel={handleCancel}
                  isEditing={isEditing}
                />
              </section>
            )}
          </>
      </main>
    </div>
  );
}

export default App;
