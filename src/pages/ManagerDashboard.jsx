import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ManagerDashboard() {
  const [requests, setRequests] = useState([]);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  useEffect(() => {
    fetch(
      "https://workflow-approval-engine.onrender.com/api/requests/pending",
      {
        headers: {
          Authorization: "Bearer " + token,
        },
      }
    )
      .then((res) => res.json())
      .then((data) => setRequests(data))
      .catch((err) => console.error(err));
  }, []);

  const handleApprove = async (id) => {
    const response = await fetch(
      `https://workflow-approval-engine.onrender.com/api/approvals/approve?requestId=${id}&comment=Approved`,
      {
        method: "POST",
        headers: {
          Authorization: "Bearer " + token,
        },
      }
    );

    if (response.ok) {
      setRequests((prev) => prev.filter((req) => req.id !== id));
    } else {
      alert("Failed to approve");
    }
  };

  const handleReject = async (id) => {
    const response = await fetch(
      `https://workflow-approval-engine.onrender.com/api/approvals/reject?requestId=${id}&comment=Rejected`,
      {
        method: "POST",
        headers: {
          Authorization: "Bearer " + token,
        },
      }
    );

    if (response.ok) {
      setRequests((prev) => prev.filter((req) => req.id !== id));
    } else {
      alert("Failed to reject");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <button onClick={handleLogout} style={{ marginBottom: "20px" }}>
        Logout
      </button>

      <h2>Manager Dashboard</h2>

      {requests.length === 0 ? (
        <p>No pending requests</p>
      ) : (
        requests.map((req) => (
          <div
            key={req.id}
            style={{
              border: "1px solid gray",
              padding: "15px",
              margin: "10px 0",
            }}
          >
            <p>ID: {req.id}</p>
            <p>Type: {req.requestType}</p>
            <p>Status: {req.status}</p>
            <p>Step: {req.currentStep}</p>

            <button onClick={() => handleApprove(req.id)}>Approve</button>
            <button
              onClick={() => handleReject(req.id)}
              style={{ marginLeft: "10px" }}
            >
              Reject
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default ManagerDashboard;