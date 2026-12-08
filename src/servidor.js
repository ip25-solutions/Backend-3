import { aplicacion } from './app.js'
import { conectarBaseDatos } from './config/base-datos.config.js'
import { configuracion } from './config/index.js'

const iniciarServidor = async () => {
  try {
    await conectarBaseDatos()
    aplicacion.listen(configuracion.puerto, () => {
      console.log(
        `Servidor ShipNow ejecutándose en el puerto ${configuracion.puerto}`
      )
    })
  } catch (error) {
    console.error(`No se pudo iniciar ShipNow: ${error.message}`)
    process.exit(1)
  }
}

iniciarServidor()
