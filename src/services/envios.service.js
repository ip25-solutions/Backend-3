const TARIFA_PLANA_DESARROLLO = 10
const TARIFA_BASE_PRODUCCION = 50
const TASA_SEGURO = 0.01

export const calcularCostoEnvio = async ({
  esProduccion,
  valorDeclarado,
  claveApi
}) => {
  if (typeof claveApi !== 'string' || claveApi.trim() === '') {
    throw new Error('Configuración inválida: falta la API key de envíos')
  }

  if (typeof esProduccion !== 'boolean') {
    throw new TypeError('La configuración esProduccion debe ser booleana')
  }

  if (!Number.isFinite(valorDeclarado) || valorDeclarado < 0) {
    throw new TypeError(
      'El valor declarado del envío debe ser un número mayor o igual a cero'
    )
  }

  if (!esProduccion) {
    return TARIFA_PLANA_DESARROLLO
  }

  const costoSeguro = valorDeclarado * TASA_SEGURO
  return Number((TARIFA_BASE_PRODUCCION + costoSeguro).toFixed(2))
}
