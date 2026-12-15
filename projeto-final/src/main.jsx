import { StrictMode } from 'react'// stricmode ajuda a encontrar erros enquanto desenvolve
import { createRoot } from 'react-dom/client' // createrodot liga o react a pagiuna
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)