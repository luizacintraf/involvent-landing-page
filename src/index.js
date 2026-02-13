import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Aguardar o DOM estar pronto
function initApp() {
  const rootElement = document.getElementById('root');
  if (rootElement) {
    const root = ReactDOM.createRoot(rootElement);
    root.render(<App />);
  }
}

// Verificar se o DOM já está carregado
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}