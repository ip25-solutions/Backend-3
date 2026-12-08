import { Router } from 'express'
import { controladorProductos } from '../controllers/productos.controller.js'

export const enrutadorProductos = Router()

enrutadorProductos.get('/', controladorProductos.listar)
enrutadorProductos.get('/:id', controladorProductos.obtenerPorId)
enrutadorProductos.post('/', controladorProductos.crear)
enrutadorProductos.patch('/:id', controladorProductos.actualizar)
enrutadorProductos.delete('/:id', controladorProductos.eliminar)
