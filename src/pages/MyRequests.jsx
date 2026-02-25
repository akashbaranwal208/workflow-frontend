import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyRequests() {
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
      "https://workflow-approval-engine.onrender.com/api/requests/my",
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

  return (
    <div style={{ padding: "40px" }}>
      <button onClick={handleLogout} style={{ marginBottom: "20px" }}>
        Logout
      </button>

      <h2>My Requests</h2>

      {requests.length === 0 ? (
        <p>No requests found</p>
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
            <p>Current Step: {req.currentStep}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default MyRequests;