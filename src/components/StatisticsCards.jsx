import { FaTasks, FaCheck, FaCalendar, FaChartLine } from "react-icons/fa";

function StatisticsCards({ stats }) {
  return (
    <div className="row mb-4 g-3">
      <div className="col-md-3 col-sm-6">
        <div className="card stat-card bg-primary text-white border-0 shadow-sm h-100">
          <div className="card-body d-flex align-items-center">
            <div className="stat-icon me-3">
              <FaTasks size={40} />
            </div>
            <div className="stat-content">
              <h3 className="mb-0">{stats.total}</h3>
              <p className="mb-0 small">Total Tasks</p>
            </div>
          </div>
        </div>
      </div>

      <div className="col-md-3 col-sm-6">
        <div className="card stat-card bg-success text-white border-0 shadow-sm h-100">
          <div className="card-body d-flex align-items-center">
            <div className="stat-icon me-3">
              <FaCheck size={40} />
            </div>
            <div className="stat-content">
              <h3 className="mb-0">{stats.completed}</h3>
              <p className="mb-0 small">Completed</p>
            </div>
          </div>
        </div>
      </div>

      <div className="col-md-3 col-sm-6">
        <div className="card stat-card bg-warning text-white border-0 shadow-sm h-100">
          <div className="card-body d-flex align-items-center">
            <div className="stat-icon me-3">
              <FaCalendar size={40} />
            </div>
            <div className="stat-content">
              <h3 className="mb-0">{stats.pending}</h3>
              <p className="mb-0 small">Pending</p>
            </div>
          </div>
        </div>
      </div>

      <div className="col-md-3 col-sm-6">
        <div className="card stat-card bg-info text-white border-0 shadow-sm h-100">
          <div className="card-body d-flex align-items-center">
            <div className="stat-icon me-3">
              <FaChartLine size={40} />
            </div>
            <div className="stat-content">
              <h3 className="mb-0">{stats.percentage}%</h3>
              <p className="mb-0 small">Progress</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatisticsCards;
