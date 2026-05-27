import { useState } from 'react'
import { formatearMoneda } from '../formato.js'

// Gráfico de barras apiladas en SVG (sin dependencias): aportado vs interés por año.
const W = 520
const H = 220
const PAD = { top: 16, right: 12, bottom: 28, left: 12 }

export default function Grafico({ tabla, moneda = 'ARS' }) {
  const [activo, setActivo] = useState(null) // índice de la barra bajo el mouse

  if (!tabla.length) return null

  const maxSaldo = Math.max(...tabla.map((f) => f.saldo)) || 1
  const innerW = W - PAD.left - PAD.right
  const innerH = H - PAD.top - PAD.bottom
  const n = tabla.length
  const gap = 4
  const barW = Math.max(2, innerW / n - gap)
  const anchoColumna = innerW / n
  const paso = Math.ceil(n / 8) // etiqueta el eje cada ~8 barras

  const filaActiva = activo != null ? tabla[activo] : null
  // Posición del tooltip en % del ancho del SVG (responsive).
  const tipLeft = activo != null ? ((PAD.left + (activo + 0.5) * anchoColumna) / W) * 100 : 0

  return (
    <div className="grafico">
      <div className="grafico__leyenda">
        <span className="chip chip--aportado">Aportado</span>
        <span className="chip chip--interes">Interés</span>
      </div>

      <div className="grafico__canvas">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="grafico__svg"
          role="img"
          aria-label="Evolución del saldo año a año"
          preserveAspectRatio="xMidYMid meet"
          onMouseLeave={() => setActivo(null)}
        >
          {tabla.map((f, idx) => {
            const x = PAD.left + idx * anchoColumna + gap / 2
            const hAportado = (f.aportadoAcumulado / maxSaldo) * innerH
            const hInteres = (f.interesAcumulado / maxSaldo) * innerH
            const yAportado = PAD.top + innerH - hAportado
            const yInteres = yAportado - hInteres
            const mostrarLabel = idx % paso === 0 || idx === n - 1
            const esActivo = idx === activo
            return (
              <g
                key={f.anio}
                onMouseEnter={() => setActivo(idx)}
                style={{ cursor: 'pointer' }}
              >
                {/* zona de hover de toda la columna, así el mouse engancha fácil */}
                <rect
                  x={PAD.left + idx * anchoColumna}
                  y={PAD.top}
                  width={anchoColumna}
                  height={innerH}
                  fill="transparent"
                />
                <rect
                  x={x}
                  y={yAportado}
                  width={barW}
                  height={hAportado}
                  className="barra barra--aportado"
                  rx="2"
                  opacity={activo == null || esActivo ? 1 : 0.45}
                />
                <rect
                  x={x}
                  y={yInteres}
                  width={barW}
                  height={hInteres}
                  className="barra barra--interes"
                  rx="2"
                  opacity={activo == null || esActivo ? 1 : 0.45}
                />
                {mostrarLabel && (
                  <text x={x + barW / 2} y={H - 10} className="grafico__tick">
                    {f.anio}
                  </text>
                )}
              </g>
            )
          })}
        </svg>

        {filaActiva && (
          <div
            className="grafico__tooltip"
            style={{ left: `${tipLeft}%` }}
            role="status"
          >
            <strong>Año {filaActiva.anio}</strong>
            <span>
              <i className="dot dot--aportado" /> Aportado:{' '}
              {formatearMoneda(filaActiva.aportadoAcumulado, moneda)}
            </span>
            <span>
              <i className="dot dot--interes" /> Interés:{' '}
              {formatearMoneda(filaActiva.interesAcumulado, moneda)}
            </span>
            <span className="grafico__tooltip-saldo">
              Saldo: {formatearMoneda(filaActiva.saldo, moneda)}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
