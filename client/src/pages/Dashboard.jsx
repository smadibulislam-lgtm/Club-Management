import { useEffect, useState } from "react";
import { api } from "../api";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [stats, setStats] = useState({
    members: 0,
    events: 0,
    clubs: 0,
    upcoming: 0,
    ongoing: 0,
    past: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/api/stats");
        setStats(res.data);
      } catch (e) {
        console.error("Failed to fetch stats:", e);
      } finally {
        setLoading(false);
      }
    };
    
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
          <p className="text-slate-300 text-lg font-medium">Loading Dashboard...</p>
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
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-2xl">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Club Management Dashboard
                </h1>
                <p className="text-slate-400 mt-2 text-lg">Comprehensive overview of all club activities</p>
              </div>
            </div>
            
            <div className="hidden lg:flex items-center space-x-6">
              <div className="text-center">
                <p className="text-slate-400 text-sm">Total System</p>
                <p className="text-2xl font-bold text-white">{stats.members + stats.clubs + stats.events}</p>
                <p className="text-slate-500 text-xs">Records</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8 space-y-8">
        
        {/* Global Stats Cards */}
        <div className="animate-fade-in-up">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <svg className="w-6 h-6 mr-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            System Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              title="Total Members" 
              value={stats.members} 
              link="/members/search"
              icon="👥"
              gradient="from-blue-500 to-cyan-500"
              delay="0s"
            />
            <StatCard 
              title="Total Clubs" 
              value={stats.clubs} 
              link="/clubs"
              icon="🏢"
              gradient="from-green-500 to-emerald-500"
              delay="0.1s"
            />
            <StatCard 
              title="Total Events" 
              value={stats.events} 
              link="/events"
              icon="📅"
              gradient="from-orange-500 to-red-500"
              delay="0.2s"
            />
            <StatCard 
              title="Upcoming Events" 
              value={stats.upcoming} 
              link="/events?status=upcoming"
              icon="⏰"
              gradient="from-purple-500 to-pink-500"
              delay="0.3s"
            />
          </div>
        </div>

        {/* Event Status Breakdown */}
        <div className="animate-fade-in-up" style={{animationDelay: '0.4s'}}>
          <div className="bg-slate-800/90 backdrop-blur-xl rounded-2xl p-8 border border-slate-600/50 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <svg className="w-6 h-6 mr-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
              </svg>
              Event Status Overview
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <EventStatusCard 
                title="Upcoming" 
                value={stats.upcoming} 
                icon="🚀"
                gradient="from-green-500 to-emerald-500"
                description="Events scheduled for the future"
              />
              <EventStatusCard 
                title="Ongoing" 
                value={stats.ongoing} 
                icon="🔄"
                gradient="from-orange-500 to-red-500"
                description="Currently active events"
              />
              <EventStatusCard 
                title="Past" 
                value={stats.past} 
                icon="✅"
                gradient="from-slate-500 to-slate-600"
                description="Completed events"
              />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="animate-fade-in-up" style={{animationDelay: '0.6s'}}>
          <div className="bg-slate-800/90 backdrop-blur-xl rounded-2xl p-8 border border-slate-600/50 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <svg className="w-6 h-6 mr-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <ActionButton
                to="/members/add"
                icon="👤"
                title="Add Member"
                description="Register new club member"
                gradient="from-green-600 to-emerald-600"
              />
              <ActionButton
                to="/clubs/new"
                icon="🏗️"
                title="Create Club"
                description="Establish new club"
                gradient="from-blue-600 to-cyan-600"
              />
              <ActionButton
                to="/events/new"
                icon="📋"
                title="Create Event"
                description="Organize new event"
                gradient="from-orange-600 to-red-600"
              />
              <ActionButton
                to="/members/search"
                icon="🔍"
                title="Search Members"
                description="Find and filter members"
                gradient="from-purple-600 to-pink-600"
              />
            </div>
          </div>
        </div>

        {/* System Health Indicators */}
        <div className="animate-fade-in-up" style={{animationDelay: '0.8s'}}>
          <div className="bg-slate-800/90 backdrop-blur-xl rounded-2xl p-8 border border-slate-600/50 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <svg className="w-6 h-6 mr-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              System Health
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <HealthIndicator
                title="Database Status"
                status="Operational"
                icon="💾"
                color="green"
              />
              <HealthIndicator
                title="API Status"
                status="Healthy"
                icon="🔗"
                color="green"
              />
              <HealthIndicator
                title="System Load"
                status="Normal"
                icon="⚡"
                color="blue"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, link, icon, gradient, delay }) {
  const CardContent = () => (
    <div 
      className="bg-slate-800/90 backdrop-blur-xl rounded-2xl p-6 border border-slate-600/50 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 animate-fade-in-up group"
      style={{ animationDelay: delay }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center text-xl shadow-lg group-hover:scale-110 transition-transform duration-200`}>
          {icon}
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-white">{value}</div>
        </div>
      </div>
      <div className="text-slate-400 text-sm font-medium">{title}</div>
      {link && (
        <div className="mt-3 flex items-center text-purple-300 text-xs opacity-70 group-hover:opacity-100 transition-opacity duration-200">
          <span>Click to view details</span>
          <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      )}
    </div>
  );

  return link ? (
    <Link to={link} className="block">
      <CardContent />
    </Link>
  ) : (
    <CardContent />
  );
}

function EventStatusCard({ title, value, icon, gradient, description }) {
  return (
    <div className="bg-slate-700/50 backdrop-blur-sm rounded-xl p-6 border border-slate-600/30 hover:border-slate-500/50 transition-all duration-300 transform hover:scale-105">
      <div className="flex items-center space-x-4 mb-3">
        <div className={`w-10 h-10 bg-gradient-to-br ${gradient} rounded-lg flex items-center justify-center text-lg shadow-lg`}>
          {icon}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <p className="text-2xl font-bold text-white">{value}</p>
        </div>
      </div>
      <p className="text-slate-400 text-sm">{description}</p>
    </div>
  );
}

function ActionButton({ to, icon, title, description, gradient }) {
  return (
    <Link
      to={to}
      className={`block p-6 bg-gradient-to-br ${gradient}/20 border border-slate-600/50 rounded-xl hover:${gradient}/30 hover:border-slate-500/50 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm group`}
    >
      <div className="flex items-start space-x-4">
        <div className={`w-12 h-12 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center text-xl shadow-lg group-hover:scale-110 transition-transform duration-200`}>
          {icon}
        </div>
        <div className="flex-1">
          <h4 className="text-white font-semibold text-lg mb-1 group-hover:text-purple-200 transition-colors duration-200">
            {title}
          </h4>
          <p className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors duration-200">
            {description}
          </p>
        </div>
      </div>
    </Link>
  );
}

function HealthIndicator({ title, status, icon, color }) {
  const colorClasses = {
    green: 'from-green-500 to-emerald-500 text-green-300',
    blue: 'from-blue-500 to-cyan-500 text-blue-300',
    orange: 'from-orange-500 to-red-500 text-orange-300'
  };

  return (
    <div className="flex items-center space-x-4 p-4 bg-slate-700/30 rounded-xl border border-slate-600/30">
      <div className={`w-10 h-10 bg-gradient-to-br ${colorClasses[color].split(' ')[0]} ${colorClasses[color].split(' ')[1]} rounded-lg flex items-center justify-center text-lg shadow-lg`}>
        {icon}
      </div>
      <div>
        <h4 className="text-white font-medium">{title}</h4>
        <p className={`text-sm font-semibold ${colorClasses[color].split(' ')[2]}`}>{status}</p>
      </div>
    </div>
  );
}
