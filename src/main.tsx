import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './styles/global.css';
import './styles/reveal.css';

// Liga o estado inicial das animações só quando o JS está ativo.
document.documentElement.classList.add('js-reveal');

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
