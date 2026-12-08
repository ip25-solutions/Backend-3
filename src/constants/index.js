export const ROLES_USUARIO = Object.freeze({
  ADMIN: 'admin',
  USER: 'user'
})

export const ESTADOS_PRODUCTO = Object.freeze({
  DISPONIBLE: 'available',
  SIN_EXISTENCIAS: 'out_of_stock'
})

export const ESTADOS_PEDIDO = Object.freeze({
  CREADO: 'created',
  ASIGNADO: 'assigned',
  RETIRADO: 'picked_up',
  EN_TRANSITO: 'in_transit',
  ENTREGADO: 'delivered',
  CANCELADO: 'cancelled'
})

export const PRIORIDADES_ENTREGA = Object.freeze({
  BAJA: 'low',
  NORMAL: 'normal',
  ALTA: 'high'
})

export const TIPOS_DOCUMENTO = Object.freeze({
  DOCUMENTO_USUARIO: 'user_document',
  LICENCIA_REPARTIDOR: 'driver_license',
  COMPROBANTE_ENTREGA: 'delivery_proof'
})
