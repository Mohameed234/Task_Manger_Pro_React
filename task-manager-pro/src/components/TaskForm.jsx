import { useState, useEffect } from "react";

export default function TaskForm({ tasks, setTasks, editTask, setEditTask, darkMode }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [status, setStatus] = useState("Pending");

  const populateForm = (task) => {
    if (task) {
      setTitle(task.title);
      setDesc(task.desc);
      setStatus(task.status);
    } else {
      setTitle("");
      setDesc("");
      setStatus("Pending");
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      populateForm(editTask);
    }, 0);
    return () => clearTimeout(timer);
  }, [editTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title) return;

    if (editTask) {
      const updatedTasks = tasks.map((task) =>
        task.id === editTask.id ? { ...task, title, desc, status } : task
      );
      setTasks(updatedTasks);
      setEditTask(null);
    } else {
      const newTask = { id: Date.now(), title, desc, status };
      setTasks([...tasks, newTask]);
    }

    setTitle("");
    setDesc("");
    setStatus("Pending");
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">
        {editTask ? "Edit Task" : "Add New Task"}
      </h2>
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={`w-full p-2 border rounded-lg focus:ring focus:ring-blue-300 ${
            darkMode ? "bg-gray-700 border-gray-600 text-white" : ""
          }`}
        />
        <textarea
          placeholder="Task Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          className={`w-full p-2 border rounded-lg focus:ring focus:ring-blue-300 ${
            darkMode ? "bg-gray-700 border-gray-600 text-white" : ""
          }`}
        ></textarea>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className={`w-full p-2 border rounded-lg ${
            darkMode ? "bg-gray-700 border-gray-600 text-white" : ""
          }`}
        >
          <option>Pending</option>
          <option>In Progress</option>
          <option>Done</option>
        </select>
        <button
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          {editTask ? "Save Changes" : "Add Task"}
        </button>
      </form>
    </div>
  );
}
