import React from "react";
import { useNavigate } from "react-router-dom";
import { Home, User, Settings, BarChart2, LogOut } from "lucide-react"; // install: npm install lucide-react

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-indigo-700 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold border-b border-indigo-600">
          Dashboard
        </div>
        <nav className="flex-1 p-4 space-y-3">
          <a
            href="#home"
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-indigo-600 transition"
          >
            <Home size={20} /> Home
          </a>
          <a
            href="#profile"
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-indigo-600 transition"
          >
            <User size={20} /> Profile
          </a>
          <a
            href="#reports"
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-indigo-600 transition"
          >
            <BarChart2 size={20} /> Reports
          </a>
          <a
            href="#settings"
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-indigo-600 transition"
          >
            <Settings size={20} /> Settings
          </a>
        </nav>
        <div className="p-4 border-t border-indigo-600">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full p-2 rounded-lg bg-red-500 hover:bg-red-600 transition"
          >
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow px-4 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-600">Hi Mickey 👋</p>
        </header>

        {/* Content */}
        <main className="p-6 grid gap-6 md:grid-cols-3">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-bold text-indigo-600">Profile</h3>
            <p className="text-gray-600 mt-2">
              View and edit your personal information.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-bold text-indigo-600">Reports</h3>
            <p className="text-gray-600 mt-2">
              Analyze activity reports and performance.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-lg font-bold text-indigo-600">Settings</h3>
            <p className="text-gray-600 mt-2">
              Manage account settings and preferences.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
