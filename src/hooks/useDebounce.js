import { useEffect, useState } from 'react'

// Ritarda il valore per evitare chiamate API ripetute
export function useDebounce(value, delay = 400) {
  const [v, setV] = useState(value)
  useEffect(() => {
    const id = setTimeout(() => setV(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])
  return v
}
