import React, { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [message] = useState('Hello from Server-Side Rendered React!');

  return (
    <div style={{ 
      fontFamily: 'system-ui, sans-serif',
      maxWidth: '800px',
      margin: '0 auto',
      padding: '2rem'
    }}>
      <h1>{message}</h1>
      <p>This React app was rendered on the server!</p>
      
      <div style={{
        marginTop: '2rem',
        padding: '1rem',
        border: '2px solid #007bff',
        borderRadius: '8px',
        backgroundColor: '#f8f9fa'
      }}>
        <h2>Interactive Counter</h2>
        <p>Count: <strong>{count}</strong></p>
        <button 
          onClick={() => setCount(count + 1)}
          style={{
            padding: '0.5rem 1rem',
            fontSize: '1rem',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Increment
        </button>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h3>How it works:</h3>
        <ul>
          <li>Server renders React component to HTML string</li>
          <li>HTML is sent to the browser</li>
          <li>React hydrates the HTML on the client</li>
          <li>Interactive features work seamlessly!</li>
        </ul>
      </div>
    </div>
  );
}

export default App;
