import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api";

export default function ClubDashboard() {
  const { id } = useParams(); // clubId
  const [club, setClub] = useState(null);
  const [s, setS] = useState(null);
  const [members, setMembers] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [clubRes, statsRes, membersRes] = await Promise.all([
          api.get(`/api/clubs/${id}`),
          api.get(`/api/stats/club/${id}`),
          api.get(`/api/members?clubId=${id}&limit=50`)
        ]);
        
        setClub(clubRes.data.club);
        setS(statsRes.data);
        setMembers(membersRes.data.items || []);
      } catch (error) {
        console.error('Error fetching club data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
          <p className="text-slate-300 text-lg font-medium">Loading Club Dashboard...</p>
        </div>
      </div>
    );
  }

  if (!club || !s) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 bg-slate-700/50 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 15.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h3 className="text-2xl font-semibold text-slate-300 mb-2">Club Not Found</h3>
          <p className="text-slate-500">The requested club dashboard could not be loaded.</p>
        </div>
      </div>
    );
  }

  const getClubIcon = (clubName) => {
    const name = clubName?.toLowerCase() || '';
    if (name.includes('business')) return '💼';
    if (name.includes('chess')) return '♟️';
    if (name.includes('computer') || name.includes('tech')) return '💻';
    if (name.includes('cultural')) return '🎭';
    if (name.includes('sports')) return '⚽';
    if (name.includes('debate')) return '🗣️';
    if (name.includes('music')) return '🎵';
    if (name.includes('art')) return '🎨';
    return '🏛️';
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
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-2xl text-2xl">
                {getClubIcon(club.name)}
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  {club.name}
                </h1>
                <p className="text-slate-400 mt-2 text-lg">Club Management Dashboard</p>
                {club.shortCode && (
                  <span className="inline-block mt-2 px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm border border-purple-500/30">
                    {club.shortCode}
                  </span>
                )}
              </div>
            </div>
            
            <div className="hidden lg:flex items-center space-x-4">
              <div className="text-right">
                <p className="text-slate-300 font-semibold">Total Members</p>
                <p className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                  {s.members || 0}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="relative z-10 bg-slate-800/80 backdrop-blur-xl border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex space-x-1">
            <button 
              onClick={() => setActiveTab("overview")}
              className={`px-6 py-4 font-semibold transition-all duration-300 relative ${
                activeTab === "overview" 
                  ? "text-purple-300 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border-b-2 border-purple-400" 
                  : "text-slate-400 hover:text-slate-300 hover:bg-slate-700/50"
              } rounded-t-xl`}
            >
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <span>Overview</span>
              </div>
            </button>
            <button 
              onClick={() => setActiveTab("members")}
              className={`px-6 py-4 font-semibold transition-all duration-300 relative ${
                activeTab === "members" 
                  ? "text-purple-300 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border-b-2 border-purple-400" 
                  : "text-slate-400 hover:text-slate-300 hover:bg-slate-700/50"
              } rounded-t-xl`}
            >
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span>Members</span>
                <span className="ml-2 px-2 py-1 bg-purple-500/30 text-purple-200 rounded-full text-xs">
                  {members.length}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
        {activeTab === "overview" && (
          <div className="space-y-8 animate-fade-in-up">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              <StatsCard 
                title="Total Members" 
                value={s.members || 0} 
                icon="👥" 
                gradient="from-blue-500 to-cyan-500"
                delay="0s"
              />
              <StatsCard 
                title="Total Events" 
                value={s.events || 0} 
                icon="📅" 
                gradient="from-green-500 to-emerald-500"
                delay="0.1s"
              />
              <StatsCard 
                title="Upcoming Events" 
                value={s.upcoming || 0} 
                icon="⏰" 
                gradient="from-orange-500 to-red-500"
                delay="0.2s"
              />
              <StatsCard 
                title="Ongoing Events" 
                value={s.ongoing || 0} 
                icon="🔄" 
                gradient="from-purple-500 to-pink-500"
                delay="0.3s"
              />
              <StatsCard 
                title="Past Events" 
                value={s.past || 0} 
                icon="✅" 
                gradient="from-indigo-500 to-blue-500"
                delay="0.4s"
              />
            </div>

            {/* Quick Actions */}
            <div className="bg-slate-800/90 backdrop-blur-xl rounded-2xl p-8 border border-slate-600/50 shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                <svg className="w-6 h-6 mr-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Quick Actions
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <ActionButton
                  to={`/clubs/${id}`}
                  icon="🏢"
                  title="Club Details"
                  description="View complete club information"
                  gradient="from-blue-600 to-cyan-600"
                />
                <ActionButton
                  to="/members/search"
                  icon="🔍"
                  title="Search Members"
                  description="Find and filter club members"
                  gradient="from-purple-600 to-pink-600"
                />
                <ActionButton
                  to="/events"
                  icon="📊"
                  title="Events"
                  description="Manage club events and activities"
                  gradient="from-green-600 to-emerald-600"
                />
                <ActionButton
                  to={`/clubs/${id}/attendance`}
                  icon="📈"
                  title="Attendance Overview"
                  description="Track member participation"
                  gradient="from-orange-600 to-red-600"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "members" && (
          <div className="space-y-6 animate-fade-in-up">
            {/* Members Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold text-white">Club Members</h3>
                <p className="text-slate-400 mt-1">Manage and view all club members</p>
              </div>
              <Link 
                to="/members/add"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Add New Member
              </Link>
            </div>
            
            {/* Members List */}
            {members.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 bg-slate-700/50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-slate-300 mb-2">No members found</h3>
                <p className="text-slate-500 mb-6">This club doesn't have any members yet.</p>
                <Link 
                  to="/members/add"
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Add First Member
                </Link>
              </div>
            ) : (
              <div className="grid gap-4">
                {members.map((member, index) => (
                  <MemberCard key={member._id} member={member} clubId={id} index={index} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function StatsCard({ title, value, icon, gradient, delay }) {
  return (
    <div 
      className="bg-slate-800/90 backdrop-blur-xl rounded-2xl p-6 border border-slate-600/50 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 animate-fade-in-up"
      style={{ animationDelay: delay }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center text-xl shadow-lg`}>
          {icon}
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-white">{value}</div>
        </div>
      </div>
      <div className="text-slate-400 text-sm font-medium">{title}</div>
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

function MemberCard({ member, clubId, index }) {
  const getInitials = (name) => {
    return name
      ?.split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'MB';
  };

  const getAvatarColor = (name) => {
    const colors = [
      'from-blue-500 to-cyan-500',
      'from-green-500 to-emerald-500',
      'from-purple-500 to-pink-500',
      'from-orange-500 to-red-500',
      'from-yellow-500 to-orange-500',
      'from-indigo-500 to-blue-500',
    ];
    const index = name ? name.charCodeAt(0) % colors.length : 0;
    return colors[index];
  };

  return (
    <div 
      className="bg-slate-800/90 backdrop-blur-xl rounded-2xl p-6 border border-slate-600/50 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 animate-fade-in-up"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className={`w-14 h-14 bg-gradient-to-br ${getAvatarColor(member.name)} rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
            {getInitials(member.name)}
          </div>
          <div className="flex-1">
            <h4 className="text-lg font-semibold text-white mb-1">{member.name}</h4>
            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-sm">
                <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
                <span className="text-slate-300">{member.email}</span>
              </div>
              {member.studentId && (
                <div className="flex items-center space-x-2 text-sm">
                  <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V4a2 2 0 012-2h2a2 2 0 012 2v2m-4 0a2 2 0 012-2h2a2 2 0 012 2v2m-4 0v4m-2-4a2 2 0 100 4m-2-4h4" />
                  </svg>
                  <span className="text-slate-300">ID: {member.studentId}</span>
                </div>
              )}
              {member.departmentId?.name && (
                <div className="flex items-center space-x-2 text-sm">
                  <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span className="text-slate-300">{member.departmentId.name}</span>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <Link 
          to={`/members/${member._id}/dashboard?clubId=${clubId}`}
          className="flex items-center px-4 py-2 bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-purple-300 border border-purple-500/30 rounded-xl hover:from-purple-600/30 hover:to-pink-600/30 hover:border-purple-400/50 transition-all duration-200 backdrop-blur-sm group"
        >
          <svg className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <span className="text-sm font-medium">View Attendance</span>
        </Link>
      </div>
    </div>
  );
}
