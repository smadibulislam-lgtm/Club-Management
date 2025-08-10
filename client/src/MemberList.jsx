import { useEffect, useState } from "react";
import axios from "axios";

function MemberList() {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/members/all")
      .then((res) => {
        setMembers(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch members:", err);
        alert("Could not fetch member list.");
      });
  }, []);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h2>All Members</h2>

      {members.length === 0 ? (
        <p>No members found.</p>
      ) : (
        <table
          border="1"
          cellPadding="10"
          style={{ margin: "0 auto", borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              <th>Name</th>
              <th>Student ID</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Club</th>
              <th>Department</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member._id}>
                <td>{member.name}</td>
                <td>{member.id}</td>
                <td>{member.email}</td>
                <td>{member.phone}</td>
                <td>{member.club}</td>
                <td>{member.department}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default MemberList;
