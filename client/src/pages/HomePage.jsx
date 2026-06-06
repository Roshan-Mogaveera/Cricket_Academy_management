import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, Shield, Activity, Users, Star, Trophy, Target, UserPlus, LayoutDashboard, History, Smartphone } from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, desc, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden group"
  >
    <div className="absolute top-0 right-0 p-32 bg-indigo-500/10 rounded-full blur-[80px] -mr-16 -mt-16 transition duration-500 group-hover:bg-indigo-500/20" />
    <div className="w-14 h-14 bg-indigo-500/20 rounded-xl flex items-center justify-center mb-6 text-indigo-400 border border-indigo-500/30 group-hover:border-indigo-400/50 transition">
      <Icon className="w-8 h-8" />
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-slate-400 leading-relaxed text-sm md:text-base">{desc}</p>
  </motion.div>
);

const RoleCard = ({ title, icon: Icon, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    whileHover={{ y: -5 }}
    className="glass-card rounded-2xl p-8 flex flex-col items-center text-center border-t-4"
    style={{ borderColor: color }}
  >
    <div className="w-20 h-20 rounded-full flex items-center justify-center mb-6 shadow-2xl" style={{ backgroundColor: `${color}20`, color: color, border: `1px solid ${color}40` }}>
      <Icon className="w-10 h-10" />
    </div>
    <h3 className="text-2xl font-bold text-white mb-4">{title} Portal</h3>
    <p className="text-slate-400 mb-8 text-sm">Secure access for {title.toLowerCase()}s to manage schedules, track performance, and view analytics.</p>
    <Link to={`/login/${title.toLowerCase()}`} className="w-full">
      <button className="w-full py-3 px-6 rounded-xl font-bold text-white shadow-lg flex items-center justify-center gap-2 transition hover:opacity-90" style={{ backgroundColor: color }}>
        Select Role <ChevronRight className="w-5 h-5"/>
      </button>
    </Link>
  </motion.div>
);

const HomePage = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Gradients & Effects */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-600/20 rounded-full blur-[100px]" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            <span className="text-indigo-300 text-sm font-semibold tracking-wide uppercase">Next Generation Sports Tech</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-slate-400 tracking-tight leading-normal pb-2 mb-8"
          >
            Cricket Academy <br className="hidden md:block"/> Management
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-2xl text-lg md:text-xl text-slate-400 mb-10 leading-relaxed"
          >
            A powerful, data-driven platform designed exclusively for top-tier cricket academies. Manage batches, track attendance, and analyze performance in real-time.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Link to="/login" className="glass-button px-8 py-4 rounded-xl text-lg w-full sm:w-auto text-center flex justify-center items-center gap-2 tracking-wide block">
              Enter Academy <ChevronRight className="w-5 h-5"/>
            </Link>
          </motion.div>
        </div>

      </section>

      {/* Access Portals */}
      <section className="py-24 relative z-10 border-t border-white/5 bg-slate-900/50 backdrop-blur-3xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Secure Portals</h2>
            <p className="text-slate-400">Targeted functionality mapped to every role inside your academy.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <RoleCard title="Admin" icon={Shield} color="#4F46E5" delay={0.1} />
            <RoleCard title="Coach" icon={Activity} color="#10B981" delay={0.2} />
            <RoleCard title="Student" icon={Users} color="#F59E0B" delay={0.3} />
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section className="py-32 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Features</h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Discover the core tools designed to help you manage your academy effortlessly.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard 
              icon={Target}
              title="Batch Assignment"
              desc="Group students efficiently. Map coaches to specific squads and easily adjust training schedules."
              delay={0.1}
            />
            <FeatureCard 
              icon={Activity}
              title="Real-Time Attendance"
              desc="Coaches can mark daily attendance directly from the pitch using our mobile-optimized glass UI."
              delay={0.2}
            />
            <FeatureCard 
              icon={Trophy}
              title="Performance Metrics"
              desc="Record match runs, wickets, and fitness stats. Render detailed charts for player growth."
              delay={0.3}
            />
            <FeatureCard 
              icon={Star}
              title="Role-Based Security"
              desc="Strict RBAC ensuring complete data privacy. Students only see their own metrics."
              delay={0.4}
            />
            <FeatureCard 
              icon={UserPlus}
              title="Seamless Onboarding"
              desc="Administrators can easily enroll new athletes and register professional coaches in seconds."
              delay={0.5}
            />
            <FeatureCard 
              icon={LayoutDashboard}
              title="Custom Portals"
              desc="Distinct, dedicated dashboards utilizing a sleek dark theme tailored exactly to each role."
              delay={0.6}
            />
            <FeatureCard 
              icon={History}
              title="Attendance Timelines"
              desc="Athletes can independently visualize their daily track record via an elegant chronological tracker."
              delay={0.7}
            />
            <FeatureCard 
              icon={Smartphone}
              title="Pitch-Side Access"
              desc="Perfectly responsive design allowing coaches to record data directly from their mobile devices."
              delay={0.8}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-slate-950/80 backdrop-blur-md pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-indigo-500" />
            <span className="text-xl font-bold text-white tracking-tight">
              Elite<span className="text-indigo-400">Academy</span>
            </span>
          </div>
          <p className="text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Elite Academy Management. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
