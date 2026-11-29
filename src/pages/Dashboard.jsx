import './dashboard.css';

export default function Dashboard({
    selectedEquipment, setSelectedEquipment,
    selectedMuscles, setSelectedMuscles, onGenerate}) {
    return (
        <div>
   <h1 className="text">Gym Guide</h1>
    <hr style={{border: 'none', height: '3px', backgroundColor: 'darkred'}} />
    <div className="main-container">

        {/* equipment options */}
        <section className="left">
            <p className="text" style={{fontSize: 'x-large'}}>Select the equipment you have available:</p>
            <div className="options-container">
                <div className="left-options">
                    <label className="option">
                        <input type="checkbox" checked={selectedEquipment.includes("kettlebell")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedEquipment([...selectedEquipment, "kettlebell"]);
                            } else {
                                setSelectedEquipment(selectedEquipment.filter(item => item !== "kettlebell"));
                            }
                        }}/>
                        <span className="text" style={{ fontSize: '22px' }}>Kettlebells</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" checked={selectedEquipment.includes("dumbbell")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedEquipment([...selectedEquipment, "dumbbell"]);
                            } else {
                                setSelectedEquipment(selectedEquipment.filter(item => item !== "dumbbell"));
                            }
                        }}/>
                        <span className="text" style={{ fontSize: '22px' }}>Dumbbells</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" checked={selectedEquipment.includes("barbell")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedEquipment([...selectedEquipment, "barbell"]);
                            } else {
                                setSelectedEquipment(selectedEquipment.filter(item => item !== "barbell"));
                            }
                        }}/>
                        <span className="text" style={{ fontSize: '22px' }}>Barbell &amp; plates</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" checked={selectedEquipment.includes("Treadmill")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedEquipment([...selectedEquipment, "Treadmill"]);
                            } else {
                                setSelectedEquipment(selectedEquipment.filter(item => item !== "Treadmill"));
                            }
                        }}/>
                        <span className="text" style={{ fontSize: '22px' }}>Treadmill</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" checked={selectedEquipment.includes("bike")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedEquipment([...selectedEquipment, "bike"]);
                            } else {
                                setSelectedEquipment(selectedEquipment.filter(item => item !== "bike"));
                            }
                        }}/>
                        <span className="text" style={{ fontSize: '22px' }}>Stationary Bike</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" checked={selectedEquipment.includes("row")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedEquipment([...selectedEquipment, "row"]);
                            } else {
                                setSelectedEquipment(selectedEquipment.filter(item => item !== "row"));
                            }
                        }}/>
                        <span className="text" style={{ fontSize: '22px' }}>Rowing Machine</span>
                    </label>
                </div>

                <div className="right-options">
                    <label className="option">
                        <input type="checkbox" checked={selectedEquipment.includes("bench")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedEquipment([...selectedEquipment, "bench"]);
                            } else {
                                setSelectedEquipment(selectedEquipment.filter(item => item !== "bench"));
                            }
                        }}/>
                        <span className="text" style={{ fontSize: '22px' }}>Adjustable Bench</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" checked={selectedEquipment.includes("legpress")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedEquipment([...selectedEquipment, "legpress"]);
                            } else {
                                setSelectedEquipment(selectedEquipment.filter(item => item !== "legpress"));
                            }
                        }}/>
                        <span className="text" style={{ fontSize: '22px' }}>Leg Press Machine</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" checked={selectedEquipment.includes("legextension")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedEquipment([...selectedEquipment, "legextension"]);
                            } else {
                                setSelectedEquipment(selectedEquipment.filter(item => item !== "legextension"));
                            }
                        }}/>
                        <span className="text" style={{ fontSize: '22px' }}>Leg Extension Machine</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" checked={selectedEquipment.includes("latpull")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedEquipment([...selectedEquipment, "latpull"]);
                            } else {
                                setSelectedEquipment(selectedEquipment.filter(item => item !== "latpull"));
                            }
                        }}/>
                        <span className="text" style={{ fontSize: '22px' }}>Lat Pulldown Machine</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" checked={selectedEquipment.includes("chestpress")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedEquipment([...selectedEquipment, "chestpress"]);
                            } else {
                                setSelectedEquipment(selectedEquipment.filter(item => item !== "chestpress"));
                            }
                        }}/>
                        <span className="text" style={{ fontSize: '22px' }}>Chest Press Machine</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" checked={selectedEquipment.includes("cable")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedEquipment([...selectedEquipment, "cable"]);
                            } else {
                                setSelectedEquipment(selectedEquipment.filter(item => item !== "cable"));
                            }
                        }}/>
                        <span className="text" style={{ fontSize: '22px' }}>Cable Tower</span>
                    </label>
                </div>
            </div>
        </section>

        {/* muscles options */}
        <section className="right">
            <p className="text" style={{fontSize: 'x-large'}} >Select any muscles you want to target:</p>

            <div className="options-container">
                <div className="left-options">
                    <label className="option">
                        <input type="checkbox" checked={selectedMuscles.includes("Chest")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedMuscles([...selectedMuscles, "Chest"]);
                            } else {
                                setSelectedMuscles(selectedMuscles.filter(item => item !== "Chest"));
                            }
                        }}/>
                        <span className="text" style={{ fontSize: '22px' }}>Chest</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" checked={selectedMuscles.includes("Back")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedMuscles([...selectedMuscles, "Back"]);
                            } else {
                                setSelectedMuscles(selectedMuscles.filter(item => item !== "Back"));
                            }
                        }}/>
                        <span className="text" style={{ fontSize: '22px' }}>Back</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" checked={selectedMuscles.includes("Shoulders")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedMuscles([...selectedMuscles, "Shoulders"]);
                            } else {
                                setSelectedMuscles(selectedMuscles.filter(item => item !== "Shoulders"));
                            }
                        }}/>
                        <span className="text" style={{ fontSize: '22px' }}>Shoulders</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" checked={selectedMuscles.includes("Biceps")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedMuscles([...selectedMuscles, "Biceps"]);
                            } else {
                                setSelectedMuscles(selectedMuscles.filter(item => item !== "Biceps"));
                            }
                        }}/>
                        <span className="text" style={{ fontSize: '22px' }}>Biceps</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" checked={selectedMuscles.includes("Triceps")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedMuscles([...selectedMuscles, "Triceps"]);
                            } else {
                                setSelectedMuscles(selectedMuscles.filter(item => item !== "Triceps"));
                            }
                        }}/>
                        <span className="text" style={{ fontSize: '22px' }}>Triceps</span>
                    </label>
                </div>

                <div className="right-options">
                    <label className="option">
                        <input type="checkbox" checked={selectedMuscles.includes("Core")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedMuscles([...selectedMuscles, "Core"]);
                            } else {
                                setSelectedMuscles(selectedMuscles.filter(item => item !== "Core"));
                            }
                        }}/>
                        <span className="text" style={{ fontSize: '22px' }}>Core</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" checked={selectedMuscles.includes("Quads")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedMuscles([...selectedMuscles, "Quads"]);
                            } else {
                                setSelectedMuscles(selectedMuscles.filter(item => item !== "Quads"));
                            }
                        }}/>
                        <span className="text" style={{ fontSize: '22px' }}>Quads</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" checked={selectedMuscles.includes("Hamstrings")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedMuscles([...selectedMuscles, "Hamstrings"]);
                            } else {
                                setSelectedMuscles(selectedMuscles.filter(item => item !== "Hamstrings"));
                            }
                        }}/>
                        <span className="text" style={{fontSize: '22px'}}>Hamstrings</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" checked={selectedMuscles.includes("Glutes")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedMuscles([...selectedMuscles, "Glutes"]);
                            } else {
                                setSelectedMuscles(selectedMuscles.filter(item => item !== "Glutes"));
                            }
                        }}/>
                        <span className="text" style={{fontSize: '22px'}}>Glutes</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" checked={selectedMuscles.includes("Calves")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                setSelectedMuscles([...selectedMuscles, "Calves"]);
                            } else {
                                setSelectedMuscles(selectedMuscles.filter(item => item !== "Calves"));
                            }
                        }}/>
                        <span className="text" style={{fontSize: '22px'}}>Calves</span>
                    </label>
                </div>
            </div>
        </section>
    </div>
    <div>
        <button className="generate-btn" onClick={onGenerate}>Generate Workout Plan</button>
    </div>
    </div>
            );
}
