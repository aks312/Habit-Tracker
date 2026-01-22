import React from 'react';
import { HabitProvider } from './context/HabitContext';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  return (
    <HabitProvider>
      <div className="app-container">
        <Dashboard />
      </div>
    </HabitProvider>
  );
}

export default App;
