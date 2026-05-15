import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Workspace from './pages/Workspace';
import Dashboard from './pages/Dashboard';
import PublicNote from './pages/PublicNote';
import Auth from './pages/Auth';
import Landing from './pages/Landing'; // <-- Import the new Landing page!

const PrivateRoute = ({ children }) => {
  const isAuthenticated = !!localStorage.getItem('token');
  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default function App() {
  return (
    <Router>
      <Routes>
        {/* The root URL is now the Landing Page */}
        <Route path="/" element={<Landing />} />
        
        {/* The workspace moved here */}
        <Route path="/workspace" element={
          <PrivateRoute>
            <Workspace />
          </PrivateRoute>
        } />
        
        <Route path="/dashboard" element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } />
        <Route path="/shared/:shareId" element={<PublicNote />} />
        <Route path="/login" element={<Auth />} />
      </Routes>
    </Router>
  );
}