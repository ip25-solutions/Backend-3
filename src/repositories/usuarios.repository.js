import { ModeloUsuario } from '../models/usuario.model.js'

const CAMPOS_PUBLICOS = '-__v -activo'
const FILTRO_ACTIVOS = Object.freeze({ activo: true })

export const repositorioUsuarios = {
  buscarActivos: async () => {
    return ModeloUsuario.find(FILTRO_ACTIVOS)
      .select(CAMPOS_PUBLICOS)
      .sort({ creadoEn: -1 })
      .lean()
  },

  buscarActivoPorId: async (identificador) => {
    return ModeloUsuario.findOne({
      ...FILTRO_ACTIVOS,
      _id: identificador
    })
      .select(CAMPOS_PUBLICOS)
      .lean()
  },

  buscarActivoPorCorreo: async (correo) => {
    return ModeloUsuario.findOne({
      ...FILTRO_ACTIVOS,
      correo
    })
      .select(CAMPOS_PUBLICOS)
      .lean()
  },

  crear: async (datosUsuario) => {
    const usuarioCreado = await ModeloUsuario.create(datosUsuario)
    return ModeloUsuario.findById(usuarioCreado._id)
      .select(CAMPOS_PUBLICOS)
      .lean()
  },

  actualizarActivoPorId: async (identificador, cambios) => {
    return ModeloUsuario.findOneAndUpdate(
      { ...FILTRO_ACTIVOS, _id: identificador },
      { $set: cambios },
      { returnDocument: 'after', runValidators: true }
    )
      .select(CAMPOS_PUBLICOS)
      .lean()
  },

  desactivarPorId: async (identificador) => {
    return ModeloUsuario.findOneAndUpdate(
      { ...FILTRO_ACTIVOS, _id: identificador },
      { $set: { activo: false } },
      { returnDocument: 'after' }
    )
      .select(CAMPOS_PUBLICOS)
      .lean()
  }
}
