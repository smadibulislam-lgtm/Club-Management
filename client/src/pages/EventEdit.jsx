import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../api";

export default function EventEdit() {
  const { id } = useParams();
  const nav = useNavigate();
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: "", clubId: "", location: "", capacity: 0, sponsors: "",
    startsAt: "", endsAt: "", notes: ""
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        // Load clubs
        const clubsRes = await api.get("/api/clubs");
        setClubs(clubsRes.data.items || clubsRes.data);
        
        // Load event data
        const eventRes = await api.get(`/api/events/${id}`);
        const event = eventRes.data.event;
        setForm({
          title: event.title || "",
          clubId: event.clubId || "",
          location: event.location || "",
          capacity: event.capacity || 0,
          sponsors: (event.sponsors || []).join(", "),
          startsAt: event.startsAt ? new Date(event.startsAt).toISOString().slice(0, 16) : "",
          endsAt: event.endsAt ? new Date(event.endsAt).toISOString().slice(0, 16) : "",
          notes: event.notes || ""
        });
      } catch (error) {
        console.error("Failed to load data:", error);
        alert("Failed to load event data");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  const change = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const submit = async () => {
    if (!form.title || !form.clubId || !form.startsAt || !form.endsAt) {
      alert("Title, Club, Start Date, and End Date are required.");
      return;
    }

    if (new Date(form.startsAt) >= new Date(form.endsAt)) {
      alert("End date must be after start date.");
      return;
    }

    setSaving(true);
    try {
      const payload = { 
        ...form, 
        sponsors: form.sponsors ? form.sponsors.split(",").map(s=>s.trim()).filter(Boolean) : [],
        capacity: parseInt(form.capacity) || 0
      };
      await api.put(`/api/events/${id}`, payload);
      alert("Event updated successfully!");
      nav(`/events/${id}`);
    } catch (e) {
      alert(e?.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        {/* Animated Background Orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-1/2 -left-40 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute -bottom-40 right-1/3 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        <div className="flex items-center justify-center min-h-screen">
          <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-400 mx-auto"></div>
            <p className="text-white/70 text-center mt-4 font-medium">Loading event data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute -bottom-40 right-1/3 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl mb-8 animate-fade-in-up">
            <div className="flex items-center gap-4 mb-2">
              <div className="p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl">
                <svg className="w-8 h-8 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Edit Event</h1>
                <p className="text-white/60 mt-1">Update your event details and information</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl animate-fade-in-up delay-100">
            <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="space-y-8">
              
              {/* Basic Information Section */}
              <div>
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Basic Information
                </h3>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Event Title */}
                  <div className="lg:col-span-2">
                    <label className="block text-white/80 font-medium mb-2">
                      Event Title <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={form.title}
                      onChange={change}
                      placeholder="Enter event title"
                      className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300"
                      required
                    />
                  </div>

                  {/* Club Selection */}
                  <div>
                    <label className="block text-white/80 font-medium mb-2">
                      Club <span className="text-red-400">*</span>
                    </label>
                    <select
                      name="clubId"
                      value={form.clubId}
                      onChange={change}
                      className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300"
                      required
                    >
                      <option value="" className="bg-slate-800">Select a club</option>
                      {clubs.map(club => (
                        <option key={club._id} value={club._id} className="bg-slate-800">
                          {club.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Location */}
                  <div>
                    <label className="block text-white/80 font-medium mb-2">Location</label>
                    <input
                      type="text"
                      name="location"
                      value={form.location}
                      onChange={change}
                      placeholder="Event location"
                      className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300"
                    />
                  </div>
                </div>
              </div>

              {/* Date & Time Section */}
              <div>
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Schedule
                </h3>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Start Date */}
                  <div>
                    <label className="block text-white/80 font-medium mb-2">
                      Start Date & Time <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="datetime-local"
                      name="startsAt"
                      value={form.startsAt}
                      onChange={change}
                      className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300"
                      required
                    />
                  </div>

                  {/* End Date */}
                  <div>
                    <label className="block text-white/80 font-medium mb-2">
                      End Date & Time <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="datetime-local"
                      name="endsAt"
                      value={form.endsAt}
                      onChange={change}
                      className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Additional Details Section */}
              <div>
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Additional Details
                </h3>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Capacity */}
                  <div>
                    <label className="block text-white/80 font-medium mb-2">Capacity</label>
                    <input
                      type="number"
                      name="capacity"
                      value={form.capacity}
                      onChange={change}
                      placeholder="Maximum attendees (0 = unlimited)"
                      min="0"
                      className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300"
                    />
                  </div>

                  {/* Sponsors */}
                  <div>
                    <label className="block text-white/80 font-medium mb-2">Sponsors</label>
                    <input
                      type="text"
                      name="sponsors"
                      value={form.sponsors}
                      onChange={change}
                      placeholder="Sponsor names (comma-separated)"
                      className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300"
                    />
                  </div>

                  {/* Notes */}
                  <div className="lg:col-span-2">
                    <label className="block text-white/80 font-medium mb-2">Notes</label>
                    <textarea
                      name="notes"
                      value={form.notes}
                      onChange={change}
                      placeholder="Additional notes about the event"
                      rows={4}
                      className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300 resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-white/10">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:from-gray-500 disabled:to-gray-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 disabled:scale-100 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  {saving ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Updating...
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Update Event
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => nav(`/events/${id}`)}
                  disabled={saving}
                  className="flex-1 px-6 py-3 bg-white/10 hover:bg-white/20 disabled:bg-white/5 text-white border border-white/20 font-semibold rounded-xl transition-all duration-300 hover:scale-105 disabled:scale-100 flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
        
        .delay-100 {
          animation-delay: 0.1s;
        }
      `}</style>
    </div>
  );
}
