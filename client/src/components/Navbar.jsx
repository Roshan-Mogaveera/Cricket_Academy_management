import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import useAuthStore from '../context/authStore';
import { LogOut, User, Menu, X, Shield, Goal } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAuthPage = location.pathname.startsWith('/login');
  const isDashboardPage = location.pathname.includes('/dashboard');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setMobileMenuOpen(false);
  };

  const dashboardRoute = user ? `/${user.role}-dashboard` : '/';

  if (isDashboardPage) return null;

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled || mobileMenuOpen ? 'glass-nav py-3' : 'bg-transparent py-5'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-gradient-to-br from-indigo-500 to-blue-600 p-2 rounded-xl shadow-[0_0_15px_rgba(79,70,229,0.5)] group-hover:shadow-[0_0_25px_rgba(79,70,229,0.8)] transition-all">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight flex items-center">
              Elite<span className="text-indigo-400">Academy</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {!user ? (
              <>
                <Link to="/" className="text-slate-300 hover:text-white transition font-medium">Home</Link>
                <Link to="/login" className="px-6 py-2.5 rounded-full glass-button-secondary font-medium tracking-wide">
                  Sign In
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <Link to={dashboardRoute} className="px-5 py-2 rounded-full glass-button-secondary flex items-center gap-2">
                  <Goal className="w-4 h-4" />
                  Dashboard
                </Link>
                
                <div className="flex items-center gap-3 pl-4 border-l border-slate-700">
                  <div className="w-9 h-9 rounded-full bg-slate-800 border border-indigo-500 flex items-center justify-center text-indigo-400 font-bold overflow-hidden">
                    {user.role === 'admin' ? <Shield className="w-5 h-5"/> : user.email?.charAt(0).toUpperCase()}
                  </div>
                  <div className="hidden lg:block text-sm">
                    <p className="text-white font-medium capitalize">{user.role}</p>
                    <p className="text-slate-400 text-xs truncate max-w-[120px]">{user.email}</p>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="ml-2 p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-colors"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-slate-300 hover:text-white focus:outline-none p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900 border-b border-slate-800"
          >
            <div className="px-4 pt-2 pb-6 space-y-4 shadow-xl">
              {!user ? (
                <div className="flex flex-col space-y-3 pt-4">
                  <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-slate-300 hover:text-white px-3 py-2 rounded-md font-medium">Home</Link>
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="block text-center glass-button px-4 py-3 rounded-lg font-bold">
                    Sign In to Portal
                  </Link>
                </div>
              ) : (
                <div className="pt-4 pb-2">
                  <div className="flex items-center px-4 mb-4 pb-4 border-b border-slate-700">
                    <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-lg">
                      {user.email?.charAt(0).toUpperCase()}
                    </div>
                    <div className="ml-3">
                      <div className="text-base font-medium text-white capitalize">{user.role}</div>
                      <div className="text-sm font-medium text-slate-400">{user.email}</div>
                    </div>
                  </div>
                  <Link to={dashboardRoute} onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 text-slate-300 hover:text-white hover:bg-white/5 rounded-lg mb-2">
                    Open Dashboard
                  </Link>
                  <button onClick={handleLogout} className="w-full text-left px-4 py-3 text-red-400 hover:bg-red-400/10 rounded-lg flex items-center gap-2">
                    <LogOut className="w-5 h-5"/> Sign out
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
