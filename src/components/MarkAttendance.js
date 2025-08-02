// src/components/MarkAttendance.js
import React, { useState } from "react";

export default function MarkAttendance({ studentId }) {
  const [marked, setMarked] = useState(false);

  const handleMarkAttendance = () => {
    // Placeholder: will add face recognition + GPS here
    alert("TODO: Capture Face & GPS, check, then mark attendance!");
    setMarked(true);
  };

  return (
    <div style={{ marginTop: 20 }}>
      <button onClick={handleMarkAttendance} disabled={marked}>
        {marked ? "Attendance Marked" : "Mark Attendance"}
      </button>
      {marked && <p style={{color: "green"}}>Attendance recorded locally for today.</p>}
    </div>
  );
}
