import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Manual copy guard: selecting and copying page content puts this text on
// the clipboard instead. Copy buttons are unaffected because they write to
// the clipboard directly with navigator.clipboard.writeText, and any element
// marked data-copy (or a button) keeps normal copy behaviour.
document.addEventListener(
  'copy',
  (event) => {
    const target = event.target as Element | null;
    if (target?.closest?.('[data-copy], button')) return;
    event.preventDefault();
    event.clipboardData?.setData('text/plain', 'Apni Okat Main Rako');
  },
  true
);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

if ('serviceWorker' in navigator) { window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {})); }
