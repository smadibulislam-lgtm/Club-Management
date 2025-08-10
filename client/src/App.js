import React from "react";
import AddMember from "./AddMember.jsx";
import MemberList from "./MemberList.jsx";
import Auth from "./auth.js"; // Add this line for login/register

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>Club Management System</h1>

      {/* Auth Section (Login/Register) */}
      <div style={{
        margin: "20px auto",
        width: "300px",
        padding: "20px",
        border: "1px solid #007bff",
        borderRadius: "8px",
        backgroundColor: "#f1f8ff"
      }}>
        <h3>User Login / Register</h3>
        <Auth />
      </div>

      {/* Add Member Section */}
      <div style={{
        margin: "20px auto",
        width: "300px",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px"
      }}>
        <AddMember />
      </div>

      {/* Member List Section */}
      <div style={{ margin: "20px auto", width: "80%" }}>
        <MemberList />
      </div>
    </div>
  );
}

export default App;
