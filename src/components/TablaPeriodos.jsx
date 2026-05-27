import { useState } from 'react'
import { formatearMoneda } from '../formato.js'

export default function TablaPeriodos({ tabla, moneda }) {
  const [abierta, setAbierta] = useState(true)

  return (
    <div className="tabla-wrap">
      <button
        type="button"
        className="tabla-toggle"
        onClick={() => setAbierta((v) => !v)}
        aria-expanded={abierta}
      >
        {abierta ? '▾' : '▸'} Detalle año a año ({tabla.length})
      </button>

      {abierta && (
        <div className="tabla-scroll">
          <table className="tabla">
            <thead>
              <tr>
                <th>Año</th>
                <th>Aportado acum.</th>
                <th>Interés acum.</th>
                <th>Saldo</th>
              </tr>
            </thead>
            <tbody>
              {tabla.map((fila) => (
                <tr key={fila.anio}>
                  <td>{fila.anio}</td>
                  <td>{formatearMoneda(fila.aportadoAcumulado, moneda)}</td>
                  <td className="num-interes">{formatearMoneda(fila.interesAcumulado, moneda)}</td>
                  <td>
                    <strong>{formatearMoneda(fila.saldo, moneda)}</strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
