// Librerías necesarias para iniciar React y habilitar comprobaciones adicionales.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Los estilos globales se cargan una sola vez desde el punto de entrada.
import './index.css'
import App from './App.jsx'

// Busca el contenedor HTML "root" y coloca dentro toda la aplicación React.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
