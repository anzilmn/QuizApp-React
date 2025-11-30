// src/components/Admin.jsx - FINAL VERSION WITH EDIT/DELETE (USING PROPS)

import React, { useState } from 'react';
// REMOVED: import { QuizData } from '../data/QuizData'; 
// This component now receives the question data and the setter function via props.


// Function to get initial empty state for the form
const getInitialQuestionState = () => ({
    question: '',
    options: ['', '', '', ''],
    answer: 0, 
});

// Component accepts props: the current question list and the function to update it
function Admin({ quizQuestions, setQuizQuestions }) { // <<< PROP CHANGE HERE

    // --- AUTHENTICATION STATE ---
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loginError, setLoginError] = useState('');
    
    // --- QUESTION MANAGEMENT STATE ---
    const [newQuestion, setNewQuestion] = useState(getInitialQuestionState());
    const [editingIndex, setEditingIndex] = useState(null); 

    // --- AUTHENTICATION HANDLER ---
    const handleLogin = (e) => {
        e.preventDefault();
        if (username === 'admin' && password === 'admin') {
            setIsLoggedIn(true);
            setLoginError('');
        } else {
            setLoginError('Invalid credentials. Hint: admin / admin');
            setIsLoggedIn(false);
        }
    };

    // --- QUESTION MANAGEMENT HANDLERS ---
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewQuestion({ ...newQuestion, [name]: value });
    };

    const handleOptionChange = (index, value) => {
        const updatedOptions = newQuestion.options.map((opt, i) => (
            i === index ? value : opt
        ));
        setNewQuestion({ ...newQuestion, options: updatedOptions });
    };
    
    // Function to clear the form and exit edit mode
    const handleCancelEdit = () => {
        setNewQuestion(getInitialQuestionState());
        setEditingIndex(null);
    };


    // UPDATED: COMBINED ADD/EDIT SUBMISSION HANDLER
    const handleSubmitQuestion = (e) => {
        e.preventDefault();

        // Basic validation
        if (!newQuestion.question.trim() || newQuestion.options.some(opt => !opt.trim())) {
            alert("Please fill in the question and all four options.");
            return;
        }
        
        // Ensure we work with a copy to avoid mutation (essential for React state)
        let updatedQuestions = [...quizQuestions]; 

        if (editingIndex !== null) {
            // --- EDIT LOGIC ---
            // Update the existing question in the copied array
            updatedQuestions[editingIndex] = {...newQuestion};
            alert(`Question Q${editingIndex + 1} updated successfully!`);

        } else {
            // --- ADD LOGIC ---
            updatedQuestions.push({...newQuestion}); 
            alert(`New question added successfully! Total Questions: ${updatedQuestions.length}`);
        }
        
        // Update the state in the parent (App.js)
        setQuizQuestions(updatedQuestions); 
        
        // Reset form
        setNewQuestion(getInitialQuestionState());
        setEditingIndex(null); 
    };

    // IMPLEMENTED: Load question data into the form for editing
    const handleEditQuestion = (indexToEdit) => {
        setEditingIndex(indexToEdit);
        
        // Load the data of the selected question into the form state
        const questionToEdit = quizQuestions[indexToEdit]; // Use prop data
        setNewQuestion({
            question: questionToEdit.question,
            options: [...questionToEdit.options], // Use a copy
            answer: questionToEdit.answer,
        });
        
        // Optional: Scroll to the top of the form
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // IMPLEMENTED: Delete question
    const handleDeleteQuestion = (indexToDelete) => {
        if (window.confirm("Are you sure you want to delete this question?")) {
            
            // Filter the array to create a NEW array without the deleted question
            const updatedQuestions = quizQuestions.filter((_, index) => index !== indexToDelete);
            
            // Update the state in the parent (App.js)
            setQuizQuestions(updatedQuestions);
            
            alert("Question deleted!");
            
            // If the deleted question was the one being edited, reset the form
            if (editingIndex === indexToDelete) {
                setEditingIndex(null);
                setNewQuestion(getInitialQuestionState());
            }
        }
    };


    // --- RENDERING: LOGIN FORM (No change) ---
    if (!isLoggedIn) {
        // ... (Login JSX remains the same)
        return (
            <div className="admin-login-container">
                <h2>Admin Login Required</h2>
                <form onSubmit={handleLogin} className="login-form">
                    {loginError && <p className="login-error">{loginError}</p>}
                    
                    <div className="input-group">
                        <label>Username:</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    
                    <div className="input-group">
                        <label>Password:</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    
                    <button type="submit" className="login-button">
                        Login
                    </button>
                </form>
            </div>
        );
    }

    // --- RENDERING: ADMIN PANEL (LOGGED IN) ---
    return (
        <div className="admin-container">
            <div className="admin-header">
                <h2>Admin Panel: Question Management 🛠️</h2>
                <button onClick={() => setIsLoggedIn(false)} className="logout-button">
                    Logout
                </button>
            </div>
            
            <div className="add-question-section">
                <h3>{editingIndex !== null ? `📝 Editing Question Q${editingIndex + 1}` : '➕ Add New Question'}</h3>
                
                <form onSubmit={handleSubmitQuestion} className="question-form">
                    
                    {/* Question Text Input */}
                    <label>Question:</label>
                    <textarea
                        type="text"
                        name="question"
                        rows="3"
                        value={newQuestion.question}
                        onChange={handleInputChange}
                        placeholder="Enter question text"
                        required
                    />

                    {/* Options Input */}
                    <label>Options (4 total):</label>
                    {newQuestion.options.map((option, index) => (
                        <div key={index} className="option-input-group">
                            <input
                                type="text"
                                value={option}
                                onChange={(e) => handleOptionChange(index, e.target.value)}
                                placeholder={`Option ${index + 1}`}
                                required
                            />
                        </div>
                    ))}
                    
                    {/* Correct Answer Selector */}
                    <label>Correct Answer (Select the option number):</label>
                    <select
                        name="answer"
                        value={newQuestion.answer}
                        onChange={(e) => setNewQuestion({ ...newQuestion, answer: parseInt(e.target.value) })}
                    >
                        <option value={0}>Option 1</option>
                        <option value={1}>Option 2</option>
                        <option value={2}>Option 3</option>
                        <option value={3}>Option 4</option>
                    </select>
                    
                    <div className="form-actions">
                        <button type="submit" className="submit-button">
                            {editingIndex !== null ? 'Update Question' : 'Add Question'}
                        </button>
                        
                        {/* Show Cancel button only when editing */}
                        {editingIndex !== null && (
                            <button 
                                type="button" 
                                onClick={handleCancelEdit} 
                                className="cancel-button"
                            >
                                Cancel Edit
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <hr/>

            {/* List View */}
            <div className="question-list-section">
                <h3>Current Questions ({quizQuestions.length})</h3> {/* Use prop length */}
                <ul className="question-list">
                    {quizQuestions.map((data, index) => ( // Use prop data
                        <li key={index} className="question-item">
                            <span className="q-info">
                                <span className="q-number">Q{index + 1}:</span> 
                                <span className="q-text">{data.question}</span> 
                                <span className="q-answer"> (Correct: Option {data.answer + 1})</span>
                            </span>
                            <div className="q-actions">
                                <button 
                                    onClick={() => handleEditQuestion(index)} 
                                    className="edit-button"
                                    // Disable edit button if another question is already being edited
                                    disabled={editingIndex !== null && editingIndex !== index}
                                >
                                    Edit
                                </button>
                                <button 
                                    onClick={() => handleDeleteQuestion(index)} 
                                    className="delete-button"
                                    disabled={editingIndex !== null}
                                >
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default Admin;