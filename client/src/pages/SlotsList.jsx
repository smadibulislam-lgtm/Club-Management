import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";

export default function SlotsList() {
  const [slots, setSlots] = useState([]);
  const [filters, setFilters] = useState({ venue:"", status:"", clubId:"" });
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const fetchSlots = async (p=1) => {
    const params = new URLSearchParams();
    if (filters.venue) params.append("venue", filters.venue);
    if (filters.status) params.append("status", filters.status);
    if (filters.clubId) params.append("clubId", filters.clubId);
    params.append("page", String(p)); 
    params.append("limit","10");
    const res = await api.get(`/api/slots?${params.toString()}`);
    setSlots(res.data.items || []);
    setPage(res.data.page || 1);
    setPages(res.data.pages || 1);
  };

  useEffect(()=>{ fetchSlots(1); },[]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Slot Bookings</h2>
      <div style={{ display:"flex", gap:8, marginBottom:12 }}>
        <input 
          placeholder="Venue" 
          value={filters.venue} 
          onChange={(e)=>setFilters(f=>({...f, venue:e.target.value}))} 
        />
        <select 
          value={filters.status} 
          onChange={(e)=>setFilters(f=>({...f, status:e.target.value}))}
        >
          <option value="">All</option>
          <option value="pending">pending</option>
          <option value="approved">approved</option>
          <option value="rejected">rejected</option>
        </select>
        <button onClick={()=>fetchSlots(1)}>Search</button>
        <Link to="/slots/new"><button>Request Slot</button></Link>
      </div>

      {slots.length===0 ? <p>No slots found.</p> : (
        <table border="1" cellPadding="8" style={{ borderCollapse:"collapse", width:"100%" }}>
          <thead>
            <tr>
              <th>Venue</th><th>Starts</th><th>Ends</th><th>Club</th><th>Status</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {slots.map(s=>(
              <tr key={s._id}>
                <td>{s.venue}</td>
                <td>{new Date(s.startsAt).toLocaleString()}</td>
                <td>{new Date(s.endsAt).toLocaleString()}</td>
                <td>{s.clubId?.name || "—"}</td>
                <td>{s.status}</td>
                <td><Link to={`/slots/${s._id}`}><button>View</button></Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <div style={{ marginTop:12, display:"flex", gap:8 }}>
        <button disabled={page<=1} onClick={()=>fetchSlots(page-1)}>Prev</button>
        <span>Page {page} / {pages}</span>
        <button disabled={page>=pages} onClick={()=>fetchSlots(page+1)}>Next</button>
      </div>
    </div>
  );
}
