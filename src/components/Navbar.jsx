import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, LayoutDashboard, BarChart2, CalendarDays, Home, Menu, X } from 'lucide-react';

const links = [
  { label: 'Home', icon: Home, page: 'home' },
  { label: 'Dashboard', icon: LayoutDashboard, page: 'dashboard' },
  { label: 'Analytics', icon: BarChart2, page: 'analytics' },
  { label: 'Timetable', icon: CalendarDays, page: 'timetable' },
];

export default function Navbar({ currentPage, setPage }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <motion.div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setPage('home')}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-fuchsia-500 to-violet-600 flex items-center justify-center shadow-lg">
            <GraduationCap size={18} className="text-white" />
          </div>
          <span className="text-lg font-bold gradient-text">BunkMate</span>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map(({ label, icon: Icon, page }) => (
            <motion.button
              key={page}
              onClick={() => setPage(page)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                ${currentPage === page
                  ? 'bg-fuchsia-500/10 text-fuchsia-500'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-100/60'
                }`}
            >
              <Icon size={15} />
              {label}
            </motion.button>
          ))}
        </div>

        {/* Mobile menu toggle */}
        <motion.button
          onClick={() => setOpen(!open)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-100/60 transition-colors"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-gray-100/50"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {links.map(({ label, icon: Icon, page }) => (
                <button
                  key={page}
                  onClick={() => { setPage(page); setOpen(false); }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 text-left
                    ${currentPage === page
                      ? 'bg-fuchsia-500/10 text-fuchsia-500'
                      : 'text-gray-600 hover:bg-gray-100/60'
                    }`}
                >
                  <Icon size={16} />
                  {label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
