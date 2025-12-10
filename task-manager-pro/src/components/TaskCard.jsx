export default function TaskCard({ task, handleDelete, handleEdit, darkMode }) {
  const statusColors = {
    Pending: darkMode ? "bg-yellow-800 text-yellow-200" : "bg-yellow-100 text-yellow-700",
    "In Progress": darkMode ? "bg-blue-800 text-blue-200" : "bg-blue-100 text-blue-700",
    Done: darkMode ? "bg-green-800 text-green-200" : "bg-green-100 text-green-700",
  };

  return (
    <div
      className={`p-4 border rounded-xl shadow-md flex justify-between items-start transition
      ${darkMode ? "bg-gray-800 text-white border-gray-700" : "bg-white text-gray-800"}`}
    >
      <div>
        <h3 className="font-semibold text-lg">{task.title}</h3>
        <p className={`text-sm mt-1 ${darkMode ? "text-gray-300" : "text-gray-500"}`}>
          {task.desc}
        </p>
        <span
          className={`inline-block mt-2 px-3 py-1 text-xs rounded-full font-medium ${statusColors[task.status]}`}
        >
          {task.status}
        </span>
      </div>
      <div className="flex flex-col gap-2 ml-4">
        <button
          onClick={() => handleEdit(task.id)}
          className={`text-blue-600 hover:text-blue-800 text-sm font-semibold ${
            darkMode ? "hover:text-blue-300" : ""
          }`}
        >
          Edit
        </button>
        <button
          onClick={() => handleDelete(task.id)}
          className={`text-red-500 hover:text-red-700 text-sm font-semibold ${
            darkMode ? "hover:text-red-300" : ""
          }`}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
