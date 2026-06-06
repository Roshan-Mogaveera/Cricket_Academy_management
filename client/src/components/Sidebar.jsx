import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../context/authStore';

const Sidebar = ({ isOpen = true }) => {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const adminMenus = [
    { label: 'Dashboard', path: '/admin/dashboard' },
    { label: 'Students', path: '/admin/students' },
    { label: 'Coaches', path: '/admin/coaches' },
    { label: 'Batches', path: '/admin/batches' },
    { label: 'Attendance', path: '/admin/attendance' },
    { label: 'Performance', path: '/admin/performance' },
  ];

  const coachMenus = [
    { label: 'Dashboard', path: '/coach/dashboard' },
    { label: 'Batches', path: '/coach/batches' },
    { label: 'Mark Attendance', path: '/coach/attendance' },
    { label: 'Performance', path: '/coach/performance' },
  ];

  const studentMenus = [
    { label: 'Dashboard', path: '/student/dashboard' },
    { label: 'My Batches', path: '/student/batches' },
    { label: 'Attendance', path: '/student/attendance' },
    { label: 'Performance', path: '/student/performance' },
  ];

  const menus = user?.role === 'admin' ? adminMenus : user?.role === 'coach' ? coachMenus : studentMenus;

  return (
    <motion.aside
      initial={{ x: -250 }}
      animate={{ x: isOpen ? 0 : -250 }}
      className="w-64 bg-gradient-to-b from-blue-800 to-blue-900 text-white min-h-screen shadow-xl fixed left-0 top-16"
    >
      <div className="p-4">
        <h3 className="text-lg font-bold mb-4">Menu</h3>
        <ul className="space-y-2">
          {menus.map((menu, index) => (
            <motion.li
              key={menu.path}
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <button
                onClick={() => navigate(menu.path)}
                className="w-full text-left px-4 py-3 rounded-lg hover:bg-blue-700 transition duration-200 flex items-center gap-2"
              >
                {menu.label}
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.aside>
  );
};

export default Sidebar;
