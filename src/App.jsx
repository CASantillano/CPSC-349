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
  const [estimatedMinutes, setEstimatedMinutes] = useState(60);
  const [recoveryTime, setRecoveryTime] = useState(24);

  async function handleGenerate() {
    // default and generate workout button
    if (selectedEquipment.length ===0 && selectedMuscles.length ===0) {
      const defaultWorkout = [
        { title: "Plank", sets: 3, reps: 10 },
        { title: "Glute Bridge", sets: 3, reps: 12 },
        { title: "Standing Calf Raises", sets: 3, reps: 10 }
    ];
    setGeneratedWorkout(defaultWorkout);
    setCurrentPage('planner');
    return;
    }
    // if options are selected, replace default workout
    try {
      const response = await fetch('http://localhost:3001/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: "Generate a workout using my selected equipment and target muscles. Include up to 5 excercises max and at least 3",
          workout: [],
          equipment: selectedEquipment,
          muscles: selectedMuscles
        })
    });
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Request failed');
    }
    // updates workout list
    if (Array.isArray(data.workout)) {
        setGeneratedWorkout(data.workout);
        setCurrentPage('planner');
    }
    if (typeof data.estimatedMinutes === 'number') {
      setEstimatedMinutes(data.estimatedMinutes);
    }
    if (typeof data.recoveryTime === 'number') {  
      setRecoveryTime(data.recoveryTime);
    }
    } catch (error) {
        console.error(error);
    }
  }

  return (
    <div>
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
                                              estimatedMinutes={estimatedMinutes}
                                              setEstimatedMinutes={setEstimatedMinutes}
                                              recoveryTime={recoveryTime}
                                              setRecoveryTime={setRecoveryTime}
                                              onBackToDashboard={() => setCurrentPage('dashboard')}
                                              onOpenLibrary={() => setCurrentPage('library')}/>)}
      {currentPage === 'library' && (<Form  onBackToDashboard={() => setCurrentPage('dashboard')}
                                            onBackToPlan={() => setCurrentPage('planner')}/>)}
    </div>
  );
}