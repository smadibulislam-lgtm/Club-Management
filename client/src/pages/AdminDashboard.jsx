import { useEffect, useState } from "react";
import { api } from "../api";
import { Link, useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [s, setS] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/api/stats")
      .then(res => {
        setS(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Stats error:", err);
        alert("Failed to load stats");
        setLoading(false);
      });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userId");
    localStorage.removeItem("email");
    navigate("/admin/login", { replace: true });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 border-4 border-red-500/30 border-t-red-500 rounded-full animate-spin"></div>
          <p className="text-slate-300 text-lg font-medium">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-yellow-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
        <div className="absolute bottom-1/4 right-1/3 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{animationDelay: '6s'}}></div>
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
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                  Admin Dashboard
                </h1>
                <p className="text-slate-400 text-sm">Club Management System</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <p className="text-slate-300 text-sm font-medium">
                  {localStorage.getItem("email") || "Administrator"}
                </p>
                <p className="text-slate-500 text-xs">Admin Portal</p>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center px-4 py-2 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-xl hover:from-red-700 hover:to-orange-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-slate-800/90 to-slate-700/90 backdrop-blur-xl rounded-3xl p-6 border border-slate-600/50 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white mb-2">
                  Welcome back, Administrator! 👋
                </h2>
                <p className="text-slate-300">
                  Manage your club ecosystem with powerful admin tools
                </p>
              </div>
              <div className="hidden md:block">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl flex items-center justify-center">
                  <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <StatCard 
            title="Total Clubs" 
            value={s?.clubs || 0} 
            icon="🏢"
            gradient="from-blue-500 to-cyan-500"
            delay="0s"
          />
          <StatCard 
            title="Total Members" 
            value={s?.members || 0} 
            icon="👥"
            gradient="from-green-500 to-emerald-500"
            delay="0.1s"
          />
          <StatCard 
            title="Total Events" 
            value={s?.events || 0} 
            icon="📅"
            gradient="from-purple-500 to-pink-500"
            delay="0.2s"
          />
          <StatCard 
            title="Upcoming Events" 
            value={s?.upcoming || 0} 
            icon="🚀"
            gradient="from-orange-500 to-red-500"
            delay="0.3s"
          />
          <StatCard 
            title="Ongoing Events" 
            value={s?.ongoing || 0} 
            icon="⚡"
            gradient="from-yellow-500 to-orange-500"
            delay="0.4s"
          />
          <StatCard 
            title="Past Events" 
            value={s?.past || 0} 
            icon="📊"
            gradient="from-indigo-500 to-blue-500"
            delay="0.5s"
          />
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
            <svg className="w-6 h-6 mr-3 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Quick Actions
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ActionCard
              to="/clubs"
              title="Manage Clubs"
              description="Create, edit, and manage club information"
              icon="🏢"
              gradient="from-blue-600 to-blue-800"
            />
            <ActionCard
              to="/events"
              title="View Events"
              description="Browse and manage all club events"
              icon="📅"
              gradient="from-green-600 to-green-800"
            />
            <ActionCard
              to="/members/search"
              title="Search Members"
              description="Find and manage club members"
              icon="🔍"
              gradient="from-purple-600 to-purple-800"
            />
          </div>
        </div>

        {/* System Status */}
        <div className="bg-slate-800/90 backdrop-blur-xl rounded-3xl p-6 border border-slate-600/50 shadow-2xl">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <svg className="w-5 h-5 mr-3 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            System Status
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatusItem status="online" label="Database Connection" />
            <StatusItem status="online" label="API Services" />
            <StatusItem status="online" label="Authentication" />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, gradient, delay }) {
  return (
    <div 
      className="bg-slate-800/90 backdrop-blur-xl rounded-2xl p-6 border border-slate-600/50 shadow-2xl transform hover:scale-105 transition-all duration-300 animate-fade-in-up"
      style={{ animationDelay: delay }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center text-2xl shadow-lg`}>
          {icon}
        </div>
        <div className="text-right">
          <p className="text-slate-400 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
        </div>
      </div>
      <div className={`h-1 bg-gradient-to-r ${gradient} rounded-full opacity-60`}></div>
    </div>
  );
}

function ActionCard({ to, title, description, icon, gradient }) {
  return (
    <Link 
      to={to}
      className="group block bg-slate-800/90 backdrop-blur-xl rounded-2xl p-6 border border-slate-600/50 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 hover:border-slate-500/50"
    >
      <div className="flex items-start space-x-4">
        <div className={`w-14 h-14 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
          {icon}
        </div>
        <div className="flex-1">
          <h4 className="text-lg font-semibold text-white group-hover:text-orange-300 transition-colors duration-200">
            {title}
          </h4>
          <p className="text-slate-400 text-sm mt-1 group-hover:text-slate-300 transition-colors duration-200">
            {description}
          </p>
          <div className="flex items-center mt-3 text-orange-400 group-hover:text-orange-300">
            <span className="text-sm font-medium">Get Started</span>
            <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
}

function StatusItem({ status, label }) {
  const isOnline = status === "online";
  
  return (
    <div className="flex items-center space-x-3">
      <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-green-400' : 'bg-red-400'} ${isOnline ? 'animate-pulse' : ''}`}></div>
      <span className="text-slate-300 text-sm">{label}</span>
      <span className={`text-xs px-2 py-1 rounded-full ${isOnline ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
        {isOnline ? 'Online' : 'Offline'}
      </span>
    </div>
  );
}
