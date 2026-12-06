// Lê o texto em inglês usando a voz do próprio navegador
export function ouvir(texto) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const fala = new SpeechSynthesisUtterance(texto)
  fala.lang = 'en-US'
  fala.rate = 0.9
  window.speechSynthesis.speak(fala)
}
