import './dashboard.css';

export default function Dashboard({onGenerate}) {
    return (
        <div>
   <h1 className="text">Gym</h1>
    <hr style={{border: 'none', height: '3px', backgroundColor: 'darkred'}} />
    <div className="main-container">

        {/* equipment options */}
        <section className="left">
            <p className="text" style={{fontSize: 'x-large'}}>Select the equipment you have available:</p>
            <div className="options-container">
                <div className="left-options">
                    <label className="option">
                        <input type="checkbox" name="equipment" value="kettlebells" defaultChecked />
                        <span className="checkmark"></span>
                        <span className="text" style={{ fontSize: '22px' }}>Kettlebells</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" name="equipment" value="dumbbells" defaultChecked />
                        <span className="checkmark"></span>
                        <span className="text" style={{ fontSize: '22px' }}>Dumbbells</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" name="equipment" value="barbell-and-plates" defaultChecked />
                        <span className="checkmark"></span>
                        <span className="text" style={{ fontSize: '22px' }}>Barbell &amp; plates</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" name="equipment" value="treadmill" />
                        <span className="checkmark"></span>
                        <span className="text" style={{ fontSize: '22px' }}>Treadmill</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" name="equipment" value="stationary-bike" />
                        <span className="checkmark"></span>
                        <span className="text" style={{ fontSize: '22px' }}>Stationary Bike</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" name="equipment" value="rowing-machine" />
                        <span className="checkmark"></span>
                        <span className="text" style={{ fontSize: '22px' }}>Rowing Machine</span>
                    </label>
                </div>

                <div className="right-options">
                    <label className="option">
                        <input type="checkbox" name="equipment" value="adjustable-bench" defaultChecked />
                        <span className="checkmark"></span>
                        <span className="text" style={{ fontSize: '22px' }}>Adjustable Bench</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" name="equipment" value="leg-press-machine" />
                        <span className="checkmark"></span>
                        <span className="text" style={{ fontSize: '22px' }}>Leg Press Machine</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" name="equipment" value="leg-extension-machine" />
                        <span className="checkmark"></span>
                        <span className="text" style={{ fontSize: '22px' }}>Leg Extension Machine</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" name="equipment" value="lat-pulldown-machine" />
                        <span className="checkmark"></span>
                        <span className="text" style={{ fontSize: '22px' }}>Lat Pulldown Machine</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" name="equipment" value="chest-press-machine" />
                        <span className="checkmark"></span>
                        <span className="text" style={{ fontSize: '22px' }}>Chest Press Machine</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" name="equipment" value="cable-tower" />
                        <span className="checkmark"></span>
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
                        <input type="checkbox" name="muscle" value="chest" defaultChecked />
                        <span className="checkmark"></span>
                        <span className="text" style={{ fontSize: '22px' }}>Chest</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" name="muscle" value="back" defaultChecked />
                        <span className="checkmark"></span>
                        <span className="text" style={{ fontSize: '22px' }}>Back</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" name="muscle" value="shoulders" />
                        <span className="checkmark"></span>
                        <span className="text" style={{ fontSize: '22px' }}>Shoulders</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" name="muscle" value="biceps" />
                        <span className="checkmark"></span>
                        <span className="text" style={{ fontSize: '22px' }}>Biceps</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" name="muscle" value="triceps" />
                        <span className="checkmark"></span>
                        <span className="text" style={{ fontSize: '22px' }}>Triceps</span>
                    </label>
                </div>

                <div className="right-options">
                    <label className="option">
                        <input type="checkbox" name="muscle" value="core" defaultChecked />
                        <span className="checkmark"></span>
                        <span className="text" style={{ fontSize: '22px' }}>Core</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" name="muscle" value="quads" />
                        <span className="checkmark"></span>
                        <span className="text" style={{ fontSize: '22px' }}>Quads</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" name="muscle" value="hamstrings" />
                        <span className="checkmark"></span>
                        <span className="text" style={{fontSize: '22px'}}>Hamstrings</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" name="muscle" value="glutes" />
                        <span className="checkmark"></span>
                        <span className="text" style={{fontSize: '22px'}}>Glutes</span>
                    </label>
                    <label className="option">
                        <input type="checkbox" name="muscle" value="calves" />
                        <span className="checkmark"></span>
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
