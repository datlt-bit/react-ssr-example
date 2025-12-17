import express from 'express';
import { renderToString } from 'react-dom/server';
import React from 'react';
import App from './App.jsx';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files (if you have any)
app.use(express.static('public'));

// Helper function to get CSS and JS files from public directory
function getPublicAssets() {
  const publicDir = path.join(__dirname, 'public');
  let cssFiles = [];
  let jsFiles = [];
  
  try {
    if (fs.existsSync(publicDir)) {
      const files = fs.readdirSync(publicDir);
      cssFiles = files.filter(file => file.endsWith('.css'));
      jsFiles = files.filter(file => file.endsWith('.js'));
    }
  } catch (error) {
    console.error('Error reading public directory:', error);
  }
  
  return { cssFiles, jsFiles };
}

// Main route - Server-Side Rendering
app.get('/', (req, res) => {
  // Render React component to HTML string
  const html = renderToString(React.createElement(App));
  
  // Get CSS and JS files from public directory
  const { cssFiles, jsFiles } = getPublicAssets();
  
  // Generate CSS link tags
  const cssLinks = cssFiles.map(file => 
    `        <link rel="stylesheet" href="/${file}">`
  ).join('\n');
  
  // Generate JS script tags
  const jsScripts = jsFiles.map(file => 
    `        <script type="module" src="/${file}"></script>`
  ).join('\n');
  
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
${cssLinks}
      </head>
      <body>
        <div id="root">${html}</div>
${jsScripts}
      </body>
    </html>
  `;
  
  res.send(fullHTML);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
  console.log('✨ React SSR is active!');
});
