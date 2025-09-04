import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";

export default function SlotCreate() {
  const nav = useNavigate();
  const [clubs, setClubs] = useState([]);
  const [form, setForm] = useState({
    title:"", clubId:"", eventId:"", venue:"", startsAt:"", endsAt:"", capacity:0, notes:""
  });

  useEffect(()=>{ 
    api.get("/api/clubs").then(res=>setClubs(res.data.items||res.data)); 
  },[]);
  
  const change = (e)=>setForm({...form, [e.target.name]: e.target.value});

  const submit = async ()=> {
    if (!form.clubId || !form.venue || !form.startsAt || !form.endsAt) {
      alert("Club, Venue, Starts, Ends are required."); 
      return;
    }
    try {
      const res = await api.post("/api/slots", form);
      alert("Slot requested!");
      nav(`/slots/${res.data._id}`);
    } catch (e) {
      alert(e?.response?.data?.message || "Failed");
    }
  };

  return (
    <div style={{ padding:20 }}>
      <h2>Request a Slot</h2>
      <div style={{ display:"flex", flexDirection:"column", gap:12, maxWidth:400 }}>
        <input 
          name="title" 
          value={form.title} 
          onChange={change} 
          placeholder="Title (optional)" 
        />
        <select name="clubId" value={form.clubId} onChange={change}>
          <option value="">Select Club</option>
          {clubs.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <input 
          name="venue" 
          value={form.venue} 
          onChange={change} 
          placeholder="Venue" 
        />
        <label>
          Start Time:
          <input 
            type="datetime-local" 
            name="startsAt" 
            value={form.startsAt} 
            onChange={change} 
          />
        </label>
        <label>
          End Time:
          <input 
            type="datetime-local" 
            name="endsAt" 
            value={form.endsAt} 
            onChange={change} 
          />
        </label>
        <input 
          type="number" 
          name="capacity" 
          value={form.capacity} 
          onChange={change} 
          placeholder="Capacity" 
        />
        <textarea 
          name="notes" 
          value={form.notes} 
          onChange={change} 
          placeholder="Notes" 
          rows="3"
        />
        <button onClick={submit}>Submit Request</button>
      </div>
    </div>
  );
}
