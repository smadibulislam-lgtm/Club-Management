import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";

export default function Home() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState({ homeDescription:"", weekSummary:"" });
  const [editing, setEditing] = useState(false);
  const [weekEvents, setWeekEvents] = useState([]);

  const isLoggedIn = !!localStorage.getItem("token");

  // Helper function to handle protected navigation
  function handleProtectedNavigation(e, path) {
    if (!isLoggedIn) {
      e.preventDefault();
      navigate("/login");
    }
  }

  const load = async () => {
    const s = await api.get("/api/settings").then(r=>r.data);
    setSettings(s);
    const { start, end } = getWeekBounds();
    const ev = await api.get(`/api/events?from=${start.toISOString()}&to=${end.toISOString()}&limit=20`);
    setWeekEvents(ev.data.items || []);
  };

  useEffect(()=>{ load(); }, []);

  const save = async () => {
    await api.put("/api/settings", {
      homeDescription: settings.homeDescription,
      weekSummary: settings.weekSummary,
    });
    setEditing(false);
    await load();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>
      
      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-slate-800/20 to-transparent" 
           style={{
             backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)`,
             backgroundSize: '50px 50px'
           }}>
      </div>
      
      <HeaderNav />
      
      {/* Hamburger Menu Button */}
      <button 
        onClick={() => {
          console.log("Sidebar button clicked");
          document.body.classList.toggle("show-sidebar");
          console.log("Body classes:", document.body.className);
        }} 
        className="fixed left-4 top-20 z-50 p-3 bg-slate-800/90 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 border border-slate-600/50 group"
      >
        <div className="w-6 h-5 flex flex-col justify-between">
          <span className="block h-0.5 bg-slate-300 group-hover:bg-blue-400 transition-colors duration-200"></span>
          <span className="block h-0.5 bg-slate-300 group-hover:bg-blue-400 transition-colors duration-200"></span>
          <span className="block h-0.5 bg-slate-300 group-hover:bg-blue-400 transition-colors duration-200"></span>
        </div>
      </button>
      
      <Sidebar />

      {/* Hero Section */}
      <div className="container mx-auto px-6 pt-20 pb-12 relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent mb-6 animate-pulse">
            Club Management System
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Streamline your club operations with our comprehensive management platform
          </p>
        </div>

        {/* Main Content Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-800/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-700/50 p-8 md:p-12 relative overflow-hidden">
            {/* Card Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-cyan-500/5 rounded-3xl"></div>
            <div className="relative z-10">
            {!editing ? (
              <div className="space-y-8">
                {/* Description Section */}
                <div className="prose prose-lg max-w-none">
                  <div className="bg-gradient-to-r from-slate-700/50 to-blue-900/30 rounded-2xl p-6 border-l-4 border-blue-400 backdrop-blur-sm">
                    <p className="text-slate-200 leading-relaxed whitespace-pre-wrap text-lg">
                      {settings.homeDescription || "Welcome to our Club Management System"}
                    </p>
                  </div>
                </div>

                {/* Week Summary */}
                {settings.weekSummary && (
                  <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl p-6 border-l-4 border-purple-400 backdrop-blur-sm">
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3 flex items-center">
                      <span className="mr-3">📅</span>
                      This Week's Highlights
                    </h3>
                    <p className="text-slate-200 text-lg leading-relaxed">{settings.weekSummary}</p>
                  </div>
                )}

                {/* Edit Button */}
                <div className="flex justify-center">
                  <button 
                    onClick={() => setEditing(true)}
                    className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
                  >
                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <span className="relative flex items-center">
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Edit Description
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-6 text-center">Edit Page Content</h3>
                
                {/* Description Editor */}
                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-slate-300">Main Description</label>
                  <textarea 
                    rows={6} 
                    value={settings.homeDescription} 
                    onChange={(e) => setSettings({...settings, homeDescription: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200 resize-none text-white placeholder-slate-400 backdrop-blur-sm"
                    placeholder="Enter the main description for your club management system..."
                  />
                </div>

                {/* Week Summary Editor */}
                <div className="space-y-3">
                  <label className="block text-sm font-semibold text-slate-300">Week Summary (Optional)</label>
                  <input 
                    type="text"
                    value={settings.weekSummary || ""} 
                    onChange={(e) => setSettings({...settings, weekSummary: e.target.value})}
                    placeholder="What's happening this week?"
                    className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors duration-200 text-white placeholder-slate-400 backdrop-blur-sm"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 justify-center pt-4">
                  <button 
                    onClick={save}
                    className="group relative inline-flex items-center px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Save Changes
                  </button>
                  
                  <button 
                    onClick={() => setEditing(false)}
                    className="group relative inline-flex items-center px-8 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Events Section */}
        <div className="max-w-4xl mx-auto mt-12">
          <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 backdrop-blur-sm bg-opacity-95">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent flex items-center">
                <span className="mr-3">🎉</span>
                This Week's Events
              </h2>
              <Link 
                to="/events" 
                onClick={(e) => handleProtectedNavigation(e, '/events')}
                className="text-blue-400 hover:text-purple-400 font-semibold transition-colors duration-200 flex items-center group"
              >
                View All
                <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            
            {weekEvents.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-blue-400/30">
                  <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-slate-300 text-lg">No events scheduled for this week</p>
                <p className="text-slate-400 text-sm mt-2">Check back later for upcoming events</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {weekEvents.map((event, index) => (
                  <div 
                    key={event._id}
                    className="group bg-gradient-to-r from-slate-700/50 to-slate-600/30 rounded-2xl p-6 border border-slate-600/50 hover:border-blue-400/50 hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] backdrop-blur-sm"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-200">
                          {event.title}
                        </h3>
                        <div className="flex items-center mt-2 text-slate-300">
                          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="text-sm">{new Date(event.startsAt).toLocaleString()}</span>
                        </div>
                      </div>
                      
                      <Link 
                        to={`/events/${event._id}`}
                        className="group-hover:scale-110 transition-transform duration-200"
                      >
                        <button className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center">
                          <span className="mr-2">View</span>
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}

function HeaderNav() {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("token");
  
  // Helper function to handle protected navigation
  const handleProtectedNavigation = (e, path) => {
    if (!isLoggedIn) {
      e.preventDefault();
      navigate("/login");
    }
  };
  
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId');
    navigate('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white shadow-2xl border-b border-slate-700/50 sticky top-0 z-30 backdrop-blur-sm">
      <div className="px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Left Section */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => document.body.classList.toggle("show-sidebar")}
              className="group p-3 bg-slate-800/50 hover:bg-slate-700/70 border border-slate-600/50 hover:border-blue-500/50 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <svg className="w-5 h-5 text-slate-300 group-hover:text-blue-400 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Club Management System
                </h1>
                <p className="text-slate-400 text-xs">Manage your clubs and events</p>
              </div>
            </div>
          </div>
          
          {/* Right Section */}
          <div className="flex items-center gap-2">
            <Link 
              to="/dashboard" 
              onClick={(e) => handleProtectedNavigation(e, '/dashboard')}
              className="group px-4 py-2 bg-slate-800/50 hover:bg-gradient-to-r hover:from-blue-600/20 hover:to-purple-600/20 border border-slate-600/50 hover:border-blue-500/50 rounded-lg text-slate-300 hover:text-white transition-all duration-300 transform hover:scale-105 font-medium"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                Dashboard
              </span>
            </Link>
            
            <Link 
              to="/events" 
              onClick={(e) => handleProtectedNavigation(e, '/events')}
              className="group px-4 py-2 bg-slate-800/50 hover:bg-gradient-to-r hover:from-blue-600/20 hover:to-purple-600/20 border border-slate-600/50 hover:border-blue-500/50 rounded-lg text-slate-300 hover:text-white transition-all duration-300 transform hover:scale-105 font-medium"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Events
              </span>
            </Link>
            
            <Link 
              to="/about" 
              className="group px-4 py-2 bg-slate-800/50 hover:bg-gradient-to-r hover:from-blue-600/20 hover:to-purple-600/20 border border-slate-600/50 hover:border-blue-500/50 rounded-lg text-slate-300 hover:text-white transition-all duration-300 transform hover:scale-105 font-medium"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                About
              </span>
            </Link>
            
            <Link 
              to="/help" 
              className="group px-4 py-2 bg-slate-800/50 hover:bg-gradient-to-r hover:from-blue-600/20 hover:to-purple-600/20 border border-slate-600/50 hover:border-blue-500/50 rounded-lg text-slate-300 hover:text-white transition-all duration-300 transform hover:scale-105 font-medium"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Help
              </span>
            </Link>
            
            <div className="w-px h-8 bg-slate-600/50 mx-2"></div>
            
            <Link 
              to="/login" 
              className="group px-4 py-2 bg-slate-800/50 hover:bg-gradient-to-r hover:from-green-600/20 hover:to-blue-600/20 border border-slate-600/50 hover:border-green-500/50 rounded-lg text-slate-300 hover:text-green-300 transition-all duration-300 transform hover:scale-105 font-medium"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Login
              </span>
            </Link>
            
            <Link 
              to="/admin/login" 
              className="group px-4 py-2 bg-gradient-to-r from-red-800/50 to-orange-800/50 hover:from-red-600/50 hover:to-orange-600/50 border border-red-700/50 hover:border-red-500/70 rounded-lg text-red-300 hover:text-red-200 transition-all duration-300 transform hover:scale-105 font-medium"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Admin
              </span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

function Sidebar() {
  const [clubs, setClubs] = useState([]);
  useEffect(()=>{ api.get("/api/clubs").then(r=>setClubs(r.data.items || r.data)); }, []);
  
  return (
    <>
      <div className="sidebar fixed top-0 left-0 h-screen w-80 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white transform -translate-x-full transition-transform duration-300 ease-in-out z-50 shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-slate-700/50 bg-gradient-to-r from-blue-600/20 to-purple-600/20">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Clubs
              </h3>
              <p className="text-slate-400 text-sm mt-1">Choose your club</p>
            </div>
            <button 
              onClick={() => document.body.classList.remove("show-sidebar")}
              className="p-2 rounded-xl bg-slate-700/50 hover:bg-slate-600/50 transition-colors duration-200 group"
            >
              <svg className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        
        {/* Clubs List */}
        <div className="p-4 overflow-y-auto h-full pb-20">
          {clubs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 bg-slate-700/50 rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <p className="text-slate-400">No clubs available</p>
              <p className="text-slate-500 text-sm mt-1">Contact admin to add clubs</p>
            </div>
          ) : (
            <div className="space-y-2">
              {clubs.map((club, index) => (
                <Link 
                  key={club._id}
                  to={`/clubs/${club._id}/dashboard`}
                  onClick={() => document.body.classList.remove("show-sidebar")}
                  className="group block p-4 rounded-xl bg-slate-800/50 hover:bg-gradient-to-r hover:from-blue-600/20 hover:to-purple-600/20 border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-200">
                      <span className="text-white font-bold text-sm">
                        {club.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-white group-hover:text-blue-300 transition-colors duration-200 truncate">
                        {club.name}
                      </h4>
                      <p className="text-slate-400 text-sm truncate">
                        {club.shortCode || 'Club Dashboard'}
                      </p>
                    </div>
                    <svg className="w-5 h-5 text-slate-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Add Club Button for Admins */}
        <div className="absolute bottom-4 left-4 right-4">
          <Link 
            to="/clubs/new"
            onClick={() => document.body.classList.remove("show-sidebar")}
            className="block w-full p-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-center rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <span className="mr-2">+</span>
            Add New Club
          </Link>
        </div>
      </div>
      
      {/* Backdrop */}
      <div 
        className="sidebar-backdrop fixed inset-0 bg-black/50 backdrop-blur-sm z-40 opacity-0 invisible transition-all duration-300"
        onClick={() => document.body.classList.remove("show-sidebar")}
      />
      
      {/* Enhanced Styles */}
      <style>{`
        body.show-sidebar .sidebar { 
          transform: translateX(0) !important; 
        }
        
        body.show-sidebar .sidebar-backdrop {
          opacity: 1 !important;
          visibility: visible !important;
        }
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        .sidebar .space-y-2 > * {
          animation: slideInLeft 0.3s ease-out forwards;
          opacity: 0;
        }
        
        body.show-sidebar .sidebar .space-y-2 > * {
          opacity: 1;
        }
      `}</style>
    </>
  );
}

function getWeekBounds() {
  const now = new Date();
  const day = now.getDay(); // 0 Sun..6 Sat
  const diffToMon = (day + 6) % 7; // days since Monday
  const start = new Date(now); start.setHours(0,0,0,0); start.setDate(now.getDate() - diffToMon);
  const end = new Date(start); end.setDate(start.getDate() + 7); end.setHours(23,59,59,999);
  return { start, end };
}