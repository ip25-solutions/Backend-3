import { Router } from 'express'
import { controladorInicio } from '../controllers/inicio.controller.js'

export const enrutadorInicio = Router()

enrutadorInicio.get('/', controladorInicio.mostrarBienvenida)
