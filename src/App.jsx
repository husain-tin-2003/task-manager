import { useState, useEffect, useMemo } from "react";
import "./App.css";
import Header from "./components/Header";
import StatisticsCards from "./components/StatisticsCards";
import ProgressBar from "./components/ProgressBar";
import TaskForm from "./components/TaskForm";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";
import Footer from "./components/Footer";

const CATEGORIES = ["All", "Work", "Personal", "Shopping", "Health", "Study"];
const PRIORITIES = ["High", "Medium", "Low"];

function App() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterPriority, setFilterPriority] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [showCompleted, setShowCompleted] = useState(true);

  // Load tasks from localStorage
  useEffect(() => {
    const savedTasks = localStorage.getItem("tasks");
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Filtered tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const categoryMatch =
        filterCategory === "All" || task.category === filterCategory;
      const priorityMatch =
        filterPriority === "All" || task.priority === filterPriority;
      const searchMatch =
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase());
      const completedMatch = showCompleted || !task.completed;

      return categoryMatch && priorityMatch && searchMatch && completedMatch;
    });
  }, [tasks, filterCategory, filterPriority, searchTerm, showCompleted]);

  // Statistics
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, pending, percentage };
  }, [tasks]);

  const handleAddTask = (taskData) => {
    if (editingTask) {
      setTasks(
        tasks.map((task) =>
          task.id === editingTask.id ? { ...task, ...taskData } : task,
        ),
      );
      setEditingTask(null);
    } else {
      const newTask = {
        id: Date.now(),
        ...taskData,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      setTasks([newTask, ...tasks]);
    }
    setShowForm(false);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleDeleteTask = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks(tasks.filter((task) => task.id !== id));
    }
  };

  const handleToggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <div className="app-container">
      <Header onAddTask={() => setShowForm(!showForm)} />

      <div className="container my-4">
        <StatisticsCards stats={stats} />

        <ProgressBar stats={stats} />

        {showForm && (
          <TaskForm
            editingTask={editingTask}
            categories={CATEGORIES.filter((c) => c !== "All")}
            priorities={PRIORITIES}
            onSubmit={handleAddTask}
            onCancel={handleCancelForm}
          />
        )}

        <FilterBar
          categories={CATEGORIES}
          priorities={["All", ...PRIORITIES]}
          filterCategory={filterCategory}
          filterPriority={filterPriority}
          searchTerm={searchTerm}
          showCompleted={showCompleted}
          onFilterCategoryChange={setFilterCategory}
          onFilterPriorityChange={setFilterPriority}
          onSearchChange={setSearchTerm}
          onShowCompletedChange={setShowCompleted}
        />

        <TaskList
          tasks={filteredTasks}
          allTasksEmpty={tasks.length === 0}
          onEdit={handleEditTask}
          onDelete={handleDeleteTask}
          onToggleComplete={handleToggleComplete}
        />
      </div>

      <Footer />
    </div>
  );
}

export default App;
