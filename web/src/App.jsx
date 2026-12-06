import { useEffect, useState } from 'react'
import Estudar from './Estudar.jsx'
import Quiz from './Quiz.jsx'
import Salvas from './Salvas.jsx'
import { usePersistido } from './usePersistido.js'

// Endereço da API. Dá para trocar pelo arquivo .env (veja o README)
const URL_API = import.meta.env.VITE_API_URL || 'https://one1aojr-bff.onrender.com/ask'

const INTEGRANTES = ['Júlia Benatti Godinho', 'Mariele De Bona', 'Diego Sanchez D’amaro', 'Ramon Gomes da Silva', 'Vanderson Antonietti']

export default function App() {
  // O último lote fica guardado, então o site abre já com palavras na tela
  const [palavras, setPalavras] = usePersistido('wordwise-lote', [])
  const [salvas, setSalvas] = usePersistido('wordwise-salvas', [])
  const [placar, setPlacar] = usePersistido('wordwise-placar', { acertos: 0, tentativas: 0 })

  const [situacao, setSituacao] = useState(palavras.length ? 'ok' : 'carregando') // carregando, ok ou erro
  const [mensagemErro, setMensagemErro] = useState('')
  const [aba, setAba] = useState('estudar')

  async function buscarPalavras() {
    try {
      const resposta = await fetch(URL_API)
      if (!resposta.ok) throw new Error('O servidor respondeu com o status ' + resposta.status)

      const dados = await resposta.json()
      if (!Array.isArray(dados)) throw new Error('A resposta veio num formato inesperado')

      setPalavras(dados)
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
    if (palavras.length === 0) buscarPalavras()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function alternarSalva(palavra) {
    const jaSalva = salvas.some((s) => s.word === palavra.word)
    setSalvas(jaSalva ? salvas.filter((s) => s.word !== palavra.word) : [...salvas, palavra])
  }

  function registrarResposta(acertou) {
    setPlacar({ acertos: placar.acertos + (acertou ? 1 : 0), tentativas: placar.tentativas + 1 })
  }

  const abas = [
    { id: 'estudar', nome: 'Estudar' },
    { id: 'quiz', nome: 'Quiz' },
    { id: 'salvas', nome: `Salvas (${salvas.length})` },
  ]

  return (
    <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 sm:px-8">
      <header className="flex items-center justify-between py-6">
        <span className="text-2xl font-extrabold tracking-tight">WordWise</span>
        <a href="#estudo" className="text-sm underline decoration-rosa decoration-2 underline-offset-4 hover:text-rosa">
          Ir para os estudos
        </a>
      </header>

      <section className="border-l-[10px] border-t-[10px] border-rosa py-10 pl-6 sm:pl-10 sm:pt-14">
        <h1 className="titulo-hero max-w-3xl">Aprenda inglês uma palavra de cada vez.</h1>
        <p className="mt-5 max-w-xl text-lg text-white/80 sm:text-xl">
          Cada palavra vem com o significado em português e uma frase para você ver como ela é usada. Ouça a pronúncia,
          guarde as que quiser revisar e teste o que aprendeu no quiz.
        </p>
        <p className="mt-5 text-white/70">
          {salvas.length === 0 && placar.tentativas === 0
            ? 'Seu progresso aparece aqui assim que você começar.'
            : `Até agora você salvou ${salvas.length} ${salvas.length === 1 ? 'palavra' : 'palavras'} e acertou ${placar.acertos} de ${placar.tentativas} no quiz.`}
        </p>
      </section>

      <main id="estudo" className="flex-1 scroll-mt-4 py-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/15">
          <div role="tablist" aria-label="Seções" className="flex gap-1">
            {abas.map((a) => (
              <button
                key={a.id}
                role="tab"
                aria-selected={aba === a.id}
                onClick={() => setAba(a.id)}
                className={
                  '-mb-px border-b-4 px-4 py-3 text-lg font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white ' +
                  (aba === a.id ? 'border-rosa' : 'border-transparent text-white/60 hover:text-white')
                }
              >
                {a.nome}
              </button>
            ))}
          </div>
          <button
            onClick={recarregar}
            disabled={situacao === 'carregando'}
            className="mb-2 border-2 border-rosa px-4 py-2 font-semibold hover:bg-rosa hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-50"
          >
            Novas palavras
          </button>
        </div>

        <div role="tabpanel">
          {aba === 'estudar' && (
            <Estudar
              key={palavras.map((p) => p.word).join()}
              palavras={palavras}
              situacao={situacao}
              mensagemErro={mensagemErro}
              aoRecarregar={recarregar}
              salvas={salvas}
              aoAlternarSalva={alternarSalva}
            />
          )}
          {/* O key reinicia a busca (Estudar) e o quiz quando chega um lote novo de palavras */}
          {aba === 'quiz' && <Quiz key={palavras.map((p) => p.word).join()} palavras={palavras} aoResponder={registrarResposta} />}
          {aba === 'salvas' && <Salvas salvas={salvas} aoRemover={alternarSalva} />}
        </div>
      </main>

      <footer className="border-t border-white/15 py-6 text-sm text-white/60">
        <p>Projeto de Front-end Engineering, FIAP, turma 11AOJR. As palavras são geradas por inteligência artificial.</p>
        <p className="mt-1">{INTEGRANTES.join(', ')}.</p>
      </footer>
    </div>
  )
}
