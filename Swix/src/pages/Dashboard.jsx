import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/dashboard.css";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const token = localStorage.getItem("token");


  // Update status of a task
const updateStatus = async (id, newStatus) => {
  try {
    await axios.put(
      `http://localhost:8080/api/v1/tasks/${id}`,
      { status: newStatus },
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    loadTasks();
  // eslint-disable-next-line no-unused-vars
  } catch (err) {
    alert("Failed to update status");
  }
};

  // Fetch tasks on load
  const loadTasks = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/v1/tasks", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch tasks");
    }
  };

  useEffect(() => {
    
    loadTasks();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Create Task
  const addTask = async (e) => {
    e.preventDefault();

    const task = { title, description };

    try {
      await axios.post("http://localhost:8080/api/v1/tasks", task, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTitle("");
      setDescription("");
      loadTasks();
    } catch (err) {
      alert(err.response?.data || "Failed to add task");
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/v1/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      loadTasks();
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      alert("You cannot delete this task");
    }
  };

  return (
  <div className="dash-container">

    <div className="dash-header">
      <h2>Your Tasks</h2>

      <button 
        className="logout-btn"
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/";
        }}
      >
        Sign Out
      </button>
    </div>

    {/* Add Task Form */}
    <form className="task-form" onSubmit={addTask}>
      <input
        type="text"
        placeholder="Task Title"
        value={title}
        required
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Task Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">Add Task</button>
    </form>

    
    
    <div className="task-list">
      {tasks.map((t) => (
        <div className="task-card" key={t.id}>
          <h3>{t.title}</h3>
          <p>{t.description}</p>

          <select
            value={t.status}
            onChange={(e) => updateStatus(t.id, e.target.value)}
            className="status-select"
          >
            <option value="OPEN">OPEN</option>
            <option value="IN_PROGRESS">IN PROGRESS</option>
            <option value="DONE">DONE</option>
          </select>

          <button
            className="delete-btn"
            onClick={() => deleteTask(t.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>

  </div>
);

}
