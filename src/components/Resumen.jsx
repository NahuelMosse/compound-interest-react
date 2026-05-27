import { formatearMoneda, formatearPorcentaje } from '../formato.js'

export default function Resumen({ resultado, moneda, anios }) {
  const { montoFinal, totalAportado, interesGanado } = resultado
  const crecimiento = totalAportado > 0 ? (interesGanado / totalAportado) * 100 : 0

  return (
    <div className="resumen">
      <div className="cards">
        <article className="card card--principal">
          <span className="card__label">Monto final</span>
          <span className="card__valor">{formatearMoneda(montoFinal, moneda)}</span>
        </article>
        <article className="card">
          <span className="card__label">Total aportado</span>
          <span className="card__valor">{formatearMoneda(totalAportado, moneda)}</span>
        </article>
        <article className="card card--interes">
          <span className="card__label">Interés ganado</span>
          <span className="card__valor">{formatearMoneda(interesGanado, moneda)}</span>
        </article>
        <article className="card">
          <span className="card__label">Crecimiento s/ aportado</span>
          <span className="card__valor">{formatearPorcentaje(crecimiento)}</span>
        </article>
      </div>

      <p className="resumen__texto">
        En {anios} {anios === 1 ? 'año' : 'años'} tu inversión crece hasta{' '}
        <strong>{formatearMoneda(montoFinal, moneda)}</strong>; aportaste{' '}
        {formatearMoneda(totalAportado, moneda)} y ganaste{' '}
        <strong>{formatearMoneda(interesGanado, moneda)}</strong> en intereses.
      </p>
    </div>
  )
}
