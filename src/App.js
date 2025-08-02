import React, { useState } from "react";
import Login from "./components/login";
import StudentDashboard from "./components/StudentDashboard";
import AdminDashboard from "./components/AdminDashboard";

function App() {
  const [user, setUser] = useState(null);

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  // Student
  if (user.role === "Student") {
    return (
      <StudentDashboard studentId={user.studentId} logout={() => setUser(null)} />
    );
  }

  // Staff/Admin
  return <AdminDashboard user={user} logout={() => setUser(null)} />;
}

export default App;
