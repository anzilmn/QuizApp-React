import React from 'react';

const ResultsHistory = ({ allResults }) => {

    // Simple table styles for display
    const tableStyles = {
        container: {
            margin: '30px auto',
            maxWidth: '800px',
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
        },
        heading: {
            color: '#1e3a8a',
            fontSize: '2em',
            borderBottom: '2px solid #e0f2fe',
            paddingBottom: '10px',
            marginBottom: '20px',
        },
        table: {
            width: '100%',
            borderCollapse: 'collapse',
            marginTop: '20px',
        },
        th: {
            backgroundColor: '#1e3a8a',
            color: 'white',
            padding: '12px',
            textAlign: 'left',
            border: '1px solid #1e3a8a',
        },
        td: {
            padding: '12px',
            border: '1px solid #e0f2fe',
            textAlign: 'left',
        },
        rowSuccess: {
            backgroundColor: '#f0fdf4', // Light green
        },
        rowFail: {
            backgroundColor: '#fef2f2', // Light red
        },
        noResults: {
            textAlign: 'center',
            color: '#4a5568',
            fontSize: '1.2em',
            padding: '20px',
        }
    };


    if (allResults.length === 0) {
        return (
            <div style={tableStyles.container}>
                <h2 style={tableStyles.heading}>📊 Past Exam Results</h2>
                <p style={tableStyles.noResults}>
                    You haven't completed any quizzes yet. Go to the Home page to start one!
                </p>
            </div>
        );
    }
    
    // Sort results by date (newest first, since we prepend in App.jsx)
    const sortedResults = [...allResults]; 

    return (
        <div style={tableStyles.container}>
            <h2 style={tableStyles.heading}>📊 Past Exam Results ({sortedResults.length} Total)</h2>
            <table style={tableStyles.table}>
                <thead>
                    <tr>
                        <th style={tableStyles.th}>#</th>
                        <th style={tableStyles.th}>Date & Time</th>
                        <th style={tableStyles.th}>Score</th>
                        <th style={tableStyles.th}>Status</th>
                        <th style={tableStyles.th}>Time Taken</th>
                    </tr>
                </thead>
                <tbody>
                    {sortedResults.map((result, index) => {
                        // Determine status and background color
                        const isPassing = result.score >= (result.total / 2); // Simple passing logic
                        let rowStyle = isPassing ? tableStyles.rowSuccess : tableStyles.rowFail;
                        rowStyle = { ...rowStyle, color: 'black' };

 
                        return (
                            <tr key={index} style={rowStyle}>
                                <td style={tableStyles.td}>{sortedResults.length - index}</td>
                                <td style={tableStyles.td}>{result.date}</td>
                                <td style={tableStyles.td}>a
                                    **{result.score} / {result.total}**
                                </td>
                                <td style={{...tableStyles.td, fontWeight: '700'}}>
                                    {result.timedOut ? 'TIME OUT ⌛' : (isPassing ? 'PASSED ✅' : 'FAILED ❌')}
                                </td>
                                <td style={tableStyles.td}>
                                    {result.timeTaken}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default ResultsHistory;