"use client";

import { useState } from "react";

export default function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  function handleInputChange(event) {
    setTitle(event.target.value);
    if (error) {
      setError("");
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError("Please enter a task before adding.");
      return;
    }

    onAddTask(trimmedTitle);
    setTitle("");
    setError("");
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-form-row">
        <input
          type="text"
          className="task-input"
          placeholder="What needs to be done?"
          value={title}
          onChange={handleInputChange}
          aria-label="New task title"
        />
        <button type="submit" className="btn btn-primary">
          Add Task
        </button>
      </div>
      {error && <p className="form-error">{error}</p>}
    </form>
  );
}
