import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import './App.css';

function App() {
  // Définition des variables CSS pour les couleurs (e-commerce)
  useEffect(() => {
    document.documentElement.style.setProperty('--primary-color', '#E60023');
    document.documentElement.style.setProperty('--secondary-color', '#FF6F00');
    document.documentElement.style.setProperty('--accent-color', '#4CAF50');
    document.documentElement.style.setProperty('--dark-color', '#000000');
    document.documentElement.style.setProperty('--light-color', '#FFFFFF');
    document.documentElement.style.setProperty('--pink-accent', '#FFC0CB');
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* Rediriger toutes les autres routes vers la page d'accueil */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
