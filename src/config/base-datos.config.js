import mongoose from 'mongoose'
import { configuracion } from './index.js'

export const conectarBaseDatos = async () => {
  await mongoose.connect(configuracion.uriMongoDb)
  console.log('Conexión con MongoDB establecida')
}
