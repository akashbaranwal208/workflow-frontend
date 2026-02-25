import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminWorkflow() {
  const [requestType, setRequestType] = useState("LEAVE");
  const [totalSteps, setTotalSteps] = useState(2);
  const [message, setMessage] = useState("");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `https://workflow-approval-engine.onrender.com/api/workflows?requestType=${requestType}&totalSteps=${totalSteps}`,
        {
          method: "POST",
          headers: {
            Authorization: "Bearer " + token,
          },
        }
      );

      if (response.ok) {
        setMessage("Workflow created successfully!");
      } else {
        setMessage("Failed to create workflow");
      }
    } catch (error) {
      setMessage("Error occurred");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <button onClick={handleLogout} style={{ marginBottom: "20px" }}>
        Logout
      </button>

      <h2>Admin Workflow Panel</h2>

      <form onSubmit={handleCreate}>
        <div>
          <label>Request Type:</label>
          <select
            value={requestType}
            onChange={(e) => setRequestType(e.target.value)}
          >
            <option value="LEAVE">LEAVE</option>
            <option value="PURCHASE">PURCHASE</option>
          </select>
        </div>

        <div>
          <label>Total Steps:</label>
          <input
            type="number"
            value={totalSteps}
            onChange={(e) => setTotalSteps(e.target.value)}
          />
        </div>

        <button type="submit">Create Workflow</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default AdminWorkflow;