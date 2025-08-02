// src/components/StudentDashboard.js
import React from "react";
import MarkAttendance from "./MarkAttendance";

export default function StudentDashboard({ studentId, logout }) {
  // We'll fill this in more later with attendance data, etc.
  return (
    <div>
      <button onClick={logout} style={{float:'right'}}>Logout</button>
      <h2>Welcome, {studentId}</h2>
      <MarkAttendance studentId={studentId} />
    </div>
  );
}
