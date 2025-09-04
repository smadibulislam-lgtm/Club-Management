import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../api";

export default function SlotDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const [s, setS] = useState(null);
  const role = localStorage.getItem("role") || "user";

  useEffect(() => {
    // Fetch single slot directly
    api.get(`/api/slots/${id}`).then(res => {
      setS(res.data);
    }).catch(err => {
      console.error("Failed to load slot:", err);
      setS(null);
    });
  }, [id]);

  if (!s) return <p style={{ padding:20 }}>Loading slot details...</p>;

  const approve = async (status) => {
    try {
      await api.put(`/api/slots/${id}`, { status });
      alert(`Slot ${status}`);
      setS({...s, status});
    } catch (e) {
      alert(e?.response?.data?.message || "Failed");
    }
  };

  const del = async ()=> {
    if (!window.confirm("Delete this slot?")) return;
    try {
      await api.delete(`/api/slots/${id}`);
      alert("Deleted");
      nav("/slots");
    } catch (e) {
      alert(e?.response?.data?.message || "Failed");
    }
  };

  return (
    <div style={{ padding:20 }}>
      <h2>Slot — {s.title || s.venue}</h2>
      <div style={{ display:"flex", flexDirection:"column", gap:8, maxWidth:500 }}>
        <div><b>Venue:</b> {s.venue}</div>
        <div><b>Club:</b> {s.clubId?.name || "—"}</div>
        <div><b>Starts:</b> {new Date(s.startsAt).toLocaleString()}</div>
        <div><b>Ends:</b> {new Date(s.endsAt).toLocaleString()}</div>
        <div><b>Capacity:</b> {s.capacity || 0}</div>
        <div><b>Status:</b> {s.status}</div>
        <div><b>Requested by:</b> {s.requestedBy || "—"}</div>
        <div><b>Approved by:</b> {s.approvedBy || "—"}</div>
        {s.notes && <div><b>Notes:</b> {s.notes}</div>}
      </div>

      {(role==="admin") && (
        <div style={{ marginTop:16, display:"flex", gap:8 }}>
          <button onClick={()=>approve("approved")}>Approve</button>
          <button onClick={()=>approve("rejected")}>Reject</button>
          <button onClick={del} style={{ color:"red" }}>Delete</button>
        </div>
      )}
      
      <div style={{ marginTop:16 }}>
        <button onClick={()=>nav("/slots")}>Back to Slots</button>
      </div>
    </div>
  );
}
