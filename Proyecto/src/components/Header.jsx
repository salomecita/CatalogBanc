// Iconos de Lucide usados por el encabezado.
import { Landmark, Info } from 'lucide-react'

// Header recibe page para saber qué enlace debe aparecer como activo.
function Header({ page }) {
  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="Ir al inicio">
        <span className="brand-mark"><Landmark size={20} strokeWidth={2.2} /></span>
        <span>Catálogo Banc</span>
      </a>
      <nav aria-label="Navegación principal">
        <a className={page === 'home' ? 'nav-link active' : 'nav-link'} href="#inicio">Inicio</a>
        <a className={page === 'about' ? 'nav-link active' : 'nav-link'} href="#sobre">
          <Info size={16} /> Sobre
        </a>
      </nav>
    </header>
  )
}

export default Header
