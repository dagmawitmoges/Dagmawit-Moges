import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { applyPalette, initialPalette } from './data/palettes'

// Set the colours before the first paint so the page never flashes the wrong palette.
applyPalette(initialPalette())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
