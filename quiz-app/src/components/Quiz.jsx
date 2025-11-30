// src/components/Quiz.jsx - FINAL VERSION with Result Saving Logic

import React, { useState, useEffect } from 'react';
// Note: Component now accepts quizQuestions and saveResult as props
function Quiz({ quizQuestions, saveResult }) {
    // QUIZ STATE
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);
    
    // Scored Feedback
    const [answerHistory, setAnswerHistory] = useState([]);

    // Timer
    const totalTimeSeconds = 620; 
    const [timeLeft, setTimeLeft] = useState(totalTimeSeconds);
    const [isTimeUp, setIsTimeUp] = useState(false);
    
    // To store the final time taken
    const [timeTakenText, setTimeTakenText] = useState('');


    // --- HELPERS (Defined before useEffect) ---

    const formatTime = (totalSeconds) => {
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    };

    // --- CENTRAL HANDLER TO END QUIZ (Defined before useEffect) ---
    const handleQuizEnd = (timedOut = false) => {
        
        const timeElapsed = totalTimeSeconds - timeLeft;
        const finalTimeText = timedOut 
            ? 'Time Limit Reached'
            : formatTime(timeElapsed);
        
        setTimeTakenText(finalTimeText);

        const resultObject = {
            date: new Date().toLocaleString(), // Current date and time
            score: score,
            total: quizQuestions.length,
            timeTaken: finalTimeText,
            timedOut: timedOut,
        };

        // Call the prop function to save the result
        if (saveResult) {
            saveResult(resultObject);
        }

        setShowResult(true);
    }
    
    // --- EFFECTS ---

    // 1. Timer Logic
    useEffect(() => {
        if (showResult || isTimeUp) return;

        const timer = setInterval(() => {
            setTimeLeft(prevTime => {
                if (prevTime <= 1) {
                    clearInterval(timer);
                    setIsTimeUp(true);
                    // FIXED: handleQuizEnd is now declared above
                    handleQuizEnd(true); 
                    return 0;
                }
                return prevTime - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    // FIXED: handleQuizEnd added to dependency array
    }, [showResult, isTimeUp, handleQuizEnd]); 


    // --- HANDLERS (Must also be defined before the return JSX) ---

    const handleOptionClick = (selectedOptionIndex) => {
        if (quizQuestions.length === 0 || showResult) return;

        const currentQ = quizQuestions[currentQuestion];
        const isCorrect = selectedOptionIndex === currentQ.answer;

        // 1. Update score
        if (isCorrect) {
            setScore(prevScore => prevScore + 1);
        }

        // 2. Record answer history
        setAnswerHistory(prevHistory => [...prevHistory, {
            questionText: currentQ.question,
            options: currentQ.options,
            correctAnswerIndex: currentQ.answer,
            userAnswerIndex: selectedOptionIndex,
            isCorrect: isCorrect
        }]);

        // 3. Determine the next step
        const nextQuestion = currentQuestion + 1;
        
        if (nextQuestion < quizQuestions.length) {
            setCurrentQuestion(nextQuestion);
        } else {
            // Call the end function when the last question is answered
            handleQuizEnd(false); 
        }
    };

    const resetQuiz = () => {
        setCurrentQuestion(0);
        setScore(0);
        setShowResult(false);
        setAnswerHistory([]); // Reset history
        setTimeLeft(totalTimeSeconds); // Reset timer
        setIsTimeUp(false); // Reset time status
        setTimeTakenText(''); // Reset time taken text
    };

    // --- RENDER LOGIC ---
    
    // Check for empty questions list
    if (quizQuestions.length === 0) {
        return (
            <div style={styles.quizContainer}>
                <p style={styles.noQuestionsText}>No quiz questions available. Please check the Admin Panel.</p>
            </div>
        );
    }

    // Display the Results Page
    if (showResult) {
        return (
            <div style={styles.resultContainer}>
                <h1 style={styles.resultHeading}>Quiz Results 🏆</h1>
                <p style={styles.resultText}>
                    You scored **{score}** out of **{quizQuestions.length}** questions.
                </p>
                {isTimeUp ? (
                    <p style={{...styles.resultText, color: styles.incorrectColor, fontWeight: '700'}}>
                        Time ran out!
                    </p>
                ) : (
                    // Display time taken if not timed out
                    <p style={styles.resultText}>
                        Time taken: **{timeTakenText}**
                    </p>
                )}
                
                <button onClick={resetQuiz} style={styles.resetButton}>
                    Try Again
                </button>

                {/* --- Scored Feedback Review Section --- */}
                <div style={styles.reviewSection}>
                    <h2 style={styles.reviewHeading}>Review Your Answers</h2>
                    {answerHistory.map((historyItem, index) => (
                        <div 
                            key={index} 
                            style={{
                                ...styles.reviewItem,
                                borderLeftColor: historyItem.isCorrect ? styles.correctColor : styles.incorrectColor
                            }}
                        >
                            <p style={styles.reviewQuestion}>
                                {index + 1}. {historyItem.questionText}
                            </p>
                            <p style={{
                                ...styles.reviewAnswer,
                                color: historyItem.isCorrect ? styles.correctColor : styles.incorrectColor
                            }}>
                                Your Answer: {historyItem.options[historyItem.userAnswerIndex]}
                                {historyItem.isCorrect ? ' ✅' : ' ❌'}
                            </p>
                            {!historyItem.isCorrect && (
                                <p style={styles.reviewCorrectAnswer}>
                                    Correct Answer: {historyItem.options[historyItem.correctAnswerIndex]}
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // Display the Question Page
    const questionData = quizQuestions[currentQuestion];
    const isLowTime = timeLeft <= 30; // 30 seconds left

    return (
        <div style={styles.quizContainer}>
            {/* --- Timer Display --- */}
            <div 
                style={{
                    ...styles.timerContainer,
                    color: isLowTime ? styles.incorrectColor : styles.primaryBlue,
                    borderColor: isLowTime ? styles.incorrectColor : '#ddd',
                    animation: isLowTime ? 'pulse 1s infinite' : 'none'
                }}
            >
                Time Remaining: {formatTime(timeLeft)}
            </div>

            <div style={styles.questionSection}>
                <div style={styles.questionCount}>
                    <span>Question {currentQuestion + 1}</span>/{quizQuestions.length}
                </div>
                <div style={styles.questionText}>
                    {questionData.question}
                </div>
            </div>

            <div style={styles.answerSection}>
                {questionData.options.map((option, index) => (
                    <button 
                        key={index} 
                        onClick={() => handleOptionClick(index)}
                        style={styles.optionButton}
                    >
                        {option}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default Quiz;


// --- INLINE STYLES OBJECT (UNTOUCHED) ---
const styles = {
    // Colors
    primaryBlue: '#1e3a8a',
    lightBlue: '#e0f2fe',
    darkText: '#1a202c',
    grayText: '#4a5568',
    white: 'white',
    lightGray: '#f4f7f6',
    
    // NEW Colors for Feedback
    correctColor: '#10b981', // Green
    incorrectColor: '#ef4444', // Red

    // Containers
    quizContainer: {
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
        padding: '40px',
        maxWidth: '600px',
        width: '90%',
        minHeight: '400px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        margin: '30px auto',
    },

    // Timer Styles (NEW)
    timerContainer: {
        padding: '10px 20px',
        borderRadius: '8px',
        backgroundColor: '#f9f9f9',
        border: '1px solid #ddd',
        textAlign: 'center',
        fontWeight: '700',
        fontSize: '1.2em',
        marginBottom: '30px',
        alignSelf: 'center',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        width: '80%',
    },

    // Question Section
    questionSection: {
        marginBottom: '30px',
    },
    questionCount: {
        fontSize: '1.1em',
        fontWeight: '500',
        color: '#4a5568',
        marginBottom: '10px',
        borderBottom: '2px solid #edf2f7',
        paddingBottom: '10px',
    },
    questionText: {
        fontSize: '1.5em',
        fontWeight: '700',
        color: '#1a202c',
        lineHeight: '1.5',
    },

    // Answer Section
    answerSection: {
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
        marginTop: 'auto', // Push answers to the bottom
    },
    optionButton: {
        backgroundColor: '#ffffff',
        color: '#1e3a8a',
        border: '2px solid #1e3a8a',
        borderRadius: '8px',
        padding: '15px 20px',
        fontSize: '1.1em',
        fontWeight: '600',
        cursor: 'pointer',
        textAlign: 'left',
        outline: 'none',
        transition: 'background-color 0.2s',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
        width: '100%',
    },
    
    // Results Page
    resultContainer: {
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
        padding: '50px',
        maxWidth: '650px', // Wider to accommodate review section
        width: '90%',
        textAlign: 'center',
        margin: '30px auto',
    },
    resultHeading: {
        color: '#1e3a8a',
        fontSize: '2.2em',
        marginBottom: '10px',
    },
    resultText: {
        fontSize: '1.4em',
        color: '#4a5568',
        marginBottom: '30px',
    },
    resetButton: {
        backgroundColor: '#1e3a8a',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        padding: '12px 30px',
        fontSize: '1.1em',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'background-color 0.2s',
        minWidth: '150px',
    },
    noQuestionsText: {
        fontSize: '1.2em',
        color: '#4a5568',
        textAlign: 'center',
    },

    // Review Section Styles (NEW)
    reviewSection: {
        marginTop: '40px',
        maxHeight: '400px',
        overflowY: 'auto',
        padding: '10px',
        borderTop: '2px solid #edf2f7',
        textAlign: 'left',
    },
    reviewHeading: {
        color: '#1e3a8a',
        fontSize: '1.5em',
        paddingBottom: '10px',
        borderBottom: '1px solid #e0f2fe',
        marginBottom: '20px',
    },
    reviewItem: {
        padding: '15px',
        marginBottom: '15px',
        borderRadius: '8px',
        backgroundColor: '#f8fafc',
        borderLeftWidth: '5px',
        borderLeftStyle: 'solid',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
    },
    reviewQuestion: {
        fontWeight: '600',
        color: '#1a202c',
        margin: '0 0 8px 0',
        fontSize: '1.05em',
    },
    reviewAnswer: {
        fontWeight: '500',
        margin: '0 0 5px 0',
        fontSize: '1em',
    },
    reviewCorrectAnswer: {
        fontWeight: '500',
        color: '#10b981',
        margin: 0,
        fontStyle: 'italic',
        fontSize: '0.95em',
    }
};

/* NOTE: Since inline styles do not support CSS keyframe animations, 
I am including a brief CSS setup for the 'pulse' animation here. 
If this component is used within a larger React app that uses a global CSS file, 
you would add this to that file.

@keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.02); }
    100% { transform: scale(1); }
}

*/