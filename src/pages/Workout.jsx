import { useState, useEffect, useRef } from 'react';
import './workout.css';

export default function Workout({
    generatedWorkout, setGeneratedWorkout,
    selectedEquipment, selectedMuscles,
    estimatedMinutes, setEstimatedMinutes,
    recoveryTime, setRecoveryTime,
    onBackToDashboard, onOpenLibrary
 }) {
    const [chat, setChat] = useState("");
    const [messages, setMessages] = useState([]);
    const [isSending, setIsSending] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({behavior: "smooth"});
    }, [messages, errorMessage, isSending]);

    async function handleSendMessage() {
        // if the message is empty or waiting for a reply, return early
        const chatMessage = chat.trim();
        if (!chatMessage || isSending) return;
        setErrorMessage("");
        setMessages((prev) => [
            ...prev, {id: Date.now(), sender:'user', text: chatMessage}
        ]);
        setChat('');
        setIsSending(true);

        // send info to ai
        try{
            const response = await fetch('http://localhost:3001/api/chat', {    
                method: 'POST',
                headers: {
                'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                message: chatMessage,
                workout: generatedWorkout,
                equipment: selectedEquipment,
                muscles: selectedMuscles
                })
        });

        // throw error or extract values from ai response
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || 'Request failed');
        }
        // save messages to display
        if (data.reply) {
            console.log('Gemini reply:', data.reply);
            setMessages((prev) => [...prev, {id: Date.now()+1, sender: 'ai', text: data.reply}]);
        }
        // updates workout list
        if (Array.isArray(data.workout)) {
            setGeneratedWorkout(data.workout);
        }
        if (typeof data.estimatedMinutes === 'number') {
            setEstimatedMinutes(data.estimatedMinutes);
        }
        if (typeof data.recoveryTime === 'number') {
            setRecoveryTime(data.recoveryTime);
        }
        } catch (error) {
            console.error(error);
            setErrorMessage('Error reaching ai')
        } finally {
            setIsSending(false);
        }
    }

    return (
        <main className="page-glue">
            <div className='title'>
                <h1>Workout Plan</h1>
                <button type='button' className="back-btn" onClick={onBackToDashboard}>Back to Selections</button>
            </div>
            <div className="layout">
                <div className="workout-feed">
                    <div className="Current-workout">
                        {/**widget */}
                        <h2>Today</h2>
                        <div className="Workout-desc">
                            <div className="stat-card">
                                <div className="stat-header">
                                    <span className="widget-text">Total Workout</span>
                                    <span className="widget-text">Time:</span>
                                </div>
                                <span className="stat-value">{estimatedMinutes} min.</span>
                            </div>
                            <div className="stat-card">
                                <div className="stat-header">
                                    <span className="widget-text">Recovery</span>
                                    <span className="widget-text">Time:</span>
                                </div>
                                <span className="stat-value">{recoveryTime} Hours</span>
                            </div>
                        </div>
                    </div>

                    {/**excercises */}
                    <div className="exercise-list">
                        <h2>Your Exercises</h2>
                        {generatedWorkout.map((exercise, index) => (
                            <div className="exercise-card" key={index}>
                                <div className="exercise-details">
                                    <h3>{exercise.title}</h3>
                                    <p>{exercise.sets} sets x {exercise.reps} {exercise.unit === 'seconds' ? 'sec' : 'reps'}</p>
                                </div>
                            </div>
                        ))}

                        <button type="button" className="library-btn" onClick={onOpenLibrary}>
                            View Proper Form
                        </button>
                    </div>
                </div>

                {/**chat */}
                <div className="chatbot-container">
                    <h2> Ai Personal Trainer</h2>
                    <div className='chat-messages'>
                        {/**display chat bubbles */}
                        {messages.map((msg) => (
                            <div key={msg.id} className={`chat-bubble ${msg.sender === 'user' ? 'user-bubble' : 'ai-bubble'}`}>{msg.text}</div>
                        ))}
                        {isSending && (<div className='chat-bubble ai-bubble'>Thinking...</div>)}
                        {errorMessage && <p className='chat-error'>{errorMessage}</p>}
                    <div ref={messagesEndRef}/></div>

                    <div className="chatbot-input-container">
                        <input type="text" placeholder="Type questions or ask for adjustments" className="chat-input" value={chat}
                            onChange={(e) => setChat(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    handleSendMessage();
                                }
                            }}
                        />
                        <button type="button" className="send-btn" aria-label="Send message" onClick={handleSendMessage}>
                            <svg viewBox="0 0 24 24" width="22px" height="22px" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff">
                                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                                <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round" stroke="#CCCCCC" strokeWidth="0.048">
                                </g><g id="SVGRepo_iconCarrier">
                                    <path d="M12 5V19M12 5L6 11M12 5L18 11" stroke="#000000" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                                    </path> </g></svg>
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}