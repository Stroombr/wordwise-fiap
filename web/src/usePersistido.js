import { useEffect, useState } from 'react'

// Funciona como useState, mas guarda o valor no navegador (localStorage)
export function usePersistido(chave, inicial) {
  const [valor, setValor] = useState(() => {
    try {
      const guardado = localStorage.getItem(chave)
      return guardado ? JSON.parse(guardado) : inicial
    } catch {
      return inicial
    }
  })

  useEffect(() => {
    localStorage.setItem(chave, JSON.stringify(valor))
  }, [chave, valor])

  return [valor, setValor]
}
