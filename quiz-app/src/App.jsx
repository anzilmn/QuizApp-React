// src/App.jsx

import React, { useState } from 'react';

import './App.css';
import Quiz from './components/Quiz.jsx';
import Admin from './components/Admin.jsx';
// NEW: Import the Results History component
import ResultsHistory from './components/ResultsHistory.jsx'; 

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { QuizData as initialQuizData } from './data/QuizData.js';


function App() {

    const [quizQuestions, setQuizQuestions] = useState(initialQuizData);

    // 1. NEW STATE: Array to store all historical results
    const [allResults, setAllResults] = useState([]);

    const updateQuestions = (newQuestions) => {
        setQuizQuestions(newQuestions);
    };

    // 2. NEW FUNCTION: To save a single result from the Quiz component
    const saveResult = (newResult) => {
        // Add the new result to the start of the array
        setAllResults(prevResults => [newResult, ...prevResults]);
        console.log("Result saved:", newResult); // Debug check
    };

    return (
        <Router>
            <div className="App">
                <header className="App-header">
                    <h1>React MCQ Quiz App</h1>
                    <nav className="navbar">
                        <Link to="/" className="nav-link">Home (Quiz)</Link>
                        {/* 3. NEW LINK */}
                        <Link to="/results" className="nav-link">Exam Results</Link>
                        <Link to="/admin" className="nav-link">Admin Panel</Link>
                    </nav>
                </header>
                <main>
                    <Routes>
                        <Route
                            path="/"
                            // 4. PASS saveResult FUNCTION TO QUIZ
                            element={<Quiz quizQuestions={quizQuestions} saveResult={saveResult} />}
                        />
                        {/* 5. NEW ROUTE for Results History */}
                        <Route
                            path="/results"
                            element={<ResultsHistory allResults={allResults} />}
                        />
                        <Route
                            path="/admin"
                            element={
                                <Admin
                                    quizQuestions={quizQuestions}
                                    setQuizQuestions={updateQuestions}
                                />
                            }
                        />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;