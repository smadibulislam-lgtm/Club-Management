import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api";

export default function ClubEdit() {
  const { id } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    api.get(`/api/clubs/${id}`).then(res => {
      const c = res.data.club;
      setForm({
        name: c.name || "",
        // shortCode & clubNumericId are immutable (not included)
        establishedAt: c.establishedAt ? c.establishedAt.substring(0,10) : "",
        advisorName: c.advisorName || "",
        email: c.email || "",
        phone: c.phone || "",
        facebook: c.facebook || "",
        instagram: c.instagram || "",
        website: c.website || "",
        status: c.status || "active",
        description: c.description || "",
      });
    }).catch(()=>alert("Failed to load"));
  }, [id]);

  if (!form) return <p style={{ padding: 20 }}>Loading…</p>;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const save = async () => {
    try {
      await api.put(`/api/clubs/${id}`, form);
      alert("Club updated!");
      nav(`/clubs/${id}`);
    } catch (e) {
      alert(e?.response?.data?.message || "Update failed");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Edit Club</h2>

      <input name="name" value={form.name} onChange={onChange} placeholder="Club Name" /><br />
      <input name="establishedAt" type="date" value={form.establishedAt} onChange={onChange} /><br />
      <input name="advisorName" value={form.advisorName} onChange={onChange} placeholder="Advisor Name" /><br />
      <input name="email" value={form.email} onChange={onChange} placeholder="Email" /><br />
      <input name="phone" value={form.phone} onChange={onChange} placeholder="+880XXXXXXXXX (BD only)" /><br />
      <input name="facebook" value={form.facebook} onChange={onChange} placeholder="Facebook URL" /><br />
      <input name="instagram" value={form.instagram} onChange={onChange} placeholder="Instagram URL" /><br />
      <input name="website" value={form.website} onChange={onChange} placeholder="Website URL" /><br />
      <select name="status" value={form.status} onChange={onChange}>
        <option value="active">active</option>
        <option value="inactive">inactive</option>
      </select><br />
      <textarea name="description" value={form.description} onChange={onChange} placeholder="Description" /><br /><br />

      <button onClick={save}>Save</button>
    </div>
  );
}
