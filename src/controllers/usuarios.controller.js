import { servicioUsuarios } from '../services/usuarios.service.js'
import { responderError } from './respuestas.js'

export const controladorUsuarios = {
  listar: async (_solicitud, respuesta) => {
    try {
      const usuarios = await servicioUsuarios.listar()
      return respuesta.status(200).json({ estado: 'éxito', datos: usuarios })
    } catch (error) {
      return responderError(respuesta, error)
    }
  },

  obtenerPorId: async (solicitud, respuesta) => {
    try {
      const usuario = await servicioUsuarios.obtenerPorId(solicitud.params.id)
      return respuesta.status(200).json({ estado: 'éxito', datos: usuario })
    } catch (error) {
      return responderError(respuesta, error)
    }
  },

  crear: async (solicitud, respuesta) => {
    try {
      const usuario = await servicioUsuarios.crear(solicitud.body)
      return respuesta.status(201).json({ estado: 'éxito', datos: usuario })
    } catch (error) {
      return responderError(respuesta, error)
    }
  },

  actualizar: async (solicitud, respuesta) => {
    try {
      const usuario = await servicioUsuarios.actualizar(
        solicitud.params.id,
        solicitud.body
      )
      return respuesta.status(200).json({ estado: 'éxito', datos: usuario })
    } catch (error) {
      return responderError(respuesta, error)
    }
  },

  eliminar: async (solicitud, respuesta) => {
    try {
      await servicioUsuarios.eliminar(solicitud.params.id)
      return respuesta.status(204).send()
    } catch (error) {
      return responderError(respuesta, error)
    }
  }
}
