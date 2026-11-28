import { useState } from 'react';
import Dashboard from './pages/Dashboard';
import FormTutor from './pages/FormTutor';
import Workout from './pages/Workout';

export default function App() {
  // Tracks which screen is currently visible
  const [currentPage, setCurrentPage] = useState('dashboard');

  return (
    <div>
      {/* Simple top nav bar to switch between your 3 screens */}
      <nav style={{ padding: '12px 20px', display: 'flex', gap: '12px', borderBottom: '1px solid #333' }}>
        <button onClick={() => setCurrentPage('dashboard')}>Dashboard</button>
        <button onClick={() => setCurrentPage('planner')}>Workout Plan</button>
        <button onClick={() => setCurrentPage('library')}>Form Library</button>
      </nav>

      {/* Only renders the component that matches currentPage */}
      {currentPage === 'dashboard' && (<Dashboard onGenerate={() => setCurrentPage('planner')} />)}
      {currentPage === 'planner' && ( <FormTutor  onOpenLibrary={() => setCurrentPage('library')}/>)}
      {currentPage === 'library' && (<Workout  onBackToPlan={() => setCurrentPage('planner')}/>)}
    </div>
  );
}