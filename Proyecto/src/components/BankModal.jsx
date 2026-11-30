import { useEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'

// Ventana modal reutilizable que muestra la información completa de un banco.
function BankModal({ bank, onClose }) {
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (!bank) return undefined

    // Recupera el foco previo y evita que el fondo se desplace mientras el modal esté abierto.
    const previousElement = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const closeWithEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', closeWithEscape)
    closeButtonRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', closeWithEscape)
      document.body.style.overflow = previousOverflow
      previousElement?.focus()
    }
  }, [bank, onClose])

  if (!bank) return null

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <section
        className="bank-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-bank-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          className="modal-close"
          type="button"
          onClick={onClose}
          aria-label="Cerrar información del banco"
        >
          <X size={20} />
        </button>

        <div className="modal-brand">
          <div
            className="bank-logo modal-logo"
            style={{ backgroundColor: bank.color, color: bank.accent }}
            aria-hidden="true"
          >
            {bank.initials}
          </div>
          <div>
            <p className="bank-highlight">{bank.highlight}</p>
            <h2 id="modal-bank-title">{bank.name}</h2>
          </div>
        </div>

        <p className="modal-description">{bank.description}</p>

        <dl className="modal-details">
          <div>
            <dt>Tipo</dt>
            <dd>{bank.type}</dd>
          </div>
          <div>
            <dt>Categoría</dt>
            <dd>{bank.category}</dd>
          </div>
          <div>
            <dt>Característica</dt>
            <dd>{bank.highlight}</dd>
          </div>
        </dl>

        <a
          className="modal-link"
          href={`https://www.google.com/search?q=${encodeURIComponent(bank.name)}+Colombia`}
          target="_blank"
          rel="noreferrer"
        >
          Consultar entidad oficial <ArrowUpRight size={16} />
        </a>
      </section>
    </div>
  )
}

export default BankModal
