import { useEffect, useState } from 'react'
import Painel from './Painel.jsx'

// Endereço da API. Dá para trocar pelo arquivo .env (veja o README)
const URL_API = import.meta.env.VITE_API_URL || 'https://one1aojr-bff.onrender.com/ask'

export default function App() {
  const [palavras, setPalavras] = useState([])
  const [situacao, setSituacao] = useState('carregando') // carregando, ok ou erro
  const [mensagemErro, setMensagemErro] = useState('')
  const [busca, setBusca] = useState('')
  const [escolhida, setEscolhida] = useState(null)

  async function buscarPalavras() {
    try {
      const resposta = await fetch(URL_API)
      if (!resposta.ok) throw new Error('O servidor respondeu com o status ' + resposta.status)

      const dados = await resposta.json()
      if (!Array.isArray(dados)) throw new Error('A resposta veio num formato inesperado')

      setPalavras(dados)
      setEscolhida(dados[0]?.word ?? null)
      setSituacao('ok')
    } catch (erro) {
      setMensagemErro(erro.message)
      setSituacao('erro')
    }
  }

  function recarregar() {
    setSituacao('carregando')
    buscarPalavras()
  }

  useEffect(() => {
    buscarPalavras()
  }, [])

  // Filtra pelo que a pessoa digitou na busca
  const texto = busca.trim().toLowerCase()
  const visiveis = palavras.filter((p) =>
    (p.word + ' ' + p.description + ' ' + p.useCase).toLowerCase().includes(texto),
  )
  // Se a palavra escolhida sumiu da busca, mostra a primeira que sobrou
  const atual = visiveis.find((p) => p.word === escolhida) ?? visiveis[0]

  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 sm:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4 py-6">
        <h1 className="text-2xl font-extrabold tracking-tight">WordWise</h1>

        <div className="flex w-full gap-2 sm:w-auto">
          <input
            type="search"
            aria-label="Buscar palavra"
            placeholder="Buscar palavra"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            className="min-w-0 flex-1 rounded-md border-2 border-white/25 bg-grafite px-3 py-2 text-white placeholder:text-white/50 focus:border-rosa focus:outline-none sm:w-60 sm:flex-none"
          />
          <button
            onClick={recarregar}
            disabled={situacao === 'carregando'}
            className="rounded-md border-2 border-rosa px-4 py-2 font-semibold text-white hover:bg-rosa hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-50"
          >
            Novas palavras
          </button>
        </div>
      </header>

      <main className="grid flex-1 gap-6 pb-10 md:grid-cols-[18rem_1fr]">
        <nav aria-label="Lista de palavras">
          {situacao === 'carregando' && (
            <p role="status" className="py-3 text-white/70">
              Carregando palavras... Na primeira visita o servidor pode levar alguns segundos para acordar.
            </p>
          )}

          {situacao === 'ok' && visiveis.length === 0 && (
            <p className="py-3 text-white/70">Nenhuma palavra encontrada para “{busca}”. Tente outro termo.</p>
          )}

          <ul>
            {visiveis.map((p) => (
              <li key={p.word} className="border-b border-white/15">
                <button
                  onClick={() => setEscolhida(p.word)}
                  aria-current={atual?.word === p.word}
                  className={
                    'block w-full px-3 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white border-l-4 ' +
                    (atual?.word === p.word ? 'border-rosa bg-grafite' : 'border-transparent hover:bg-grafite')
                  }
                >
                  <span className="block text-xl font-semibold">{p.word}</span>
                  <span className="block truncate text-sm text-white/70">{p.description}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <section aria-live="polite">
          {situacao === 'erro' && (
            <div role="alert" className="rounded-md border-2 border-erro bg-grafite p-6">
              <p className="text-xl font-semibold text-erro">Não deu para carregar as palavras</p>
              <p className="mt-1">{mensagemErro}. Confira sua conexão e tente de novo.</p>
              <button
                onClick={recarregar}
                className="mt-4 rounded-md bg-white px-4 py-2 font-semibold text-black hover:bg-white/80"
              >
                Tentar de novo
              </button>
            </div>
          )}

          {atual && <Painel palavra={atual} />}
        </section>
      </main>

      <footer className="border-t border-white/15 py-5 text-sm text-white/60">
        Projeto da FIAP, Front-end Engineering. As palavras vêm de uma API que usa a OpenAI.
      </footer>
    </div>
  )
}


