import TaskCard from "./TaskCard";

export default function TaskList({
  tasks,
  setTasks,
  setEditTask,
  search,
  setSearch,
  filterStatus,
  setFilterStatus,
  darkMode,
}) {
  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleEdit = (id) => {
    const taskToEdit = tasks.find((task) => task.id === id);
    setEditTask(taskToEdit);
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row gap-4 mb-4">
        <input
          type="text"
          placeholder="Search tasks..."
          className={`p-3 border rounded-lg flex-1 focus:ring focus:ring-blue-300 ${
            darkMode ? "bg-gray-700 border-gray-600 text-white" : ""
          }`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className={`p-3 border rounded-lg ${
            darkMode ? "bg-gray-700 border-gray-600 text-white" : ""
          }`}
        >
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Done">Done</option>
        </select>
      </div>

      <h2 className={`text-xl font-semibold mb-4 ${darkMode ? "text-white" : ""}`}>
        My Tasks
      </h2>
      <div className="space-y-4">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            handleDelete={handleDelete}
            handleEdit={handleEdit}
            darkMode={darkMode}
          />
        ))}
      </div>
    </div>
  );
}
