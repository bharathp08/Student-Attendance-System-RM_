// src/components/AdminDashboard.js
import React from "react";

export default function AdminDashboard({ user, logout }) {
  return (
    <div>
      <button onClick={logout} style={{ float: "right" }}>Logout</button>
      <h2>Welcome, {user.role}</h2>
      {/* Add dashboard logic based on user role */}
      <p>This is the {user.role} dashboard. (To be implemented)</p>
    </div>
  );
}
