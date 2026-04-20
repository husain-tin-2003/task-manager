import { FaTasks } from "react-icons/fa";
import TaskItem from "./TaskItem";

function TaskList({
  tasks,
  allTasksEmpty,
  onEdit,
  onDelete,
  onToggleComplete,
}) {
  if (tasks.length === 0) {
    return (
      <div className="card shadow-sm border-0">
        <div className="card-body text-center py-5">
          <FaTasks size={60} className="text-muted mb-3" />
          <h4 className="text-muted">
            {allTasksEmpty
              ? 'No tasks yet. Click "Add Task" to get started!'
              : "No tasks match your filters."}
          </h4>
        </div>
      </div>
    );
  }

  return (
    <div className="row g-3">
      {tasks.map((task) => (
        <div key={task.id} className="col-md-6 col-lg-4">
          <TaskItem
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onToggleComplete={onToggleComplete}
          />
        </div>
      ))}
    </div>
  );
}

export default TaskList;
