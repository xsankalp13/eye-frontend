import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import type { ViewType } from '../../types';

interface MainLayoutProps {
  children: React.ReactNode;
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children, currentView, onViewChange }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-linear-to-br from-neutral-950 via-neutral-900 to-neutral-950 text-white overflow-hidden">
      <Sidebar 
        currentView={currentView} 
        onViewChange={onViewChange} 
        isOpen={sidebarOpen} 
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          currentView={currentView} 
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
        />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};