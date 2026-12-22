import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

const Lab = import.meta.env.DEV && location.hash === '#dev'
  ? (await import('./dev/SessionLab')).default
  : null

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App Lab={Lab} />
  </StrictMode>,
)
