import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api";

export default function ClubAttendance() {
  const { id } = useParams(); // clubId
  const [club, setClub] = useState(null);
  const [members, setMembers] = useState([]);
  const [events, setEvents] = useState([]);
  const [attendanceData, setAttendanceData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      // Load club details
      const clubRes = await api.get(`/api/clubs/${id}`);
      setClub(clubRes.data.club);

      // Load club members
      const membersRes = await api.get(`/api/members?clubId=${id}&limit=100`);
      const clubMembers = membersRes.data.items || [];
      setMembers(clubMembers);

      // Load club events
      const eventsRes = await api.get(`/api/events?clubId=${id}&limit=50`);
      const clubEvents = eventsRes.data.items || [];
      setEvents(clubEvents);

      // Load attendance data for all members
      const attendancePromises = clubMembers.map(member =>
        api.get(`/api/members/${member._id}/attendance?clubId=${id}`)
          .then(res => ({
            member,
            attendance: res.data
          }))
          .catch(err => ({
            member,
            attendance: { totalEvents: 0, attended: 0, rate: 0, rows: [] }
          }))
      );

      const attendanceResults = await Promise.all(attendancePromises);
      setAttendanceData(attendanceResults);
      setLoading(false);
    } catch (error) {
      console.error("Error loading attendance data:", error);
      setLoading(false);
    }
  };

  const calculateAverageAttendance = () => {
    if (attendanceData.length === 0) return 0;
    const totalRate = attendanceData.reduce((sum, data) => sum + data.attendance.rate, 0);
    return Math.round(totalRate / attendanceData.length);
  };

  const getRateColor = (rate) => {
    if (rate >= 80) return 'bg-green-500/20 text-green-300 border-green-500/30';
    if (rate >= 60) return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
    if (rate >= 40) return 'bg-orange-500/20 text-orange-300 border-orange-500/30';
    return 'bg-red-500/20 text-red-300 border-red-500/30';
  };

  const getRankBadge = (index) => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return `#${index + 1}`;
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
            <p className="text-white/70 text-center mt-4 font-medium">Loading attendance data...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!club) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center">
        <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl text-center">
          <div className="w-16 h-16 bg-red-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <p className="text-white text-lg">Club not found</p>
        </div>
      </div>
    );
  }

  const sortedAttendanceData = attendanceData.sort((a, b) => b.attendance.rate - a.attendance.rate);
  const averageAttendance = calculateAverageAttendance();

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
        {/* Header */}
        <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl mb-8 animate-fade-in-up">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-center gap-4">
              <Link 
                to={`/clubs/${id}/dashboard`}
                className="p-3 bg-white/10 hover:bg-white/20 rounded-xl transition-all duration-300 hover:scale-105"
              >
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </Link>
              
              <div>
                <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl">
                    <svg className="w-8 h-8 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  Attendance Overview
                </h1>
                <p className="text-white/60 text-lg">{club.name}</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap gap-3">
              <Link to={`/events/new?clubId=${id}`}>
                <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  New Event
                </button>
              </Link>
              
              <Link to={`/members/add?clubId=${id}`}>
                <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Add Member
                </button>
              </Link>
              
              <button 
                onClick={() => window.print()}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-semibold rounded-xl transition-all duration-300 hover:scale-105 flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Print Report
              </button>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <SummaryCard 
            title="Total Members" 
            value={members.length}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            }
            color="from-blue-500 to-cyan-500"
            delay="delay-100"
          />
          <SummaryCard 
            title="Total Events" 
            value={events.length}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            }
            color="from-purple-500 to-pink-500"
            delay="delay-200"
          />
          <SummaryCard 
            title="Average Attendance" 
            value={`${averageAttendance}%`}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            }
            color="from-green-500 to-emerald-500"
            delay="delay-300"
          />
          <SummaryCard 
            title="Active Members" 
            value={attendanceData.filter(a => a.attendance.rate > 50).length}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            }
            color="from-orange-500 to-red-500"
            delay="delay-400"
          />
        </div>

        {/* Attendance Table */}
        <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl shadow-2xl mb-8 animate-fade-in-up delay-500">
          <div className="p-6 border-b border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
                Member Attendance Records
              </h2>
              <span className="text-white/60 text-sm">
                Sorted by attendance rate (highest first)
              </span>
            </div>
          </div>

          {attendanceData.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-gray-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 6h6m-6 4h6" />
                </svg>
              </div>
              <p className="text-white/60 text-lg">No attendance data available</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <div className="min-w-full">
                {/* Table Header */}
                <div className="grid grid-cols-8 gap-4 p-4 bg-black/30 border-b border-white/10 text-white/80 font-semibold text-sm">
                  <div>Rank</div>
                  <div>Member Name</div>
                  <div>Email</div>
                  <div>Student ID</div>
                  <div>Department</div>
                  <div>Events Attended</div>
                  <div>Attendance Rate</div>
                  <div>Actions</div>
                </div>
                
                {/* Table Body */}
                <div className="bg-black/20">
                  {sortedAttendanceData.map((data, index) => {
                    const { member, attendance } = data;
                    const rateColorClass = getRateColor(attendance.rate);
                    
                    return (
                      <div 
                        key={member._id} 
                        className={`grid grid-cols-8 gap-4 p-4 hover:bg-white/5 transition-colors duration-200 ${
                          index !== sortedAttendanceData.length - 1 ? 'border-b border-white/5' : ''
                        }`}
                      >
                        <div className="text-white font-medium flex items-center">
                          <span className={`text-lg ${index < 3 ? 'text-yellow-400' : 'text-white/70'}`}>
                            {getRankBadge(index)}
                          </span>
                        </div>
                        
                        <div className="text-white font-medium truncate">{member.name}</div>
                        
                        <div className="text-white/70 truncate">{member.email}</div>
                        
                        <div className="text-white/70">{member.studentId || "—"}</div>
                        
                        <div className="text-white/70 truncate">
                          {member.departmentId?.name || "N/A"}
                        </div>
                        
                        <div className="text-white/70">
                          {attendance.attended} / {attendance.totalEvents}
                        </div>
                        
                        <div>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${rateColorClass}`}>
                            {attendance.rate}%
                          </span>
                        </div>
                        
                        <div>
                          <Link to={`/members/${member._id}/dashboard?clubId=${id}`}>
                            <button className="px-3 py-1 bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 hover:text-purple-200 border border-purple-500/30 rounded-lg text-xs font-semibold transition-all duration-300 hover:scale-105">
                              View Details
                            </button>
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Recent Events */}
        <div className="backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl p-6 shadow-2xl animate-fade-in-up delay-600">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Recent Events
          </h3>
          
          {events.length === 0 ? (
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-gray-500/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-white/60">No events found for this club.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {events.slice(0, 5).map((event, index) => (
                <div 
                  key={event._id} 
                  className="bg-black/20 border border-white/10 rounded-xl p-4 hover:bg-black/30 transition-all duration-300 hover:scale-[1.02]"
                  style={{ animationDelay: `${600 + index * 100}ms` }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <h4 className="text-white font-semibold mb-1">{event.title}</h4>
                      <p className="text-white/60 text-sm flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {new Date(event.startsAt).toLocaleString()}
                      </p>
                    </div>
                    <Link to={`/events/${event._id}`}>
                      <button className="px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30 text-purple-300 border border-purple-500/30 rounded-lg text-sm font-semibold transition-all duration-300 hover:scale-105">
                        View Event
                      </button>
                    </Link>
                  </div>
                </div>
              ))}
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
        
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }
        .delay-600 { animation-delay: 0.6s; }
      `}</style>
    </div>
  );
}

function SummaryCard({ title, value, icon, color, delay }) {
  return (
    <div className={`backdrop-blur-sm bg-white/10 border border-white/20 rounded-2xl p-6 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 animate-fade-in-up ${delay}`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 bg-gradient-to-r ${color} rounded-xl bg-opacity-20`}>
          {icon}
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-white">{value}</div>
        </div>
      </div>
      <div className="text-white/70 font-medium">{title}</div>
    </div>
  );
}
