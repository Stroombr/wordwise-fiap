import { useState } from 'react'
import Painel from './Painel.jsx'

export default function Estudar({ palavras, situacao, mensagemErro, aoRecarregar, salvas, aoAlternarSalva }) {
  const [busca, setBusca] = useState('')
  const [escolhida, setEscolhida] = useState(null)

  // Filtra pelo que a pessoa digitou na busca
  const texto = busca.trim().toLowerCase()
  const visiveis = palavras.filter((p) =>
    (p.word + ' ' + p.description + ' ' + p.useCase).toLowerCase().includes(texto),
  )
  // Se a palavra escolhida sumiu da lista, mostra a primeira que sobrou
  const atual = visiveis.find((p) => p.word === escolhida) ?? visiveis[0]

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-[18rem_minmax(0,1fr)]">
      <div>
        <input
          type="search"
          aria-label="Filtrar palavras da lista"
          placeholder="Filtrar esta lista"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="mb-2 w-full border-2 border-white/25 bg-grafite px-3 py-2 text-white placeholder:text-white/50 focus:border-rosa focus:outline-none"
        />

        {situacao === 'carregando' && (
          <p role="status" className="py-3 text-white/70">
            Carregando palavras... Na primeira visita o servidor pode levar alguns segundos para acordar.
          </p>
        )}
        {situacao === 'ok' && visiveis.length === 0 && (
          <div className="py-3 text-white/70">
            <p>A busca filtra só as palavras desta lista, e nenhuma tem “{busca}”.</p>
            <button onClick={() => setBusca('')} className="mt-2 underline decoration-rosa decoration-2 underline-offset-4 hover:text-white">
              Limpar busca
            </button>
            <p className="mt-2">Para ver outras palavras, use o botão Novas palavras.</p>
          </div>
        )}

        <ul>
          {visiveis.map((p) => (
            <li key={p.word} className="border-b border-white/15">
              <button
                onClick={() => setEscolhida(p.word)}
                aria-current={atual?.word === p.word}
                className={
                  'block w-full border-l-4 px-3 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white ' +
                  (atual?.word === p.word ? 'border-rosa bg-grafite' : 'border-transparent hover:bg-grafite')
                }
              >
                <span className="block text-xl font-semibold">
                  {p.word}
                  {salvas.some((s) => s.word === p.word) && <span className="ml-2 text-sm font-normal text-rosa">salva</span>}
                </span>
                <span className="block truncate text-sm text-white/70">{p.description}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div aria-live="polite">
        {situacao === 'erro' && (
          <div role="alert" className="border-2 border-erro bg-grafite p-6">
            <p className="text-xl font-semibold text-erro">Não deu para carregar as palavras</p>
            <p className="mt-1">{mensagemErro}. Confira sua conexão e tente de novo.</p>
            <button onClick={aoRecarregar} className="mt-4 bg-white px-4 py-2 font-semibold text-black hover:bg-white/80">
              Tentar de novo
            </button>
          </div>
        )}
        {atual && (
          <Painel
            palavra={atual}
            salva={salvas.some((s) => s.word === atual.word)}
            aoAlternarSalva={aoAlternarSalva}
          />
        )}
      </div>
    </div>
  )
}
