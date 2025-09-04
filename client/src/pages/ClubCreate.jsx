import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";

export default function ClubCreate() {
  const nav = useNavigate();
  const [form, setForm] = useState({
    name: "", shortCode: "",
    establishedAt: "", advisorName: "",
    email: "", phone: "", facebook: "", instagram: "", website: "",
    status: "active",
  });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    if (!form.name || !form.shortCode) {
      alert("Name and Short Code are required.");
      return;
    }
    try {
      const res = await api.post("/api/clubs", form);
      alert("Club created!");
      nav(`/clubs/${res.data.club._id}`);
    } catch (e) {
      alert(e?.response?.data?.message || "Failed to create club");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Create Club</h2>

      <input name="name" value={form.name} onChange={onChange} placeholder="Club Name" /><br />
      <input name="shortCode" value={form.shortCode} onChange={onChange} placeholder="SHORTCODE (A–Z)" /><br />
      <input name="establishedAt" type="date" value={form.establishedAt} onChange={onChange} /><br />
      <input name="advisorName" value={form.advisorName} onChange={onChange} placeholder="Advisor Name" /><br />
      <input name="email" value={form.email} onChange={onChange} placeholder="Email (optional, unique)" /><br />
      <input name="phone" value={form.phone} onChange={onChange} placeholder="+880XXXXXXXXX (BD only)" /><br />
      <input name="facebook" value={form.facebook} onChange={onChange} placeholder="Facebook URL" /><br />
      <input name="instagram" value={form.instagram} onChange={onChange} placeholder="Instagram URL" /><br />
      <input name="website" value={form.website} onChange={onChange} placeholder="Website URL" /><br />
      <select name="status" value={form.status} onChange={onChange}>
        <option value="active">active</option>
        <option value="inactive">inactive</option>
      </select><br /><br />

      <button onClick={submit}>Create</button>
    </div>
  );
}
