
import React from 'react';
import { APP_NAME } from '../constants';

interface NavbarProps {
  onNavigate: (view: 'home' | 'editor' | 'dashboard') => void;
  activeView: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, activeView }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <i className="fas fa-feather-alt text-white text-xl"></i>
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">{APP_NAME}</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => onNavigate('home')}
              className={`text-sm font-medium transition-colors ${activeView === 'home' ? 'text-indigo-600' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Feed
            </button>
            <button 
              onClick={() => onNavigate('dashboard')}
              className={`text-sm font-medium transition-colors ${activeView === 'dashboard' ? 'text-indigo-600' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Dashboard
            </button>
            <button 
              onClick={() => onNavigate('editor')}
              className="bg-indigo-600 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100 flex items-center gap-2"
            >
              <i className="fas fa-plus"></i>
              Write Post
            </button>
          </div>

          <div className="flex items-center gap-4">
             <button className="text-slate-400 hover:text-slate-600 transition-colors">
               <i className="far fa-bell text-xl"></i>
             </button>
             <div className="w-9 h-9 rounded-full bg-slate-200 overflow-hidden border border-slate-200">
               <img src="https://picsum.photos/seed/user/100/100" alt="Profile" />
             </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
