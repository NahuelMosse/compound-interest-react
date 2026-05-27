import { LIMITES } from '../validacion.js'

// Campo numérico con etiqueta, tooltip y mensaje de error.
function CampoNumero({ label, campo, valor, error, onChange, min = 0, max, step = 'any', tooltip }) {
  return (
    <label className="campo">
      <span className="campo__label" title={tooltip}>
        {label}
      </span>
      <input
        className={`campo__input${error ? ' campo__input--error' : ''}`}
        type="number"
        inputMode="decimal"
        value={valor}
        min={min}
        max={max}
        step={step}
        onChange={(e) => {
          const v = e.target.value
          onChange(campo, v === '' ? '' : Number(v))
        }}
      />
      {error && <span className="campo__error">{error}</span>}
    </label>
  )
}

// Selector cerrado (enum).
function CampoSelect({ label, campo, valor, opciones, onChange, tooltip }) {
  return (
    <label className="campo">
      <span className="campo__label" title={tooltip}>
        {label}
      </span>
      <select
        className="campo__input"
        value={valor}
        onChange={(e) => onChange(campo, e.target.value)}
      >
        {opciones.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  )
}

// Slider sincronizado con un campo numérico.
function CampoSlider({ label, campo, valor, min, max, step, onChange, suffix = '' }) {
  return (
    <label className="campo campo--slider">
      <span className="campo__label">
        {label}: <strong>{valor}{suffix}</strong>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={Number.isFinite(Number(valor)) ? valor : min}
        onChange={(e) => onChange(campo, Number(e.target.value))}
      />
    </label>
  )
}

export default function Formulario({ params, errores, onChange, onReiniciar }) {
  return (
    <section className="formulario">
      <h2>Parámetros</h2>

      <CampoNumero
        label="Capital inicial"
        campo="capitalInicial"
        valor={params.capitalInicial}
        error={errores.capitalInicial}
        onChange={onChange}
        tooltip="Monto con el que arrancás la inversión."
      />

      <CampoNumero
        label="Aporte por período"
        campo="aporte"
        valor={params.aporte}
        error={errores.aporte}
        onChange={onChange}
        tooltip="Cuánto sumás en cada período de aporte."
      />

      <CampoSelect
        label="Frecuencia del aporte"
        campo="frecuenciaAporte"
        valor={params.frecuenciaAporte}
        onChange={onChange}
        tooltip="Cada cuánto realizás el aporte."
        opciones={[
          { value: 'mensual', label: 'Mensual' },
          { value: 'anual', label: 'Anual' },
        ]}
      />

      <CampoNumero
        label="Tasa anual (%)"
        campo="tasaAnual"
        valor={params.tasaAnual}
        error={errores.tasaAnual}
        onChange={onChange}
        max={LIMITES.tasaMax}
        tooltip="Rendimiento, siempre expresado como % anual."
      />
      <CampoSlider
        label="Tasa anual"
        campo="tasaAnual"
        valor={params.tasaAnual}
        min={0}
        max={50}
        step={0.5}
        onChange={onChange}
        suffix="%"
      />

      <CampoNumero
        label="Plazo (años)"
        campo="anios"
        valor={params.anios}
        error={errores.anios}
        onChange={onChange}
        min={1}
        max={LIMITES.aniosMax}
        step={1}
        tooltip="Duración de la inversión, entero entre 1 y 100."
      />
      <CampoSlider
        label="Plazo"
        campo="anios"
        valor={params.anios}
        min={1}
        max={50}
        step={1}
        onChange={onChange}
        suffix=" años"
      />

      <CampoSelect
        label="Capitalización"
        campo="capitalizacion"
        valor={params.capitalizacion}
        onChange={onChange}
        tooltip="Cada cuánto se capitaliza el interés."
        opciones={[
          { value: 'mensual', label: 'Mensual' },
          { value: 'anual', label: 'Anual' },
        ]}
      />

      <CampoNumero
        label="Incremento anual del aporte (%)"
        campo="incrementoAporteAnual"
        valor={params.incrementoAporteAnual}
        error={errores.incrementoAporteAnual}
        onChange={onChange}
        tooltip="Opcional: el aporte sube este % cada año."
      />

      <CampoSelect
        label="Moneda"
        campo="moneda"
        valor={params.moneda}
        onChange={onChange}
        tooltip="Moneda de visualización."
        opciones={[
          { value: 'ARS', label: 'Peso argentino (ARS)' },
          { value: 'USD', label: 'Dólar (USD)' },
          { value: 'EUR', label: 'Euro (EUR)' },
        ]}
      />

      <button type="button" className="btn-reiniciar" onClick={onReiniciar}>
        Reiniciar
      </button>
    </section>
  )
}
