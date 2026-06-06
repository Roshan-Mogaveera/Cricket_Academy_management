import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import useAuthStore from '../context/authStore';
import { Shield, LayoutDashboard, Users, Activity, Settings, LogOut, Menu, X, Bell } from 'lucide-react';

const SidebarLink = ({ to, icon: Icon, label, isActive, collapsed }) => (
  <Link to={to} className={`flex items-center gap-3 px-4 py-3 mb-2 rounded-xl transition-all duration-300 ${isActive ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
    <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-indigo-400' : 'text-slate-400'}`} />
    <AnimatePresence>
      {!collapsed && (
        <motion.span initial={{ opacity: 0, width: 0 }} animate={{ opacity: 1, width: 'auto' }} exit={{ opacity: 0, width: 0 }} className="font-medium whitespace-nowrap overflow-hidden">
          {label}
        </motion.span>
      )}
    </AnimatePresence>
  </Link>
);

const DashboardLayout = ({ children, title }) => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const dashboardRoute = `/${user?.role}-dashboard`;

  const getLinks = () => {
    const role = user?.role;
    if (role === 'admin') {
      return [
        { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Overview' },
        { to: '/admin/dashboard#students', icon: Users, label: 'Students' },
        { to: '/admin/dashboard#coaches', icon: Activity, label: 'Coaches' },
      ];
    } else if (role === 'coach') {
      return [
        { to: '/coach/dashboard', icon: LayoutDashboard, label: 'My Batches' },
      ];
    } else {
      return [
        { to: '/student/dashboard', icon: LayoutDashboard, label: 'My Performance' },
      ];
    }
  };

  const links = getLinks();

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)} className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm" />
        )}
      </AnimatePresence>

      {/* Sidebar - Desktop & Mobile */}
      <motion.aside 
        initial={false}
        animate={{ width: collapsed ? 80 : 280, x: mobileOpen ? 0 : (window.innerWidth < 1024 && !mobileOpen ? -300 : 0) }}
        className={`fixed lg:static h-full z-50 flex-shrink-0 border-r border-white/5 bg-slate-900/60 backdrop-blur-xl flex flex-col justify-between transition-all duration-300`}
      >
        <div>
          <div className="h-20 flex items-center justify-between px-6 border-b border-white/5">
            <Link to="/" className="flex items-center gap-3 overflow-hidden">
              <div className="bg-gradient-to-br from-indigo-500 to-blue-600 p-2 rounded-xl flex-shrink-0">
                <Shield className="w-6 h-6 text-white" />
              </div>
              {!collapsed && (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xl font-bold text-white whitespace-nowrap">
                  Elite<span className="text-indigo-400">Academy</span>
                </motion.span>
              )}
            </Link>
            <button className="hidden lg:block text-slate-400 hover:text-white" onClick={() => setCollapsed(!collapsed)}>
              <Menu className="w-5 h-5"/>
            </button>
          </div>
          
          <div className="p-4 mt-4">
            <div className="mb-6 px-2 text-xs font-semibold text-slate-500 uppercase tracking-widest hidden sm:block">
              {!collapsed ? 'Main Menu' : 'Menu'}
            </div>
            {links.map((link) => (
              <SidebarLink key={link.to} to={link.to} icon={link.icon} label={link.label} isActive={location.pathname === link.to.split('#')[0]} collapsed={collapsed} />
            ))}
          </div>
        </div>

        <div className="p-4 border-t border-white/5 bg-slate-900/40">
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 w-full text-slate-400 hover:bg-red-400/10 hover:text-red-400 rounded-xl transition">
            <LogOut className="w-5 h-5 flex-shrink-0" />
            <AnimatePresence>
              {!collapsed && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="font-medium whitespace-nowrap">Sign Out</motion.span>}
            </AnimatePresence>
          </button>
        </div>
      </motion.aside>

      {/* Main Layout Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]" />
        </div>

        {/* Top Header */}
        <header className="h-20 lg:h-24 px-6 sm:px-8 border-b border-white/5 flex items-center justify-between bg-slate-900/50 backdrop-blur-md relative z-10">
          <div className="flex items-center gap-4">
            <button className="lg:hidden text-white" onClick={() => setMobileOpen(true)}>
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold text-white tracking-tight">{title}</h1>
          </div>
          <div className="flex items-center gap-4 sm:gap-6">
            <button className="relative text-slate-400 hover:text-white transition">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-indigo-500 rounded-full border border-slate-900"></span>
            </button>
            <div className="flex items-center gap-3">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-bold text-white capitalize">{user?.role}</p>
                <p className="text-xs text-slate-400 font-medium">{user?.email}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-indigo-500/20 border border-indigo-500/50 flex items-center justify-center text-indigo-400 font-bold shadow-[0_0_10px_rgba(79,70,229,0.2)]">
                {user?.email?.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 relative z-10 custom-scrollbar">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
