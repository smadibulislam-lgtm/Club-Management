import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../api";

export default function SlotCreate() {
  const nav = useNavigate();
  const [clubs, setClubs] = useState([]);
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState({
    title: "", clubId: "", eventId: "", venue: "", startsAt: "", endsAt: "", capacity: 0, notes: ""
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Load clubs
    api.get("/api/clubs")
      .then(res => setClubs(res.data.items || res.data))
      .catch(err => console.error("Failed to load clubs:", err));
    
    // Load events
    api.get("/api/events")
      .then(res => setEvents(res.data.items || res.data))
      .catch(err => console.error("Failed to load events:", err));
  }, []);

  const change = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!form.clubId) newErrors.clubId = "Please select a club";
    if (!form.venue.trim()) newErrors.venue = "Venue is required";
    if (!form.startsAt) newErrors.startsAt = "Start date and time is required";
    if (!form.endsAt) newErrors.endsAt = "End date and time is required";
    
    if (form.startsAt && form.endsAt) {
      const start = new Date(form.startsAt);
      const end = new Date(form.endsAt);
      const now = new Date();
      
      if (isNaN(start) || isNaN(end)) {
        newErrors.startsAt = "Please set valid start and end times";
      } else if (end <= start) {
        newErrors.endsAt = "End time must be after start time";
      } else if (start < now) {
        newErrors.startsAt = "Start time cannot be in the past";
      }
    }
    
    if (form.capacity && form.capacity < 0) {
      newErrors.capacity = "Capacity cannot be negative";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submit = async () => {
    if (!validateForm()) return;
    
    setLoading(true);
    try {
      const res = await api.post("/api/slots", form);
      nav(`/slots/${res.data._id}`);
    } catch (e) {
      setErrors({ submit: e?.response?.data?.message || "Failed to create slot request" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-yellow-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>
      
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-slate-800/20 to-transparent" 
           style={{
             backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)`,
             backgroundSize: '50px 50px'
           }}>
      </div>

      <div className="relative z-10 px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl flex items-center justify-center">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                    Request a Slot
                  </h1>
                  <p className="text-slate-300 mt-1">Schedule a time slot for your club activities</p>
                </div>
              </div>
              
              <Link 
                to="/slots" 
                className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600/50 hover:border-slate-500/50 rounded-xl text-slate-300 hover:text-white transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Slots
              </Link>
            </div>
          </div>

          {/* Form */}
          <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">
            <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="space-y-6">
              {/* Basic Information */}
              <div>
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  Slot Details
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-slate-300 font-medium mb-2">
                      Title (Optional)
                    </label>
                    <input 
                      name="title" 
                      value={form.title} 
                      onChange={change} 
                      placeholder="Enter slot title"
                      className="w-full p-4 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 backdrop-blur-sm transition-all duration-300"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-slate-300 font-medium mb-2">
                      Club *
                    </label>
                    <select 
                      name="clubId" 
                      value={form.clubId} 
                      onChange={change}
                      className={`w-full p-4 bg-slate-800/50 border ${errors.clubId ? 'border-red-500/50' : 'border-slate-600/50'} rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 backdrop-blur-sm transition-all duration-300`}
                    >
                      <option value="">Select a club</option>
                      {clubs.map(club => (
                        <option key={club._id} value={club._id}>{club.name}</option>
                      ))}
                    </select>
                    {errors.clubId && <p className="text-red-400 text-sm mt-1">{errors.clubId}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-slate-300 font-medium mb-2">
                      Associated Event (Optional)
                    </label>
                    <select 
                      name="eventId" 
                      value={form.eventId} 
                      onChange={change}
                      className="w-full p-4 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 backdrop-blur-sm transition-all duration-300"
                    >
                      <option value="">No associated event</option>
                      {events.map(event => (
                        <option key={event._id} value={event._id}>{event.title}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-slate-300 font-medium mb-2">
                      Venue *
                    </label>
                    <input 
                      name="venue" 
                      value={form.venue} 
                      onChange={change} 
                      placeholder="Enter venue location"
                      className={`w-full p-4 bg-slate-800/50 border ${errors.venue ? 'border-red-500/50' : 'border-slate-600/50'} rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 backdrop-blur-sm transition-all duration-300`}
                    />
                    {errors.venue && <p className="text-red-400 text-sm mt-1">{errors.venue}</p>}
                  </div>
                </div>
              </div>

              {/* Timing */}
              <div>
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  Schedule
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-slate-300 font-medium mb-2">
                      Start Date & Time *
                    </label>
                    <input 
                      type="datetime-local" 
                      name="startsAt" 
                      value={form.startsAt} 
                      onChange={change}
                      className={`w-full p-4 bg-slate-800/50 border ${errors.startsAt ? 'border-red-500/50' : 'border-slate-600/50'} rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 backdrop-blur-sm transition-all duration-300`}
                    />
                    {errors.startsAt && <p className="text-red-400 text-sm mt-1">{errors.startsAt}</p>}
                  </div>
                  
                  <div>
                    <label className="block text-slate-300 font-medium mb-2">
                      End Date & Time *
                    </label>
                    <input 
                      type="datetime-local" 
                      name="endsAt" 
                      value={form.endsAt} 
                      onChange={change}
                      className={`w-full p-4 bg-slate-800/50 border ${errors.endsAt ? 'border-red-500/50' : 'border-slate-600/50'} rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 backdrop-blur-sm transition-all duration-300`}
                    />
                    {errors.endsAt && <p className="text-red-400 text-sm mt-1">{errors.endsAt}</p>}
                  </div>
                </div>
              </div>

              {/* Additional Details */}
              <div>
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  Additional Information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-slate-300 font-medium mb-2">
                      Expected Capacity
                    </label>
                    <input 
                      type="number" 
                      name="capacity" 
                      value={form.capacity} 
                      onChange={change} 
                      placeholder="Number of attendees"
                      min="0"
                      className={`w-full p-4 bg-slate-800/50 border ${errors.capacity ? 'border-red-500/50' : 'border-slate-600/50'} rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 backdrop-blur-sm transition-all duration-300`}
                    />
                    {errors.capacity && <p className="text-red-400 text-sm mt-1">{errors.capacity}</p>}
                  </div>
                  
                  <div className="md:col-span-1">
                    <label className="block text-slate-300 font-medium mb-2">
                      Additional Notes
                    </label>
                    <textarea 
                      name="notes" 
                      value={form.notes} 
                      onChange={change} 
                      placeholder="Any special requirements or notes..."
                      rows="3"
                      className="w-full p-4 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500/50 backdrop-blur-sm transition-all duration-300 resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Duration Display */}
              {form.startsAt && form.endsAt && (
                <div className="p-4 bg-blue-500/20 border border-blue-500/30 rounded-xl">
                  <div className="flex items-center gap-2 text-blue-300">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="font-medium">
                      Duration: {(() => {
                        const start = new Date(form.startsAt);
                        const end = new Date(form.endsAt);
                        const diff = Math.abs(end - start);
                        const hours = Math.floor(diff / (1000 * 60 * 60));
                        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                        return `${hours}h ${minutes}m`;
                      })()}
                    </span>
                  </div>
                </div>
              )}

              {/* Error Display */}
              {errors.submit && (
                <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-xl">
                  <p className="text-red-300 text-center">{errors.submit}</p>
                </div>
              )}

              {/* Submit Button */}
              <div className="flex justify-end gap-4 pt-6">
                <button
                  type="button"
                  onClick={() => nav("/slots")}
                  className="px-8 py-3 bg-slate-700/50 hover:bg-slate-600/50 border border-slate-600/50 hover:border-slate-500/50 text-slate-300 hover:text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105"
                >
                  Cancel
                </button>
                
                <button
                  type="submit"
                  disabled={loading}
                  className={`px-8 py-3 bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {loading ? (
                    <>
                      <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      Submit Request
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
