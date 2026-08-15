import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { 
  Sparkles, User, Building2, LogOut, Bell, FileText, 
  Briefcase, Compass, CheckCircle2, ChevronDown, Menu, X, BarChart3
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [showNotifications, setShowNotifications] = useState<boolean>(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    if (user) {
      fetchNotifications();
    }
  }, [user]);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications');
      if (res.data.success) {
        setNotifications(res.data.notifications);
        setUnreadCount(res.data.unreadCount);
      }
    } catch (e) {
      console.warn('Could not fetch notifications');
    }
  };

  const markAllRead = async () => {
    try {
      await api.patch('/notifications/read-all');
      setUnreadCount(0);
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    } catch (e) {}
  };

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-cyan-500 to-emerald-400 p-0.5 shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight text-white flex items-center gap-1">
                SkillGap <span className="gradient-text">AI</span>
              </span>
              <span className="text-[10px] text-slate-400 -mt-1 font-medium">Smart Match Platform</span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-6">
            {!user ? (
              <>
                <Link to="/about" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">About</Link>
                <Link to="/how-it-works" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">How It Works</Link>
                <Link to="/features" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Features</Link>
                <Link to="/faq" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">FAQ</Link>
                
                <div className="h-4 w-px bg-slate-800" />

                <Link 
                  to="/role-selection" 
                  className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg shadow-md shadow-indigo-600/30 transition-all"
                >
                  Get Started / Login
                </Link>
              </>
            ) : user.role === 'CANDIDATE' ? (
              <>
                <Link to="/candidate/dashboard" className="text-sm font-medium text-slate-300 hover:text-white flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4 text-indigo-400" /> Dashboard
                </Link>
                <Link to="/candidate/resume-scanner" className="text-sm font-medium text-slate-300 hover:text-white flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-cyan-400" /> AI Resume Scanner
                </Link>
                <Link to="/candidate/skill-gap" className="text-sm font-medium text-slate-300 hover:text-white flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-emerald-400" /> Skill Gaps
                </Link>
                <Link to="/candidate/jobs" className="text-sm font-medium text-slate-300 hover:text-white flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-violet-400" /> Smart Jobs
                </Link>
                <Link to="/candidate/applications" className="text-sm font-medium text-slate-300 hover:text-white flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400" /> Track Applications
                </Link>
                <Link to="/candidate/ai-assistant" className="text-sm font-medium text-slate-300 hover:text-white flex items-center gap-1.5 bg-indigo-950/60 border border-indigo-500/30 px-3 py-1.5 rounded-lg text-indigo-300">
                  <Sparkles className="w-4 h-4 text-indigo-400" /> Career AI
                </Link>
              </>
            ) : (
              <>
                <Link to="/company/dashboard" className="text-sm font-medium text-slate-300 hover:text-white flex items-center gap-1.5">
                  <BarChart3 className="w-4 h-4 text-indigo-400" /> Dashboard
                </Link>
                <Link to="/company/post-job" className="text-sm font-medium text-slate-300 hover:text-white flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-cyan-400" /> Post Job
                </Link>
                <Link to="/company/applicants" className="text-sm font-medium text-slate-300 hover:text-white flex items-center gap-1.5">
                  <User className="w-4 h-4 text-emerald-400" /> Applicants Kanban
                </Link>
                <Link to="/company/candidate-search" className="text-sm font-medium text-slate-300 hover:text-white flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-violet-400" /> AI Candidate Matcher
                </Link>
              </>
            )}

            {/* Notifications & Profile Menu */}
            {user && (
              <div className="flex items-center gap-4 border-l border-slate-800 pl-6">
                
                {/* Notifications Bell */}
                <div className="relative">
                  <button 
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 relative transition-colors"
                  >
                    <Bell className="w-5 h-5" />
                    {unreadCount > 0 && (
                      <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                    )}
                  </button>

                  {/* Dropdown Popover */}
                  {showNotifications && (
                    <div className="absolute right-0 mt-2 w-80 glass-panel rounded-xl shadow-2xl border border-slate-800 p-4 z-50">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                        <span className="text-sm font-semibold text-white">Notifications ({unreadCount})</span>
                        <button onClick={markAllRead} className="text-xs text-indigo-400 hover:underline">Mark all read</button>
                      </div>
                      <div className="mt-2 max-h-64 overflow-y-auto custom-scrollbar space-y-2">
                        {notifications.length === 0 ? (
                          <p className="text-xs text-slate-400 text-center py-4">No notifications yet</p>
                        ) : (
                          notifications.map((n) => (
                            <div key={n.id} className={`p-2.5 rounded-lg text-xs border ${n.isRead ? 'bg-slate-900/40 border-slate-800 text-slate-400' : 'bg-indigo-950/40 border-indigo-500/30 text-slate-200 font-medium'}`}>
                              <p className="font-semibold text-indigo-300">{n.title}</p>
                              <p className="mt-0.5 text-slate-300">{n.message}</p>
                              <span className="text-[10px] text-slate-500 block mt-1">{new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* User Pill */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white text-sm">
                    {user.candidate?.fullName?.[0] || user.company?.companyName?.[0] || 'U'}
                  </div>
                  <div className="hidden lg:flex flex-col">
                    <span className="text-xs font-semibold text-white">
                      {user.candidate?.fullName || user.company?.companyName}
                    </span>
                    <span className="text-[10px] text-slate-400">{user.role}</span>
                  </div>
                  <button 
                    onClick={logout} 
                    title="Logout"
                    className="p-2 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-lg transition-colors ml-1"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>

              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-b border-slate-800 px-4 py-4 space-y-3">
          {!user ? (
            <>
              <Link to="/about" className="block text-sm text-slate-300">About</Link>
              <Link to="/how-it-works" className="block text-sm text-slate-300">How It Works</Link>
              <Link to="/features" className="block text-sm text-slate-300">Features</Link>
              <Link to="/role-selection" className="block w-full text-center py-2 bg-indigo-600 text-white rounded-lg font-semibold text-sm">Get Started / Login</Link>
            </>
          ) : user.role === 'CANDIDATE' ? (
            <>
              <Link to="/candidate/dashboard" className="block text-sm text-slate-300 py-1">Candidate Dashboard</Link>
              <Link to="/candidate/resume-scanner" className="block text-sm text-slate-300 py-1">AI Resume Scanner</Link>
              <Link to="/candidate/my-skills" className="block text-sm text-slate-300 py-1">My Skills</Link>
              <Link to="/candidate/skill-gap" className="block text-sm text-slate-300 py-1">Skill Gap Analysis</Link>
              <Link to="/candidate/jobs" className="block text-sm text-slate-300 py-1">Smart Jobs</Link>
              <Link to="/candidate/applications" className="block text-sm text-slate-300 py-1">Application Tracker</Link>
              <Link to="/candidate/roadmap" className="block text-sm text-slate-300 py-1">30-Day Career Roadmap</Link>
              <Link to="/candidate/ai-assistant" className="block text-sm text-indigo-300 py-1 font-semibold">Career AI Chatbot</Link>
              <button onClick={logout} className="block w-full text-left text-sm text-rose-400 py-1">Logout</button>
            </>
          ) : (
            <>
              <Link to="/company/dashboard" className="block text-sm text-slate-300 py-1">Company Dashboard</Link>
              <Link to="/company/post-job" className="block text-sm text-slate-300 py-1">Post Job</Link>
              <Link to="/company/applicants" className="block text-sm text-slate-300 py-1">Applicants Kanban</Link>
              <Link to="/company/candidate-search" className="block text-sm text-slate-300 py-1">AI Candidate Search</Link>
              <button onClick={logout} className="block w-full text-left text-sm text-rose-400 py-1">Logout</button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};
