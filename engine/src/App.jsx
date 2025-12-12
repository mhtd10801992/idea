import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SignUpForm from './SignupForm';
import SignInForm from './SigninForm';
import Home from './Home';
import Admin from './Admin';

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect root path to signup page */}
        <Route path="/" element={<Navigate to="/signup" replace />} />
        
        {/* Signup page route */}
        <Route path="/signup" element={<SignUpForm />} />
        
        {/* Signin page route */}
        <Route path="/signin" element={<SignInForm />} />
        
        {/* Home page route for regular users */}
        <Route path="/home" element={<Home />} />
        
        {/* Admin page route for master login */}
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;
