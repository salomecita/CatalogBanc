import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'

// App decide qué página visible corresponde a la dirección del navegador.
function App() {
  // La dirección #sobre abre Acerca; cualquier otra dirección muestra Inicio.
  const getPage = () => window.location.hash === '#sobre' ? 'about' : 'home'

  // page guarda la página actual y permite actualizar la vista al cambiar el enlace.
  const [page, setPage] = useState(getPage)

  useEffect(() => {
    // Actualiza page cuando el usuario pulsa un enlace con otra parte hash.
    const updatePage = () => setPage(getPage())
    window.addEventListener('hashchange', updatePage)
    return () => window.removeEventListener('hashchange', updatePage)
  }, [])

  return (
    <>
      {/* El encabezado recibe page para resaltar la sección activa. */}
      <Header page={page} />
      {page === 'about' ? <About /> : <Home />}
    </>
  )
}

export default App
