import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal, ArrowUpRight } from 'lucide-react'
import useFetch from '../hooks/useFetch.js'
import { fetchBanks } from '../services/api.js'
import Button from '../components/Button.jsx'
import BankModal from '../components/BankModal.jsx'

function Home() {
  // useFetch obtiene la lista y también informa si está cargando o falló.
  const { data: banks, loading, error } = useFetch(fetchBanks)

  // query guarda lo escrito en el buscador; filter recuerda el filtro activo.
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('Todos')

  // selectedBank guarda el banco elegido; al tener valor se abre el modal.
  const [selectedBank, setSelectedBank] = useState(null)

  // Este bloque combina búsqueda y categoría para crear la lista visible.
  const filteredBanks = useMemo(() => {
    const term = query.trim().toLowerCase()
    return banks.filter((bank) => {
      const matchesType = filter === 'Todos' || bank.category === filter
      const matchesSearch = !term
        || bank.name.toLowerCase().includes(term)
        || bank.description.toLowerCase().includes(term)
        || bank.highlight.toLowerCase().includes(term)
      return matchesType && matchesSearch
    })
  }, [banks, filter, query])

  return (
    // main contiene toda la vista principal del catálogo.
    <main className="home-page">
      <section className="hero">
        <div className="hero-copy">
          <p className="section-kicker">Guía financiera · Colombia</p>
          <h1>Encuentra tu banco en Colombia</h1>
          <p className="hero-description">
            Explora entidades tradicionales, sus principales características y diferencias para orientar tu búsqueda.
          </p>

          {/* Al escribir se actualiza query y React vuelve a calcular los resultados. */}
          <div className="search-row">
            <label className="search-box">
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">Buscar banco</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar banco, servicio o beneficio"
              />
            </label>
            <Button variant="dark" onClick={() => setQuery('')} disabled={!query}>
              Limpiar
            </Button>
          </div>
        </div>

        <div className="hero-stats" aria-label="Resumen del catálogo">
          <strong>{banks.length}</strong>
          <span>entidades destacadas</span>
          <div className="stats-rule" />
          <strong>2026</strong>
          <span>edición digital</span>
        </div>
      </section>

      <section className="catalog" aria-labelledby="catalog-title">
        <div className="catalog-toolbar">
          <div>
            <p className="section-kicker">Explorar</p>
            <h2 id="catalog-title">Bancos destacados</h2>
          </div>
          {/* Los filtros cambian filter y hacen que se recalculen las tarjetas. */}
          <div className="filters" aria-label="Filtrar bancos">
            <SlidersHorizontal size={16} aria-hidden="true" />
            {['Todos', 'General', 'Especializado'].map((option) => (
              <button
                key={option}
                type="button"
                className={filter === option ? 'filter active' : 'filter'}
                onClick={() => setFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {loading && <p className="status-message">Cargando entidades...</p>}
        {error && <p className="status-message">No fue posible cargar el catálogo.</p>}

        {/* Solo se crea la cuadrícula cuando terminó la carga sin errores. */}
        {!loading && !error && (
          <div className="bank-grid">
            {/* map crea una tarjeta de banco por cada resultado encontrado. */}
            {filteredBanks.map((bank, index) => (
              <article className="bank-card" key={bank.id} style={{ '--delay': `${index * 55}ms` }}>
                <div className="card-head">
                  <div
                    className="bank-logo"
                    style={{ backgroundColor: bank.color, color: bank.accent }}
                    aria-label={`Logo de ${bank.name}`}
                  >
                    {bank.initials}
                  </div>
                  <span className="bank-type">{bank.type}</span>
                </div>
                <div className="bank-content">
                  <p className="bank-highlight">{bank.highlight}</p>
                  <h3>{bank.name}</h3>
                  <p>{bank.description}</p>
                </div>
                <button
                  className="card-link"
                  type="button"
                  onClick={() => setSelectedBank(bank)}
                  aria-haspopup="dialog"
                >
                  Consultar entidad <ArrowUpRight size={16} />
                </button>
              </article>
            ))}
          </div>
        )}

        {!loading && !filteredBanks.length && (
          <div className="empty-state">
            <h3>No encontramos coincidencias</h3>
            <p>Prueba con otro nombre o cambia el filtro.</p>
            <Button onClick={() => { setQuery(''); setFilter('Todos') }}>Ver todos</Button>
          </div>
        )}
      </section>

      <BankModal bank={selectedBank} onClose={() => setSelectedBank(null)} />
    </main>
  )
}

export default Home