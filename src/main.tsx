import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

try {
  if (localStorage.getItem('rn-theme') === 'dark') document.documentElement.dataset.theme = 'dark'
} catch { /* default light theme */ }

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
