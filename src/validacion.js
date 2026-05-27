// Validación de parámetros. Contrato: spec sección 11.
// Devuelve un objeto { campo: mensaje } con los errores encontrados (vacío = válido).

const FRECUENCIAS = ['mensual', 'anual']
const MONEDAS = ['ARS', 'USD', 'EUR']

export const LIMITES = {
  aniosMax: 100,
  tasaMax: 1000,
}

export function validarParametros(p) {
  const errores = {}

  // Vacío / nulo se trata como inválido (no como 0), para no calcular con datos incompletos.
  const num = (v) => {
    if (v === '' || v === null || v === undefined) return NaN
    return Number(v)
  }

  // Capital inicial
  const capital = num(p.capitalInicial)
  if (!Number.isFinite(capital) || capital < 0) {
    errores.capitalInicial = 'Debe ser un número ≥ 0.'
  }

  // Aporte
  const aporte = num(p.aporte)
  if (!Number.isFinite(aporte) || aporte < 0) {
    errores.aporte = 'Debe ser un número ≥ 0.'
  }

  // Tasa anual
  const tasa = num(p.tasaAnual)
  if (!Number.isFinite(tasa) || tasa < 0) {
    errores.tasaAnual = 'Debe ser un número ≥ 0.'
  } else if (tasa > LIMITES.tasaMax) {
    errores.tasaAnual = `Máximo ${LIMITES.tasaMax}%.`
  }

  // Años: entero positivo, tope 100
  const anios = num(p.anios)
  if (!Number.isFinite(anios) || !Number.isInteger(anios) || anios < 1) {
    errores.anios = 'Debe ser un entero ≥ 1.'
  } else if (anios > LIMITES.aniosMax) {
    errores.anios = `Máximo ${LIMITES.aniosMax} años.`
  }

  // Incremento del aporte
  const incremento = num(p.incrementoAporteAnual)
  if (!Number.isFinite(incremento) || incremento < 0) {
    errores.incrementoAporteAnual = 'Debe ser un número ≥ 0.'
  }

  // Enums cerrados
  if (!FRECUENCIAS.includes(p.frecuenciaAporte)) {
    errores.frecuenciaAporte = 'Valor inválido.'
  }
  if (!FRECUENCIAS.includes(p.capitalizacion)) {
    errores.capitalizacion = 'Valor inválido.'
  }
  if (!MONEDAS.includes(p.moneda)) {
    errores.moneda = 'Valor inválido.'
  }

  return errores
}

export function esValido(errores) {
  return Object.keys(errores).length === 0
}
