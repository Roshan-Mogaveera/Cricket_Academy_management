import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { dashboardService, attendanceService } from '../services';
import useAuthStore from '../context/authStore';
import DashboardLayout from '../components/DashboardLayout';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from 'recharts';
import { Target, Activity, Calendar, Trophy, ChevronRight, Users } from 'lucide-react';

const Modal = ({ title, onClose, children }) => (
  <AnimatePresence>
    <motion.div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="glass-panel modal-glow rounded-[2rem] w-full max-w-lg p-8 relative flex flex-col max-h-[90vh]" initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }} onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6 shrink-0 border-b border-slate-700/50 pb-4">
          <h2 className="text-2xl font-bold text-white tracking-tight">{title}</h2>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition">✕</button>
        </div>
        <div className="overflow-y-auto flex-1 pr-2 custom-scrollbar">
          {children}
        </div>
      </motion.div>
    </motion.div>
  </AnimatePresence>
);

const AttendanceHistoryModal = ({ userId, onClose }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        const res = await attendanceService.getAll({ studentId: userId });
        if (res.data.success) setHistory(res.data.data);
      } catch (err) { setError('Failed to pull timeline.'); }
      finally { setLoading(false); }
    };
    fetchHistory();
  }, [userId]);

  const getStatusColor = (status) => {
    switch(status) {
      case 'present': return 'bg-green-500/20 text-green-400 border-green-500/50 shadow-[0_0_10px_rgba(16,185,129,0.2)]';
      case 'absent': return 'bg-red-500/20 text-red-400 border-red-500/50 shadow-[0_0_10px_rgba(239,68,68,0.2)]';
      case 'leave': return 'bg-amber-500/20 text-amber-400 border-amber-500/50 shadow-[0_0_10px_rgba(245,158,11,0.2)]';
      default: return 'bg-slate-800 text-slate-400 border-slate-700';
    }
  };

  return (
    <Modal title="Historical Tracker" onClose={onClose}>
      {loading ? (
        <div className="py-12 text-center text-slate-500"><div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin mx-auto"/></div>
      ) : error ? (
        <div className="bg-red-500/10 text-red-400 border border-red-500/20 px-4 py-3 rounded-xl text-sm">{error}</div>
      ) : history.length === 0 ? (
        <div className="py-16 text-center text-slate-500"><div className="text-5xl mb-4 opacity-50">⏱️</div><p className="font-semibold tracking-wider">No timeline data available.</p></div>
      ) : (
        <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-700 before:to-transparent">
          {history.map((record) => (
            <div key={record.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              {/* Timeline marker */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-900 bg-slate-800 text-slate-500 group-hover:text-indigo-400 group-hover:border-indigo-500/30 transition duration-300 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 shadow-lg">
                <Calendar className="w-4 h-4"/>
              </div>
              
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-white/5 bg-slate-900/50 backdrop-blur-md hover:bg-slate-800/80 transition duration-300">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-white">
                    {new Date(record.attendanceDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                  <span className={`px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider border ${getStatusColor(record.status)}`}>
                    {record.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
};

const StudentDashboard = () => {
  const { user } = useAuthStore();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await dashboardService.getStudentDashboard();
        if (response.data.success) setDashboardData(response.data.data);
      } catch (error) { console.error('Error fetching dashboard:', error); }
      finally { setLoading(false); }
    };
    fetchDashboardData();
  }, []);

  if (loading) return <DashboardLayout title="My Arena"><div className="flex justify-center items-center h-[60vh] text-slate-500"><div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin"/></div></DashboardLayout>;

  const attendancePercentage = dashboardData?.attendance ? Math.round((dashboardData.attendance.presentDays / dashboardData.attendance.totalClasses) * 100) : 0;
  
  // Prep data for Recharts (Reversing it to show chronological order if performance array exists)
  const chartData = dashboardData?.performance ? [...dashboardData.performance].reverse().map((p, i) => ({
    name: `Match ${i + 1}`,
    runs: p.runs,
    wickets: p.wickets * 10, // scale wickets up for visual comparison on the same chart, or define a secondary axis
    rawWickets: p.wickets
  })) : [];

  return (
    <DashboardLayout title="Player Arena">
      
      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        <motion.div className="glass-card p-6 rounded-2xl flex items-center justify-between relative overflow-hidden border-orange-500/20 group">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Target className="w-6 h-6 text-orange-400" />
              <h3 className="text-sm font-semibold tracking-widest text-slate-400 uppercase">Training Batches</h3>
            </div>
            <p className="text-5xl font-bold text-white mt-2 group-hover:scale-105 transition origin-left">{dashboardData?.assignedBatches?.length || 0}</p>
          </div>
          <div className="absolute right-0 top-0 w-40 h-40 bg-orange-500 rounded-full blur-[80px] opacity-10 group-hover:opacity-20 transition duration-500" />
        </motion.div>

        <motion.div onClick={() => setShowAttendanceModal(true)} className="glass-card p-6 rounded-2xl flex items-center justify-between relative overflow-hidden border-indigo-500/30 cursor-pointer group hover:border-indigo-500/50 shadow-[0_0_15px_rgba(79,70,229,0.1)] hover:shadow-[0_0_25px_rgba(79,70,229,0.3)]">
          <div className="z-10">
            <div className="flex items-center gap-3 mb-2">
              <Activity className="w-6 h-6 text-indigo-400" />
              <h3 className="text-sm font-semibold tracking-widest text-slate-400 uppercase">Status & Attendance</h3>
            </div>
            <div className="flex items-end gap-3 mt-2">
              <p className="text-5xl font-bold text-white group-hover:scale-105 transition origin-left">{attendancePercentage}%</p>
              <span className="text-indigo-400 text-sm font-bold flex items-center mb-1 group-hover:translate-x-1 transition">
                Timeline <ChevronRight className="w-4 h-4"/>
              </span>
            </div>
          </div>
          <div className="absolute right-0 top-0 w-40 h-40 bg-indigo-500 rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition duration-500" />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8 pb-10">
        {/* Recharts Analytics Panel */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2"><Trophy className="text-amber-400 w-5 h-5"/> Match Performance</h2>
          </div>
          <div className="flex-1 bg-transparent">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                  <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '0.75rem', color: '#fff' }} 
                    cursor={{fill: '#1e293b'}} 
                    formatter={(value, name, props) => name.includes('Wickets') ? [props.payload.rawWickets, 'Wickets'] : [value, 'Runs']}
                  />
                  <Legend iconType="circle" wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }} />
                  <Bar dataKey="runs" name="Runs Scored" fill="#4F46E5" radius={[4, 4, 0, 0]} maxBarSize={40} />
                  <Bar dataKey="wickets" name="Wickets Taken" fill="#F59E0B" radius={[4, 4, 0, 0]} maxBarSize={40} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-500">
                <Activity className="w-10 h-10 mb-3 opacity-50"/>
                <p className="font-semibold tracking-wider">Awaiting Match Logs</p>
              </div>
            )}
          </div>
        </div>

        {/* Assigned Batches List */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col h-[400px] overflow-hidden">
          <div className="flex justify-between items-center mb-6 shrink-0">
            <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2"><Users className="text-blue-400 w-5 h-5"/> Academy Squads</h2>
            <span className="bg-blue-500/20 text-blue-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">{dashboardData?.assignedBatches?.length || 0}</span>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-4">
            {dashboardData?.assignedBatches && dashboardData.assignedBatches.length > 0 ? (
              dashboardData.assignedBatches.map((batch) => (
                <div key={batch.id} className="p-5 rounded-xl border border-white/5 bg-slate-900/40 hover:bg-slate-800/80 transition duration-300">
                  <h4 className="font-bold text-white text-lg mb-2">{batch.batchName}</h4>
                  <div className="flex flex-col gap-2">
                    <p className="text-sm text-slate-400 flex items-center gap-2"><Target className="w-4 h-4 text-indigo-400"/> Level: <span className="text-white font-medium">{batch.level}</span></p>
                    <p className="text-sm text-slate-400 flex items-center gap-2"><Calendar className="w-4 h-4 text-green-400"/> Timing: <span className="text-white font-medium">{batch.startTime} - {batch.endTime}</span></p>
                    <p className="text-sm text-slate-400 flex items-center gap-2"><Activity className="w-4 h-4 text-orange-400"/> Training: <span className="text-white font-medium">{batch.daysOfWeek}</span></p>
                  </div>
                </div>
              ))
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 mt-10">
                <Users className="w-10 h-10 mb-3 opacity-50"/>
                <p className="font-semibold tracking-wider">No active squads</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showAttendanceModal && <AttendanceHistoryModal userId={user.userId} onClose={() => setShowAttendanceModal(false)} />}
    </DashboardLayout>
  );
};

export default StudentDashboard;
