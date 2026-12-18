import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './drive.css'
import DriveApp from './DriveApp.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DriveApp />
  </StrictMode>,
)
