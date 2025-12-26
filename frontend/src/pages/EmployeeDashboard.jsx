import { useEffect, useState } from "react";
import api from "../api/axios";

const EmployeeDashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {
      const res = await api.get("/employee/task");
      setTasks(res.data.tasks || []);
    } catch (err) {
      console.error("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (taskId, status) => {
    try {
      await api.patch(`/task/${taskId}/status`, { status });
      fetchTasks();
    } catch (err) {
      alert("Failed to update status");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading tasks...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <h1 className="text-2xl font-bold mb-6">My Tasks</h1>

      {tasks.length === 0 ? (
        <p className="text-slate-600">No tasks assigned</p>
      ) : (
        <div className="grid gap-4">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white p-5 rounded-lg shadow"
            >
              <h2 className="text-lg font-semibold">
                {task.title}
              </h2>

              <p className="text-slate-600 text-sm mt-1">
                {task.description}
              </p>

              <div className="flex items-center justify-between mt-4">
                <span className="text-sm font-medium">
                  Status. {task.status}
                </span>

                <select
                  value={task.status}
                  onChange={(e) =>
                    updateStatus(task._id, e.target.value)
                  }
                  className="border rounded px-2 py-1 text-sm"
                >
                  <option value="todo">Todo</option>
                  <option value="in-progress">In Progress</option>
                  <option value="review">Review</option>
                  <option value="done">Done</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmployeeDashboard;
