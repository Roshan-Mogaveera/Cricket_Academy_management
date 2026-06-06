import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { dashboardService, studentService, coachService, batchService } from '../services';
import DashboardLayout from '../components/DashboardLayout';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { Plus, Users, ShieldCheck, Activity, Search, Trash2, Edit2, Link as LinkIcon } from 'lucide-react';

// ── Generic Reusable Glass Modal ──────────────────────────────────────────────
const Modal = ({ title, onClose, children }) => (
  <AnimatePresence>
    <motion.div
      className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="glass-panel modal-glow rounded-[2rem] w-full max-w-lg p-8 relative flex flex-col max-h-[90vh]"
        initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-8 shrink-0">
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

const Field = ({ label, name, type = 'text', required, children }) => (
  <div className="mb-5">
    <label className="block text-sm font-semibold text-slate-300 mb-2 uppercase tracking-wider">{label} {required && <span className="text-red-400">*</span>}</label>
    {children || <input type={type} name={name} required={required} className="glass-input" />}
  </div>
);

// ── Role Specific Form Modals ────────────────────────────────────────────────
const AddStudentModal = ({ onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    const form = new FormData(e.target);
    const data = Object.fromEntries(form.entries());
    
    try {
      await studentService.create(data);
      onSuccess('Student created successfully!');
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create student');
    } finally { setLoading(false); }
  };
  return (
    <Modal title="Add New Student" onClose={onClose}>
      <form onSubmit={handleSubmit}>
        {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl text-sm mb-6">{error}</div>}
        <div className="grid grid-cols-2 gap-4">
          <Field label="First Name" name="firstName" required />
          <Field label="Last Name" name="lastName" required />
        </div>
        <Field label="Email Address" name="email" type="email" required />
        <div className="grid grid-cols-2 gap-4">
          <Field label="Phone" name="phone" />
          <Field label="Date of Birth" name="dateOfBirth" type="date" required />
        </div>
        <Field label="Address" name="address" />
        <button type="submit" disabled={loading} className="w-full mt-4 py-3 rounded-xl font-bold tracking-wider glass-button flex justify-center items-center">
          {loading ? 'Creating...' : 'Create Student'}
        </button>
      </form>
    </Modal>
  );
};

const AddCoachModal = ({ onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    const form = new FormData(e.target);
    const data = Object.fromEntries(form.entries());
    
    try {
      await coachService.create(data);
      onSuccess('Coach created successfully!');
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create coach');
    } finally { setLoading(false); }
  };
  return (
    <Modal title="Add New Coach" onClose={onClose}>
      <form onSubmit={handleSubmit}>
        {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl text-sm mb-6">{error}</div>}
        <div className="grid grid-cols-2 gap-4">
          <Field label="First Name" name="firstName" required />
          <Field label="Last Name" name="lastName" required />
        </div>
        <Field label="Email Address" name="email" type="email" required />
        <div className="grid grid-cols-2 gap-4">
          <Field label="Phone" name="phone" />
          <Field label="Specialization" name="specialization">
            <select name="specialization" className="glass-input">
              <option value="" className="text-slate-800">Select...</option>
              <option value="Batting" className="text-slate-800">Batting Coach</option>
              <option value="Bowling" className="text-slate-800">Bowling Coach</option>
              <option value="Fielding" className="text-slate-800">Fielding Coach</option>
              <option value="Head" className="text-slate-800">Head Coach</option>
            </select>
          </Field>
        </div>
        <Field label="Experience (Years)" name="experience" type="number" />
        <button type="submit" disabled={loading} className="w-full mt-4 py-3 rounded-xl font-bold tracking-wider glass-button flex justify-center items-center">
          {loading ? 'Creating...' : 'Create Coach'}
        </button>
      </form>
    </Modal>
  );
};

const CreateBatchModal = ({ onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    const form = new FormData(e.target);
    const data = {
      batchName: form.get('batchName'),
      level: form.get('level'),
      startTime: form.get('startTime'),
      endTime: form.get('endTime'),
      maxStudents: parseInt(form.get('maxStudents') || '30'),
      daysOfWeek: Array.from(form.getAll('daysOfWeek')).join(','),
    };
    
    try {
      await batchService.create(data);
      onSuccess('Batch created successfully!');
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create batch');
    } finally { setLoading(false); }
  };
  return (
    <Modal title="Create Training Batch" onClose={onClose}>
      <form onSubmit={handleSubmit}>
        {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl text-sm mb-6">{error}</div>}
        <Field label="Batch Name" name="batchName" required />
        <Field label="Experience Level" name="level" required>
          <select name="level" className="glass-input" required>
            <option value="Beginner" className="text-slate-800">Beginner</option>
            <option value="Intermediate" className="text-slate-800">Intermediate</option>
            <option value="Advanced" className="text-slate-800">Advanced</option>
            <option value="Professional" className="text-slate-800">Professional</option>
          </select>
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Start Time" name="startTime" type="time" required />
          <Field label="End Time" name="endTime" type="time" required />
        </div>
        <Field label="Max Students" name="maxStudents" type="number" />
        <Field label="Training Days" required>
          <div className="flex flex-wrap gap-3">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
              <label key={day} className="flex items-center gap-2 text-slate-300 bg-slate-900/50 px-3 py-1.5 rounded-lg border border-slate-700/50 cursor-pointer hover:border-indigo-500/50 transition">
                <input type="checkbox" name="daysOfWeek" value={day} className="accent-indigo-500" />
                <span className="text-sm font-medium">{day}</span>
              </label>
            ))}
          </div>
        </Field>
        <button type="submit" disabled={loading} className="w-full mt-4 py-3 rounded-xl font-bold tracking-wider glass-button flex justify-center items-center">
          {loading ? 'Creating...' : 'Create Batch'}
        </button>
      </form>
    </Modal>
  );
};

const AssignBatchModal = ({ onClose, onSuccess }) => {
  const [role, setRole] = useState('student');
  const [batches, setBatches] = useState([]);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ batchId: '', userId: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [batchRes, userRes] = await Promise.all([
          batchService.getAll(),
          role === 'student' ? studentService.getAll() : coachService.getAll()
        ]);
        if (batchRes.data.success) setBatches(batchRes.data.data);
        if (userRes.data.success) setUsers(userRes.data.data);
      } catch (err) {
        setError('Failed to fetch data');
      } finally { setLoading(false); }
    };
    fetchData();
    setForm(prev => ({ ...prev, userId: '' }));
  }, [role]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true); setError('');
    try {
      if (role === 'student') await studentService.assignBatch({ studentId: form.userId, batchId: form.batchId });
      else await coachService.assignBatch({ coachId: form.userId, batchId: form.batchId });
      onSuccess(`${role.charAt(0).toUpperCase() + role.slice(1)} assigned successfully!`);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to assign');
    } finally { setSubmitting(false); }
  };

  return (
    <Modal title="Assign Users to Batch" onClose={onClose}>
      <div className="flex bg-slate-900/50 p-1 rounded-xl mb-6 border border-slate-700/50">
        <button onClick={() => setRole('student')} className={`flex-1 py-2 text-sm font-bold tracking-wider rounded-lg uppercase transition ${role === 'student' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}>
          Student
        </button>
        <button onClick={() => setRole('coach')} className={`flex-1 py-2 text-sm font-bold tracking-wider rounded-lg uppercase transition ${role === 'coach' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}>
          Coach
        </button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl text-sm">{error}</div>}
        {loading ? (
          <div className="text-center py-6 text-slate-500">Loading directory...</div>
        ) : (
          <>
            <Field label="Destination Batch" name="batchId" required>
              <select value={form.batchId} onChange={(e) => setForm({ ...form, batchId: e.target.value })} required className="glass-input">
                <option value="" className="text-slate-800">-- Select Batch --</option>
                {batches.map(b => (
                  <option key={b.id} value={b.id} className="text-slate-800">{b.batchName} ({b.level})</option>
                ))}
              </select>
            </Field>
            <Field label={`Select ${role}`} name="userId" required>
              <select value={form.userId} onChange={(e) => setForm({ ...form, userId: e.target.value })} required className="glass-input">
                <option value="" className="text-slate-800">-- Select {role} --</option>
                {users.map(u => (
                  <option key={u.id} value={u.id} className="text-slate-800">{u.firstName} {u.lastName} ({u.email})</option>
                ))}
              </select>
            </Field>
            <button type="submit" disabled={submitting} className="w-full mt-4 py-3 rounded-xl font-bold tracking-wider glass-button flex justify-center items-center">
              {submitting ? 'Assigning...' : `Confirm Assignment`}
            </button>
          </>
        )}
      </form>
    </Modal>
  );
};

// ── Main Admin Dashboard ─────────────────────────────────────────────────────
const AdminDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [students, setStudents] = useState([]);
  const [coaches, setCoaches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // 'student' | 'coach' | 'batch' | 'assign'
  const [toast, setToast] = useState('');

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchDashboardData = async () => {
    try {
      const response = await dashboardService.getAdminDashboard();
      if (response.data.success) setDashboardData(response.data.data);
      
      const [studentRes, coachRes] = await Promise.all([studentService.getAll(), coachService.getAll()]);
      if (studentRes.data.success) setStudents(studentRes.data.data);
      if (coachRes.data.success) setCoaches(coachRes.data.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally { setLoading(false); }
  };

  useEffect(() => { fetchDashboardData(); }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 4000);
    fetchDashboardData();
  };

  const handleDelete = async (type, id, name) => {
    if (!window.confirm(`Are you sure you want to permanently delete ${name}? This will also remove all their related records (attendance, performance, batch assignments).`)) return;
    try {
      if (type === 'student') await studentService.delete(id);
      else await coachService.delete(id);
      showToast(`${name} deleted successfully!`);
    } catch (err) {
      console.error('Delete failed:', err);
      alert(err.response?.data?.message || 'Failed to delete. Please try again.');
    }
  };

  if (loading) return <DashboardLayout title="Overview"><div className="flex justify-center items-center h-[60vh] text-slate-500"><div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin"/></div></DashboardLayout>;

  const stats = [
    { label: 'Total Students', value: dashboardData?.totalStudents || 0, icon: Users, color: '#4F46E5', target: 'students-table' },
    { label: 'Total Coaches', value: dashboardData?.totalCoaches || 0, icon: ShieldCheck, color: '#10B981', target: 'coaches-table' },
    { label: 'Total Batches', value: dashboardData?.totalBatches || 0, icon: Activity, color: '#F59E0B' },
    { label: 'Total Attendance', value: dashboardData?.totalAttendance || 0, icon: Activity, color: '#EC4899' },
  ];

  const actions = [
    { label: 'Add Student', icon: Plus, modal: 'student' },
    { label: 'Add Coach', icon: Plus, modal: 'coach' },
    { label: 'Create Batch', icon: Plus, modal: 'batch' },
    { label: 'Assign Batch', icon: LinkIcon, modal: 'assign' },
  ];

  // Use true backend generated real data chart arrays
  const chartData = dashboardData?.chartData || [
    { name: 'Week 1', students: 0, attendance: 0 },
    { name: 'Week 2', students: 0, attendance: 0 },
    { name: 'Week 3', students: 0, attendance: 0 },
    { name: 'Week 4', students: 0, attendance: 0 },
  ];

  return (
    <DashboardLayout title="Admin Overview">
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-1/2 translate-x-1/2 bg-indigo-600/90 backdrop-blur-md border border-indigo-500 text-white px-6 py-3 rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.5)] z-50 font-medium">
            ✅ {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-4 mb-8">
        {actions.map((act, index) => (
          <motion.button key={act.label} whileHover={{ y: -2 }} onClick={() => setModal(act.modal)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass-button-secondary text-sm font-semibold tracking-wide">
            <act.icon className="w-4 h-4 text-indigo-400" />
            {act.label}
          </motion.button>
        ))}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <motion.div key={stat.label} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }}
            onClick={() => stat.target && scrollToSection(stat.target)}
            className={`glass-card p-6 flex items-center gap-4 relative overflow-hidden ${stat.target ? 'cursor-pointer hover:shadow-xl' : ''}`}>
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border`} style={{ backgroundColor: `${stat.color}20`, borderColor: `${stat.color}50`, color: stat.color }}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-1">{stat.label}</p>
              <h3 className="text-3xl font-bold text-white">{stat.value}</h3>
            </div>
            <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full blur-2xl opacity-20 pointer-events-none" style={{ backgroundColor: stat.color }} />
          </motion.div>
        ))}
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 h-96">
        <div className="glass-panel rounded-2xl p-6 flex flex-col">
          <h3 className="text-lg font-bold text-white mb-6">Growth Analytics</h3>
          <div className="flex-1 bg-transparent">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} />
                <RechartsTooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '0.75rem', color: '#fff' }} />
                <Area type="monotone" dataKey="students" stroke="#4F46E5" strokeWidth={3} fillOpacity={1} fill="url(#colorStudents)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 flex flex-col">
          <h3 className="text-lg font-bold text-white mb-6">Weekly Activity</h3>
          <div className="flex-1 bg-transparent">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} />
                <RechartsTooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '0.75rem', color: '#fff' }} cursor={{fill: '#1e293b'}} />
                <Bar dataKey="attendance" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Directory Tables */}
      <div className="space-y-8 pb-10">
        {/* Students Data Table */}
        <div id="students-table" className="glass-panel rounded-2xl overflow-hidden scroll-mt-24">
          <div className="px-6 py-5 border-b border-white/10 flex justify-between items-center bg-slate-900/50">
            <h3 className="text-xl font-bold text-white flex items-center gap-2"><Users className="text-indigo-400 w-5 h-5"/> Enrolled Students</h3>
            <span className="bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">{students.length} Records</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900/80 text-slate-400 text-xs uppercase tracking-widest">
                  <th className="px-6 py-4 font-semibold">User Profile</th>
                  <th className="px-6 py-4 font-semibold">Contact Info</th>
                  <th className="px-6 py-4 font-semibold">Added On</th>
                  <th className="px-6 py-4 font-semibold text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 bg-slate-900/20">
                {students.map((student) => (
                  <tr key={student.id} className="hover:bg-indigo-900/20 transition duration-300">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/40 text-indigo-400 flex items-center justify-center font-bold shadow-inner">
                          {student.firstName[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-white">{student.firstName} {student.lastName}</p>
                          <p className="text-xs text-slate-500">ID: {student.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-slate-300">{student.email}</p>
                      <p className="text-xs text-slate-500">{student.phone}</p>
                    </td>
                    <td className="px-6 py-4 text-slate-400 text-sm font-medium">
                      {new Date(student.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button onClick={() => handleDelete('student', student.id, `${student.firstName} ${student.lastName}`)} className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/30 hover:text-red-300 hover:shadow-[0_0_12px_rgba(239,68,68,0.4)] transition-all duration-300" title="Delete Student">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Coaches Data Table */}
        <div id="coaches-table" className="glass-panel rounded-2xl overflow-hidden scroll-mt-24">
          <div className="px-6 py-5 border-b border-white/10 flex justify-between items-center bg-slate-900/50">
            <h3 className="text-xl font-bold text-white flex items-center gap-2"><ShieldCheck className="text-green-400 w-5 h-5"/> Active Coaches</h3>
            <span className="bg-green-500/20 text-green-400 border border-green-500/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">{coaches.length} Staff</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900/80 text-slate-400 text-xs uppercase tracking-widest">
                  <th className="px-6 py-4 font-semibold">Coach Profile</th>
                  <th className="px-6 py-4 font-semibold">Specialization</th>
                  <th className="px-6 py-4 font-semibold">Contact Info</th>
                  <th className="px-6 py-4 font-semibold text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 bg-slate-900/20">
                {coaches.map((coach) => (
                  <tr key={coach.id} className="hover:bg-green-900/20 transition duration-300">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-green-500/20 border border-green-500/40 text-green-400 flex items-center justify-center font-bold shadow-inner">
                          {coach.firstName[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-white">{coach.firstName} {coach.lastName}</p>
                          <p className="text-xs text-slate-500">Exp: {coach.experience || 0} yrs</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="bg-slate-800 border border-slate-700 text-slate-300 text-xs px-3 py-1 font-semibold tracking-wide rounded-full">
                        {coach.specialization || 'General'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-slate-300">{coach.email}</p>
                      <p className="text-xs text-slate-500">{coach.phone}</p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button onClick={() => handleDelete('coach', coach.id, `${coach.firstName} ${coach.lastName}`)} className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/30 hover:text-red-300 hover:shadow-[0_0_12px_rgba(239,68,68,0.4)] transition-all duration-300" title="Delete Coach">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modals Rendering */}
      {modal === 'student' && <AddStudentModal onClose={() => setModal(null)} onSuccess={showToast} />}
      {modal === 'coach'   && <AddCoachModal   onClose={() => setModal(null)} onSuccess={showToast} />}
      {modal === 'batch'   && <CreateBatchModal onClose={() => setModal(null)} onSuccess={showToast} />}
      {modal === 'assign'  && <AssignBatchModal onClose={() => setModal(null)} onSuccess={showToast} />}
    </DashboardLayout>
  );
};

export default AdminDashboard;
