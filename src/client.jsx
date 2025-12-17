import { hydrateRoot } from 'react-dom/client';
import React from 'react';
import App from '../App.jsx';

// Hydrate the server-rendered HTML
const root = document.getElementById('root');
hydrateRoot(root, React.createElement(App));

console.log('✅ React hydrated successfully!');
