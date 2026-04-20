import { FaTasks, FaPlus } from 'react-icons/fa';

function Header({ onAddTask }) {
  return (
    <header className="app-header">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center py-4 flex-wrap gap-3">
          <div>
            <h1 className="mb-0 d-flex align-items-center">
              <FaTasks className="me-2" />
              Task Manager
            </h1>
            <p className="text-white-50 mb-0 mt-1">Stay organized and productive</p>
          </div>
          <button 
            className="btn btn-light btn-lg shadow"
            onClick={onAddTask}
          >
            <FaPlus className="me-2" />
            Add Task
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header;