import React from 'react';
import { Upload, Search } from 'lucide-react';
import type { ViewType } from '../../types';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  isOpen: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, isOpen }) => {
  return (
    <aside className={`${isOpen ? 'w-64' : 'w-0'} transition-all duration-300 bg-neutral-900 border-r border-neutral-800 flex flex-col overflow-hidden`}>
      <div className="p-6 border-b border-neutral-800">
        <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
          Image Analysis
        </h2>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        <button
          onClick={() => onViewChange('upload')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            currentView === 'upload' 
              ? 'bg-blue-600 text-white' 
              : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
          }`}
        >
          <Upload className="h-5 w-5" />
          <span>Upload Image</span>
        </button>
        
        <button
          onClick={() => onViewChange('search')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
            currentView === 'search' 
              ? 'bg-blue-600 text-white' 
              : 'text-neutral-400 hover:bg-neutral-800 hover:text-white'
          }`}
        >
          <Search className="h-5 w-5" />
          <span>Search Images</span>
        </button>
      </nav>
    </aside>
  );
};