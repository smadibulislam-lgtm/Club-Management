import { useState } from "react";
import axios from "axios";

function AddMember() {
  const [member, setMember] = useState({
    name: "",
    id: "",
    email: "",
    phone: "",
    club: "",
    department: ""
  });

  const handleChange = (e) => {
    setMember({ ...member, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post("http://localhost:5000/api/members/add", member);
      alert("Member added!");
      // Optional: Clear form
      setMember({
        name: "",
        id: "",
        email: "",
        phone: "",
        club: "",
        department: ""
      });
    } catch (error) {
      console.error("Error adding member:", error);
      alert("Failed to add member.");
    }
  };

  return (
    <div>
      <h2>Add Member</h2>
<input name="name" value={member.name} onChange={handleChange} placeholder="Name" /><br />
<input name="id" value={member.id} onChange={handleChange} placeholder="ID" /><br />
<input name="email" value={member.email} onChange={handleChange} placeholder="Email" /><br />
<input name="phone" value={member.phone} onChange={handleChange} placeholder="Phone" /><br />
<input name="club" value={member.club} onChange={handleChange} placeholder="Club" /><br />
<input name="department" value={member.department} onChange={handleChange} placeholder="Department" /><br />
<button onClick={handleSubmit}>Add Member</button>
        <div style={{ marginTop: "10px" }}>
            <button onClick={() => setMember({ name: "", email: "",id:"", phone: "", club: "", department: "" })}>
            Clear Form
            </button>
        </div>
    </div>
  );
}

export default AddMember;
