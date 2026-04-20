function ProgressBar({ stats }) {
  if (stats.total === 0) return null;

  return (
    <div className="mb-4">
      <div className="d-flex justify-content-between mb-2">
        <span className="fw-bold">Overall Progress</span>
        <span className="text-muted">
          {stats.completed} of {stats.total} tasks completed
        </span>
      </div>
      <div className="progress shadow-sm" style={{ height: "25px" }}>
        <div
          className="progress-bar progress-bar-striped progress-bar-animated bg-success"
          role="progressbar"
          style={{ width: `${stats.percentage}%` }}
          aria-valuenow={stats.percentage}
          aria-valuemin="0"
          aria-valuemax="100"
        >
          {stats.percentage}%
        </div>
      </div>
    </div>
  );
}

export default ProgressBar;
