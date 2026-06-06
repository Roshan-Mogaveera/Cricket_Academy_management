import api from './api';

const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  verify: () => api.get('/auth/verify'),
};

const studentService = {
  getAll: () => api.get('/students'),
  getById: (id) => api.get(`/students/${id}`),
  create: (data) => api.post('/students', data),
  update: (id, data) => api.put(`/students/${id}`, data),
  delete: (id) => api.delete(`/students/${id}`),
  assignBatch: (data) => api.post('/students/assign-batch', data),
};

const coachService = {
  getAll: () => api.get('/coaches'),
  getById: (id) => api.get(`/coaches/${id}`),
  create: (data) => api.post('/coaches', data),
  update: (id, data) => api.put(`/coaches/${id}`, data),
  delete: (id) => api.delete(`/coaches/${id}`),
  assignBatch: (data) => api.post('/coaches/assign-batch', data),
};

const batchService = {
  getAll: () => api.get('/batches'),
  getById: (id) => api.get(`/batches/${id}`),
  create: (data) => api.post('/batches', data),
  update: (id, data) => api.put(`/batches/${id}`, data),
  delete: (id) => api.delete(`/batches/${id}`),
};

const attendanceService = {
  mark: (data) => api.post('/attendance/mark', data),
  getAll: (params) => api.get('/attendance', { params }),
  getPercentage: (params) => api.get('/attendance/percentage', { params }),
  getMonthlyReport: (params) => api.get('/attendance/report/monthly', { params }),
};

const performanceService = {
  add: (data) => api.post('/performance', data),
  getAll: (params) => api.get('/performance', { params }),
  getRankings: (params) => api.get('/performance/rankings', { params }),
  update: (id, data) => api.put(`/performance/${id}`, data),
};

const dashboardService = {
  getAdminDashboard: () => api.get('/dashboard/admin'),
  getCoachDashboard: () => api.get('/dashboard/coach'),
  getStudentDashboard: () => api.get('/dashboard/student'),
};

export {
  authService,
  studentService,
  coachService,
  batchService,
  attendanceService,
  performanceService,
  dashboardService,
};
