import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import TaskItem from "./TaskItem";

function TaskDashboard() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [editingTask, setEditingTask] = useState(null);

  // Redirect if not logged in
  useEffect(() => {
    if (!sessionStorage.getItem("loggedIn")) navigate("/");
  }, [navigate]);

  // ---------------- CRUD FUNCTIONS ----------------
  function addTask(e) {
    e.preventDefault();
    const title = e.target.title.value.trim();
    const desc = e.target.desc.value.trim();
    const priority = e.target.priority.value;
    const date = e.target.date.value;

    if (!title || !desc || !priority || !date) return alert("Please fill all fields");

    const newTask = { id: Date.now(), title, desc, priority, date, completed: false };
    setTasks(prev => {
      const updated = [...prev, newTask];
      setFilteredTasks(updated);
      return updated;
    });

    e.target.reset();
  }

  function deleteTask(id) {
    setTasks(prev => {
      const updated = prev.filter(t => t.id !== id);
      setFilteredTasks(updated);
      return updated;
    });
  }

  function toggleTask(id) {
    setTasks(prev => {
      const updated = prev.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      );
      setFilteredTasks(updated);
      return updated;
    });
  }

  function saveEdit(e) {
    e.preventDefault();
    setTasks(prev => {
      const updated = prev.map(t =>
        t.id === editingTask.id ? editingTask : t
      );
      setFilteredTasks(updated);
      return updated;
    });
    setEditingTask(null);
  }

  // ---------------- SEARCH & FILTER ----------------
  useEffect(() => {
    const timer = setTimeout(() => {
      const results = tasks.filter(task => {
        const q = search.toLowerCase();
        return (
          task.title.toLowerCase().includes(q) ||
          task.desc.toLowerCase().includes(q) ||
          task.priority.toLowerCase().includes(q)
        );
      });
      setFilteredTasks(results);
    }, 400);
    return () => clearTimeout(timer);
  }, [search, tasks]);

  // ---------------- CRON SIMULATION ----------------
  useEffect(() => {
    const cron = setInterval(() => {
      const pending = tasks.filter(t => !t.completed);
      if (pending.length > 0) {
        console.log("📨 Pending tasks notification:");
        pending.forEach(t => console.log(`Task "${t.title}" is pending.`));
      }
    }, 1200000); // 20 min
    return () => clearInterval(cron);
  }, [tasks]);

  // ---------------- LOGOUT ----------------
  function logout() {
    sessionStorage.removeItem("loggedIn");
    navigate("/");
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">Task Manager</h1>
        <button onClick={logout} className="bg-gray-700 text-white px-4 py-2 rounded">
          Logout
        </button>
      </div>

      {/* Add Task Form */}
      <form onSubmit={addTask} className="bg-white p-4 rounded shadow mb-6 max-w-xl">
        <input name="title" placeholder="Title" className="border p-2 w-full mb-2" />
        <input name="desc" placeholder="Description" className="border p-2 w-full mb-2" />
        <select name="priority" className="border p-2 w-full mb-2">
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <input type="date" name="date" className="border p-2 w-full mb-2" />
        <button className="bg-green-600 text-white px-4 py-2 rounded w-full">Add Task</button>
      </form>

      {/* Search */}
      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 w-full mb-4"
      />

      {/* Filters */}
      <div className="flex gap-3 mb-4">
        <button type="button" onClick={() => setFilteredTasks(tasks)} className="px-3 py-1 bg-gray-300 rounded">All</button>
        <button type="button" onClick={() => setFilteredTasks(tasks.filter(t => t.completed))} className="px-3 py-1 bg-green-300 rounded">Completed</button>
        <button type="button" onClick={() => setFilteredTasks(tasks.filter(t => !t.completed))} className="px-3 py-1 bg-yellow-300 rounded">Pending</button>
        <button type="button" onClick={() => setFilteredTasks(tasks.filter(t => t.priority === "High"))} className="px-3 py-1 bg-red-300 rounded">High Priority</button>
      </div>

      {/* Task List */}
      <div>
        {(filteredTasks.length > 0 ? filteredTasks : tasks).map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={setEditingTask}
          />
        ))}
      </div>

      {/* Edit Modal */}
      {editingTask && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <form onSubmit={saveEdit} className="bg-white p-6 rounded shadow w-96">
            <h2 className="text-xl font-bold mb-3">Edit Task</h2>
            <input className="border p-2 w-full mb-2" value={editingTask.title} onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })} />
            <input className="border p-2 w-full mb-2" value={editingTask.desc} onChange={(e) => setEditingTask({ ...editingTask, desc: e.target.value })} />
            <select className="border p-2 w-full mb-2" value={editingTask.priority} onChange={(e) => setEditingTask({ ...editingTask, priority: e.target.value })}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
            <input type="date" className="border p-2 w-full mb-2" value={editingTask.date} onChange={(e) => setEditingTask({ ...editingTask, date: e.target.value })} />
            <button className="bg-blue-600 text-white px-4 py-2 rounded w-full">Save Changes</button>
            <button type="button" className="bg-gray-500 text-white px-4 py-2 rounded w-full mt-2" onClick={() => setEditingTask(null)}>Cancel</button>
          </form>
        </div>
      )}
    </div>
  );
}

export default TaskDashboard;
