import { useState } from "react";

function UpdateTaskTab() {
  const [task, setTask] = useState({
    name: "",
    description: "",
    status: "",
    deadline: ""
  });

  const [searchName, setSearchName] = useState("");
  const [message, setMessage] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTask((prevTask) => ({
      ...prevTask,
      [name]: value,
    }));
  };

  const getTaskById = async () => {
    try {
      const response = await fetch(`http://localhost:5050/tasks/${searchName}`);
      if (!response.ok) throw new Error("Task not found. Try again!");
      
      const data = await response.json();
      setTask(data);
      setMessage("Task found!");
    } catch (error) {
      console.error("Error:", error.message);
      setMessage("Task not found.");
    }
  };

  const handleUpdateTask = async () => {
    try {
      const response = await fetch(`http://localhost:5050/tasks/${searchName}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
      });

      if (!response.ok) throw new Error("Failed to update task");

      const data = await response.json();
      console.log("Task updated:", data);
      setMessage("Task updated successfully!");
    } catch (error) {
      console.error("Error:", error.message);
      setMessage("Error updating task.");
    }
  };

  return (
    <div className="update-task-container">
      <h2>Update Task</h2>

      <input
        type="text"
        value={searchName}
        onChange={(e) => setSearchName(e.target.value)}
        placeholder="Enter Task ID to Update"
      />
      <button onClick={getTaskById}>Search Task</button>

      {message && <p className="message">{message}</p>}

      {task.name && (
        <>
          <input
            type="text"
            name="name"
            value={task.name}
            onChange={handleInputChange}
            placeholder="Update Task Name"
          />

          <input
            type="text"
            name="description"
            value={task.description}
            onChange={handleInputChange}
            placeholder="Update Description"
          />

          <input
            type="text"
            name="status"
            value={task.status}
            onChange={handleInputChange}
            placeholder="Update Status"
          />

          <input
            type="date"
            name="deadline"
            value={task.deadline?.slice(0, 10) || ""}
            onChange={handleInputChange}
            placeholder="Update Deadline"
          />

          <button onClick={handleUpdateTask}>Save Changes</button>
        </>
      )}
    </div>
  );
}

export default UpdateTaskTab;
