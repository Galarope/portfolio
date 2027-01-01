import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// En ligne, la page est déjà écrite dans index.html ; avec « npm run dev », elle est vide.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
