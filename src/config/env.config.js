import dotenv from 'dotenv'

dotenv.config({ quiet: true })

const variablesEntornoObligatorias = [
  'PORT',
  'MONGODB_URI',
  'JWT_SECRET',
  'SHIPPING_API_KEY',
  'NODE_ENV'
]

const variablesEntornoFaltantes = variablesEntornoObligatorias.filter(
  (variable) => {
    const valor = process.env[variable]
    return !valor || valor.trim() === ''
  }
)

if (variablesEntornoFaltantes.length > 0) {
  throw new Error(
    `Faltan variables de entorno obligatorias: ${variablesEntornoFaltantes.join(', ')}`
  )
}

const puerto = Number(process.env.PORT)

if (!Number.isInteger(puerto) || puerto < 1 || puerto > 65535) {
  throw new Error('La variable de entorno PORT debe ser un número entre 1 y 65535')
}

const entornosPermitidos = ['development', 'test', 'production']

if (!entornosPermitidos.includes(process.env.NODE_ENV)) {
  throw new Error(
    `La variable de entorno NODE_ENV debe ser una de estas opciones: ${entornosPermitidos.join(', ')}`
  )
}

export const configuracion = Object.freeze({
  puerto,
  uriMongoDb: process.env.MONGODB_URI,
  secretoJwt: process.env.JWT_SECRET,
  claveApiEnvios: process.env.SHIPPING_API_KEY,
  entorno: process.env.NODE_ENV,
  esProduccion: process.env.NODE_ENV === 'production'
})
