/* eslint-disable */
import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "./AuthContext";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [search, setSearch] = useState("");

  const token = localStorage.getItem("token");
  const config = { headers: { Authorization: `Bearer ${token}` } };

  // --- 1. FETCH TASKS ---
  const fetchTasks = async () => {
    if (token) {
      try {
        const res = await axios.get("http://127.0.0.1:8000/tasks", config);
        setTasks(res.data);
      } catch (err) {
        console.error(err);
      }
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // --- 2. ADD TASK ---
  const addTask = async (e) => {
    if (e) e.preventDefault();
    if (!newTask) return;
    try {
      const res = await axios.post("http://127.0.0.1:8000/tasks", { title: newTask, is_completed: false }, config);
      setTasks([...tasks, res.data]);
      setNewTask("");
    } catch (err) {
      console.error(err);
    }
  };

  // --- 3. DELETE TASK ---
  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/tasks/${id}`, config);
      setTasks(tasks.filter(t => t.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // --- 4. UPDATE TASK (The Checkbox Logic) ---
  const handleUpdateTask = async (task) => {
    try {
      // Send the opposite status (!task.is_completed) to the backend
      await axios.put(`http://127.0.0.1:8000/tasks/${task.id}`, {
          title: task.title,
          is_completed: !task.is_completed 
      }, config);
      
      // Reload tasks to show the green line immediately
      fetchTasks(); 
    } catch (error) {
      console.error("Failed to update task", error);
    }
  };

  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      {/* Header Area */}
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
             <h2 style={{margin: 0, color: '#2d3748'}}>Intern Task Manager</h2>
             <span style={{color: '#718096'}}>Manage your daily tasks efficiently</span>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
             <span style={{fontWeight: 'bold', color: '#4a5568'}}>Hello, {user?.name || "User"}</span>
             <button onClick={logout} className="btn btn-danger" style={{width: 'auto', padding: '8px 20px'}}>Logout</button>
          </div>
        </div>

        {/* Search and Add Bar */}
        <div className="action-bar">
          <input 
            className="form-control task-input" 
            placeholder="Search tasks..." 
            onChange={(e) => setSearch(e.target.value)}
            style={{marginBottom: 0}} 
          />
          <input 
            className="form-control task-input" 
            placeholder="New Task Title..." 
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            style={{marginBottom: 0}}
          />
          <button className="btn btn-primary" onClick={addTask} style={{width: '120px'}}>
            + Add Task
          </button>
        </div>

        {/* Task Table with Checkbox */}
        <table className="task-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Task Title</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.map((task) => (
              <tr key={task.id} style={{backgroundColor: task.is_completed ? '#f0fff4' : 'transparent'}}>
                
                {/* 1. STATUS COLUMN (Badge) */}
                <td>
                  <span className={`status-badge ${task.is_completed ? 'status-completed' : 'status-pending'}`}>
                    {task.is_completed ? "Completed" : "Pending"}
                  </span>
                </td>

                {/* 2. TITLE COLUMN (Strikethrough if done) */}
                <td style={{ 
                    textDecoration: task.is_completed ? "line-through" : "none",
                    color: task.is_completed ? "#a0aec0" : "#2d3748",
                    fontWeight: '500'
                }}>
                  {task.title}
                </td>

                {/* 3. ACTIONS COLUMN (Checkbox + Delete) */}
                <td style={{display: 'flex', gap: '15px', alignItems: 'center'}}>
                   
                   {/* 👇 THIS IS THE CHECKBOX YOU WERE MISSING */}
                   <input 
                      type="checkbox" 
                      checked={task.is_completed} 
                      onChange={() => handleUpdateTask(task)}
                      style={{
                        width: '20px', 
                        height: '20px', 
                        cursor: 'pointer', 
                        accentColor: '#48bb78'
                      }} 
                   />
                   
                   <button className="btn btn-danger" onClick={() => deleteTask(task.id)} style={{fontSize: '0.8rem', padding: '5px 10px'}}>
                     Delete
                   </button>
                </td>
              </tr>
            ))}
            {filteredTasks.length === 0 && (
                <tr>
                    <td colSpan="3" style={{textAlign: 'center', padding: '30px', color: '#a0aec0'}}>
                        No tasks found. Add a new task above!
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}