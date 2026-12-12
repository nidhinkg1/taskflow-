export default function TaskStats({ totalCount, completedCount }) {
  const pendingCount = totalCount - completedCount;

  return (
    <div className="task-stats">
      <div className="stat-box">
        <span className="stat-value">{totalCount}</span>
        <span className="stat-label">Total Tasks</span>
      </div>

      <div className="stat-box">
        <span className="stat-value">{pendingCount}</span>
        <span className="stat-label">Pending</span>
      </div>

      <div className="stat-box">
        <span className="stat-value stat-value-completed">
          {completedCount}
        </span>
        <span className="stat-label">Completed</span>
      </div>
    </div>
  );
}
