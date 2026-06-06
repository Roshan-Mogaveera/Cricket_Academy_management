import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { authService } from '../services';
import useAuthStore from '../context/authStore';
import { Mail, Lock, Shield, Eye, EyeOff, Activity, Users, ArrowRight } from 'lucide-react';

const LoginPage = () => {
  const { role: urlRole } = useParams();
  const navigate = useNavigate();
  const { login } = useAuthStore();
  
  const [role, setRole] = useState(urlRole || 'student');
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (urlRole && ['admin', 'coach', 'student'].includes(urlRole)) {
      setRole(urlRole);
    }
  }, [urlRole]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authService.login({ email: formData.email, password: formData.password });
      console.log('Login response:', response.data);
      
      if (response.data.success) {
        const responseData = response.data.data;
        const token = responseData.token;
        const userData = {
          userId: responseData.userId,
          firstName: responseData.firstName,
          lastName: responseData.lastName,
          email: responseData.email,
          role: responseData.role,
          phone: responseData.phone,
        };

        console.log('User data:', userData);
        console.log('Token:', token);

        login(userData, token);
        
        // Navigate based on the user's actual role from the database
        const dashRole = userData.role;
        if (dashRole === 'admin') navigate('/admin/dashboard');
        else if (dashRole === 'coach') navigate('/coach/dashboard');
        else if (dashRole === 'student') navigate('/student/dashboard');
        else navigate('/');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const getRoleTheme = (tempRole) => {
    switch (tempRole) {
      case 'admin': return { icon: Shield, color: 'text-indigo-400', bg: 'bg-indigo-500', glow: 'shadow-[0_0_15px_rgba(79,70,229,0.5)]' };
      case 'coach': return { icon: Activity, color: 'text-green-400', bg: 'bg-green-500', glow: 'shadow-[0_0_15px_rgba(16,185,129,0.5)]' };
      case 'student': return { icon: Users, color: 'text-amber-400', bg: 'bg-amber-500', glow: 'shadow-[0_0_15px_rgba(245,158,11,0.5)]' };
      default: return { icon: Users, color: 'text-blue-400', bg: 'bg-blue-500', glow: 'shadow-[0_0_15px_rgba(59,130,246,0.5)]' };
    }
  };

  const RoleIcon = getRoleTheme(role).icon;

  return (
    <div className="min-h-screen flex bg-slate-950 overflow-hidden">
      
      {/* Left Design Panel (Hidden on Mobile) */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 lg:pt-28 text-white border-r border-white/5 bg-slate-900/50 backdrop-blur-xl"
      >
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-600/30 rounded-full blur-[100px] -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -ml-32 -mb-32" />
        </div>
        
        <div className="relative z-10 space-y-8 mt-20">
          <h1 className="text-5xl font-extrabold leading-tight">
            Accelerate <br/> Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-400">Performance.</span>
          </h1>
          <p className="text-slate-400 text-lg max-w-md leading-relaxed">
            The ultimate ecosystem for managing training batches, tracking progress, and delivering world-class sports analytics to every player.
          </p>
        </div>
        
        <div className="relative z-10 flex gap-4 mt-auto">
          {['admin', 'coach', 'student'].map((r) => {
            const RIcon = getRoleTheme(r).icon;
            return (
              <div key={r} onClick={() => setRole(r)} className={`cursor-pointer transition px-4 py-3 rounded-xl border flex items-center gap-3 backdrop-blur-md ${role === r ? 'bg-white/10 border-white/20 shadow-lg' : 'bg-transparent border-transparent opacity-50 hover:opacity-100 hover:bg-white/5'}`}>
                <div className={`p-2 rounded-lg bg-slate-800 ${getRoleTheme(r).color}`}>
                  <RIcon className="w-5 h-5"/>
                </div>
                <span className="font-semibold capitalize text-sm">{r}</span>
              </div>
            )
          })}
        </div>
      </motion.div>

      {/* Right Login Panel */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:pt-28 relative"
      >
        <div className="absolute inset-0 z-0 lg:hidden">
          <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-indigo-600/30 rounded-full blur-[100px]" />
        </div>
        
        <motion.div 
          className="glass-panel w-full max-w-md p-8 sm:p-10 rounded-[2rem] relative z-10"
          layout
        >
          <div className="text-center mb-8">
            <div className={`inline-flex p-4 rounded-[1.5rem] bg-slate-900 shadow-inner border border-slate-700/50 mb-6 ${getRoleTheme(role).glow}`}>
              <RoleIcon className={`w-8 h-8 ${getRoleTheme(role).color}`} />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
            <p className="text-slate-400 uppercase tracking-widest text-xs font-semibold">Sign in to your <span className={getRoleTheme(role).color}>{role}</span> portal</p>
          </div>

          {/* Role Tabs for Mobile */}
          <div className="lg:hidden flex bg-slate-900/50 p-1 rounded-xl mb-8 border border-slate-700/50 backdrop-blur-md">
            {['admin', 'coach', 'student'].map((r) => (
              <button
                key={r} onClick={() => setRole(r)}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg capitalize transition ${role === r ? 'bg-slate-700 text-white shadow-md' : 'text-slate-400 hover:text-white'}`}
              >
                {r}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl text-sm mb-6 flex items-center"
              >
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
              <input
                type="email"
                required
                className="glass-input pl-12"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                className="glass-input pl-12 pr-12"
                placeholder="Password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-white focus:outline-none transition"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3.5 rounded-xl text-white font-bold tracking-wide flex justify-center items-center gap-2 transition duration-300 ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:-translate-y-0.5'} shadow-lg`}
              style={{
                background: `linear-gradient(to right, ${role === 'admin' ? '#4F46E5, #3B82F6' : role === 'coach' ? '#10B981, #059669' : '#F59E0B, #D97706'})`
              }}
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Sign In Securely <ArrowRight className="w-5 h-5"/></>
              )}
            </button>
          </form>
          
          <div className="mt-8 text-center">
            <p className="text-slate-500 text-sm">Use demo account: {role}@academy.com / password</p>
          </div>
        </motion.div>
      </motion.div>

    </div>
  );
};

export default LoginPage;
