export const controladorInicio = {
  mostrarBienvenida: (_solicitud, respuesta) => {
    return respuesta.status(200).json({
      mensaje: 'Bienvenido a ShipNow API'
    })
  }
}
