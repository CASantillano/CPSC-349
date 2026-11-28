import './form.css';

export default function FormTutor({ onOpenLibrary }) {
    return (
        <main className="page-glue">
            <h1>Workout Plan</h1>
            <div className="layout">
                <div className="workout-feed">
                    <div className="Current-workout">
                        <h2>Today</h2>
                        <div className="Workout-desc">
                            <div className="stat-card">
                                <div className="stat-header">
                                    <span>Total Workout</span>
                                    <span>Time:</span>
                                </div>
                                <span className="stat-value">60 min.</span>
                            </div>
                            <div className="stat-card">
                                <div className="stat-header">
                                    <span>Recovery</span>
                                    <span>Time:</span>
                                </div>
                                <span className="stat-value">1 day</span>
                            </div>
                        </div>
                    </div>
                    <div className="exercise-list">
                        <h2>Your Exercises</h2>
                        <div className="exercise-card">
                            <div className="exercise-details">
                                <h3>Bench press</h3>
                                <p>3 sets x 10 reps</p>
                            </div>
                        </div>
                        <div className="exercise-card">
                            <div className="exercise-details">
                                <h3>Tricep Extension</h3>
                                <p>3 sets x 12 reps</p>
                            </div>
                        </div>
                        <div className="exercise-card">
                            <div className="exercise-details">
                                <h3>Shoulder Press</h3>
                                <p>3 sets x 12 reps</p>
                            </div>
                        </div>
                        <div className="exercise-card">
                            <div className="exercise-details">
                                <h3>Squats</h3>
                                <p>3 sets x 12 reps</p>
                            </div>
                        </div>
                        <div className="exercise-card">
                            <div className="exercise-details">
                                <h3>Preacher Curls</h3>
                                <p>3 sets x 12 reps</p>
                            </div>
                        </div>
                        <button type="button" className="library-btn" onClick={onOpenLibrary}>
                            Form Library
                        </button>
                    </div>
                </div>


                <div className="chatbot-container">
                    <h2> Ai Chat bot</h2>
                    <p> Live chat coming soon</p>
                    <div className="chatbot-input-container">
                        <input type="text" placeholder="Type questions or ask for adjustments" className="chat-input" />
                        <button className="send-btn" aria-label="Send message">
                            <svg viewBox="0 0 24 24" width="22px" height="22px" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff">
                                <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                                <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round" stroke="#CCCCCC" strokeWidth="0.048">
                                </g><g id="SVGRepo_iconCarrier">
                                    <path d="M12 5V19M12 5L6 11M12 5L18 11" stroke="#000000" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                                    </path> </g></svg>
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}