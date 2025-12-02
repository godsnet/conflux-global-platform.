/**
 * React Example - Vercel Web Analytics Integration
 * 
 * For React applications, call inject() in your root component
 * or application entry point (e.g., main.jsx or App.jsx)
 */

import React from 'react';
import { inject } from '@vercel/analytics';

function App() {
  // Initialize Vercel Web Analytics when the app mounts
  React.useEffect(() => {
    inject();
  }, []);

  return (
    <div className="App">
      <h1>Conflux Global Platform</h1>
      <p>React application with Vercel Web Analytics</p>
    </div>
  );
}

export default App;
