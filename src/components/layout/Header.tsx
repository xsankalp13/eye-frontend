import React from 'react';
import { Menu } from 'lucide-react';
import { Button } from '../ui/button';
import type { ViewType } from '../../types';

interface HeaderProps {
  currentView: ViewType;
  onToggleSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onToggleSidebar }) => {
  return (
    <header className="bg-neutral-900/50 backdrop-blur border-b border-neutral-800 p-4 flex items-center gap-4">
      <Button
        variant="ghost"
        size="icon"
        onClick={onToggleSidebar}
        className="text-neutral-400 hover:text-white"
      >
        <Menu className="h-5 w-5" />
      </Button>
      <h1 className="text-2xl font-bold">
        {currentView === 'upload' ? 'Upload & Analyze' : 'Semantic Search'}
      </h1>
    </header>
  );
};