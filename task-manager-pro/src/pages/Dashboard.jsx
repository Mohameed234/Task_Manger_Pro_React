import { useState, useEffect } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

export default function Dashboard() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || []
  );
  const [editTask, setEditTask] = useState(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const [darkMode, setDarkMode] = useState(
    JSON.parse(localStorage.getItem("darkMode")) || false
  );

  const filteredTasks = tasks.filter((task) => {
    return (
      task.title.toLowerCase().includes(search.toLowerCase()) &&
      (filterStatus === "All" || task.status === filterStatus)
    );
  });

  // حفظ المهام في localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // حفظ حالة الداكن في localStorage وتطبيق class على html
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className={`min-h-screen p-6 ${darkMode ? "bg-gray-900" : "bg-gray-50"}`}>
      <div className=" mx-auto">
        {/* Header + Dark Mode Toggle */}
        <div className="flex justify-between items-center mb-6">
          <h1 className={`text-3xl font-bold ${darkMode ? "text-white" : "text-gray-800"}`}>
            Task Manager Pro
          </h1>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg transition"
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Task Form */}
          <div className={`md:col-span-1 p-6 rounded-xl shadow-md transition ${darkMode ? "bg-gray-800 text-white" : "bg-white"}`}>
            <TaskForm
              tasks={tasks}
              setTasks={setTasks}
              editTask={editTask}
              setEditTask={setEditTask}
              darkMode={darkMode}
            />
          </div>

          {/* Task List */}
          <div className={`md:col-span-2 p-6 rounded-xl shadow-md transition ${darkMode ? "bg-gray-800 text-white" : "bg-white"}`}>
            <TaskList
              tasks={filteredTasks}
              setTasks={setTasks}
              setEditTask={setEditTask}
              search={search}
              setSearch={setSearch}
              filterStatus={filterStatus}
              setFilterStatus={setFilterStatus}
              darkMode={darkMode}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
