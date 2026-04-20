import { FaEdit, FaTrash, FaCalendar } from "react-icons/fa";

function TaskItem({ task, onEdit, onDelete, onToggleComplete }) {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "danger";
      case "Medium":
        return "warning";
      case "Low":
        return "success";
      default:
        return "secondary";
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      Work: "💼",
      Personal: "👤",
      Shopping: "🛒",
      Health: "❤️",
      Study: "📚",
    };
    return icons[category] || "📝";
  };

  return (
    <div
      className={`card task-card shadow-sm h-100 border-0 ${task.completed ? "task-completed" : ""}`}
    >
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div className="d-flex gap-2 flex-wrap">
            <span className={`badge bg-${getPriorityColor(task.priority)}`}>
              {task.priority}
            </span>
            <span className="badge bg-secondary">
              {getCategoryIcon(task.category)} {task.category}
            </span>
          </div>
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggleComplete(task.id)}
              id={`task-${task.id}`}
            />
          </div>
        </div>

        <h5
          className={`card-title ${task.completed ? "text-decoration-line-through text-muted" : ""}`}
        >
          {task.title}
        </h5>

        {task.description && (
          <p className={`card-text ${task.completed ? "text-muted" : ""}`}>
            {task.description}
          </p>
        )}

        {task.dueDate && (
          <p className="text-muted small mb-2">
            <FaCalendar className="me-1" />
            Due: {new Date(task.dueDate).toLocaleDateString()}
          </p>
        )}

        <div className="d-flex gap-2 mt-3">
          <button
            className="btn btn-sm btn-outline-primary"
            onClick={() => onEdit(task)}
            disabled={task.completed}
          >
            <FaEdit className="me-1" /> Edit
          </button>
          <button
            className="btn btn-sm btn-outline-danger"
            onClick={() => onDelete(task.id)}
          >
            <FaTrash className="me-1" /> Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default TaskItem;
