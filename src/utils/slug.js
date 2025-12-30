/**
 * Genera un slug amigable para URLs desde un texto
 * @param {string} text - Texto a convertir en slug
 * @returns {string} - Slug generado
 */
export function generateSlug(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Elimina acentos
    .replace(/[^a-z0-9]+/g, '-') // Reemplaza caracteres especiales con guiones
    .replace(/(^-|-$)/g, '') // Elimina guiones al inicio y final
}

/**
 * Valida si un slug es válido
 * @param {string} slug - Slug a validar
 * @returns {boolean} - True si es válido
 */
export function isValidSlug(slug) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)
}
