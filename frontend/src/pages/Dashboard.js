import React from "react";

function Dashboard() {
  const name = localStorage.getItem("name");
  const role = localStorage.getItem("role");

  return (
    <div className="container">
      <h2>Welcome, {name}</h2>
      <p>Role: {role}</p>
      <p>This is your dashboard.</p>
    </div>
  );
}

export default Dashboard;