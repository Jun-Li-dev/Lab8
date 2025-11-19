import React, { useState } from 'react';
import './App.css';
import Quiz from './components/Quiz';
import Home from './components/Home';

function App() {
    const [page, setPage] = useState('home');
    const [lastAttempt, setLastAttempt] = useState(null);

    const startQuiz = () => setPage('quiz');

    const goHome = (attempt) => {
        if (attempt) setLastAttempt(attempt);
        setPage('home');
    };

    return (
        <div className="App">
            <header className="App-header">
                {page === 'home' 
                    ? <Home startQuiz={startQuiz} lastAttempt={lastAttempt} />
                    : <Quiz goHome={goHome} />}
            </header>
        </div>
    );
}

export default App;
