## 01_NOMBRE_DEL_SISTEMA_O_COMPONENTE
Calculadora de Interés Compuesto.

## 02_OBJETIVO_GENERAL
App web de una sola pantalla para simular el crecimiento de una inversión bajo interés
compuesto con aportes periódicos. Responde *"si invierto $X y aporto $Y a una tasa anual del
Z% durante N años, ¿con cuánto termino?"*. Muestra en vivo el monto final, el total aportado,
el interés ganado y el detalle año a año. Es una herramienta de simulación: no guarda ni mueve
dinero real.

## 03_FUNCIONES_PRINCIPALES
1. Ingresar y personalizar los parámetros de la inversión.
2. Calcular monto final, total aportado e interés ganado.
3. Mostrar la evolución año a año (tabla + gráfico).
4. Recalcular automáticamente al cambiar cualquier parámetro.
5. (Extras) comparar escenarios, exportar a CSV, alternar tema claro/oscuro, elegir moneda.

## 04_MODELO_DE_DATOS
**Entrada — `Parametros`**

| Campo                 | Tipo    | Unidad / valores         | Restricción | Default |
|-----------------------|---------|--------------------------|-------------|---------|
| capitalInicial        | number  | $                        | ≥ 0         | 0       |
| aporte                | number  | $ por período            | ≥ 0         | 0       |
| frecuenciaAporte      | enum    | `mensual` \| `anual`     | cerrado     | mensual |
| tasaAnual             | number  | % anual (rendimiento)    | ≥ 0         | —       |
| anios                 | integer | años                     | entero > 0  | —       |
| capitalizacion        | enum    | `mensual` \| `anual`     | cerrado     | mensual |
| incrementoAporteAnual | number  | % anual (opcional)       | ≥ 0         | 0       |
| moneda                | enum    | `ARS` \| `USD` \| `EUR`  | cerrado     | ARS     |

**Salida — `Resultado`**
- `montoFinal: number`
- `totalAportado: number` — capital inicial + suma de aportes
- `interesGanado: number` — montoFinal − totalAportado
- `tabla: FilaAnual[]`, con `FilaAnual = { anio, aportadoAcumulado, interesAcumulado, saldo }`

**Precisión y redondeo**
- Los cálculos internos se hacen con `number` (punto flotante doble) sin redondeo intermedio.
- El redondeo a **2 decimales** se aplica solo en la presentación (cards y tabla), vía
  `Intl.NumberFormat`. Las comparaciones de los casos de prueba se evalúan con tolerancia de
  ±0.01.

## 05_REGLAS_DE_NEGOCIO
- El rendimiento se expresa **siempre como tasa anual (%)** y se convierte internamente a la
  tasa por período según la capitalización.
- Capital, aporte y tasa no pueden ser negativos; `anios` es entero positivo.
- `frecuenciaAporte`, `capitalizacion` y `moneda` solo aceptan los valores de su enum.
- Si la tasa es 0%, el monto final = capital inicial + aportes (sin interés).
- Los aportes se suman al inicio de cada período y luego capitalizan.
- **Alineación de frecuencias** (aporte vs capitalización):
  - El cálculo se itera sobre el período de **capitalización** (`n` períodos/año).
  - Si el aporte es **mensual** y la capitalización es **anual**, los 12 aportes del año se
    acumulan y se imputan juntos al cierre del período anual (sin interés intra-anual).
  - Si el aporte es **anual** y la capitalización es **mensual**, el aporte se imputa una vez al
    inicio del primer período de cada año y luego capitaliza en cada período mensual.
- Con `incrementoAporteAnual > 0`, el **monto del aporte de cada período** sube ese % al inicio
  de cada año (ej. aporte mensual de $100 con incremento 10% → $110/mes en el año 2). El
  incremento se compone año a año.
- No se calcula nada hasta que todas las entradas sean válidas.

## 06_ARQUITECTURA_ESPERADA
Separación de responsabilidades: la lógica de cálculo va aislada de la UI, en una función
**pura** y testeable sin montar React.

```
src/
├── calculo.js              # función pura calcularInteresCompuesto(parametros) -> Resultado
├── components/
│   ├── Formulario.jsx      # inputs, selectores y sliders de parámetros
│   ├── Resumen.jsx         # cards de monto final, aportado e interés
│   ├── Grafico.jsx         # evolución del saldo año a año
│   ├── TablaPeriodos.jsx   # detalle año a año (colapsable)
│   └── ThemeToggle.jsx     # modo claro/oscuro
└── App.jsx                 # estado de parámetros + tema (única fuente de verdad) y orquestación
```

El estado de los parámetros vive en `App.jsx` y fluye hacia los hijos (*single source of truth*).

## 07_LENGUAJE_TECNOLOGIAS_Y_LIBRERIAS
- Lenguaje: JavaScript (ES2020+), JSX.
- Build/runtime: Node + **Vite**.
- Framework: **React 18**.
- Estilos: CSS plano / CSS Modules.
- **Permitido**: `react`, `react-dom`, `vite`, y **una** librería liviana de charts (ej. `recharts`)
  *o* SVG a mano.
- **Prohibido**: librerías de cálculo financiero externas (la lógica se implementa propia),
  backend, base de datos, frameworks de UI pesados.

## 08_CONFIGURACION_Y_ENTORNO
- Sin variables de entorno.
- `package.json` con los scripts de Vite (`dev`, `build`, `preview`).
- Puerto de desarrollo: `5173` (default Vite).

## 09_PERSISTENCIA_DE_DATOS
Sin base de datos ni backend: el cálculo ocurre en memoria en el navegador.
Persistencia opcional en `localStorage`: último set de parámetros, tema y moneda elegida.
Opcional: parámetros codificados en la URL (*permalink*) para recuperar un cálculo.

## 10_INTERFAZ_O_INTERACCION_ESPERADA
Una sola pantalla, dos columnas en desktop y apilado en mobile:

1. **Panel de parámetros** (izquierda): inputs numéricos + dos selectores de frecuencia +
   sliders opcionales (tasa, años, aporte) sincronizados con los inputs.
2. **Panel de resultados** (derecha):
   - **Cards** destacadas: Monto final, Total aportado, Interés ganado y % de crecimiento.
   - **Gráfico** de evolución del saldo (aportado vs interés en el tiempo).
   - **Tabla** año a año (colapsable).
   - **Resumen en lenguaje natural**: *"En 10 años tu inversión crece de $X a $Y; ganaste $Z."*

Recalcula automáticamente al cambiar cualquier campo.

**Diseño visual** (estética fintech, moderna y profesional):
- Cards con bordes redondeados y sombras suaves, espaciado generoso, números grandes para totales.
- Paleta: fondo neutro claro, acento verde/teal; verde = interés/ganancia, gris = aportado.
- Tipografía sans moderna (ej. Inter), números tabulares alineados.
- Modo claro/oscuro con preferencia recordada.
- Moneda y miles con `Intl.NumberFormat`; selector ARS / USD / EUR.
- Microinteracciones: transiciones al recalcular, números que animan, estados hover/focus claros.
- Responsive con tabla de scroll horizontal si hace falta; tooltips por parámetro; botón "Reiniciar".

## 11_VALIDACIONES_Y_MANEJO_DE_ERRORES
- Campos numéricos: rechazar texto no numérico y negativos donde la regla lo prohíbe.
- `anios` debe ser entero positivo con **tope máximo de 100** (evita tablas gigantes y freezes).
- Tasa anual con **tope máximo de 1000%** (evita overflow); capital y aporte aceptan decimales.
- Mensaje claro junto al campo inválido; no calcular hasta corregir.
- Evitar división por cero: con tasa por período 0, usar la rama lineal (sin interés).

## 12_CASOS_DE_PRUEBA_ESPERADOS
| # | Entrada | Acción | Resultado esperado |
|---|---------|--------|--------------------|
| 1 | C=1000, tasa=10%, años=2, capitalización anual, sin aporte | calcular | montoFinal = **1210** |
| 2 | C=0, aporte=100 mensual, tasa=0%, años=1 | calcular | montoFinal = 1200, interés = 0 |
| 3 | C=1000, tasa=12%, años=1, capitalización mensual, sin aporte | calcular | montoFinal ≈ **1126.83** |
| 4 | C=1000, tasa=10%, años=3 | calcular | tabla con 3 filas, saldos crecientes |
| 5 | años = −1 o texto | editar campo | error visible, no calcula |
| 6 | C=500, tasa=0%, años=5, sin aporte | calcular | montoFinal = 500 |
| 7 | C=0, aporte=1000 anual, tasa=10%, años=2, cap. anual | calcular | montoFinal = **2310**, aportado=2000, interés=310 |
| 8 | C=0, aporte=100 anual, tasa=0%, años=2, incremento=10% | calcular | montoFinal = **210** (100 + 110), interés=0 |
| 9 | C=0, aporte=100 mensual, tasa=10%, años=1, cap. anual | calcular | montoFinal = **1200**, interés=0 (aportes imputados al cierre, sin interés intra-anual) |

## 13_RESTRICCIONES
- Sin backend ni base de datos; todo client-side.
- Una sola pantalla.
- La lógica de cálculo aislada de los componentes React.
- Solo las librerías permitidas en la sección 07.
- **Alcance**: el **núcleo** (parámetros, cálculo, cards, tabla, validaciones, diseño responsive)
  debe ser implementable en ~30 min. Los **extras** (gráfico, modo oscuro, moneda, comparar
  escenarios, CSV, permalink) son opcionales y no deben romper el núcleo.

## 14_CRITERIOS_DE_ACEPTACION
- Los 6 casos de prueba pasan; el caso 1 es verificable a mano (1210).
- Todos los parámetros de la sección 04 son editables desde la UI.
- Las validaciones impiden cálculos con datos inválidos.
- La tabla año a año es coherente con los totales.
- La lógica de cálculo está aislada en `calculo.js`.
- La interfaz se ve limpia y profesional, y es usable en mobile y desktop.

## 15_PATRONES_O_PRINCIPIOS_A_IDENTIFICAR
- Separación de responsabilidades (cálculo `calculo.js` vs interfaz en componentes).
- Función pura / determinismo → fácil de testear.
- Composición de componentes React.
- *Single source of truth*: estado de parámetros en `App.jsx`.

## 16_INSTALACION_EJECUCION_Y_DEPLOY
```bash
npm create vite@latest interes-compuesto -- --template react
cd interes-compuesto
npm install
npm run dev      # http://localhost:5173
npm run build    # genera /dist para deploy estático (Vercel, Netlify, GitHub Pages)
```
