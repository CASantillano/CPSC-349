import { useState } from 'react';
import Dashboard from './pages/Dashboard';
import Form from './pages/Form';
import Workout from './pages/Workout';

export default function App() {
  // Tracks which screen is currently visible
  const [currentPage, setCurrentPage] = useState('dashboard');

  // save selections
  const [generatedWorkout, setGeneratedWorkout] = useState([]);
  const [selectedEquipment, setSelectedEquipment] = useState([]);
  const [selectedMuscles, setSelectedMuscles] = useState([]);

  async function handleGenerate() {
    // default and generate workout button
    const defaultWorkout = [
            { title: "Plank", sets: 3, reps: 10 },
            { title: "Glute Bridge", sets: 3, reps: 12 },
            { title: "Standing Calf Raises", sets: 3, reps: 10 }
    ];
    setGeneratedWorkout(defaultWorkout);
    setCurrentPage('planner')
  }

  return (
    <div>
      {/* Simple top nav bar to switch between your 3 screens 
        Delete after developing*/}
      <nav style={{ padding: '12px 20px', display: 'flex', gap: '12px', borderBottom: '1px solid #333' }}>
        <button onClick={() => setCurrentPage('dashboard')}>Dashboard</button>
        <button onClick={() => setCurrentPage('planner')}>Workout Plan</button>
        <button onClick={() => setCurrentPage('library')}>Form Library</button>
      </nav>

      {/* Only renders the component that matches currentPage */}
      {currentPage === 'dashboard' && (<Dashboard selectedEquipment={selectedEquipment}
                                                  setSelectedEquipment={setSelectedEquipment}
                                                  selectedMuscles={selectedMuscles}
                                                  setSelectedMuscles={setSelectedMuscles}
                                                  onGenerate={handleGenerate}/>)}
      {currentPage === 'planner' && (<Workout generatedWorkout={generatedWorkout}
                                              setGeneratedWorkout={setGeneratedWorkout}
                                              selectedEquipment={selectedEquipment}
                                              selectedMuscles={selectedMuscles}
                                              onOpenLibrary={() => setCurrentPage('library')}/>)}
      {currentPage === 'library' && (<Form  onBackToPlan={() => setCurrentPage('planner')}/>)}
    </div>
  );
}