// Lê a palavra em voz alta usando o recurso do próprio navegador
function ouvir(texto) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const fala = new SpeechSynthesisUtterance(texto)
  fala.lang = 'en-US'
  fala.rate = 0.9
  window.speechSynthesis.speak(fala)
}

// Deixa a palavra marcada dentro da frase de exemplo, quando ela aparece igualzinha
function fraseComDestaque(frase, palavra) {
  const partes = frase.split(new RegExp('(' + palavra.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'i'))
  return partes.map((parte, i) =>
    parte.toLowerCase() === palavra.toLowerCase() ? (
      <mark key={i} className="bg-transparent font-bold text-black underline decoration-rosa decoration-4 underline-offset-4">{parte}</mark>
    ) : (
      parte
    ),
  )
}

export default function Painel({ palavra }) {
  return (
    // key faz a animação rodar de novo a cada palavra nova
    <article key={palavra.word} className="troca-palavra border-t-[10px] border-l-[10px] border-rosa bg-grafite text-white">
      <div className="p-6 sm:p-10">
        <p className="palavra-grande">{palavra.word}</p>

        <button
          onClick={() => ouvir(palavra.word)}
          className="mt-6 border-2 border-rosa px-4 py-2 font-semibold hover:bg-rosa hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Ouvir pronúncia
        </button>

        <p className="mt-6 max-w-prose text-xl leading-snug sm:text-2xl">{palavra.description}</p>
      </div>

      <div className="bg-white px-6 py-5 text-black sm:px-10">
        <p className="text-sm font-semibold text-black/70">Exemplo de uso</p>
        <p className="mt-1 max-w-prose text-xl">{fraseComDestaque(palavra.useCase, palavra.word)}</p>
      </div>
    </article>
  )
}

