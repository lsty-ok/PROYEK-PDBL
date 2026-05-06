import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Navigate to="/login" />} />
        {/* Placeholder for dashboard */}
        <Route path="/dashboard" element={<div style={{ padding: '2rem' }}><h1>Berhasil Masuk!</h1><p>Halaman Dashboard sedang dikembangkan.</p></div>} />
      </Routes>
    </Router>
  );
}

export default App;
