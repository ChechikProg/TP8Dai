/**
 * Valida los campos de una provincia según las reglas de negocio.
 * Devuelve un array de strings con los errores encontrados.
 * Si el array está vacío, no hay errores.
 */
const validateProvince = (province) => {
  const errors = [];

  if (!province.name || province.name.trim().length < 3)
    errors.push('El campo "name" es obligatorio y debe tener al menos 3 caracteres.');

  if (!province.full_name || province.full_name.trim().length < 3)
    errors.push('El campo "full_name" es obligatorio y debe tener al menos 3 caracteres.');

  if (province.latitude === undefined || province.latitude === null || isNaN(Number(province.latitude)))
    errors.push('El campo "latitude" es obligatorio y debe ser un número.');

  if (province.longitude === undefined || province.longitude === null || isNaN(Number(province.longitude)))
    errors.push('El campo "longitude" es obligatorio y debe ser un número.');

  return errors;
};

export { validateProvince };
