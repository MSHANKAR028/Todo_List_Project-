import React, { useState } from 'react';
import logo from '../assets/logo.JPG'; 
import './LoginPage.css';

const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    
    console.log('Attempting to log in with:', email, password);

    let userName = 'User'; 
    if (email) {
      const namePart = email.split('@')[0];
      userName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
    }

    if (onLogin) {
        onLogin(userName);
    }
  };

  return (
    <div className='login-container'>
      <img src={logo} alt="TodoList logo" className="login-logo" />

      <h1 className='login-greeting'>Welcome Back</h1>
      <h2 className='login-prompt'>Please Login</h2>

      <form className='login-form' onSubmit={handleLogin}>
        <div className='input-group'>
          <label htmlFor='email'>Email</label>
          <input 
            type='email' 
            id='email' 
            className='login-input' 
            placeholder=' '
            required 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className='input-group'>
          <label htmlFor='password'>Password</label>
          <input 
            type='password' 
            id='password' 
            className='login-input' 
            placeholder=' ' 
            required 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type='submit' className='login-button'>
          Login
        </button>
      </form>

      <p className='signup-text'>
        Don't have an account? <a href="/signup" className='signup-link'>Sign Up</a>
      </p>
    </div>
  );
};

export default LoginPage;