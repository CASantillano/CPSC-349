import { useState } from 'react';
import './form.css';

const exercises = [
    {   title: "Bench Press",
        muscleGroup: "Chest",
        equipment: ["barbell", "bench", "dumbbell"],
        video: "https://www.youtube.com/embed/SCVCLChPQFY?si=_Kn8TpR_pfZI1YeQ"
    },
    {   title: "Shoulder Press",
        muscleGroup: "Shoulders",
        equipment: ["dumbbell", "barbell", "cable", "kettlebell", "bench"],
        video: "https://www.youtube.com/embed/0JfYxMRsUCQ?si=9cl9tYNpnUyFJrKB"
    },
    {   title: "Tricep Extension",
        muscleGroup: "Triceps",
        equipment: ["cable", "dumbbell"],
        video: "https://www.youtube.com/embed/LxfT82QtX84?si=zEvUVQQzMy3klyE6"
    },
    {   title: "Lat Pulldown",
        muscleGroup: "Back",
        equipment: ["cable", "latpull"],
        video: "https://www.youtube.com/embed/AOpi-p0cJkc?si=FVUFA9rDLakY6c1J"
    },
    {   title: "Romanian Deadlift",
        muscleGroup: "Hamstrings",
        equipment: ["barbell", "dumbbell", "kettlebell"],
        video: "https://www.youtube.com/embed/7j-2w4-P14I?si=kjPw1GPhfryB7rbO"
    },
    {   title: "Goblet Squat",
        muscleGroup: "Quads",
        equipment: ["dumbbell", "kettlebell"],
        video: "https://www.youtube.com/embed/CkFzgR55gho?si=IxwJeu8yeLm0NgqZ"
    },
    {
        title: "Glute Bridge",
        muscleGroup: "Glutes",
        equipment: ["barbell", "dumbbell", "kettlebell", "bench", "none"],
        video: "https://www.youtube.com/embed/OUgsJ8-Vi0E?si=8N3N02BHXPf1-kgv"
    },
    {
        title: "Bicep Curl",
        muscleGroup: "Biceps",
        equipment: ["dumbbell", "barbell", "cable", "kettlebell"],
        video: "https://www.youtube.com/embed/cBSD6mQIPQk?si=00GYcrWvvQinSvls"
    },
    {
        title: "Plank",
        muscleGroup: "Core",
        equipment: ["none"],
        video: "https://www.youtube.com/embed/u6ZelKyUM6g?si=nWqgMVmvVvUA6eJ4"
    },
    {
        title: "Standing Calf Raise",
        muscleGroup: "Calves",
        equipment: ["dumbbell", "kettlebell", "barbell", "none"],
        video: "https://www.youtube.com/embed/wxwY7GXxL4k?si=sIrj58cOkURKNkJT"
    }
];

export default function Form({ onBackToDashboard, onBackToPlan }) {

    // bench press is selected by default
    const [selectedExercise, setSelectedExercise] = useState(exercises[0]);
    
    //search bar
    const [searchTerm, setSearchTerm] = useState("");
    const filteredExcercises = exercises.filter((excercise) => {
        const search = searchTerm.toLowerCase();
        return (
            excercise.title.toLowerCase().includes(search) ||
            excercise.muscleGroup.toLowerCase().includes(search)
        )
    });

    return (
        <main className="page-glue">
            <div className='title'>
                <button type="button" className="back-btn" onClick={onBackToPlan}>Back to Excercise List</button>
                <button type='button' className="back-btn" onClick={onBackToDashboard}>Back to Selections</button>
            </div>
            <div className="hero-container">
                <div className="left-column">
                    <h1>PERFECT YOUR<br /><span>FORM.</span></h1>
                </div>
                <div className="right-column">
                    <p>Search our workout library for a video demonstration {'(By Excercise Name or Specific Muscle'})</p>
                </div>
            </div>

            <div className="search-bar">
                <input
                    type="search"
                    placeholder="Search here"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/*excercise options*/}
            <h2 className="library">Exercise Library</h2>
            <div className="workout-section">
                <ul className="workout-list">
                    {filteredExcercises.map((exercise) => (
                                    <li
                                        key={exercise.title}
                                        className={
                                            selectedExercise.title === exercise.title ? 'active' : ''
                                        }
                                    >
                                        <button
                                            type="button"
                                            onClick={() => setSelectedExercise(exercise)}
                                        >
                                            {exercise.title}
                                        </button>
                                    </li>
                                ))}
                </ul>
                
                {/*Video player*/}
                <div className="workout-display">
                    <h2>{selectedExercise.title}</h2>
                    <iframe
                        id="base-play"
                        src={selectedExercise.video}
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    ></iframe>
                </div>
            </div>
        </main>
    );
}