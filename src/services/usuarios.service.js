import { ROLES_USUARIO } from '../constants/index.js'
import { repositorioUsuarios } from '../repositories/usuarios.repository.js'
import {
  ErrorConflicto,
  ErrorNoEncontrado,
  ErrorValidacion
} from '../utils/errores.js'

const PATRON_IDENTIFICADOR_MONGO = /^[a-f\d]{24}$/i
const PATRON_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const esObjeto = (valor) => {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor)
}

const validarIdentificador = (identificador) => {
  if (!PATRON_IDENTIFICADOR_MONGO.test(identificador)) {
    throw new ErrorValidacion('El identificador del usuario no es válido')
  }
}

const normalizarNombre = (nombre) => {
  if (typeof nombre !== 'string' || nombre.trim().length < 2) {
    throw new ErrorValidacion(
      'El nombre del usuario debe contener al menos dos caracteres'
    )
  }

  return nombre.trim()
}

const normalizarCorreo = (correo) => {
  if (typeof correo !== 'string' || !PATRON_CORREO.test(correo.trim())) {
    throw new ErrorValidacion('El correo del usuario no es válido')
  }

  return correo.trim().toLowerCase()
}

const validarRol = (rol) => {
  if (!Object.values(ROLES_USUARIO).includes(rol)) {
    throw new ErrorValidacion('El rol del usuario no es válido')
  }
}

export const servicioUsuarios = {
  listar: async () => {
    return repositorioUsuarios.buscarActivos()
  },

  obtenerPorId: async (identificador) => {
    validarIdentificador(identificador)
    const usuario = await repositorioUsuarios.buscarActivoPorId(identificador)

    if (!usuario) {
      throw new ErrorNoEncontrado('Usuario no encontrado')
    }

    return usuario
  },

  crear: async (datosUsuario) => {
    if (!esObjeto(datosUsuario)) {
      throw new ErrorValidacion('Los datos del usuario no son válidos')
    }

    const { nombre, correo, rol = ROLES_USUARIO.USER } = datosUsuario
    const nombreNormalizado = normalizarNombre(nombre)
    const correoNormalizado = normalizarCorreo(correo)
    validarRol(rol)

    const usuarioExistente = await repositorioUsuarios.buscarActivoPorCorreo(
      correoNormalizado
    )

    if (usuarioExistente) {
      throw new ErrorConflicto('Ya existe un usuario activo con ese correo')
    }

    return repositorioUsuarios.crear({
      nombre: nombreNormalizado,
      correo: correoNormalizado,
      rol
    })
  },

  actualizar: async (identificador, cambios) => {
    validarIdentificador(identificador)

    if (!esObjeto(cambios)) {
      throw new ErrorValidacion('Los cambios del usuario no son válidos')
    }

    const usuarioActual = await repositorioUsuarios.buscarActivoPorId(identificador)

    if (!usuarioActual) {
      throw new ErrorNoEncontrado('Usuario no encontrado')
    }

    const cambiosPermitidos = {}

    if (cambios.nombre !== undefined) {
      cambiosPermitidos.nombre = normalizarNombre(cambios.nombre)
    }

    if (cambios.correo !== undefined) {
      const correoNormalizado = normalizarCorreo(cambios.correo)
      const usuarioConMismoCorreo =
        await repositorioUsuarios.buscarActivoPorCorreo(correoNormalizado)

      if (
        usuarioConMismoCorreo &&
        usuarioConMismoCorreo._id.toString() !== identificador
      ) {
        throw new ErrorConflicto('Ya existe un usuario activo con ese correo')
      }

      cambiosPermitidos.correo = correoNormalizado
    }

    if (cambios.rol !== undefined) {
      validarRol(cambios.rol)
      cambiosPermitidos.rol = cambios.rol
    }

    if (Object.keys(cambiosPermitidos).length === 0) {
      throw new ErrorValidacion('No se recibieron campos válidos para actualizar')
    }

    return repositorioUsuarios.actualizarActivoPorId(
      identificador,
      cambiosPermitidos
    )
  },

  eliminar: async (identificador) => {
    validarIdentificador(identificador)
    const usuario = await repositorioUsuarios.desactivarPorId(identificador)

    if (!usuario) {
      throw new ErrorNoEncontrado('Usuario no encontrado')
    }

    return usuario
  }
}
