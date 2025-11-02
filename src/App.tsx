import { useState } from 'react';
import { MainLayout } from './components/layout/MainLayout';
import { UploadView } from './components/upload/UploadView';
import { SearchView } from './components/search/SearchView';
import type { ViewType } from './types';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('upload');

  return (
    <MainLayout currentView={currentView} onViewChange={setCurrentView}>
      {currentView === 'upload' ? <UploadView /> : <SearchView />}
    </MainLayout>
  );
}

export default App;