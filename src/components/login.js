// src/components/Login.js
import React, { useState } from "react";
import { ROLES } from "../utils/roles";

export default function Login({ onLogin }) {
  const [role, setRole] = useState(ROLES[0]);
  const [studentId, setStudentId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (role === "Student" && !studentId.trim()) {
      alert("Please enter Student ID");
      return;
    }
    onLogin({ role, studentId: studentId.trim() });
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Select Role:
          <select value={role} onChange={e => setRole(e.target.value)}>
            {ROLES.map(r => <option key={r}>{r}</option>)}
          </select>
        </label>
        {role === "Student" && (
          <label>
            Student ID:
            <input
              type="text"
              value={studentId}
              onChange={e => setStudentId(e.target.value)}
              required
            />
          </label>
        )}
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
