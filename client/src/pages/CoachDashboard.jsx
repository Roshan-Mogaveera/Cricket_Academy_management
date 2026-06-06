import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { dashboardService, batchService, attendanceService, performanceService } from '../services';
import DashboardLayout from '../components/DashboardLayout';
import { Check, X, ShieldAlert, Users, Calendar, Activity, Trophy, Crosshair, Dumbbell, ClipboardList } from 'lucide-react';

const Field = ({ label, name, type = 'text', required, children, defaultValue }) => (
  <div className="mb-4">
    <label className="block text-sm font-semibold text-slate-300 mb-1.5 uppercase tracking-wider">{label} {required && <span className="text-red-400">*</span>}</label>
    {children || <input type={type} name={name} required={required} defaultValue={defaultValue} className="glass-input" />}
  </div>
);

const PerformanceModal = ({ student, batches, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    const form = new FormData(e.target);
    const data = {
      studentId: student.id,
      batchId: form.get('batchId'),
      runs: parseInt(form.get('runs')) || 0,
      wickets: parseInt(form.get('wickets')) || 0,
      fitnessScore: parseFloat(form.get('fitnessScore')) || 0,
      matchesPlayed: 1,
      notes: form.get('notes'),
    };
    
    try {
      await performanceService.add(data);
      onSuccess(`Performance logged for ${student.firstName}`);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to log performance');
    } finally { setLoading(false); }
  };

  return (
    <Modal title={`Log Match Stats: ${student.firstName} ${student.lastName}`} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-xl text-sm mb-6">{error}</div>}
        
        <Field label="Target Batch" name="batchId" required>
          <select name="batchId" className="glass-input" required>
            <option value="" className="text-slate-800">-- Select Batch --</option>
            {batches.map(b => <option key={b.id} value={b.id} className="text-slate-800">{b.batchName}</option>)}
          </select>
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Runs Scored" name="runs" type="number" defaultValue="0" />
          <Field label="Wickets Taken" name="wickets" type="number" defaultValue="0" />
        </div>
        
        <Field label="Fitness Score (0-10)" name="fitnessScore" type="number" defaultValue="0" />
        
        <Field label="Coach Notes" name="notes">
          <textarea name="notes" className="glass-input h-24 custom-scrollbar" placeholder="Any mechanical or form notes..."></textarea>
        </Field>

        <button type="submit" disabled={loading} className="w-full mt-4 py-3 rounded-xl font-bold tracking-wider glass-button flex justify-center items-center">
          {loading ? 'Submitting...' : 'Commit Performance Log'}
        </button>
      </form>
    </Modal>
  );
};

const StudentsModal = ({ students, onSelectStudent, onClose }) => {
  return (
    <Modal title="Assigned Athletes Roster" onClose={onClose}>
      {students.length > 0 ? (
        <div className="space-y-4 pt-2">
          {students.map(student => (
            <div key={student.id} className="p-4 glass-panel rounded-xl flex items-center justify-between group hover:bg-slate-800/80 transition shadow-lg border border-slate-700/40">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-indigo-500/20 rounded-full flex justify-center items-center font-bold text-indigo-400 border border-indigo-500/50">
                  {student.firstName.charAt(0)}{student.lastName.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-white tracking-wide">{student.firstName} {student.lastName}</h4>
                  <p className="text-xs font-semibold text-slate-400 tracking-wider">DOB: {student.dateOfBirth ? new Date(student.dateOfBirth).toLocaleDateString() : 'N/A'}</p>
                </div>
              </div>
              <button onClick={() => { onSelectStudent(student); onClose(); }} className="px-4 py-2 text-xs font-bold uppercase tracking-wider glass-button-secondary text-indigo-300 hover:text-white rounded-lg flex items-center gap-2">
                <Trophy className="w-3.5 h-3.5" /> Log Score
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-10 text-center text-slate-500">
          <Users className="w-10 h-10 mx-auto mb-3 opacity-50" />
          <p className="font-medium tracking-wide">No athletes assigned yet.</p>
        </div>
      )}
    </Modal>
  );
};

const Modal = ({ title, onClose, children }) => (
  <AnimatePresence>
    <motion.div
      className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="glass-panel modal-glow rounded-[2rem] w-full max-w-2xl p-8 relative max-h-[90vh] flex flex-col"
        initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }}
        onClick={(e) => e.stopPropagation()}
      >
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

const AttendanceModal = ({ batch, onClose, onSuccess }) => {
  const [students, setStudents] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const res = await batchService.getById(batch.id);
        if (res.data.success && res.data.data.students) {
          setStudents(res.data.data.students);
          const initialData = {};
          res.data.data.students.forEach(s => { initialData[s.id] = 'present'; });
          setAttendance(initialData);
        }
      } catch (err) { setError('Failed to fetch students for this batch.'); }
      finally { setLoading(false); }
    };
    fetchStudents();
  }, [batch.id]);

  const handleStatusChange = (studentId, status) => setAttendance(prev => ({ ...prev, [studentId]: status }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true); setError('');
    const attendanceData = Object.entries(attendance).map(([studentId, status]) => ({
      studentId: parseInt(studentId), status
    }));

    try {
      await attendanceService.mark({ batchId: batch.id, date, attendanceData });
      onSuccess(`Attendance for ${batch.batchName} recorded!`);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit attendance.');
    } finally { setSubmitting(false); }
  };

  if (loading) return <Modal title={`Mark Attendance: ${batch.batchName}`} onClose={onClose}><div className="py-12 text-center text-slate-500"><div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin mx-auto"/></div></Modal>;
  if (students.length === 0) return <Modal title={`Mark Attendance: ${batch.batchName}`} onClose={onClose}><div className="py-12 text-center text-slate-500">No students are mapped to this squad yet.</div></Modal>;

  return (
    <Modal title={`Attendance: ${batch.batchName}`} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-6">
        {error && <div className="bg-red-500/10 text-red-400 border border-red-500/20 px-4 py-3 rounded-xl text-sm">{error}</div>}
        
        <div>
          <label className="block text-sm font-semibold text-slate-300 mb-2 tracking-wide uppercase">Session Date</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required className="glass-input" />
        </div>

        <div className="glass-panel rounded-xl overflow-hidden mt-6 border border-slate-700/50">
          <table className="w-full text-left">
            <thead className="bg-slate-900/60 border-b border-white/10 text-xs text-slate-400 uppercase tracking-widest">
              <tr>
                <th className="px-5 py-4 font-semibold">Student Athlete</th>
                <th className="px-5 py-4 text-center font-semibold">Live Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 bg-slate-900/30">
              {students.map(student => (
                <tr key={student.id} className="transition duration-300 hover:bg-white/5">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-white">{student.firstName} {student.lastName}</p>
                    <p className="text-xs text-slate-500">{student.email}</p>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-center gap-2">
                      {['present', 'absent', 'leave'].map(status => {
                        let activeStyles = '';
                        if (attendance[student.id] === status) {
                          if (status === 'present') activeStyles = 'bg-green-500/20 border-green-500 text-green-400 shadow-[0_0_10px_rgba(16,185,129,0.3)]';
                          if (status === 'absent') activeStyles = 'bg-red-500/20 border-red-500 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.3)]';
                          if (status === 'leave') activeStyles = 'bg-amber-500/20 border-amber-500 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.3)]';
                        } else {
                          activeStyles = 'bg-slate-800/80 border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300';
                        }
                        return (
                          <label key={status} className={`cursor-pointer px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all duration-300 ${activeStyles}`}>
                            <input type="radio" value={status} checked={attendance[student.id] === status} onChange={() => handleStatusChange(student.id, status)} className="hidden" />
                            {status === 'present' && <Check className="w-3 h-3 inline mr-1 -mt-0.5" />}
                            {status === 'absent'  && <X className="w-3 h-3 inline mr-1 -mt-0.5" />}
                            {status === 'leave'   && <ShieldAlert className="w-3 h-3 inline mr-1 -mt-0.5" />}
                            {status}
                          </label>
                        )
                      })}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pt-6 sticky bottom-0 bg-slate-900 mt-2 z-10 border-t border-slate-800 pb-2">
          <button type="submit" disabled={submitting} className="w-full glass-button py-4 rounded-xl text-lg tracking-wider">
            {submitting ? 'Committing...' : 'Lock Attendance Record'}
          </button>
        </div>
      </form>
    </Modal>
  );
};

const CoachDashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedBatch, setSelectedBatch] = useState(null);
  const [showStudentsModal, setShowStudentsModal] = useState(false);
  const [selectedStudentForPerformance, setSelectedStudentForPerformance] = useState(null);
  const [toast, setToast] = useState('');

  const fetchDashboardData = async () => {
    try {
      const response = await dashboardService.getCoachDashboard();
      if (response.data.success) setDashboardData(response.data.data);
    } catch (error) { console.error('Error fetching dashboard:', error); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchDashboardData(); }, []);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 4000);
    fetchDashboardData();
  };

  if (loading) return <DashboardLayout title="Coach Studio"><div className="flex justify-center items-center h-[60vh] text-slate-500"><div className="w-8 h-8 rounded-full border-2 border-green-500 border-t-transparent animate-spin"/></div></DashboardLayout>;

  return (
    <DashboardLayout title="Coach Studio">
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-1/2 translate-x-1/2 bg-green-600/90 backdrop-blur-md border border-green-500 text-white px-6 py-3 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.5)] z-50 font-medium">
            ✅ {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <motion.div onClick={() => setShowStudentsModal(true)} className="glass-card p-6 flex flex-col relative overflow-hidden rounded-2xl border-green-500/20 cursor-pointer group">
          <div className="text-4xl mb-4 bg-green-500/20 w-max p-3 rounded-xl text-green-400 border border-green-500/30 group-hover:scale-110 transition shrink-0"><Users className="w-8 h-8"/></div>
          <h3 className="text-sm font-semibold text-slate-400 tracking-widest uppercase">Assigned Athletes</h3>
          <p className="text-4xl font-bold text-white mt-1">{dashboardData?.totalStudents || 0}</p>
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-green-500 rounded-full blur-3xl opacity-10" />
        </motion.div>

        <motion.div onClick={() => scrollToSection('assigned-batches')} className="glass-card p-6 flex flex-col relative overflow-hidden rounded-2xl border-blue-500/20 cursor-pointer group">
          <div className="text-4xl mb-4 bg-blue-500/20 w-max p-3 rounded-xl text-blue-400 border border-blue-500/30 group-hover:scale-110 transition shrink-0"><Calendar className="w-8 h-8"/></div>
          <h3 className="text-sm font-semibold text-slate-400 tracking-widest uppercase">Training Batches</h3>
          <p className="text-4xl font-bold text-white mt-1">{dashboardData?.totalBatches || 0}</p>
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-blue-500 rounded-full blur-3xl opacity-10" />
        </motion.div>

        <motion.div onClick={() => scrollToSection('assigned-batches')} className="glass-card p-6 flex flex-col relative overflow-hidden rounded-2xl border-indigo-500/20 cursor-pointer group">
          <div className="text-4xl mb-4 bg-indigo-500/20 w-max p-3 rounded-xl text-indigo-400 border border-indigo-500/30 group-hover:scale-110 transition shrink-0"><Activity className="w-8 h-8"/></div>
          <h3 className="text-sm font-semibold text-slate-400 tracking-widest uppercase">Daily Tasks</h3>
          <p className="text-2xl font-bold text-indigo-400 mt-2">Log Attendance</p>
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-indigo-500 rounded-full blur-3xl opacity-10" />
        </motion.div>
      </div>

      <motion.div id="assigned-batches" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-panel rounded-2xl overflow-hidden scroll-mt-24 shadow-2xl">
        <div className="px-8 py-6 border-b border-white/5 flex justify-between items-center bg-slate-900/40">
          <h2 className="text-2xl font-bold text-white tracking-tight">Active Training Squads</h2>
          <span className="bg-indigo-500/20 text-indigo-400 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider border border-indigo-500/30">
            {dashboardData?.assignedBatches?.length || 0} Batches
          </span>
        </div>
        
        {dashboardData?.assignedBatches && dashboardData.assignedBatches.length > 0 ? (
          <div className="divide-y divide-white/5 bg-slate-900/20">
            {dashboardData.assignedBatches.map((batch) => (
              <div key={batch.id} className="p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-indigo-900/10 transition duration-500 group">
                <div>
                  <h4 className="text-2xl font-bold text-white mb-3 group-hover:text-indigo-300 transition">{batch.batchName}</h4>
                  <div className="flex flex-wrap gap-4 text-sm font-medium text-slate-400">
                    <span className="flex items-center gap-2 bg-slate-800 px-3 py-1 rounded-full"><ShieldAlert className="w-4 h-4 text-indigo-400"/> <span className="text-white">{batch.level}</span></span>
                    <span className="flex items-center gap-2 bg-slate-800 px-3 py-1 rounded-full"><Activity className="w-4 h-4 text-green-400"/> {batch.startTime} - {batch.endTime}</span>
                    <span className="flex items-center gap-2 bg-slate-800 px-3 py-1 rounded-full"><Calendar className="w-4 h-4 text-amber-400"/> {batch.daysOfWeek}</span>
                  </div>
                </div>
                
                <button onClick={() => setSelectedBatch(batch)} className="px-6 py-3.5 glass-button-secondary bg-indigo-600/20 border-indigo-500/50 hover:bg-indigo-600 text-indigo-300 hover:text-white hover:shadow-[0_0_20px_rgba(79,70,229,0.8)] font-bold tracking-wider rounded-xl transition-all self-start lg:self-auto flex items-center gap-3">
                  <Check className="w-5 h-5" /> Execute Attendance
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-16 text-center text-slate-500">
            <div className="text-6xl mb-4 opacity-50">📭</div>
            <p className="text-xl">Your tactical board is empty.</p>
            <p className="text-sm mt-2 font-semibold tracking-wider">Awaiting administrator assignment.</p>
          </div>
        )}
      </motion.div>

      {selectedBatch && (
        <AttendanceModal batch={selectedBatch} onClose={() => setSelectedBatch(null)} onSuccess={showToast} />
      )}

      {showStudentsModal && dashboardData && (
        <StudentsModal 
          students={dashboardData.students || []} 
          onSelectStudent={(student) => setSelectedStudentForPerformance(student)} 
          onClose={() => setShowStudentsModal(false)} 
        />
      )}

      {selectedStudentForPerformance && dashboardData && (
        <PerformanceModal 
          student={selectedStudentForPerformance} 
          batches={dashboardData.assignedBatches || []}
          onClose={() => setSelectedStudentForPerformance(null)}
          onSuccess={showToast}
        />
      )}
    </DashboardLayout>
  );
};

export default CoachDashboard;
