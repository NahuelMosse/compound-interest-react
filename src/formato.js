// Formateo de moneda y porcentajes con Intl (spec sección 10).

const LOCALE = { ARS: 'es-AR', USD: 'en-US', EUR: 'de-DE' }

export function formatearMoneda(valor, moneda = 'ARS') {
  return new Intl.NumberFormat(LOCALE[moneda] || 'es-AR', {
    style: 'currency',
    currency: moneda,
    maximumFractionDigits: 2,
  }).format(valor)
}

export function formatearPorcentaje(valor, decimales = 1) {
  return `${valor.toLocaleString('es-AR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimales,
  })}%`
}
