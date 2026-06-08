/**
 * Se lanza cuando se busca un recurso por id y no existe en la base de datos.
 * El controller lo captura y responde 404.
 */
export class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = 'NotFoundError';
  }
}

/**
 * Se lanza cuando los datos del body no pasan las reglas de negocio.
 * El controller lo captura y responde 400.
 * @property {string[]} errors - lista de mensajes de validación
 */
export class ValidationError extends Error {
  constructor(errors) {
    super('Errores de validación.');
    this.name = 'ValidationError';
    this.errors = errors;
  }
}
