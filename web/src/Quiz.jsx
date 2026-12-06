import { useMemo, useState } from 'react'

function embaralhar(lista) {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}

// Troca a palavra por um espaço em branco na frase de exemplo
function fraseComLacuna(frase, palavra) {
  const regex = new RegExp(palavra.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')
  return frase.replace(regex, '_____')
}

export default function Quiz({ palavras, aoResponder }) {
  const [ordem, setOrdem] = useState(() => embaralhar(palavras))
  const [indice, setIndice] = useState(0)
  const [resposta, setResposta] = useState(null)
  const [acertos, setAcertos] = useState(0)

  const pergunta = ordem[indice]
  // As opções são as palavras do lote, em ordem diferente a cada pergunta
  const opcoes = useMemo(() => embaralhar(palavras.map((p) => p.word)), [indice, palavras])

  if (palavras.length < 2) {
    return <p className="text-white/70">Carregue pelo menos duas palavras na aba Estudar para jogar o quiz.</p>
  }

  function responder(opcao) {
    if (resposta) return
    const acertou = opcao === pergunta.word
    setResposta(opcao)
    if (acertou) setAcertos(acertos + 1)
    aoResponder(acertou)
  }

  function recomecar() {
    setOrdem(embaralhar(palavras))
    setIndice(0)
    setAcertos(0)
    setResposta(null)
  }

  if (!pergunta) {
    return (
      <div className="border-t-[10px] border-l-[10px] border-rosa bg-grafite p-6 sm:p-10">
        <p className="palavra-grande">
          {acertos}/{ordem.length}
        </p>
        <p className="mt-4 text-xl">
          {acertos === ordem.length
            ? 'Acertou todas. Peça novas palavras e continue.'
            : 'Boa tentativa. Volte na aba Estudar para rever as palavras e jogue de novo.'}
        </p>
        <button onClick={recomecar} className="mt-6 border-2 border-rosa px-4 py-2 font-semibold hover:bg-rosa hover:text-black">
          Jogar de novo
        </button>
      </div>
    )
  }

  const acertou = resposta === pergunta.word

  return (
    <div className="border-t-[10px] border-l-[10px] border-rosa bg-grafite p-6 sm:p-10">
      <p className="text-white/70">
        Pergunta {indice + 1} de {ordem.length}. Qual palavra completa a frase?
      </p>
      <p className="mt-4 max-w-prose text-2xl leading-snug sm:text-3xl">{fraseComLacuna(pergunta.useCase, pergunta.word)}</p>
      <p className="mt-3 text-white/70">Dica: {pergunta.description}</p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {opcoes.map((opcao) => {
          const certa = opcao === pergunta.word
          let estilo = 'border-white/30 hover:border-rosa'
          if (resposta && certa) estilo = 'border-rosa bg-rosa text-black'
          else if (resposta && opcao === resposta) estilo = 'border-erro text-erro line-through'
          else if (resposta) estilo = 'border-white/15 text-white/40'
          return (
            <button
              key={opcao}
              onClick={() => responder(opcao)}
              disabled={!!resposta}
              className={'border-2 px-4 py-3 text-left text-xl font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ' + estilo}
            >
              {opcao}
            </button>
          )
        })}
      </div>

      {resposta && (
        <div role="status" className="mt-6 flex flex-wrap items-center gap-4">
          <p className="text-lg font-semibold">
            {acertou ? 'Isso mesmo!' : `Não foi dessa vez. A resposta é “${pergunta.word}”.`}
          </p>
          <button
            onClick={() => {
              setIndice(indice + 1)
              setResposta(null)
            }}
            className="bg-white px-4 py-2 font-semibold text-black hover:bg-white/80"
          >
            {indice + 1 === ordem.length ? 'Ver resultado' : 'Próxima'}
          </button>
        </div>
      )}
    </div>
  )
}
