import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../api";

export default function EventCreate() {
  const nav = useNavigate();
  const [clubs, setClubs] = useState([]);
  const [form, setForm] = useState({
    title: "", clubId: "", location: "", capacity: 0, sponsors: "",
    startsAt: "", endsAt: "", notes: ""
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    api.get("/api/clubs")
      .then(res => setClubs(res.data.items || res.data))
      .catch(err => console.error("Failed to load clubs:", err));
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
    
    if (!form.title.trim()) newErrors.title = "Event title is required";
    if (!form.clubId) newErrors.clubId = "Please select a club";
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
      newErrors.capacity = "Capacity must be a positive number";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    const payload = { 
      ...form, 
      capacity: form.capacity || 0,
      sponsors: form.sponsors ? form.sponsors.split(",").map(s=>s.trim()).filter(Boolean) : [] 
    };
    
    try {
      const res = await api.post("/api/events", payload);
      nav(`/events/${res.data._id}`);
    } catch (e) {
      const errorMsg = e?.response?.data?.message || "Failed to create event";
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const clearForm = () => {
    setForm({
      title: "", clubId: "", location: "", capacity: 0, sponsors: "",
      startsAt: "", endsAt: "", notes: ""
    });
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
        <div className="absolute bottom-1/4 right-1/3 w-72 h-72 bg-violet-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '6s'}}></div>
      </div>

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-slate-800/20 to-transparent" 
           style={{
             backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)`,
             backgroundSize: '50px 50px'
           }}>
      </div>

      {/* Header */}
      <div className="relative z-10 bg-slate-800/90 backdrop-blur-xl border-b border-slate-700/50">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-2xl">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Create New Event
                </h1>
                <p className="text-slate-400 mt-2 text-lg">Organize and schedule a new club event</p>
              </div>
            </div>
            
            <Link 
              to="/events"
              className="inline-flex items-center px-6 py-3 bg-slate-700/50 text-slate-300 border border-slate-600 rounded-xl hover:bg-slate-600/50 hover:border-slate-500 transition-all duration-200 backdrop-blur-sm"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Events
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-8">
        <div className="bg-slate-800/90 backdrop-blur-xl rounded-2xl p-8 border border-slate-600/50 shadow-2xl">
          <form onSubmit={submit} className="space-y-8">
            
            {/* Basic Event Information */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                <svg className="w-5 h-5 mr-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Basic Information
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-300 mb-2">
                    Event Title <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={change}
                    placeholder="Enter event title"
                    className={`w-full px-4 py-3 bg-slate-700/50 border rounded-xl focus:ring-2 focus:ring-purple-500 transition-all duration-200 text-white placeholder-slate-400 backdrop-blur-sm ${
                      errors.title ? 'border-red-500 focus:border-red-500' : 'border-slate-600 focus:border-purple-500'
                    }`}
                  />
                  {errors.title && <p className="mt-1 text-sm text-red-400">{errors.title}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">
                    Organizing Club <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <select
                      name="clubId"
                      value={form.clubId}
                      onChange={change}
                      className={`w-full px-4 py-3 bg-slate-700/50 border rounded-xl focus:ring-2 focus:ring-purple-500 transition-all duration-200 text-white backdrop-blur-sm appearance-none ${
                        errors.clubId ? 'border-red-500 focus:border-red-500' : 'border-slate-600 focus:border-purple-500'
                      }`}
                    >
                      <option value="">Select Club</option>
                      {clubs.map(c => (
                        <option key={c._id} value={c._id}>{c.name}</option>
                      ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                  {errors.clubId && <p className="mt-1 text-sm text-red-400">{errors.clubId}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">
                    Event Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={form.location}
                    onChange={change}
                    placeholder="Enter event location"
                    className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 text-white placeholder-slate-400 backdrop-blur-sm"
                  />
                </div>
              </div>
            </div>

            {/* Date and Time Information */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                <svg className="w-5 h-5 mr-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Date & Time
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">
                    Start Date & Time <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="datetime-local"
                    name="startsAt"
                    value={form.startsAt}
                    onChange={change}
                    className={`w-full px-4 py-3 bg-slate-700/50 border rounded-xl focus:ring-2 focus:ring-purple-500 transition-all duration-200 text-white backdrop-blur-sm ${
                      errors.startsAt ? 'border-red-500 focus:border-red-500' : 'border-slate-600 focus:border-purple-500'
                    }`}
                  />
                  {errors.startsAt && <p className="mt-1 text-sm text-red-400">{errors.startsAt}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">
                    End Date & Time <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="datetime-local"
                    name="endsAt"
                    value={form.endsAt}
                    onChange={change}
                    className={`w-full px-4 py-3 bg-slate-700/50 border rounded-xl focus:ring-2 focus:ring-purple-500 transition-all duration-200 text-white backdrop-blur-sm ${
                      errors.endsAt ? 'border-red-500 focus:border-red-500' : 'border-slate-600 focus:border-purple-500'
                    }`}
                  />
                  {errors.endsAt && <p className="mt-1 text-sm text-red-400">{errors.endsAt}</p>}
                </div>
              </div>
            </div>

            {/* Additional Details */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                <svg className="w-5 h-5 mr-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Additional Details
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">
                    Expected Capacity
                  </label>
                  <input
                    type="number"
                    name="capacity"
                    value={form.capacity}
                    onChange={change}
                    placeholder="Enter expected attendees"
                    min="0"
                    className={`w-full px-4 py-3 bg-slate-700/50 border rounded-xl focus:ring-2 focus:ring-purple-500 transition-all duration-200 text-white placeholder-slate-400 backdrop-blur-sm ${
                      errors.capacity ? 'border-red-500 focus:border-red-500' : 'border-slate-600 focus:border-purple-500'
                    }`}
                  />
                  {errors.capacity && <p className="mt-1 text-sm text-red-400">{errors.capacity}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-300 mb-2">
                    Sponsors
                  </label>
                  <input
                    type="text"
                    name="sponsors"
                    value={form.sponsors}
                    onChange={change}
                    placeholder="Enter sponsors (comma-separated)"
                    className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 text-white placeholder-slate-400 backdrop-blur-sm"
                  />
                  <p className="mt-1 text-xs text-slate-500">Separate multiple sponsors with commas</p>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-300 mb-2">
                    Event Notes & Description
                  </label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={change}
                    placeholder="Add any additional notes or description for the event..."
                    rows={4}
                    className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 text-white placeholder-slate-400 backdrop-blur-sm resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-slate-700/50">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 flex items-center justify-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? (
                  <>
                    <svg className="w-5 h-5 mr-2 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Creating Event...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Create Event
                  </>
                )}
              </button>
              
              <button
                type="button"
                onClick={clearForm}
                className="flex-1 sm:flex-none flex items-center justify-center px-6 py-3 bg-slate-700/50 text-slate-300 border border-slate-600 rounded-xl hover:bg-slate-600/50 hover:border-slate-500 transition-all duration-200 backdrop-blur-sm"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Clear Form
              </button>
            </div>
          </form>
        </div>

        {/* Help Section */}
        <div className="mt-8 bg-slate-800/50 backdrop-blur-xl rounded-2xl p-6 border border-slate-600/30">
          <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
            <svg className="w-5 h-5 mr-2 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Tips for Creating Events
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-slate-400">
            <div className="flex items-start space-x-2">
              <svg className="w-4 h-4 mt-0.5 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>Choose a clear, descriptive title that explains the event purpose</span>
            </div>
            <div className="flex items-start space-x-2">
              <svg className="w-4 h-4 mt-0.5 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>Set realistic capacity based on venue and expected attendance</span>
            </div>
            <div className="flex items-start space-x-2">
              <svg className="w-4 h-4 mt-0.5 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>Include detailed location information for easy navigation</span>
            </div>
            <div className="flex items-start space-x-2">
              <svg className="w-4 h-4 mt-0.5 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span>Add comprehensive notes to help attendees prepare</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
