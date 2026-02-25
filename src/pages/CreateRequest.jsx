import { useState } from "react";

function CreateRequest() {
  const [requestType, setRequestType] = useState("LEAVE");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    try {
      const response = await fetch(
        "https://workflow-approval-engine.onrender.com/api/requests?requestType=" + requestType,
        {
          method: "POST",
          headers: {
            Authorization: "Bearer " + token
          },
          body: JSON.stringify({
            requestType: requestType
          })
        }
      );

      if (!response.ok) {
        alert("Failed to create request");
        return;
      }

      alert("Request created successfully 🚀");
    } catch (error) {
      console.error(error);
      alert("Error occurred");
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h2>Create Request</h2>

      <form onSubmit={handleSubmit}>
        <select
          value={requestType}
          onChange={(e) => setRequestType(e.target.value)}
          style={{ padding: "10px", margin: "10px" }}
        >
          <option value="LEAVE">LEAVE</option>
          <option value="PURCHASE">PURCHASE</option>
        </select>

        <br />

        <button type="submit" style={{ padding: "10px 20px" }}>
          Submit Request
        </button>
      </form>
    </div>
  );
}

export default CreateRequest;
