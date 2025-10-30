import React, { useState } from 'react';

const Notepad = () => {
    const [note, setNote] = useState('Start typing your notes here...');
    
    return (
        <div className="notepad-container" style={{ padding: '20px', width: '100%' }}>
            <h2 style={{ color: '#333333', marginBottom: '15px' }}>Notepad</h2>
            <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Write your thoughts..."
                style={{
                    width: '90%',
                    height: '300px',
                    padding: '15px',
                    fontSize: '1em',
                    border: '1px solid #ccc',
                    borderRadius: '10px',
                    backgroundColor: '#FFFFFF', // Changed to White background
                    color: '#333333', // Changed to Dark text
                    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
                    resize: 'none'
                }}
            />
        </div>
    );
};

export default Notepad;