import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
function AdminDashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/users/dashboard/stats", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log(res.data);
      setStats(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const navigate = useNavigate();
    return (
  <div className="container mt-5">
    <h1 className="mb-4">Admin Dashboard</h1>

    <div className="row">
      <div className="col-md-4">
        <div className="card shadow p-3 text-center">
          <h3>Total Users</h3>
          <h2>{stats.totalUsers}</h2>
        </div>
      </div>
    </div>

    <button
      className="btn btn-primary mt-4"
      onClick={() => navigate("/users")}
    >
      Manage Users
    </button>
  </div>
);
}

export default AdminDashboard;