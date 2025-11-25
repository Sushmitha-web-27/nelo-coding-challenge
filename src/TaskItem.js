import React from "react";

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  return (
    <div className="border p-4 rounded shadow mb-3">
      <h3 className="text-xl font-bold">{task.title}</h3>
      <p>{task.desc}</p>
      <span className={`text-sm font-semibold px-2 py-1 rounded ${
        task.priority === "High" ? "bg-red-200" :
        task.priority === "Medium" ? "bg-yellow-200" : "bg-green-200"
      }`}>
        {task.priority}
      </span>
      <p>Due: {task.date}</p>
      <p>Status: {task.completed ? "Completed" : "Pending"}</p>

      <div className="mt-2 flex gap-2">
        <button
          onClick={() => onToggle(task.id)}
          className="bg-blue-500 text-white px-2 py-1 rounded"
        >
          {task.completed ? "Mark Pending" : "Mark Complete"}
        </button>
        <button
          onClick={() => onEdit(task)}
          className="bg-yellow-500 text-white px-2 py-1 rounded"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="bg-red-600 text-white px-2 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
