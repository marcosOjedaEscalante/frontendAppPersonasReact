import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { PersonaApp } from './components/PersonaApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PersonaApp />
  </StrictMode>,
)
