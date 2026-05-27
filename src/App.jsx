import { useEffect, useMemo, useState } from 'react'
import { calcularInteresCompuesto } from './calculo.js'
import { validarParametros, esValido } from './validacion.js'
import Formulario from './components/Formulario.jsx'
import Resumen from './components/Resumen.jsx'
import Grafico from './components/Grafico.jsx'
import TablaPeriodos from './components/TablaPeriodos.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'

const PARAMS_DEFAULT = {
  capitalInicial: 10000,
  aporte: 1000,
  frecuenciaAporte: 'mensual',
  tasaAnual: 10,
  anios: 10,
  capitalizacion: 'mensual',
  incrementoAporteAnual: 0,
  moneda: 'ARS',
}

const STORAGE_KEY = 'interes-compuesto:parametros'

function cargarParametros() {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY)
    if (guardado) return { ...PARAMS_DEFAULT, ...JSON.parse(guardado) }
  } catch {
    // ignora JSON corrupto
  }
  return PARAMS_DEFAULT
}

export default function App() {
  const [params, setParams] = useState(cargarParametros)

  // Persiste el último set de parámetros (spec sección 09).
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(params))
    } catch {
      // almacenamiento no disponible: se ignora
    }
  }, [params])

  const errores = useMemo(() => validarParametros(params), [params])
  const valido = esValido(errores)

  // Solo calcula con entradas válidas (spec sección 11).
  const resultado = useMemo(
    () => (valido ? calcularInteresCompuesto(params) : null),
    [params, valido],
  )

  function actualizar(campo, valor) {
    setParams((prev) => ({ ...prev, [campo]: valor }))
  }

  function reiniciar() {
    setParams(PARAMS_DEFAULT)
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1>Calculadora de Interés Compuesto</h1>
        <ThemeToggle />
      </header>

      <main className="app__layout">
        <Formulario
          params={params}
          errores={errores}
          onChange={actualizar}
          onReiniciar={reiniciar}
        />

        <section className="resultados">
          {valido && resultado ? (
            <>
              <Resumen resultado={resultado} moneda={params.moneda} anios={params.anios} />
              <Grafico tabla={resultado.tabla} moneda={params.moneda} />
              <TablaPeriodos tabla={resultado.tabla} moneda={params.moneda} />
            </>
          ) : (
            <div className="resultados__placeholder">
              Corregí los campos marcados para ver el resultado.
            </div>
          )}
        </section>
      </main>

      <footer className="app__footer">
        Herramienta de simulación. No mueve dinero real.
      </footer>
    </div>
  )
}
