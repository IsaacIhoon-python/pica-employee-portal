import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AppLayout from "../components/layout/AppLayout";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // 🔓 Logout handler
  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true});
  };

 return (
  <AppLayout>

    {/* Page Wrapper */}
    <div className="p-6">

      {/* 🔝 Top Section */}
      <div className="bg-white shadow px-6 py-4 flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold text-pica-dark">
          PICA Dashboard
        </h1>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            {user?.username}
          </span>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90"
          >
            Logout
          </button>
        </div>
      </div>

      {/* 👤 User Info Card */}
      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">
          Welcome, {user?.username || "User"}
        </h2>

        <div className="space-y-2 text-sm text-gray-700">
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Employee ID:</strong> {user?.employeeId}</p>
          <p><strong>Phone:</strong> {user?.phone}</p>
        </div>
      </div>

      {/* 📊 Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <Link
          to="/vouchers"
          className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
        >
          <h3 className="font-semibold text-lg">Vouchers</h3>
          <p className="text-gray-500 text-sm mt-2">
            Manage employee vouchers
          </p>
        </Link>

        <Link
          to="/approvals"
          className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
        >
          <h3 className="font-semibold text-lg">Approvals</h3>
          <p className="text-gray-500 text-sm mt-2">
            Track pending approvals
          </p>
        </Link>

        <div className="bg-white p-5 rounded-xl shadow">
          <h3 className="font-semibold text-lg">Reports</h3>
          <p className="text-gray-500 text-sm mt-2">
            View system reports
          </p>
        </div>

      </div>

    </div>

  </AppLayout>
);
}