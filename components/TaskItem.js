"use client";

import { useState } from "react";

export default function TaskItem({
  task,
  isEditing,
  onToggle,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDelete,
}) {
  const [editTitle, setEditTitle] = useState(task.title);

  function handleBeginEdit() {
    setEditTitle(task.title);
    onStartEdit(task.id);
  }

  function handleEditSubmit(event) {
    event.preventDefault();
    const trimmedTitle = editTitle.trim();
    if (!trimmedTitle) {
      return;
    }
    onSaveEdit(task.id, trimmedTitle);
  }

  function handleCancel() {
    setEditTitle(task.title);
    onCancelEdit();
  }

  if (isEditing) {
    return (
      <li className="task-item">
        <form className="task-edit-form" onSubmit={handleEditSubmit}>
          <input
            type="text"
            className="task-input"
            value={editTitle}
            onChange={(event) => setEditTitle(event.target.value)}
            aria-label="Edit task title"
            autoFocus
          />
          <button type="submit" className="btn btn-primary btn-small">
            Save
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-small"
            onClick={handleCancel}
          >
            Cancel
          </button>
        </form>
      </li>
    );
  }

  return (
    <li className="task-item">
      <div className="task-content">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`Mark "${task.title}" as ${
            task.completed ? "pending" : "completed"
          }`}
        />
        <span
          className={`task-title ${
            task.completed ? "task-title-completed" : ""
          }`}
        >
          {task.title}
        </span>
      </div>

      <div className="task-actions">
        <button
          type="button"
          className="btn btn-secondary btn-small"
          onClick={handleBeginEdit}
        >
          Edit
        </button>
        <button
          type="button"
          className="btn btn-danger btn-small"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
}
