import { useNavigate } from "react-router-dom";

function Dashboard({ setToken }) {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setToken(null);
    navigate("/login");
  };

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Dashboard</h1>

      {/* Employee Option */}
      {role === "EMPLOYEE" && (
  <>
    <button
      onClick={() => navigate("/create")}
      style={{ margin: "10px", padding: "10px 20px" }}
    >
      Create Request
    </button>

    <button
      onClick={() => navigate("/my-requests")}
      style={{ margin: "10px", padding: "10px 20px" }}
    >
      My Requests
    </button>
  </>
)}

      {/* Manager Panel */}
      {role === "MANAGER" && (
        <button
          onClick={() => navigate("/manager")}
          style={{ margin: "10px", padding: "10px 20px" }}
        >
          Manager Panel
        </button>
      )}

      {/* Finance Panel */}
      {role === "FINANCE" && (
        <button
          onClick={() => navigate("/finance")}
          style={{ margin: "10px", padding: "10px 20px" }}
        >
          Finance Panel
        </button>
      )}

      {/* Admin Panel */}
      {role === "ADMIN" && (
        <button
          onClick={() => navigate("/admin")}
          style={{ margin: "10px", padding: "10px 20px" }}
        >
          Admin Panel
        </button>
      )}

      <br />

      <button
        onClick={handleLogout}
        style={{ margin: "20px", padding: "10px 20px" }}
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;