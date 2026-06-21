import Navbar from "../components/Navbar";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  return (
    <div>
      <Navbar />

      <div className="container mt-5">
        <div className="card shadow p-4 text-center">
          <h1 className="mb-3">Dashboard</h1>
          <h3>Welcome, {user?.name} 👋</h3>
          <p className="text-muted">User Management System</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;