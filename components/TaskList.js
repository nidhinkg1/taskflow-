import TaskItem from "@/components/TaskItem";

export default function TaskList({
  tasks,
  filter,
  editingId,
  onToggleTask,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteTask,
}) {
  if (tasks.length === 0) {
    let emptyMessage = "No tasks yet. Add your first task above!";

    if (filter === "pending") {
      emptyMessage = "No pending tasks. Great job!";
    } else if (filter === "completed") {
      emptyMessage = "No completed tasks yet.";
    }

    return <p className="empty-state">{emptyMessage}</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          isEditing={editingId === task.id}
          onToggle={onToggleTask}
          onStartEdit={onStartEdit}
          onSaveEdit={onSaveEdit}
          onCancelEdit={onCancelEdit}
          onDelete={onDeleteTask}
        />
      ))}
    </ul>
  );
}
