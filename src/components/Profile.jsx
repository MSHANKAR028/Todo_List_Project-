// Profile.jsx (MODIFIED for Light Theme)

import React from 'react';

const Profile = ({ userName = 'User', onSignOut }) => {

    const buttonStyle = {
        padding: '10px 20px',
        backgroundColor: '#007BFF', // Changed to Bright Blue Accent
        color: '#FFFFFF', // White text
        border: 'none',
        borderRadius: '10px',
        fontSize: '1em',
        fontWeight: 'bold',
        cursor: 'pointer',
        marginTop: '20px',
        transition: 'background-color 0.2s'
    };
    
    const hoverStyle = (e) => {
        e.target.style.backgroundColor = '#0056b3'; // Darker blue on hover
    };

    const leaveStyle = (e) => {
        e.target.style.backgroundColor = '#007BFF';
    };

    return (
        <div className="profile-container" style={{ padding: '20px' }}>
            <h2 style={{ color: '#333333' }}>User Profile</h2>
            <div style={{ 
                backgroundColor: '#FFFFFF', // Changed to White Card background
                borderRadius: '15px', 
                padding: '30px', 
                maxWidth: '400px', 
                margin: '20px auto', 
                boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)' 
            }}>
                <p style={{ fontSize: '1.5em', margin: '10px 0', color: '#333333' }}>
                    Welcome, <strong>{userName}</strong>!
                </p>
                <p style={{ color: '#666666', marginBottom: '20px' }}>
                    Click below to securely sign out.
                </p>

                <button 
                    style={buttonStyle} 
                    onClick={onSignOut}
                    onMouseEnter={hoverStyle}
                    onMouseLeave={leaveStyle}
                >
                    Sign Out
                </button>
            </div>
        </div>
    );
};

export default Profile;