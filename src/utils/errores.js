export class ErrorValidacion extends Error {
  constructor(mensaje) {
    super(mensaje)
    this.name = 'ErrorValidacion'
  }
}

export class ErrorNoEncontrado extends Error {
  constructor(mensaje) {
    super(mensaje)
    this.name = 'ErrorNoEncontrado'
  }
}

export class ErrorConflicto extends Error {
  constructor(mensaje) {
    super(mensaje)
    this.name = 'ErrorConflicto'
  }
}
