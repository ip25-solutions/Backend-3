import { ESTADOS_PRODUCTO } from '../constants/index.js'
import { repositorioProductos } from '../repositories/productos.repository.js'
import {
  ErrorConflicto,
  ErrorNoEncontrado,
  ErrorValidacion
} from '../utils/errores.js'

const PATRON_IDENTIFICADOR_MONGO = /^[a-f\d]{24}$/i

const esObjeto = (valor) => {
  return typeof valor === 'object' && valor !== null && !Array.isArray(valor)
}

const validarIdentificador = (identificador) => {
  if (!PATRON_IDENTIFICADOR_MONGO.test(identificador)) {
    throw new ErrorValidacion('El identificador del producto no es válido')
  }
}

const normalizarNombre = (nombre) => {
  if (typeof nombre !== 'string' || nombre.trim().length < 2) {
    throw new ErrorValidacion(
      'El nombre del producto debe contener al menos dos caracteres'
    )
  }

  return nombre.trim()
}

const normalizarDescripcion = (descripcion = '') => {
  if (typeof descripcion !== 'string') {
    throw new ErrorValidacion('La descripción debe ser texto')
  }

  return descripcion.trim()
}

const validarPrecio = (precio) => {
  if (!Number.isFinite(precio) || precio < 0) {
    throw new ErrorValidacion('El precio debe ser un número mayor o igual a cero')
  }
}

const validarStock = (stock) => {
  if (!Number.isInteger(stock) || stock < 0) {
    throw new ErrorValidacion('El stock debe ser un entero mayor o igual a cero')
  }
}

const obtenerEstadoPorStock = (stock) => {
  return stock > 0
    ? ESTADOS_PRODUCTO.DISPONIBLE
    : ESTADOS_PRODUCTO.SIN_EXISTENCIAS
}

export const servicioProductos = {
  listar: async ({ incluirSinStock = false } = {}) => {
    const productos = await repositorioProductos.buscarActivos()

    if (incluirSinStock) {
      return productos
    }

    return productos.filter((producto) => producto.stock > 0)
  },

  obtenerPorId: async (identificador) => {
    validarIdentificador(identificador)
    const producto = await repositorioProductos.buscarActivoPorId(identificador)

    if (!producto) {
      throw new ErrorNoEncontrado('Producto no encontrado')
    }

    return producto
  },

  crear: async (datosProducto) => {
    if (!esObjeto(datosProducto)) {
      throw new ErrorValidacion('Los datos del producto no son válidos')
    }

    const { nombre, descripcion, precio, stock } = datosProducto
    const nombreNormalizado = normalizarNombre(nombre)
    const descripcionNormalizada = normalizarDescripcion(descripcion)
    validarPrecio(precio)
    validarStock(stock)

    const productoExistente = await repositorioProductos.buscarActivoPorNombre(
      nombreNormalizado
    )

    if (productoExistente) {
      throw new ErrorConflicto('Ya existe un producto activo con ese nombre')
    }

    return repositorioProductos.crear({
      nombre: nombreNormalizado,
      descripcion: descripcionNormalizada,
      precio,
      stock,
      estado: obtenerEstadoPorStock(stock)
    })
  },

  actualizar: async (identificador, cambios) => {
    validarIdentificador(identificador)

    if (!esObjeto(cambios)) {
      throw new ErrorValidacion('Los cambios del producto no son válidos')
    }

    const productoActual = await repositorioProductos.buscarActivoPorId(identificador)

    if (!productoActual) {
      throw new ErrorNoEncontrado('Producto no encontrado')
    }

    const cambiosPermitidos = {}

    if (cambios.nombre !== undefined) {
      const nombreNormalizado = normalizarNombre(cambios.nombre)
      const productoConMismoNombre =
        await repositorioProductos.buscarActivoPorNombre(nombreNormalizado)

      if (
        productoConMismoNombre &&
        productoConMismoNombre._id.toString() !== identificador
      ) {
        throw new ErrorConflicto('Ya existe un producto activo con ese nombre')
      }

      cambiosPermitidos.nombre = nombreNormalizado
    }

    if (cambios.descripcion !== undefined) {
      cambiosPermitidos.descripcion = normalizarDescripcion(cambios.descripcion)
    }

    if (cambios.precio !== undefined) {
      validarPrecio(cambios.precio)
      cambiosPermitidos.precio = cambios.precio
    }

    if (cambios.stock !== undefined) {
      validarStock(cambios.stock)
      cambiosPermitidos.stock = cambios.stock
      cambiosPermitidos.estado = obtenerEstadoPorStock(cambios.stock)
    }

    if (Object.keys(cambiosPermitidos).length === 0) {
      throw new ErrorValidacion('No se recibieron campos válidos para actualizar')
    }

    return repositorioProductos.actualizarActivoPorId(
      identificador,
      cambiosPermitidos
    )
  },

  eliminar: async (identificador) => {
    validarIdentificador(identificador)
    const producto = await repositorioProductos.desactivarPorId(identificador)

    if (!producto) {
      throw new ErrorNoEncontrado('Producto no encontrado')
    }

    return producto
  }
}
