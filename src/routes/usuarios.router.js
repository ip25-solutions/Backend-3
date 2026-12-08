import { Router } from 'express'
import { controladorUsuarios } from '../controllers/usuarios.controller.js'

export const enrutadorUsuarios = Router()

enrutadorUsuarios.get('/', controladorUsuarios.listar)
enrutadorUsuarios.get('/:id', controladorUsuarios.obtenerPorId)
enrutadorUsuarios.post('/', controladorUsuarios.crear)
enrutadorUsuarios.patch('/:id', controladorUsuarios.actualizar)
enrutadorUsuarios.delete('/:id', controladorUsuarios.eliminar)
