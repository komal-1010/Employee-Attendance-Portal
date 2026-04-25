// src/pages/Dashboard.jsx
import api from "../api";
import "./Dashboard.css";

export default function Dashboard() {
  const checkIn = async () => {
    await api.post("/attendance/check-in");
    alert("Checked in");
  };

  const checkOut = async () => {
    await api.post("/attendance/check-out");
    alert("Checked out");
  };

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <div className="buttons">
        <button onClick={checkIn}>Check In</button>
        <button onClick={checkOut}>Check Out</button>
      </div>
    </div>
  );
}
