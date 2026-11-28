import './workout.css';

export default function Workout({ onBackToPlan }) {
    return (
        <main className="page-glue">
            <button type="button" className="back-btn" onClick={onBackToPlan}>Back to Excercise List
            </button>
            <div className="hero-container">
                <div className="left-column">
                    <p className="small-label" style={{ color: 'red' }}>FIND YOUR MOVEMENT</p>
                    <h1>PERFECT YOUR<br /><span>FORM.</span></h1>
                </div>
                <div className="right-column">
                    <p>Search our workout library for a video demonstration.</p>
                </div>
            </div>

            <form className="search-bar">
                <input type="search" placeholder="Search here" />
                <button>Search</button>
            </form>

            <h2 className="library">Exercise Library</h2>
            <div className="workout-section">
                <ul className="workout-list">
                    <li>
                        <button type="button" data-video="https://www.youtube.com/embed/6B7x-N08n6g?si=uGZyOOB63oBl7k7P">
                            Bench Press
                        </button>
                    </li>
                    <li><button type="button">Tricep Extension</button></li>
                    <li><button type="button">Shoulder Press</button></li>
                    <li><button type="button">Squat</button></li>
                    <li><button type="button">Preacher Curls</button></li>
                </ul>

                <div className="workout-display">
                    <h2>Bench Press</h2>
                    <iframe
                        id="base-play"
                        src="https://www.youtube.com/embed/SCVCLChPQFY?si=_Kn8TpR_pfZI1YeQ"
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