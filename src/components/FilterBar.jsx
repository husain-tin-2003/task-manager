import { FaSearch, FaFilter } from "react-icons/fa";

function FilterBar({
  categories,
  priorities,
  filterCategory,
  filterPriority,
  searchTerm,
  showCompleted,
  onFilterCategoryChange,
  onFilterPriorityChange,
  onSearchChange,
  onShowCompletedChange,
}) {
  const getCategoryIcon = (category) => {
    const icons = {
      Work: "💼",
      Personal: "👤",
      Shopping: "🛒",
      Health: "❤️",
      Study: "📚",
    };
    return icons[category] || "";
  };

  return (
    <div className="card mb-4 shadow-sm border-0">
      <div className="card-body">
        <div className="row g-3 align-items-end">
          <div className="col-md-4">
            <label className="form-label fw-bold">
              <FaSearch className="me-2" />
              Search
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <label className="form-label fw-bold">
              <FaFilter className="me-2" />
              Category
            </label>
            <select
              className="form-select"
              value={filterCategory}
              onChange={(e) => onFilterCategoryChange(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat !== "All" ? getCategoryIcon(cat) : ""} {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-3">
            <label className="form-label fw-bold">
              <FaFilter className="me-2" />
              Priority
            </label>
            <select
              className="form-select"
              value={filterPriority}
              onChange={(e) => onFilterPriorityChange(e.target.value)}
            >
              {priorities.map((pri) => (
                <option key={pri} value={pri}>
                  {pri}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-2">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id="showCompleted"
                checked={showCompleted}
                onChange={(e) => onShowCompletedChange(e.target.checked)}
              />
              <label className="form-check-label" htmlFor="showCompleted">
                Show Completed
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FilterBar;
