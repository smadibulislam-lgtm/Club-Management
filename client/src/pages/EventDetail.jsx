import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api";
import { useAuth } from "../auth";
import AttendanceManager from "../components/AttendanceManager";

export default function EventDetail() {
  const { user } = useAuth();
  const { id } = useParams();
  const [data, setData] = useState(null); // { event, attendance }
  const [members, setMembers] = useState([]);
  const [clubId, setClubId] = useState("");
  const [showAttendance, setShowAttendance] = useState(false);

  const load = async () => {
    const res = await api.get(`/api/events/${id}`);
    setData(res.data);
    setClubId(res.data.event.clubId);
  };

  useEffect(() => { load(); }, [id]);

  useEffect(() => {
    if (!clubId) return;
    // load members of that club for quick marking
    api.get(`/api/members?clubId=${clubId}&limit=1000`).then(res => {
      const items = Array.isArray(res.data) ? res.data : res.data.items || [];
      setMembers(items);
    });
  }, [clubId]);

  if (!data) {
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
            <p className="text-white/70 text-center mt-4 font-medium">Loading event details...</p>
          </div>
        </div>
      </div>
    );
  }

  const { event, attendance } = data;
  const presentSet = new Set(attendance.filter(a=>a.present).map(a=>a.memberId?._id));
  const presentCount = attendance.filter(a => a.present).length;
  const totalMembers = members.length;
  const attendanceRate = totalMembers > 0 ? Math.round((presentCount / totalMembers) * 100) : 0;

  const toggle = async (memberId) => {
    try {
      await api.post(`/api/events/${id}/attendance`, { eventId: id, memberId, present: !presentSet.has(memberId) });
      await load();
    } catch (e) {
      alert(e?.response?.data?.message || "Failed to update attendance");
    }
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy: ', err);
    }
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      time: date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      })
    };
  };

  const startDateTime = formatDateTime(event.startsAt);
  const endDateTime = formatDateTime(event.endsAt);

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active': return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'completed': return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'cancelled': return 'bg-red-500/20 text-red-300 border-red-500/30';
      case 'upcoming': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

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
        {/* Header Section */}
        <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl mb-8 animate-fade-in-up">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
                {event.title}
              </h1>
              
              {/* Event ID with Copy Button */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-white/70 text-sm font-medium">Event ID:</span>
                <code className="bg-black/30 text-purple-300 px-3 py-1 rounded-lg text-sm font-mono">
                  {event._id}
                </code>
                <button
                  onClick={() => copyToClipboard(event._id)}
                  className="p-2 rounded-lg bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 hover:text-purple-200 transition-all duration-300 hover:scale-105"
                  title="Copy Event ID"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </button>
              </div>

              {/* Status Badge */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-white/70 text-sm font-medium">Status:</span>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(event.status)}`}>
                  {event.status || 'Unknown'}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              {user?.isAdmin && (
                <>
                  <button
                    onClick={() => setShowAttendance(true)}
                    className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 text-center"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                      </svg>
                      Take Attendance
                    </span>
                  </button>
                  <Link 
                    to={`/events/${event._id}/edit`}
                    className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 text-center"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                      Edit Event
                    </span>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Event Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Date & Time Card */}
          <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl p-6 shadow-2xl animate-fade-in-up delay-100">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Schedule
            </h3>
            
            <div className="space-y-4">
              <div className="p-4 bg-black/20 rounded-xl">
                <div className="text-white/70 text-sm font-medium mb-1">Start Time</div>
                <div className="text-white font-semibold">{startDateTime.date}</div>
                <div className="text-purple-300 font-medium">{startDateTime.time}</div>
              </div>
              
              <div className="p-4 bg-black/20 rounded-xl">
                <div className="text-white/70 text-sm font-medium mb-1">End Time</div>
                <div className="text-white font-semibold">{endDateTime.date}</div>
                <div className="text-pink-300 font-medium">{endDateTime.time}</div>
              </div>
            </div>
          </div>

          {/* Event Info Card */}
          <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl p-6 shadow-2xl animate-fade-in-up delay-200">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Details
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-black/20 rounded-lg">
                <span className="text-white/70 font-medium">Location</span>
                <span className="text-white font-semibold">{event.location || "Not specified"}</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-black/20 rounded-lg">
                <span className="text-white/70 font-medium">Capacity</span>
                <span className="text-white font-semibold">{event.capacity || "Unlimited"}</span>
              </div>
              
              <div className="p-3 bg-black/20 rounded-lg">
                <div className="text-white/70 font-medium mb-2">Sponsors</div>
                <div className="text-white font-semibold">
                  {(event.sponsors && event.sponsors.length > 0) ? 
                    event.sponsors.join(", ") : 
                    "No sponsors listed"
                  }
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Attendance Section */}
        <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl animate-fade-in-up delay-300">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-3">
              <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Attendance Management
            </h2>
            
            {/* Attendance Stats */}
            <div className="flex flex-wrap gap-4">
              <div className="bg-green-500/20 border border-green-500/30 rounded-lg px-4 py-2">
                <div className="text-green-300 text-sm font-medium">Present</div>
                <div className="text-white text-xl font-bold">{presentCount}</div>
              </div>
              <div className="bg-blue-500/20 border border-blue-500/30 rounded-lg px-4 py-2">
                <div className="text-blue-300 text-sm font-medium">Total</div>
                <div className="text-white text-xl font-bold">{totalMembers}</div>
              </div>
              <div className="bg-purple-500/20 border border-purple-500/30 rounded-lg px-4 py-2">
                <div className="text-purple-300 text-sm font-medium">Rate</div>
                <div className="text-white text-xl font-bold">{attendanceRate}%</div>
              </div>
            </div>
          </div>

          {members.length === 0 ? (
            <div className="text-center py-12">
              <svg className="w-16 h-16 text-white/30 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <p className="text-white/60 text-lg">No members found in this club</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <div className="min-w-full">
                {/* Table Header */}
                <div className="grid grid-cols-4 gap-4 p-4 bg-black/30 rounded-t-xl border-b border-white/10">
                  <div className="text-white/80 font-semibold text-sm">Name</div>
                  <div className="text-white/80 font-semibold text-sm">Student ID</div>
                  <div className="text-white/80 font-semibold text-sm">Email</div>
                  <div className="text-white/80 font-semibold text-sm text-center">Attendance</div>
                </div>
                
                {/* Table Body */}
                <div className="bg-black/20 rounded-b-xl">
                  {members.map((member, index) => {
                    const isPresent = presentSet.has(member._id);
                    return (
                      <div 
                        key={member._id} 
                        className={`grid grid-cols-4 gap-4 p-4 hover:bg-white/5 transition-colors duration-200 ${
                          index !== members.length - 1 ? 'border-b border-white/5' : ''
                        }`}
                      >
                        <div className="text-white font-medium truncate">{member.name}</div>
                        <div className="text-white/70 truncate">{member.studentId || "—"}</div>
                        <div className="text-white/70 truncate">{member.email}</div>
                        <div className="flex justify-center">
                          <button
                            onClick={() => toggle(member._id)}
                            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 hover:scale-105 ${
                              isPresent
                                ? 'bg-green-500/20 hover:bg-green-500/30 text-green-300 border border-green-500/30'
                                : 'bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/30'
                            }`}
                          >
                            {isPresent ? '✅ Present' : '❌ Absent'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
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
        
        .delay-200 {
          animation-delay: 0.2s;
        }
        
        .delay-300 {
          animation-delay: 0.3s;
        }
      `}</style>

      {/* Attendance Modal */}
      {showAttendance && (
        <AttendanceManager
          eventId={event._id}
          eventName={event.name}
          onClose={() => setShowAttendance(false)}
        />
      )}
    </div>
  );
}
