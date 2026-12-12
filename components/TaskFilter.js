"use client";

const FILTER_OPTIONS = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Completed", value: "completed" },
];

export default function TaskFilter({ currentFilter, onFilterChange }) {
  return (
    <div className="task-filter" role="group" aria-label="Filter tasks">
      {FILTER_OPTIONS.map((option) => {
        const isActive = currentFilter === option.value;

        return (
          <button
            key={option.value}
            type="button"
            className={`filter-btn ${isActive ? "filter-btn-active" : ""}`}
            onClick={() => onFilterChange(option.value)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
