// Lógica pura de interés compuesto. Sin React. Testeable de forma aislada.
// Contrato: ver interes-compuesto.spec.md secciones 04 y 05.

const PERIODOS_POR_ANIO = { mensual: 12, anual: 1 }

/**
 * Calcula el crecimiento de una inversión con interés compuesto y aportes periódicos.
 * @param {Object} parametros
 * @param {number} parametros.capitalInicial
 * @param {number} parametros.aporte               monto por período de aporte
 * @param {'mensual'|'anual'} parametros.frecuenciaAporte
 * @param {number} parametros.tasaAnual            % anual (rendimiento)
 * @param {number} parametros.anios                entero > 0
 * @param {'mensual'|'anual'} parametros.capitalizacion
 * @param {number} [parametros.incrementoAporteAnual=0]  % anual de incremento del aporte
 * @returns {{montoFinal:number, totalAportado:number, interesGanado:number, tabla:Array}}
 */
export function calcularInteresCompuesto({
  capitalInicial = 0,
  aporte = 0,
  frecuenciaAporte = 'mensual',
  tasaAnual = 0,
  anios = 0,
  capitalizacion = 'mensual',
  incrementoAporteAnual = 0,
}) {
  // Defensa: coerce a número para evitar concatenación de strings si llega un valor crudo.
  capitalInicial = Number(capitalInicial) || 0
  aporte = Number(aporte) || 0
  tasaAnual = Number(tasaAnual) || 0
  anios = Number(anios) || 0
  incrementoAporteAnual = Number(incrementoAporteAnual) || 0

  const periodosPorAnio = PERIODOS_POR_ANIO[capitalizacion] ?? 12
  const i = tasaAnual / 100 / periodosPorAnio // tasa por período de capitalización

  let saldo = capitalInicial
  let aportadoAcumulado = capitalInicial
  const tabla = []

  for (let anio = 1; anio <= anios; anio++) {
    // El aporte se incrementa (compuesto) al inicio de cada año.
    const aporteDelAnio = aporte * Math.pow(1 + incrementoAporteAnual / 100, anio - 1)

    if (frecuenciaAporte === 'mensual' && capitalizacion === 'anual') {
      // Aporte mensual con capitalización anual: los 12 aportes se acumulan y se
      // imputan al cierre del período anual, sin interés intra-anual (spec sección 05).
      saldo = saldo * (1 + i)
      const aporteAnual = aporteDelAnio * 12
      saldo += aporteAnual
      aportadoAcumulado += aporteAnual
    } else {
      // Caso general: iterar período a período de capitalización.
      for (let p = 1; p <= periodosPorAnio; p++) {
        let aportePeriodo = 0
        if (frecuenciaAporte === capitalizacion) {
          // Aporte en cada período (mensual+mensual o anual+anual).
          aportePeriodo = aporteDelAnio
        } else if (frecuenciaAporte === 'anual' && capitalizacion === 'mensual') {
          // Aporte anual con capitalización mensual: una vez al inicio del año.
          aportePeriodo = p === 1 ? aporteDelAnio : 0
        }
        // Aporte al inicio del período, luego capitaliza.
        saldo += aportePeriodo
        aportadoAcumulado += aportePeriodo
        saldo = saldo * (1 + i)
      }
    }

    tabla.push({
      anio,
      aportadoAcumulado,
      interesAcumulado: saldo - aportadoAcumulado,
      saldo,
    })
  }

  return {
    montoFinal: saldo,
    totalAportado: aportadoAcumulado,
    interesGanado: saldo - aportadoAcumulado,
    tabla,
  }
}
