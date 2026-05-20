import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Timetable from './pages/Timetable';
import Reminders from './components/Reminders';

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2 } },
};

function AppContent() {
  const [page, setPage] = useState('home');

  const PAGES = {
    home: <HomePage setPage={setPage} />,
    dashboard: <Dashboard />,
    analytics: <Analytics />,
    timetable: <Timetable />,
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      <Navbar currentPage={page} setPage={setPage} />
      <AnimatePresence mode="wait">
        <motion.div
          key={page}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {PAGES[page]}
        </motion.div>
      </AnimatePresence>
      <Reminders />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
