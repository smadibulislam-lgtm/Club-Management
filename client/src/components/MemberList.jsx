import { useEffect, useState } from "react";
import { api } from "../api";

export default function MemberList() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const response = await api.get("/api/members");
      setMembers(response.data);
      setError(null);
    } catch (err) {
      console.error("Error fetching members:", err);
      setError("Failed to fetch members");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading members...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Members List</h2>
      
      {members.length === 0 ? (
        <p>No members found. Add some members first!</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse", border: "1px solid #ddd" }}>
          <thead>
            <tr style={{ backgroundColor: "#f5f5f5" }}>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Name</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Student ID</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Email</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Phone</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Club</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Department</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Position</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member._id}>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{member.name}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{member.studentId}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{member.email}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{member.phone}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {member.clubId?.name || "N/A"}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                  {member.departmentId?.name || "N/A"}
                </td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{member.position}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{member.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      
      <button 
        onClick={fetchMembers} 
        style={{ marginTop: "10px", padding: "5px 10px" }}
      >
        Refresh
      </button>
    </div>
  );
}
