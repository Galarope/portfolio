import { renderToString } from 'react-dom/server'
import App from './App.jsx'

/** Le contenu de la page, écrit dans index.html au build (voir vite.config.js). */
export const render = () => renderToString(<App />)
