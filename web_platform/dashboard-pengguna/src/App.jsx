import React from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import './index.css';

function App() {
  return (
    <div className="dashboard-layout">
      <Sidebar />
      <Dashboard />
    </div>
  );
}

export default App;

