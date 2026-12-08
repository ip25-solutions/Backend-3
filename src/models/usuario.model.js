import mongoose from 'mongoose'
import { ROLES_USUARIO } from '../constants/index.js'

const esquemaUsuario = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true
    },
    correo: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    rol: {
      type: String,
      required: true,
      enum: Object.values(ROLES_USUARIO),
      default: ROLES_USUARIO.USER
    },
    activo: {
      type: Boolean,
      default: true,
      select: false
    }
  },
  {
    timestamps: {
      createdAt: 'creadoEn',
      updatedAt: 'actualizadoEn'
    }
  }
)

esquemaUsuario.index(
  { correo: 1 },
  {
    unique: true,
    partialFilterExpression: { activo: true }
  }
)

export const ModeloUsuario = mongoose.model('Usuario', esquemaUsuario)
