import { ouvir } from './voz.js'

// Marca a palavra dentro da frase de exemplo, quando ela aparece igualzinha
function fraseComDestaque(frase, palavra) {
  const regex = new RegExp('(' + palavra.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'i')
  return frase.split(regex).map((parte, i) =>
    parte.toLowerCase() === palavra.toLowerCase() ? (
      <mark key={i} className="bg-transparent font-bold text-black underline decoration-rosa decoration-4 underline-offset-4">
        {parte}
      </mark>
    ) : (
      parte
    ),
  )
}

export default function Painel({ palavra, salva, aoAlternarSalva }) {
  return (
    // O key faz a animação rodar de novo a cada palavra nova
    <article key={palavra.word} className="troca-palavra border-t-[10px] border-l-[10px] border-rosa bg-grafite text-white">
      <div className="p-6 sm:p-10">
        <p className="palavra-grande">{palavra.word}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => ouvir(palavra.word)}
            className="border-2 border-rosa px-4 py-2 font-semibold hover:bg-rosa hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Ouvir pronúncia
          </button>
          <button
            onClick={() => aoAlternarSalva(palavra)}
            aria-pressed={salva}
            className={
              'border-2 px-4 py-2 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ' +
              (salva ? 'border-rosa bg-rosa text-black' : 'border-white/40 hover:border-white')
            }
          >
            {salva ? 'Salva' : 'Salvar para revisar'}
          </button>
        </div>

        <p className="mt-6 max-w-prose text-xl leading-snug sm:text-2xl">{palavra.description}</p>
      </div>

      <div className="bg-white px-6 py-5 text-black sm:px-10">
        <p className="text-sm font-semibold text-black/70">Exemplo de uso</p>
        <p className="mt-1 max-w-prose text-xl">{fraseComDestaque(palavra.useCase, palavra.word)}</p>
      </div>
    </article>
  )
}
