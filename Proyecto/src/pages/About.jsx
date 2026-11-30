// Iconos utilizados para explicar el propósito del catálogo.
import { ShieldCheck, Database, Layers } from 'lucide-react'

// Página informativa sobre el proyecto y el uso responsable de sus datos.
function About() {
  return (
    <main className="about-page">
      <section className="about-heading">
        <p className="section-kicker">Acerca del catálogo</p>
        <h1>Una vista clara del sector bancario colombiano</h1>
        <p>
          Comparamos entidades ampliamente reconocidas en Colombia para facilitar una primera exploración.
          Las condiciones y productos pueden cambiar, por lo que siempre debes verificarlos en la entidad.
        </p>
      </section>

      <section className="about-grid" aria-label="Información del catálogo">
        <article>
          <ShieldCheck size={24} />
          <h2>Información responsable</h2>
          <p>Los datos son orientativos y no representan una recomendación financiera.</p>
        </article>
        <article>
          <Database size={24} />
          <h2>Datos organizados</h2>
          <p>La información está separada en un servicio que podrá conectarse a una API.</p>
        </article>
        <article>
          <Layers size={24} />
          <h2>Estructura escalable</h2>
          <p>Componentes, páginas y hooks permiten ampliar el catálogo sin duplicar lógica.</p>
        </article>
      </section>
    </main>
  )
}

export default About
