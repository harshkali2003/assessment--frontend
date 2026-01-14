import { useEffect, useState } from "react";
import api from "../services/api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      window.location.href = "/";
    }
    fetchProfile();
    fetchTasks();
  }, []);

  const fetchProfile = async () => {
    const res = await api.get("/all"); // get profile
    setUser(res.data.data);
  };

  const fetchTasks = async () => {
    const res = await api.get("/task");
    setTasks(res.data.data);
  };

  const createTask = async () => {
    if (!title || !description) return;
    await api.post("/task", {
      title,
      description,
      assignedTo: user?._id || "self",
    });
    setTitle("");
    setDescription("");
    fetchTasks();
  };

  const updateTask = async (id) => {
    await api.put(`/task/${id}`, { title, description });
    fetchTasks();
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <div className="dashboard-header">
          <h2>Dashboard</h2>
          <button className="danger" onClick={logout}>
            Logout
          </button>
        </div>

        {user && (
          <p style={{ marginTop: "10px", color: "#6b7280" }}>
            Logged in as <b>{user.email}</b>
          </p>
        )}

        <div className="task-form">
          <h3>Create Task</h3>
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button onClick={createTask}>Create Task</button>
        </div>

        <div className="task-list">
          <h3>My Tasks</h3>

          {tasks.map((task) => (
            <div className="task-item" key={task._id}>
              <h4>{task.title}</h4>
              <p>{task.description}</p>

              <div className="task-actions">
                <button onClick={() => updateTask(task._id)}>
                  Update
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
