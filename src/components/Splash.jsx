import React from 'react'
import logo from '../assets/logo.JPG'
import './Splash.css' 

const Splash = ({ onProceed }) => { 
  return (
    <div className='splash-container'>
        <div 
            className='splash-bx' 
            onClick={onProceed}
            style={{ cursor: 'pointer' }}
        >
             <img src={logo} alt="TodoList logo" className="splash-logo" />
              
        </div>
    </div>
  )
}

export default Splash