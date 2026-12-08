import express from 'express'
import { enrutadorInicio } from './routes/inicio.router.js'
import { enrutadorProductos } from './routes/productos.router.js'
import { enrutadorUsuarios } from './routes/usuarios.router.js'

export const aplicacion = express()

aplicacion.use(express.json())

aplicacion.use('/', enrutadorInicio)
aplicacion.use('/api/products', enrutadorProductos)
aplicacion.use('/api/users', enrutadorUsuarios)
