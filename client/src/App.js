import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navigation from "./components/Navigation";
import Breadcrumbs from "./components/Breadcrumbs";
import SubNavigation from "./components/SubNavigation";
import Login from "./pages/login.jsx";
import AdminLogin from "./pages/AdminLogin.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import AddMember from "./pages/AddMember.jsx";
import MembersList from "./pages/MemberList.jsx";
import MemberSearch from "./pages/MemberSearch.jsx";
import MemberDashboard from "./pages/MemberDashboard.jsx";
import ClubsList from "./pages/ClubsList";
import ClubCreate from "./pages/ClubCreate";
import ClubDetail from "./pages/ClubDetail";
import ClubEdit from "./pages/ClubEdit";
import ClubDashboard from "./pages/ClubDashboard.jsx";
import ClubAttendance from "./pages/ClubAttendance.jsx";
import EventsList from "./pages/EventsList";
import EventCreate from "./pages/EventCreate";
import EventDetail from "./pages/EventDetail";
import EventEdit from "./pages/EventEdit";
import SlotsList from "./pages/SlotsList";
import SlotCreate from "./pages/SlotCreate";
import SlotDetail from "./pages/SlotDetail";
import Home from "./pages/Home";
import About from "./pages/About";
import Help from "./pages/Help";

function RequireAuth({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
}

// simple admin gate (client-side; server still enforces real perms)
const RequireAdmin = ({ children }) => {
  const role = localStorage.getItem("userRole");
  if (role !== "admin") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center px-6">
        <div className="bg-slate-800/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-700/50 p-8 text-center max-w-md">
          <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Admin Access Required</h2>
          <p className="text-slate-400 mb-6">You need admin privileges to access this area.</p>
          <a 
            href="/admin/login"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white font-semibold rounded-xl hover:from-red-700 hover:to-orange-700 transition-all duration-300"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
            Go to Admin Login
          </a>
        </div>
      </div>
    );
  }
  return children;
};

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Navigation />
        <Breadcrumbs />
        <SubNavigation />
        
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admin" element={<RequireAdmin><AdminDashboard /></RequireAdmin>} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/about" element={<About />} />
            <Route path="/help" element={<Help />} />
            <Route path="/members" element={<MembersList />} />
            <Route path="/members/search" element={<MemberSearch />} />
            <Route path="/members/add" element={<AddMember />} />
            <Route path="/member/dashboard" element={<RequireAuth><MemberDashboard /></RequireAuth>} />
            <Route path="/members/:id/dashboard" element={<MemberDashboard />} />
            <Route path="/clubs" element={<ClubsList />} />
            <Route path="/clubs/new" element={<ClubCreate />} />
            <Route path="/clubs/:id" element={<ClubDetail />} />
            <Route path="/clubs/:id/edit" element={<ClubEdit />} />
            <Route path="/clubs/:id/dashboard" element={<ClubDashboard />} />
            <Route path="/clubs/:id/attendance" element={<ClubAttendance />} />
            <Route path="/events" element={<EventsList />} />
            <Route path="/events/new" element={<EventCreate />} />
            <Route path="/events/:id" element={<EventDetail />} />
            <Route path="/events/:id/edit" element={<EventEdit />} />
            <Route path="/slots" element={<SlotsList />} />
            <Route path="/slots/new" element={<SlotCreate />} />
            <Route path="/slots/:id" element={<SlotDetail />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

// In your server.js file, add this line with your other API routes:
// app.use("/api/settings", require("./routes/settings"));
