import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api";

function HeaderNav() {
  const navigate = useNavigate();
  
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
              to="/member/dashboard" 
              className="group px-4 py-2 bg-slate-800/50 hover:bg-gradient-to-r hover:from-purple-600/20 hover:to-pink-600/20 border border-slate-600/50 hover:border-purple-500/50 rounded-lg text-slate-300 hover:text-white transition-all duration-300 transform hover:scale-105 font-medium"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                My Profile
              </span>
            </Link>
            
            <Link 
              to="/members" 
              className="group px-4 py-2 bg-slate-800/50 hover:bg-gradient-to-r hover:from-blue-600/20 hover:to-cyan-600/20 border border-slate-600/50 hover:border-blue-500/50 rounded-lg text-slate-300 hover:text-white transition-all duration-300 transform hover:scale-105 font-medium"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
                Members
              </span>
            </Link>
            
            <Link 
              to="/clubs" 
              className="group px-4 py-2 bg-slate-800/50 hover:bg-gradient-to-r hover:from-green-600/20 hover:to-emerald-600/20 border border-slate-600/50 hover:border-green-500/50 rounded-lg text-slate-300 hover:text-white transition-all duration-300 transform hover:scale-105 font-medium"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                Clubs
              </span>
            </Link>
            
            <Link 
              to="/events" 
              className="group px-4 py-2 bg-slate-800/50 hover:bg-gradient-to-r hover:from-pink-600/20 hover:to-purple-600/20 border border-slate-600/50 hover:border-pink-500/50 rounded-lg text-slate-300 hover:text-white transition-all duration-300 transform hover:scale-105 font-medium"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Events
              </span>
            </Link>
            
            <Link 
              to="/slots" 
              className="group px-4 py-2 bg-slate-800/50 hover:bg-gradient-to-r hover:from-yellow-600/20 hover:to-orange-600/20 border border-slate-600/50 hover:border-yellow-500/50 rounded-lg text-slate-300 hover:text-white transition-all duration-300 transform hover:scale-105 font-medium"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Slots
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
          <div className="space-y-3">
            {clubs.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-slate-700/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <p className="text-slate-400 text-sm">No clubs available</p>
                <p className="text-slate-500 text-xs mt-1">Contact admin to create clubs</p>
              </div>
            ) : (
              clubs.map(club => (
                <Link 
                  key={club._id}
                  to={`/clubs/${club._id}`}
                  className="block p-4 bg-gradient-to-r from-slate-800/50 to-slate-700/50 hover:from-blue-600/20 hover:to-purple-600/20 border border-slate-600/50 hover:border-blue-500/50 rounded-xl transition-all duration-300 transform hover:scale-105 group"
                  onClick={() => document.body.classList.remove("show-sidebar")}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                      <span className="text-white font-bold text-sm">
                        {club.name?.charAt(0)?.toUpperCase() || 'C'}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-white font-medium group-hover:text-blue-300 transition-colors duration-200 truncate">
                        {club.name}
                      </h4>
                      <p className="text-slate-400 text-xs truncate">
                        {club.description || 'No description'}
                      </p>
                    </div>
                    <svg className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
      
      {/* Overlay */}
      <div 
        className="sidebar-overlay fixed inset-0 bg-black/50 backdrop-blur-sm z-40 opacity-0 pointer-events-none transition-all duration-300"
        onClick={() => document.body.classList.remove("show-sidebar")}
      ></div>
    </>
  );
}

export default function Home() {
  const [settings, setSettings] = useState({ homeDescription:"", weekSummary:"" });
  const [editing, setEditing] = useState(false);
  const [weekEvents, setWeekEvents] = useState([]);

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
          document.body.classList.toggle("show-sidebar");
        }}
        className="fixed top-20 left-6 z-50 p-3 bg-slate-800/90 backdrop-blur-xl border border-slate-600/50 hover:border-blue-500/50 rounded-xl text-slate-300 hover:text-white hover:bg-slate-700/90 transition-all duration-300 transform hover:scale-105 shadow-2xl"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      
      <Sidebar />
      
      {/* Main Content */}
      <div className="relative z-10 px-6 py-8">
        {/* Welcome Section */}
        <div className="max-w-7xl mx-auto">
          <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl mb-8">
            <div className="text-center">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
                Welcome to Club Management
              </h1>
              <p className="text-slate-300 text-lg max-w-2xl mx-auto leading-relaxed">
                Streamline your club operations, manage events, track attendance, and connect with members - all in one powerful platform.
              </p>
              
              {/* Quick Actions */}
              <div className="flex flex-wrap justify-center gap-4 mt-8">
                <Link 
                  to="/events" 
                  className="group px-6 py-3 bg-gradient-to-r from-blue-600/20 to-purple-600/20 hover:from-blue-600/30 hover:to-purple-600/30 border border-blue-500/30 hover:border-blue-400/50 rounded-xl text-blue-300 hover:text-blue-200 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
                >
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Browse Events
                  </span>
                </Link>
                
                <Link 
                  to="/clubs" 
                  className="group px-6 py-3 bg-gradient-to-r from-green-600/20 to-blue-600/20 hover:from-green-600/30 hover:to-blue-600/30 border border-green-500/30 hover:border-green-400/50 rounded-xl text-green-300 hover:text-green-200 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
                >
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    Explore Clubs
                  </span>
                </Link>
                
                <Link 
                  to="/login" 
                  className="group px-6 py-3 bg-gradient-to-r from-purple-600/20 to-pink-600/20 hover:from-purple-600/30 hover:to-pink-600/30 border border-purple-500/30 hover:border-purple-400/50 rounded-xl text-purple-300 hover:text-purple-200 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
                >
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Get Started
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Dynamic Description Section */}
          <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                About Our Platform
              </h2>
              <button
                onClick={() => setEditing(!editing)}
                className="px-4 py-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 hover:from-blue-600/30 hover:to-purple-600/30 border border-blue-500/30 hover:border-blue-400/50 rounded-xl text-blue-300 hover:text-blue-200 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  {editing ? 'Cancel' : 'Edit'}
                </span>
              </button>
            </div>
            
            {editing ? (
              <div className="space-y-4">
                <textarea
                  value={settings.homeDescription}
                  onChange={e => setSettings({...settings, homeDescription: e.target.value})}
                  placeholder="Enter description about your club management system..."
                  rows="6"
                  className="w-full p-4 bg-slate-800/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 backdrop-blur-sm"
                />
                <div className="flex gap-3">
                  <button
                    onClick={save}
                    className="px-6 py-2 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    Save Changes
                  </button>
                  <button
                    onClick={() => setEditing(false)}
                    className="px-6 py-2 bg-slate-600 hover:bg-slate-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="prose prose-slate prose-invert max-w-none">
                <p className="text-slate-300 text-lg leading-relaxed">
                  {settings.homeDescription || "Our Club Management System provides a comprehensive solution for organizing and managing club activities. Track member information, schedule events, manage attendance, and coordinate activities all from one centralized platform. Whether you're running a small community group or a large organization, our tools help streamline operations and improve member engagement."}
                </p>
              </div>
            )}
          </div>

          {/* Week Summary Section */}
          <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-3xl p-8 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold text-white flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                This Week's Events
              </h2>
            </div>

            {/* Events Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {weekEvents.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <div className="w-16 h-16 bg-slate-700/50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-slate-400 text-lg">No events scheduled this week</p>
                  <p className="text-slate-500 text-sm mt-2">Check back later for upcoming events</p>
                </div>
              ) : (
                weekEvents.map(event => (
                  <Link 
                    key={event._id}
                    to={`/events/${event._id}`}
                    className="group p-6 bg-gradient-to-br from-slate-800/50 to-slate-700/50 hover:from-blue-600/20 hover:to-purple-600/20 border border-slate-600/50 hover:border-blue-500/50 rounded-2xl transition-all duration-300 transform hover:scale-105 backdrop-blur-sm"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-white font-bold text-lg group-hover:text-blue-300 transition-colors duration-200 line-clamp-2">
                          {event.title}
                        </h3>
                        <p className="text-slate-400 text-sm mt-1 line-clamp-2">
                          {event.description}
                        </p>
                      </div>
                      <div className="ml-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          event.status === 'active' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                          event.status === 'completed' ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' :
                          event.status === 'cancelled' ? 'bg-red-500/20 text-red-300 border border-red-500/30' :
                          'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
                        }`}>
                          {event.status || 'upcoming'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center text-slate-300 text-sm">
                        <svg className="w-4 h-4 mr-2 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {new Date(event.startsAt).toLocaleDateString('en-US', { 
                          weekday: 'short', 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </div>
                      
                      <div className="flex items-center text-slate-300 text-sm">
                        <svg className="w-4 h-4 mr-2 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {new Date(event.startsAt).toLocaleTimeString('en-US', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </div>
                      
                      {event.location && (
                        <div className="flex items-center text-slate-300 text-sm">
                          <svg className="w-4 h-4 mr-2 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span className="truncate">{event.location}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-slate-600/30">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 text-xs">
                          {event.organizerName || 'Club Event'}
                        </span>
                        <svg className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper function to get week bounds
function getWeekBounds() {
  const now = new Date();
  const start = new Date(now);
  const end = new Date(now);
  
  // Get start of week (Sunday)
  start.setDate(now.getDate() - now.getDay());
  start.setHours(0, 0, 0, 0);
  
  // Get end of week (Saturday)
  end.setDate(start.getDate() + 6);
  end.setHours(23, 59, 59, 999);
  
  return { start, end };
}
