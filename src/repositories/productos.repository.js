import { ModeloProducto } from '../models/producto.model.js'

const CAMPOS_PUBLICOS = '-__v -activo'
const FILTRO_ACTIVOS = Object.freeze({ activo: true })

export const repositorioProductos = {
  buscarActivos: async () => {
    return ModeloProducto.find(FILTRO_ACTIVOS)
      .select(CAMPOS_PUBLICOS)
      .sort({ creadoEn: -1 })
      .lean()
  },

  buscarActivoPorId: async (identificador) => {
    return ModeloProducto.findOne({
      ...FILTRO_ACTIVOS,
      _id: identificador
    })
      .select(CAMPOS_PUBLICOS)
      .lean()
  },

  buscarActivoPorNombre: async (nombre) => {
    return ModeloProducto.findOne({
      ...FILTRO_ACTIVOS,
      nombre
    })
      .select(CAMPOS_PUBLICOS)
      .lean()
  },

  crear: async (datosProducto) => {
    const productoCreado = await ModeloProducto.create(datosProducto)
    return ModeloProducto.findById(productoCreado._id)
      .select(CAMPOS_PUBLICOS)
      .lean()
  },

  actualizarActivoPorId: async (identificador, cambios) => {
    return ModeloProducto.findOneAndUpdate(
      { ...FILTRO_ACTIVOS, _id: identificador },
      { $set: cambios },
      { returnDocument: 'after', runValidators: true }
    )
      .select(CAMPOS_PUBLICOS)
      .lean()
  },

  desactivarPorId: async (identificador) => {
    return ModeloProducto.findOneAndUpdate(
      { ...FILTRO_ACTIVOS, _id: identificador },
      { $set: { activo: false } },
      { returnDocument: 'after' }
    )
      .select(CAMPOS_PUBLICOS)
      .lean()
  }
}
