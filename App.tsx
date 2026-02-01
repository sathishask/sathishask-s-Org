
import React from 'react';
import * as ReactRouterDOM from 'react-router-dom';
import { StoreProvider, useStore } from './store';

const { HashRouter, Routes, Route, Navigate, Link, useLocation } = ReactRouterDOM;

// Pages
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import StudentDashboard from './pages/StudentDashboard';
import HomeworkManager from './pages/HomeworkManager';
import StudentManager from './pages/StudentManager';
import AttendancePage from './pages/AttendancePage';
import ChatPage from './pages/ChatPage';

const NavItem: React.FC<{ to: string; icon: string; label: string; mobileOnly?: boolean }> = ({ to, icon, label, mobileOnly = false }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link 
      to={to} 
      className={`flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-4 px-1 py-1 md:px-5 md:py-3.5 rounded-[24px] transition-all duration-300 ${
        isActive 
          ? 'text-indigo-600 md:bg-white md:shadow-md md:text-indigo-900 scale-110 md:scale-100' 
          : 'text-gray-400 md:text-indigo-200 hover:text-indigo-600 md:hover:bg-indigo-800/50'
      } ${mobileOnly ? 'md:hidden' : ''}`}
    >
      <div className={`text-xl md:text-lg ${isActive ? 'md:scale-110' : ''}`}>
        <i className={`fas ${icon}`}></i>
      </div>
      <span className="text-[9px] md:text-sm font-black tracking-tight">{label}</span>
    </Link>
  );
};

const AppContent: React.FC = () => {
  const { currentUser, logout } = useStore();

  if (!currentUser) {
    return <LoginPage />;
  }

  const isAdmin = currentUser.type === 'admin';

  return (
    <div className="min-h-screen bg-[#FDFEFF] flex flex-col md:flex-row">
      {/* Desktop Sidebar (Left) */}
      <nav className="hidden md:flex bg-indigo-950 text-white w-72 p-10 flex-col shrink-0 sticky top-0 h-screen">
        <div className="flex items-center gap-4 mb-14">
          <div className="w-12 h-12 bg-white text-indigo-950 rounded-[18px] flex items-center justify-center shadow-xl text-xl rotate-3">
            <i className="fas fa-heart text-rose-500"></i>
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter leading-none uppercase">Nermarai</h1>
            <p className="text-[10px] text-indigo-400 font-bold tracking-[0.2em] uppercase mt-1">Tuition Hub</p>
          </div>
        </div>
        
        <div className="flex-grow space-y-2">
          {isAdmin ? (
            <>
              <NavItem to="/" icon="fa-house" label="Success Hub" />
              <NavItem to="/students" icon="fa-users-line" label="Our Students" />
              <NavItem to="/homework" icon="fa-sparkles" label="Journeys" />
              <NavItem to="/attendance" icon="fa-calendar-check" label="Daily Log" />
              <NavItem to="/chat" icon="fa-comment-heart" label="Safe Space" />
            </>
          ) : (
            <>
              <NavItem to="/" icon="fa-house-user" label="My Space" />
              <NavItem to="/chat" icon="fa-comments" label="Ask Mentor" />
            </>
          )}
        </div>

        <div className="mt-auto pt-8 border-t border-indigo-900/50">
          <div className="flex items-center gap-3 mb-6 bg-indigo-900/30 p-4 rounded-[24px]">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500 flex items-center justify-center font-black text-lg">
              {currentUser.name?.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-bold truncate">{currentUser.name}</p>
              <p className="text-[10px] text-indigo-400 font-medium uppercase tracking-wider">{currentUser.type}</p>
            </div>
          </div>
          <button 
            onClick={logout}
            className="w-full bg-white/5 hover:bg-red-500/10 text-gray-400 hover:text-red-400 py-3 rounded-[20px] font-black transition-all text-xs border border-white/5 flex items-center justify-center gap-2"
          >
            <i className="fas fa-power-off"></i>
            Take a Break
          </button>
        </div>
      </nav>

      {/* Mobile Header (Top) */}
      <div className="md:hidden flex items-center justify-between px-7 py-6 bg-white border-b border-gray-50 sticky top-0 z-40 backdrop-blur-md bg-white/80">
        <div className="flex items-center gap-2.5 font-black text-indigo-950 text-lg tracking-tight uppercase">
           <div className="w-8 h-8 bg-indigo-600 text-white rounded-xl flex items-center justify-center text-sm shadow-indigo-100 shadow-lg">
             <i className="fas fa-heart text-[10px]"></i>
           </div>
           Nermarai
        </div>
        <div className="flex items-center gap-4">
           <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-xs">
              {currentUser.name?.charAt(0)}
           </div>
           <button onClick={logout} className="text-gray-300 hover:text-red-500 transition-colors">
             <i className="fas fa-sign-out-alt"></i>
           </button>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-grow p-6 md:p-14 pb-36 md:pb-14 overflow-x-hidden">
        <div className="max-w-7xl mx-auto">
          <Routes>
            {isAdmin ? (
              <>
                <Route path="/" element={<AdminDashboard />} />
                <Route path="/students" element={<StudentManager />} />
                <Route path="/homework" element={<HomeworkManager />} />
                <Route path="/attendance" element={<AttendancePage />} />
                <Route path="/chat" element={<ChatPage />} />
                <Route path="*" element={<Navigate to="/" />} />
              </>
            ) : (
              <>
                <Route path="/" element={<StudentDashboard />} />
                <Route path="/chat" element={<ChatPage />} />
                <Route path="*" element={<Navigate to="/" />} />
              </>
            )}
          </Routes>
        </div>
      </main>

      {/* Mobile Bottom Navigation Bar - Glass Floating Dock */}
      <div className="md:hidden fixed bottom-8 left-6 right-6 z-50">
        <div className="bg-white/95 backdrop-blur-2xl border border-white/40 rounded-[40px] shadow-[0_30px_70px_rgba(0,0,0,0.15)] px-3 py-3.5 flex justify-around items-center ring-1 ring-black/5">
          {isAdmin ? (
            <>
              <NavItem to="/" icon="fa-house" label="Home" />
              <NavItem to="/students" icon="fa-users" label="Students" />
              <NavItem to="/homework" icon="fa-sparkles" label="Journey" />
              <NavItem to="/attendance" icon="fa-check" label="Log" />
              <NavItem to="/chat" icon="fa-comment-heart" label="Help" />
            </>
          ) : (
            <>
              <NavItem to="/" icon="fa-house-user" label="My Space" />
              <div className="flex flex-col items-center gap-1 text-gray-200 px-3 py-1 opacity-40">
                 <i className="fas fa-certificate text-xl"></i>
                 <span className="text-[9px] font-black uppercase">Badges</span>
              </div>
              <NavItem to="/chat" icon="fa-comments" label="Mentor" />
              <div className="flex flex-col items-center gap-1 text-gray-200 px-3 py-1 opacity-40">
                 <i className="fas fa-bell text-xl"></i>
                 <span className="text-[9px] font-black uppercase">Alerts</span>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <StoreProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </StoreProvider>
  );
};

export default App;
