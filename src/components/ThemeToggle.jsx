import { useEffect, useState } from 'react'

const STORAGE_KEY = 'interes-compuesto:tema'

function temaInicial() {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY)
    if (guardado === 'claro' || guardado === 'oscuro') return guardado
  } catch {
    // ignora
  }
  const prefiereOscuro =
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
  return prefiereOscuro ? 'oscuro' : 'claro'
}

export default function ThemeToggle() {
  const [tema, setTema] = useState(temaInicial)

  useEffect(() => {
    document.documentElement.dataset.tema = tema
    try {
      localStorage.setItem(STORAGE_KEY, tema)
    } catch {
      // ignora
    }
  }, [tema])

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTema((t) => (t === 'claro' ? 'oscuro' : 'claro'))}
      aria-label="Cambiar tema"
      title="Cambiar tema claro/oscuro"
    >
      {tema === 'claro' ? '🌙' : '☀️'}
    </button>
  )
}
