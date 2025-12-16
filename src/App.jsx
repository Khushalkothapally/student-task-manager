import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = () => {
    axios
      .get("http://localhost:5000/tasks")
      .then((res) => setTasks(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = () => {
    if (title.trim() === "") return;

    axios
      .post("http://localhost:5000/tasks", { title })
      .then(() => {
        setTitle("");
        fetchTasks();
      });
  };

  const toggleTask = (id, completed) => {
    axios
      .put(`http://localhost:5000/tasks/${id}`, {
        completed: !completed
      })
      .then(() => fetchTasks());
  };

  const deleteTask = (id) => {
    axios
      .delete(`http://localhost:5000/tasks/${id}`)
      .then(() => fetchTasks());
  };

  return (
    <div className="container">
      <h1>Student Task Manager</h1>

      <div className="input-group">
        <input
          type="text"
          placeholder="Enter a task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul>
        {tasks.map((task) => (
          <li key={task._id}>
            <span
              className={`task-text ${
                task.completed ? "completed" : ""
              }`}
              onClick={() => toggleTask(task._id, task.completed)}
            >
              {task.title}
            </span>
            <button
              className="delete-btn"
              onClick={() => deleteTask(task._id)}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
