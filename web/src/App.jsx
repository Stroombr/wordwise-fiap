import { useCallback, useEffect, useMemo, useState } from 'react'
import WordCard from './components/WordCard.jsx'

const API_URL = import.meta.env.VITE_API_URL || 'https://one1aojr-bff.onrender.com/ask'

export default function App() {
  const [words, setWords] = useState([])
  const [status, setStatus] = useState('loading') // loading | success | error
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')

  const load = useCallback(async (signal) => {
    setStatus('loading')
    try {
      const res = await fetch(API_URL, { signal })
      if (!res.ok) throw new Error(`Servidor respondeu com status ${res.status}`)
      const data = await res.json()
      if (!Array.isArray(data)) throw new Error('Formato de resposta inesperado')
      setWords(data)
      setStatus('success')
    } catch (e) {
      if (e.name === 'AbortError') return
      setError(e.message)
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    load(controller.signal)
    return () => controller.abort()
  }, [load])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return words
    return words.filter((w) =>
      [w.word, w.description, w.useCase].some((t) => t?.toLowerCase().includes(q)),
    )
  }, [words, query])

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-950 via-slate-950 to-slate-950">
      <header className="mx-auto max-w-5xl px-5 pt-12 pb-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-300">WordWise</p>
        <h1 className="mt-2 text-4xl font-bold sm:text-5xl">Amplie seu vocabulário em inglês</h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-300">
          Palavras novas com explicação e exemplo de uso. Ouça a pronúncia e peça novas palavras quando quiser.
        </p>

        <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="search">Buscar palavra</label>
          <input
            id="search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar palavra ou significado..."
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 placeholder-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 sm:max-w-sm"
          />
          <button
            onClick={() => load()}
            disabled={status === 'loading'}
            className="rounded-xl bg-indigo-500 px-5 py-3 font-semibold text-white transition hover:bg-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === 'loading' ? 'Carregando...' : 'Novas palavras'}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-16" aria-live="polite">
        {status === 'loading' && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Carregando palavras">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="h-56 animate-pulse rounded-2xl bg-slate-800/70" />
            ))}
            <p className="col-span-full text-center text-sm text-slate-400">
              Buscando palavras... na primeira visita o servidor gratuito pode levar alguns segundos para acordar.
            </p>
          </div>
        )}

        {status === 'error' && (
          <div role="alert" className="mx-auto max-w-md rounded-2xl border border-rose-500/40 bg-rose-950/40 p-6 text-center">
            <p className="font-semibold text-rose-200">Não foi possível carregar as palavras</p>
            <p className="mt-1 text-sm text-rose-200/80">{error}</p>
            <button
              onClick={() => load()}
              className="mt-4 rounded-lg bg-rose-500 px-4 py-2 font-semibold text-white hover:bg-rose-400"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {status === 'success' &&
          (filtered.length ? (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((w) => (
                <li key={w.word}>
                  <WordCard item={w} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-center text-slate-400">Nenhuma palavra encontrada para “{query}”.</p>
          ))}
      </main>

      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
        FIAP · Front-end Engineering · Dados fornecidos por BFF com OpenAI
      </footer>
    </div>
  )
}
