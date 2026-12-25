import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';

import App from './App';

const root = document.querySelector('#app');
if (root)
  createRoot(root).render(
    <Router>
      <App />
    </Router>
  );
else console.error('not find #app');
