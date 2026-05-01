
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md p-5 hidden md:block">
        <h2 className="text-xl font-bold mb-6 text-blue-600">
          Task Manager
        </h2>

        <ul className="space-y-3 text-gray-600">

          <li className="hover:text-blue-500 cursor-pointer">
            Dashboard
          </li>

          <li className="hover:text-blue-500 cursor-pointer">
            Tasks
          </li>

          <li
            onClick={() => navigate("/projects")}
            className="hover:text-blue-500 cursor-pointer"
          >
            Projects
          </li>

        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <Navbar />

        <div className="p-6">

          <h2 className="text-2xl font-semibold mb-6">
            Welcome back, {user?.name} 👋
          </h2>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

            <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition">
              <p className="text-gray-500">Total Tasks</p>
              <h3 className="text-2xl font-bold mt-2">0</h3>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition">
              <p className="text-gray-500">In Progress</p>
              <h3 className="text-2xl font-bold mt-2">0</h3>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition">
              <p className="text-gray-500">Completed</p>
              <h3 className="text-2xl font-bold mt-2">0</h3>
            </div>

          </div>

          {/* Empty State */}
          <div className="mt-10 bg-white p-6 rounded-xl shadow-sm text-center">
            <p className="text-gray-500">
              No tasks yet. Start by creating a project 🚀
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};

export default Dashboard;