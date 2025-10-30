import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css'; 
import './Dashboard.css'; 
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Clock from './Clock'; 
import Notepad from './Notepad';
import Profile from './Profile';
import TodoList from './TodoList';
import homeIcon from '../assets/logo.JPG'; 
import clockIcon from '../assets/4305432.png'; 
import notepadIcon from '../assets/4438839.png';
import profileIcon from '../assets/8608769.png';
import calenderIcon from '../assets/9926396.png';

const DashboardMain = ({ date, userName, getCurrentDayOfWeek }) => (
    <>
      <h1 className="welcome-message">
        Welcome {userName} here is your calendar
      </h1>

      <div className="calendar-card">
        <Calendar
            value={date}
            locale="en-US" 
        />
      </div>

      <div className="greeting">
        <h2>Happy {getCurrentDayOfWeek(date)}!</h2>
        <p>Lets get moving!</p>
      </div>
    </>
);


const Dashboard = ({ userName = 'Guest', onSignOut }) => {
  const [date, setDate] = useState(new Date());

  const getCurrentDayOfWeek = (dateObject) => {
    return dateObject.toLocaleString('en-US', { weekday: 'long' });
  };

  const location = useLocation();

  const getLinkClassName = (path) => {
      const isActive = location.pathname === path;
      return isActive ? "icon active-icon" : "icon"; 
  };
  
  return (
    <div className="dashboard-container">
        
      <div className='main-content-view'>
          <Routes>
              <Route 
                  path="/" 
                  element={<TodoList userName={userName} />} 
              />
              
              <Route path="/calendar" element={
                  <DashboardMain 
                      date={date} 
                      userName={userName} 
                      getCurrentDayOfWeek={getCurrentDayOfWeek} 
                  />
              } />

              <Route path="/clock" element={<Clock />} />
              
              <Route path="/notepad" element={<Notepad />} />
              
              <Route 
                  path="/profile" 
                  element={<Profile userName={userName} onSignOut={onSignOut} />} 
              />
              
              <Route path="*" element={<TodoList userName={userName} />} />
          </Routes>
      </div>

      <div className="nav-icons">
        
        <Link to="/" className={getLinkClassName("/")}>
          <img src={homeIcon} alt="Home" className="nav-icon-img" /> 
        </Link> 
        
        <Link to="/calendar" className={getLinkClassName("/calendar")}>
          <img src={calenderIcon} alt="Calendar" className="nav-icon-img" /> 
        </Link> 

        <Link to="/clock" className={getLinkClassName("/clock")}>
          <img src={clockIcon} alt="Clock" className="nav-icon-img" /> 
        </Link>
        
        <Link to="/notepad" className={getLinkClassName("/notepad")}>
          <img src={notepadIcon} alt="Notepad" className="nav-icon-img" /> 
        </Link>
        
        <Link to="/profile" className={getLinkClassName("/profile")}>
          <img src={profileIcon} alt="Profile" className="nav-icon-img" /> 
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;