import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AppContext = createContext(null);

const DEFAULT_SUBJECTS = [
  { id: '1', name: 'Mathematics', attended: 18, total: 22, color: '#d946ef', priority: 'high' },
  { id: '2', name: 'Physics', attended: 14, total: 20, color: '#a855f7', priority: 'medium' },
  { id: '3', name: 'Chemistry', attended: 16, total: 18, color: '#a3e635', priority: 'low' },
];

const DEFAULT_TIMETABLE = {
  Monday: [],
  Tuesday: [],
  Wednesday: [],
  Thursday: [],
  Friday: [],
  Saturday: [],
};

function load(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function AppProvider({ children }) {
  const [subjects, setSubjects] = useState(() => load('bunkmate_subjects', DEFAULT_SUBJECTS));
  const [timetable, setTimetable] = useState(() => load('bunkmate_timetable', DEFAULT_TIMETABLE));
  const [minAttendance] = useState(() => load('bunkmate_min', 75));

  useEffect(() => { save('bunkmate_subjects', subjects); }, [subjects]);
  useEffect(() => { save('bunkmate_timetable', timetable); }, [timetable]);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  const addSubject = useCallback((sub) => {
    setSubjects(prev => [...prev, { ...sub, id: Date.now().toString() }]);
  }, []);

  const updateSubject = useCallback((id, updates) => {
    setSubjects(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  }, []);

  const deleteSubject = useCallback((id) => {
    setSubjects(prev => prev.filter(s => s.id !== id));
  }, []);

  const markAttendance = useCallback((id, attended) => {
    setSubjects(prev => prev.map(s => s.id === id
      ? { ...s, attended: Math.max(0, Math.min(s.total, attended)), total: s.total }
      : s));
  }, []);

  const getStats = useCallback((sub) => {
    const pct = sub.total > 0 ? (sub.attended / sub.total) * 100 : 0;
    const missed = sub.total - sub.attended;
    const safeToSkip = Math.max(0, Math.floor((sub.attended - minAttendance / 100 * sub.total) / (1 - minAttendance / 100)));
    const needed = pct < minAttendance
      ? Math.ceil((minAttendance / 100 * sub.total - sub.attended) / (1 - minAttendance / 100))
      : 0;
    const canBunk = safeToSkip > 0;
    const status = pct >= minAttendance ? 'safe' : pct >= minAttendance - 10 ? 'warning' : 'danger';
    return { pct, missed, safeToSkip, needed, canBunk, status };
  }, [minAttendance]);

  const overallStats = useCallback(() => {
    if (!subjects.length) return { pct: 0, attended: 0, total: 0 };
    const attended = subjects.reduce((a, s) => a + s.attended, 0);
    const total = subjects.reduce((a, s) => a + s.total, 0);
    const pct = total > 0 ? (attended / total) * 100 : 0;
    return { pct, attended, total };
  }, [subjects]);

  const updateTimetable = useCallback((day, slots) => {
    setTimetable(prev => ({ ...prev, [day]: slots }));
  }, []);

  return (
    <AppContext.Provider value={{
      subjects, addSubject, updateSubject, deleteSubject, markAttendance,
      timetable, updateTimetable,
      darkMode: false,
      minAttendance, getStats, overallStats,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
