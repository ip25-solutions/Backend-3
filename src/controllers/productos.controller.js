import { servicioProductos } from '../services/productos.service.js'
import { responderError } from './respuestas.js'

export const controladorProductos = {
  listar: async (solicitud, respuesta) => {
    try {
      const incluirSinStock = solicitud.query.incluirSinStock === 'true'
      const productos = await servicioProductos.listar({ incluirSinStock })
      return respuesta.status(200).json({ estado: 'éxito', datos: productos })
    } catch (error) {
      return responderError(respuesta, error)
    }
  },

  obtenerPorId: async (solicitud, respuesta) => {
    try {
      const producto = await servicioProductos.obtenerPorId(solicitud.params.id)
      return respuesta.status(200).json({ estado: 'éxito', datos: producto })
    } catch (error) {
      return responderError(respuesta, error)
    }
  },

  crear: async (solicitud, respuesta) => {
    try {
      const producto = await servicioProductos.crear(solicitud.body)
      return respuesta.status(201).json({ estado: 'éxito', datos: producto })
    } catch (error) {
      return responderError(respuesta, error)
    }
  },

  actualizar: async (solicitud, respuesta) => {
    try {
      const producto = await servicioProductos.actualizar(
        solicitud.params.id,
        solicitud.body
      )
      return respuesta.status(200).json({ estado: 'éxito', datos: producto })
    } catch (error) {
      return responderError(respuesta, error)
    }
  },

  eliminar: async (solicitud, respuesta) => {
    try {
      await servicioProductos.eliminar(solicitud.params.id)
      return respuesta.status(204).send()
    } catch (error) {
      return responderError(respuesta, error)
    }
  }
}
