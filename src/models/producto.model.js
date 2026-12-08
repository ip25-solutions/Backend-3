import mongoose from 'mongoose'
import { ESTADOS_PRODUCTO } from '../constants/index.js'

const esquemaProducto = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true
    },
    descripcion: {
      type: String,
      trim: true,
      default: ''
    },
    precio: {
      type: Number,
      required: true,
      min: 0
    },
    stock: {
      type: Number,
      required: true,
      min: 0
    },
    estado: {
      type: String,
      required: true,
      enum: Object.values(ESTADOS_PRODUCTO)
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

esquemaProducto.index(
  { nombre: 1 },
  {
    unique: true,
    partialFilterExpression: { activo: true }
  }
)

export const ModeloProducto = mongoose.model('Producto', esquemaProducto)
