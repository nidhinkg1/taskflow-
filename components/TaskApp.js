"use client";

import { useState, useEffect } from "react";
import TaskForm from "@/components/TaskForm";
import TaskStats from "@/components/TaskStats";
import TaskFilter from "@/components/TaskFilter";
import TaskList from "@/components/TaskList";

const STORAGE_KEY = "taskflow_tasks";

export default function TaskApp() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Run after the initial browser mount so Next.js server HTML and first client render match.
    queueMicrotask(() => {
      try {
        const savedTasks = localStorage.getItem(STORAGE_KEY);
        if (savedTasks) {
          const parsedTasks = JSON.parse(savedTasks);
          if (Array.isArray(parsedTasks)) {
            setTasks(parsedTasks);
          }
        }
      } catch (error) {
        console.error("Failed to load tasks from localStorage:", error);
      } finally {
        setIsLoaded(true);
      }
    });
  }, []);

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error("Failed to save tasks to localStorage:", error);
    }
  }, [tasks, isLoaded]);

  function handleAddTask(title) {
    const newTask = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: title,
      completed: false,
    };

    setTasks((prevTasks) => [newTask, ...prevTasks]);
  }

  function handleToggleTask(id) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function handleStartEdit(id) {
    const taskToEdit = tasks.find((task) => task.id === id);
    if (!taskToEdit) {
      return;
    }
    setEditingId(taskToEdit.id);
  }

  function handleSaveEdit(id, newTitle) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, title: newTitle } : task
      )
    );
    setEditingId(null);
  }

  function handleCancelEdit() {
    setEditingId(null);
  }

  function handleDeleteTask(id) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
    if (editingId === id) {
      setEditingId(null);
    }
  }

  const totalCount = tasks.length;
  const completedCount = tasks.filter((task) => task.completed).length;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") {
      return !task.completed;
    }
    if (filter === "completed") {
      return task.completed;
    }
    return true;
  });

  if (!isLoaded) {
    return (
      <section className="task-card">
        <p className="empty-state">Loading your tasks...</p>
      </section>
    );
  }

  return (
    <section className="task-card">
      <TaskForm onAddTask={handleAddTask} />

      <TaskStats totalCount={totalCount} completedCount={completedCount} />

      <TaskFilter currentFilter={filter} onFilterChange={setFilter} />

      <TaskList
        tasks={filteredTasks}
        filter={filter}
        editingId={editingId}
        onToggleTask={handleToggleTask}
        onStartEdit={handleStartEdit}
        onSaveEdit={handleSaveEdit}
        onCancelEdit={handleCancelEdit}
        onDeleteTask={handleDeleteTask}
      />
    </section>
  );
}
