import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AdminWorkflow from "./pages/AdminWorflow";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import CreateRequest from "./pages/CreateRequest";
import ManagerDashboard from "./pages/ManagerDashboard";
import FinanceDashboard from "./pages/FinanceDashboard";
import MyRequests from "./pages/MyRequests";
import { useState } from "react";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login setToken={setToken} />} />

        {token ? (
          <>
            <Route path="/dashboard" element={<Dashboard setToken={setToken} />} />
            <Route path="/create" element={<CreateRequest />} />
            <Route path="/admin" element={<AdminWorkflow />} />
            <Route path="/manager" element={<ManagerDashboard />} />
            <Route path="/finance" element={<FinanceDashboard />} />
            <Route path="/my-requests" element={<MyRequests />} />
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </>
        ) : (
          <Route path="*" element={<Navigate to="/login" />} />
        )}
      </Routes>
    </Router>
  );
}

export default App;