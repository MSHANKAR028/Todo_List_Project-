import React, { useState } from 'react'; 
import { BrowserRouter as Router } from 'react-router-dom';
import Splash from './components/Splash';
import LoginPage from './components/LoginPage'; 
import Dashboard from './components/Dashboard'; 

const App = () => {
  
  const [showSplash, setShowSplash] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState(''); 

  const handleProceed = () => {
    setShowSplash(false); 
  };

  const handleLogin = (name) => {
    setUserName(name); 
    setIsLoggedIn(true);
  };
  
  const handleSignOut = () => {
    setIsLoggedIn(false);
    setShowSplash(true); 
    setUserName('');
  };


  let content;

  if (showSplash) {
    content = <Splash onProceed={handleProceed} />;
  } else if (isLoggedIn) {
    content = <Dashboard userName={userName} onSignOut={handleSignOut} />;
  } else {
    content = <LoginPage onLogin={handleLogin} />;
  }


  return (
    <Router>
      {content}
    </Router>
  );
};

export default App;