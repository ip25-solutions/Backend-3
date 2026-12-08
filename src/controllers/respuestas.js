import {
  ErrorConflicto,
  ErrorNoEncontrado,
  ErrorValidacion
} from '../utils/errores.js'

const obtenerCodigoEstado = (error) => {
  if (error instanceof ErrorValidacion) return 400
  if (error instanceof ErrorNoEncontrado) return 404
  if (error instanceof ErrorConflicto) return 409
  return 500
}

export const responderError = (respuesta, error) => {
  const codigoEstado = obtenerCodigoEstado(error)
  const mensaje =
    codigoEstado === 500 ? 'Ocurrió un error interno del servidor' : error.message

  if (codigoEstado === 500) {
    console.error(error)
  }

  return respuesta.status(codigoEstado).json({
    estado: 'error',
    mensaje
  })
}
