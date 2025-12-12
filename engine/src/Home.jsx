import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const handleSignOut = () => {
    // Clear user session data
    localStorage.clear(); // or remove specific keys if you prefer
    navigate('/signin');  // Redirect to sign-in page
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <nav style={{ padding: '10px', backgroundColor: '#2563eb', color: 'white', position: 'relative' }}>
        <h2>Idea Generator</h2>
        <ul style={{ display: 'flex', listStyle: 'none', gap: '20px', margin: 0, padding: 0 }}>
          <li><a href="/home" style={{ color: 'white', textDecoration: 'none' }}>Home</a></li>
          <li><a href="/profile" style={{ color: 'white', textDecoration: 'none' }}>Profile</a></li>
          <li><a href="/settings" style={{ color: 'white', textDecoration: 'none' }}>Settings</a></li>
        </ul>
        <button 
          onClick={handleSignOut} 
          style={{
            position: 'absolute',
            top: '10px',
            right: '20px',
            padding: '8px 16px',
            backgroundColor: '#f87171',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            color: 'white',
            fontWeight: 'bold'
          }}
        >
          Sign Out
        </button>
      </nav>
      <main style={{ padding: '20px' }}>
        <h1>Welcome to the Home Page</h1>
        <h3>Generate Ideas</h3>
        <p>Welcome! Start generating your innovative ideas here.</p>
      </main>
    </div>
  );
};

export default Home;