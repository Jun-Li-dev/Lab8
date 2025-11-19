import React from 'react';

function Home({ startQuiz, lastAttempt }) {
    return (
        <div style={{ padding: '1.5rem' }} data-testid="home-page">
            <h1>Welcome to the Quiz</h1>
            <p>Click Start Quiz to begin.</p>

            {lastAttempt && (
                <div data-testid="last-attempt">
                    <strong>Last Score:</strong> {lastAttempt.score}/{lastAttempt.count}
                </div>
            )}

            <button 
                onClick={startQuiz} 
                style={{ marginTop: '1rem' }} 
                data-testid="start-button"
            >
                Start Quiz
            </button>
        </div>
    );
}

export default Home;
