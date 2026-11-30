import { useEffect, useState } from 'react'

// Hook reutilizable: recibe una función que carga datos y expone su estado.
function useFetch(fetcher) {
  // data guarda los resultados, loading indica carga y error guarda fallos.
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Evita actualizar la vista si el componente ya dejó de existir.
    let active = true

    fetcher()
      .then((result) => {
        if (active) setData(result)
      })
      .catch((cause) => {
        if (active) setError(cause)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    // Limpieza: se ejecuta cuando React deja de usar este hook.
    return () => {
      active = false
    }
  }, [fetcher])

  return { data, loading, error }
}

export default useFetch
