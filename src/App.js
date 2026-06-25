
import React, { useState } from "react";
import "./style.css";

export default function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleTask = () => {
    if (!task.trim()) return;

    if (editIndex !== null) {
      const updated = [...todos];
      updated[editIndex].text = task;
      setTodos(updated);
      setEditIndex(null);
    } else {
      setTodos([
        ...todos,
        {
          text: task,
          completed: false,
        },
      ]);
    }

    setTask("");
  };

  const deleteTask = (index) => {
    setTodos(todos.filter((_, i) => i !== index));

    if (editIndex === index) {
      setEditIndex(null);
      setTask("");
    }
  };

  const editTask = (index) => {
    setTask(todos[index].text);
    setEditIndex(index);
  };

  const toggleComplete = (index) => {
    const updated = [...todos];
    updated[index].completed = !updated[index].completed;
    setTodos(updated);
  };

  const completedTasks = todos.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = todos.length - completedTasks;

  return (
    <div className="container">
      <h1>✨ ToDo List</h1>

      <div className="stats-card">
        <div className="stat">
          <h2>{todos.length}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="stat">
          <h2>{completedTasks}</h2>
          <p>Completed</p>
        </div>

        <div className="stat">
          <h2>{pendingTasks}</h2>
          <p>Pending</p>
        </div>
      </div>

      <div className="input-box">
        <input
          type="text"
          placeholder="Enter your task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button className="add-btn" onClick={handleTask}>
          {editIndex !== null ? "Update" : "Add Task"}
        </button>
      </div>

      <h3>📋 My Tasks</h3>

      {todos.length === 0 ? (
        <p className="empty">
          No tasks available 🚀
        </p>
      ) : (
        todos.map((todo, index) => (
          <div
            key={index}
            className={`todo ${
              todo.completed
                ? "completed-task"
                : ""
            }`}
          >
            <span>
              {index + 1}. {todo.text}
            </span>

            <div className="actions">
              <button
                className="done"
                onClick={() =>
                  toggleComplete(index)
                }
              >
                {todo.completed
                  ? "Undo"
                  : "Done"}
              </button>

              <button
                className="edit"
                onClick={() => editTask(index)}
              >
                Edit
              </button>

              <button
                className="delete"
                onClick={() =>
                  deleteTask(index)
                }
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
