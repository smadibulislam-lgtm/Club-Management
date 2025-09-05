import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { api } from "../api";

export default function Stalls() {
  const [sp] = useSearchParams();
  const eventId = sp.get("eventId") || ""; // Optional eventId for specific event view

  const [events, setEvents] = useState([]);
  const [stallsByEvent, setStallsByEvent] = useState({});
  const [summaryByEvent, setSummaryByEvent] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(eventId);
  const [form, setForm] = useState({
    stallNo:"", title:"", clubId:"", contactName:"", contactPhone:"",
    fee:0, revenue:0, expense:0, capacity:0, status:"pending", notes:""
  });
  const [clubs, setClubs] = useState([]);
  const [creating, setCreating] = useState(false);
  const [errors, setErrors] = useState({});

  const loadAllData = async () => {
    try {
      // Load events and clubs
      const [eventsRes, clubsRes] = await Promise.all([
        api.get("/api/events?limit=100"), // Get all events
        api.get("/api/clubs")
      ]);
      
      const eventsData = eventsRes.data.items || eventsRes.data || [];
      const clubsData = clubsRes.data.items || clubsRes.data || [];
      
      // Filter for upcoming and ongoing events
      const now = new Date();
      const relevantEvents = eventsData.filter(event => {
        const eventStart = new Date(event.startsAt);
        const eventEnd = new Date(event.endsAt);
        return eventEnd >= now; // Show ongoing and upcoming events
      });

      setEvents(relevantEvents);
      setClubs(clubsData);

      // Load stalls for each relevant event
      const stallsData = {};
      const summaryData = {};
      
      for (const event of relevantEvents) {
        try {
          const [stallsRes, summaryRes] = await Promise.all([
            api.get(`/api/stalls?eventId=${event._id}&limit=100`),
            api.get(`/api/stalls/summary?eventId=${event._id}`)
          ]);
          
          stallsData[event._id] = stallsRes.data.items || [];
          summaryData[event._id] = summaryRes.data;
        } catch (err) {
          console.error(`Failed to load stalls for event ${event._id}:`, err);
          stallsData[event._id] = [];
          summaryData[event._id] = { totals: {fee:0,revenue:0,expense:0,net:0}, count:0 };
        }
      }
      
      setStallsByEvent(stallsData);
      setSummaryByEvent(summaryData);
      
      // If eventId was provided, set it as selected
      if (eventId && relevantEvents.find(e => e._id === eventId)) {
        setSelectedEvent(eventId);
      }
      
    } catch (e) {
      console.error("Failed to load data:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const change = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!selectedEvent) newErrors.event = "Please select an event first";
    if (!form.stallNo.trim()) newErrors.stallNo = "Stall number is required";
    if (!form.title.trim()) newErrors.title = "Stall title is required";
    if (!form.contactName.trim()) newErrors.contactName = "Contact name is required";
    if (form.fee < 0) newErrors.fee = "Fee cannot be negative";
    if (form.revenue < 0) newErrors.revenue = "Revenue cannot be negative";
    if (form.expense < 0) newErrors.expense = "Expense cannot be negative";
    if (form.capacity < 0) newErrors.capacity = "Capacity cannot be negative";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const create = async () => {
    if (!validateForm()) return;
    
    setCreating(true);
    try {
      await api.post("/api/stalls", { ...form, eventId: selectedEvent });
      await loadAllData(); // Reload all data
      setForm({ 
        stallNo:"", title:"", clubId:"", contactName:"", contactPhone:"", 
        fee:0, revenue:0, expense:0, capacity:0, status:"pending", notes:"" 
      });
      setErrors({});
    } catch (e) {
      const errorMsg = e?.response?.data?.message || "Failed to create stall";
      alert(errorMsg);
    } finally {
      setCreating(false);
    }
  };

  const update = async (eventId, stallId, patch) => {
    try { 
      await api.put(`/api/stalls/${stallId}`, patch); 
      await loadAllData(); // Reload all data
    }
    catch (e) { 
      alert(e?.response?.data?.message || "Update failed"); 
    }
  };

  const del = async (eventId, stallId) => {
    if (!window.confirm("Are you sure you want to delete this stall? This action cannot be undone.")) return;
    try { 
      await api.delete(`/api/stalls/${stallId}`); 
      await loadAllData(); // Reload all data
    }
    catch (e) { 
      alert(e?.response?.data?.message || "Delete failed"); 
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      approved: { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-green-500/30', icon: '✓' },
      rejected: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30', icon: '✗' },
      pending: { bg: 'bg-yellow-500/20', text: 'text-yellow-400', border: 'border-yellow-500/30', icon: '⏳' }
    };
    
    const config = statusConfig[status?.toLowerCase()] || statusConfig.pending;
    
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text} border ${config.border}`}>
        <span className="mr-1">{config.icon}</span>
        {status?.charAt(0).toUpperCase() + status?.slice(1)}
      </span>
    );
  };

  const getEventStatus = (event) => {
    const now = new Date();
    const start = new Date(event.startsAt);
    const end = new Date(event.endsAt);
    
    if (now < start) return { status: 'upcoming', label: 'Upcoming', color: 'text-blue-400' };
    if (now >= start && now <= end) return { status: 'ongoing', label: 'Ongoing', color: 'text-green-400' };
    return { status: 'ended', label: 'Ended', color: 'text-gray-400' };
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <p className="text-slate-400 text-lg">Loading stalls management...</p>
        </div>
      </div>
    );
  }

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
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <Link 
                to="/"
                className="inline-flex items-center px-4 py-2 bg-slate-700/50 text-slate-300 border border-slate-600 rounded-xl hover:bg-slate-600/50 hover:border-slate-500 transition-all duration-200 backdrop-blur-sm"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Home
              </Link>
              
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-2xl">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Stalls Management
                  </h1>
                  <p className="text-slate-400">
                    Manage stalls for all upcoming and ongoing events
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        
        {events.length === 0 ? (
          // No Events State
          <div className="bg-slate-800/90 backdrop-blur-xl rounded-2xl p-12 border border-slate-600/50 shadow-2xl text-center">
            <svg className="w-20 h-20 text-slate-600 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <h2 className="text-2xl font-bold text-white mb-4">No Upcoming Events</h2>
            <p className="text-slate-400 mb-8 max-w-md mx-auto">
              There are no upcoming or ongoing events available for stall booking at the moment.
            </p>
            <Link 
              to="/events/create"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Create New Event
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            
            {/* Events Overview */}
            <div className="bg-slate-800/90 backdrop-blur-xl rounded-2xl p-8 border border-slate-600/50 shadow-2xl">
              <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                <svg className="w-5 h-5 mr-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Events & Stalls Overview
              </h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {events.map((event, index) => {
                  const eventStatus = getEventStatus(event);
                  const stalls = stallsByEvent[event._id] || [];
                  const summary = summaryByEvent[event._id] || { totals: {fee:0,revenue:0,expense:0,net:0}, count:0 };
                  
                  return (
                    <div 
                      key={event._id}
                      className="bg-slate-700/50 backdrop-blur-sm border border-slate-600/50 rounded-xl p-6 hover:bg-slate-700/70 transition-all duration-200"
                      style={{animationDelay: `${index * 100}ms`}}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-white text-lg mb-1 truncate">{event.title}</h4>
                          <p className={`text-sm font-medium ${eventStatus.color}`}>
                            {eventStatus.label}
                          </p>
                          <p className="text-slate-400 text-sm">
                            {formatDate(event.startsAt)} - {formatDate(event.endsAt)}
                          </p>
                        </div>
                        <span className="px-3 py-1 bg-purple-500/20 text-purple-400 text-sm rounded-full">
                          {summary.count} stalls
                        </span>
                      </div>

                      {summary.count > 0 ? (
                        <div className="space-y-3 mb-4">
                          <div className="grid grid-cols-2 gap-3 text-sm">
                            <div>
                              <span className="text-slate-500">Revenue:</span>
                              <p className="text-green-400 font-semibold">${summary.totals.revenue}</p>
                            </div>
                            <div>
                              <span className="text-slate-500">Net Profit:</span>
                              <p className={`font-semibold ${summary.totals.net >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                                ${summary.totals.net}
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-4 mb-4">
                          <svg className="w-8 h-8 text-slate-600 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                          <p className="text-slate-400 text-sm">No stalls booked yet</p>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedEvent(event._id)}
                          className={`flex-1 px-4 py-2 rounded-xl font-medium text-sm transition-all duration-200 transform hover:scale-105 ${
                            selectedEvent === event._id
                              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                              : 'bg-slate-600/50 text-slate-300 hover:bg-slate-600/70'
                          }`}
                        >
                          {summary.count > 0 ? 'Manage Stalls' : 'Book Stall'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected Event Management */}
            {selectedEvent && (
              <div className="space-y-8">
                
                {/* Create Stall Form */}
                <div className="bg-slate-800/90 backdrop-blur-xl rounded-2xl p-8 border border-slate-600/50 shadow-2xl">
                  <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
                    <svg className="w-5 h-5 mr-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Book New Stall for "{events.find(e => e._id === selectedEvent)?.title}"
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">
                        Stall Number <span className="text-red-400">*</span>
                      </label>
                      <input
                        name="stallNo"
                        value={form.stallNo}
                        onChange={change}
                        placeholder="e.g., A-12, B-05"
                        className={`w-full px-4 py-3 bg-slate-700/50 border rounded-xl focus:ring-2 focus:ring-purple-500 transition-all duration-200 text-white placeholder-slate-400 backdrop-blur-sm ${
                          errors.stallNo ? 'border-red-500 focus:border-red-500' : 'border-slate-600 focus:border-purple-500'
                        }`}
                      />
                      {errors.stallNo && <p className="mt-1 text-sm text-red-400">{errors.stallNo}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">
                        Stall Title <span className="text-red-400">*</span>
                      </label>
                      <input
                        name="title"
                        value={form.title}
                        onChange={change}
                        placeholder="Enter stall title"
                        className={`w-full px-4 py-3 bg-slate-700/50 border rounded-xl focus:ring-2 focus:ring-purple-500 transition-all duration-200 text-white placeholder-slate-400 backdrop-blur-sm ${
                          errors.title ? 'border-red-500 focus:border-red-500' : 'border-slate-600 focus:border-purple-500'
                        }`}
                      />
                      {errors.title && <p className="mt-1 text-sm text-red-400">{errors.title}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">
                        Organizing Club
                      </label>
                      <div className="relative">
                        <select
                          name="clubId"
                          value={form.clubId}
                          onChange={change}
                          className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 text-white backdrop-blur-sm appearance-none"
                        >
                          <option value="">External / Individual</option>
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
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">
                        Contact Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        name="contactName"
                        value={form.contactName}
                        onChange={change}
                        placeholder="Contact person name"
                        className={`w-full px-4 py-3 bg-slate-700/50 border rounded-xl focus:ring-2 focus:ring-purple-500 transition-all duration-200 text-white placeholder-slate-400 backdrop-blur-sm ${
                          errors.contactName ? 'border-red-500 focus:border-red-500' : 'border-slate-600 focus:border-purple-500'
                        }`}
                      />
                      {errors.contactName && <p className="mt-1 text-sm text-red-400">{errors.contactName}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">
                        Contact Phone
                      </label>
                      <input
                        name="contactPhone"
                        value={form.contactPhone}
                        onChange={change}
                        placeholder="Phone number"
                        className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-200 text-white placeholder-slate-400 backdrop-blur-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-300 mb-2">
                        Fee ($)
                      </label>
                      <input
                        type="number"
                        name="fee"
                        value={form.fee}
                        onChange={change}
                        placeholder="0"
                        min="0"
                        step="0.01"
                        className={`w-full px-4 py-3 bg-slate-700/50 border rounded-xl focus:ring-2 focus:ring-purple-500 transition-all duration-200 text-white placeholder-slate-400 backdrop-blur-sm ${
                          errors.fee ? 'border-red-500 focus:border-red-500' : 'border-slate-600 focus:border-purple-500'
                        }`}
                      />
                      {errors.fee && <p className="mt-1 text-sm text-red-400">{errors.fee}</p>}
                    </div>
                  </div>

                  <button
                    onClick={create}
                    disabled={creating}
                    className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {creating ? (
                      <>
                        <svg className="w-5 h-5 mr-2 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        Booking Stall...
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Book Stall
                      </>
                    )}
                  </button>
                </div>

                {/* Stalls List for Selected Event */}
                {stallsByEvent[selectedEvent] && stallsByEvent[selectedEvent].length > 0 && (
                  <div className="bg-slate-800/90 backdrop-blur-xl rounded-2xl p-8 border border-slate-600/50 shadow-2xl">
                    <h3 className="text-xl font-semibold text-white mb-6 flex items-center justify-between">
                      <div className="flex items-center">
                        <svg className="w-5 h-5 mr-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        Booked Stalls
                      </div>
                      <span className="px-3 py-1 bg-purple-500/20 text-purple-400 text-sm rounded-full">
                        {stallsByEvent[selectedEvent].length} stalls
                      </span>
                    </h3>
                    
                    <div className="space-y-4">
                      {stallsByEvent[selectedEvent].map((stall, index) => (
                        <StallCard 
                          key={stall._id} 
                          stall={stall} 
                          index={index}
                          onUpdate={(stallId, patch) => update(selectedEvent, stallId, patch)}
                          onDelete={(stallId) => del(selectedEvent, stallId)}
                          getStatusBadge={getStatusBadge}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function StallCard({ stall, index, onUpdate, onDelete, getStatusBadge }) {
  const [updating, setUpdating] = useState(false);
  
  const handleStatusToggle = async () => {
    setUpdating(true);
    const newStatus = stall.status === "approved" ? "pending" : "approved";
    await onUpdate(stall._id, { status: newStatus });
    setUpdating(false);
  };

  const handleDelete = () => {
    onDelete(stall._id);
  };

  const getStallIcon = (clubName) => {
    if (!clubName) return '🏪';
    const firstLetter = clubName.charAt(0).toLowerCase();
    const icons = {
      'a': '🅰️', 'b': '🅱️', 'c': '🌟', 'd': '🎯', 'e': '✨', 'f': '🔥', 'g': '💎', 'h': '🏆',
      'i': '⭐', 'j': '🎪', 'k': '🎭', 'l': '🎨', 'm': '🎵', 'n': '🎬', 'o': '🎮', 'p': '🎲',
      'q': '👑', 'r': '🚀', 's': '🌈', 't': '🎊', 'u': '🦄', 'v': '💜', 'w': '⚡', 'x': '❌',
      'y': '💛', 'z': '⚡'
    };
    return icons[firstLetter] || '🏪';
  };

  return (
    <div 
      className="bg-slate-700/50 backdrop-blur-sm border border-slate-600/50 rounded-xl p-6 hover:bg-slate-700/70 transition-all duration-200"
      style={{animationDelay: `${index * 100}ms`}}
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
        
        {/* Stall Info */}
        <div className="flex items-start space-x-4 flex-1">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-pink-600/20 border border-purple-500/30 rounded-xl flex items-center justify-center">
            <span className="text-lg">
              {getStallIcon(stall.clubId?.name)}
            </span>
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-3 mb-2">
              <h4 className="font-semibold text-white text-lg">{stall.title || "Untitled Stall"}</h4>
              {getStatusBadge(stall.status)}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
              <div>
                <span className="text-slate-500">Stall No:</span>
                <p className="text-purple-400 font-semibold">{stall.stallNo}</p>
              </div>
              <div>
                <span className="text-slate-500">Club:</span>
                <p className="text-slate-300">{stall.clubId?.name || "External"}</p>
              </div>
              <div>
                <span className="text-slate-500">Contact:</span>
                <p className="text-slate-300">{stall.contactName || "—"}</p>
              </div>
              <div>
                <span className="text-slate-500">Phone:</span>
                <p className="text-slate-300">{stall.contactPhone || "—"}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Financial Info */}
        <div className="flex items-center space-x-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <span className="text-xs text-slate-500">Fee</span>
              <p className="text-green-400 font-semibold">${stall.fee}</p>
            </div>
            <div>
              <span className="text-xs text-slate-500">Revenue</span>
              <p className="text-blue-400 font-semibold">${stall.revenue}</p>
            </div>
            <div>
              <span className="text-xs text-slate-500">Expense</span>
              <p className="text-orange-400 font-semibold">${stall.expense}</p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handleStatusToggle}
              disabled={updating}
              className={`px-4 py-2 rounded-xl font-medium text-sm transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none ${
                stall.status === "approved" 
                  ? 'bg-yellow-600/20 text-yellow-400 border border-yellow-500/30 hover:bg-yellow-600/30' 
                  : 'bg-green-600/20 text-green-400 border border-green-500/30 hover:bg-green-600/30'
              }`}
            >
              {updating ? (
                <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              ) : (
                stall.status === "approved" ? "Set Pending" : "Approve"
              )}
            </button>
            
            <button
              onClick={handleDelete}
              className="px-4 py-2 bg-red-600/20 text-red-400 border border-red-500/30 rounded-xl hover:bg-red-600/30 hover:border-red-400/50 transition-all duration-200 transform hover:scale-105 font-medium text-sm"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
      
      {/* Notes */}
      {stall.notes && (
        <div className="mt-4 pt-4 border-t border-slate-600/50">
          <span className="text-slate-500 text-sm">Notes:</span>
          <p className="text-slate-300 text-sm mt-1">{stall.notes}</p>
        </div>
      )}
    </div>
  );
}
