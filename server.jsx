import express from 'express';
import { renderToString } from 'react-dom/server';
import React from 'react';
import App from './App.jsx';

const app = express();
const PORT = 3000;

// Serve static files (if you have any)
app.use(express.static('public'));

// Main route - Server-Side Rendering
app.get('/', (req, res) => {
  // Render React component to HTML string
  const html = renderToString(React.createElement(App));
  
  // Create the full HTML document
  const fullHTML = `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>React SSR Example</title>
        <style>
          body {
            margin: 0;
            padding: 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
          }
        </style>
      </head>
      <body>
        <div id="root">${html}</div>
        <script type="module" src="/client.js"></script>
      </body>
    </html>
  `;
  
  res.send(fullHTML);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log('✨ React SSR is active!');
});
