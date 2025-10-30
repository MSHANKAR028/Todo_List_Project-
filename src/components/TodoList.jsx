// TodoList.jsx (The new Homepage component)
import React, { useState } from 'react';
import './TodoList.css'; 

const TodoList = ({ userName = 'Guest' }) => {
  // Initial tasks based loosely on your mockup
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Take Sydney for a walk', completed: false },
    { id: 2, text: 'Clean bedroom', completed: true },
    { id: 3, text: 'Study for Midterm', completed: false },
  ]);
  const [newTask, setNewTask] = useState('');

  // Function to add a new task
  const handleAddTask = () => {
    if (newTask.trim() !== '') {
      const newId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
      setTasks([...tasks, { id: newId, text: newTask.trim(), completed: false }]);
      setNewTask(''); // Clear the input field
    }
  };

  // Function to toggle task completion
  const handleToggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="todolist-container">
      <h1 className="todo-welcome-message">
        Hi {userName}
      </h1>

      {/* Input Field and Add Button */}
      <div className="add-task-bar">
        <input
          type="text"
          placeholder="Add your task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
        />
        <button onClick={handleAddTask}>Add</button>
      </div>

      {/* List of Tasks */}
      <div className="task-list">
        {tasks.map(task => (
          <div 
            key={task.id} 
            className={`task-item ${task.completed ? 'completed' : ''}`}
          >
            {/* The red circle/dot from your mockup */}
            <span 
              className="task-dot"
              onClick={() => handleToggleTask(task.id)}
            >
              {/* Optional checkmark inside the dot for completed tasks */}
              {task.completed && '✓'} 
            </span>
            
            <p className="task-text">{task.text}</p>
            
            {/* Optional delete button (for functionality) */}
            <button 
                className="delete-task-btn" 
                onClick={() => handleDeleteTask(task.id)}
            >
                x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoList;