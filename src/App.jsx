import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './routes/router';

// Simple Fallback Loader Component
const LoadingFallback = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    height: '100vh',
    fontFamily: 'sans-serif',
    color: '#6366f1'
  }}>
    <h3>Loading SprintFlow...</h3>
  </div>
);

export function App() {
  return (
    <RouterProvider 
      router={router} 
      hydrationFallbackElement={<LoadingFallback />} 
    />
  );
}

export default App;