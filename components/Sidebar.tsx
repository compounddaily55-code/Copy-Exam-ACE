
import React from 'react';
import { ViewState, User } from '../types';

interface SidebarProps {
  activeView: ViewState;
  onViewChange: (view: ViewState) => void;
  user: User | null;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange, user, onLogout }) => {
  const navItems = [
    { id: 'DASHBOARD', icon: 'fa-th-large', label: 'Home' },
    { id: 'GROWTH', icon: 'fa-chart-line', label: 'My Growth' },
    { id: 'EXAM_LIBRARY', icon: 'fa-book-open', label: 'Full Mocks' },
    { id: 'SYLLABUS', icon: 'fa-map', label: 'Syllabus Map' },
    { id: 'PRACTICE', icon: 'fa-dumbbell', label: 'Practice Drills' },
    { id: 'AI_TUTOR', icon: 'fa-robot', label: 'AI Expert' },
    { id: 'HISTORY', icon: 'fa-history', label: 'Test History' },
  ];

  return (
    <div className="w-64 bg-slate-900 h-screen flex flex-col fixed left-0 top-0 text-slate-300 z-50">
      <div className="p-6 flex items-center space-x-3">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
          <i className="fas fa-graduation-cap text-xl"></i>
        </div>
        <span className="text-xl font-black text-white tracking-tighter">ExamAce<span className="text-blue-500">AI</span></span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as ViewState)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all font-semibold ${
              activeView === item.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
                : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            <i className={`fas ${item.icon} w-5`}></i>
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        {user && (
          <div className="flex items-center space-x-3 mb-4 p-2 bg-slate-800/50 rounded-xl">
            <img src={user.avatar} className="w-8 h-8 rounded-full border border-slate-700" alt="avatar" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-black text-white truncate">{user.name}</p>
              <button onClick={onLogout} className="text-[10px] text-slate-500 font-bold hover:text-red-400 uppercase tracking-widest">Logout</button>
            </div>
          </div>
        )}
        <div className="bg-slate-800 rounded-2xl p-4">
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-500 uppercase mb-2">
            <i className="fas fa-bolt text-amber-500"></i>
            <span>2026 Ready</span>
          </div>
          <div className="text-lg font-black text-white">84%</div>
          <div className="w-full bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="w-[84%] bg-gradient-to-r from-blue-500 to-indigo-500 h-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
