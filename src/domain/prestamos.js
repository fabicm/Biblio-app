import { sumarDias } from './fechas.js'

// Reglas de los préstamos. Son funciones puras: reciben datos y devuelven
// un resultado, sin tocar la pantalla.

const PLAZO_DIAS = 7 // días que dura un préstamo

export function prestamosActivos(prestamos, usuario) {
  return prestamos.filter((p) => p.usuario === usuario && !p.devuelto)
}

export function reservarLibro(prestamos, { libroId, usuario, hoy }) {
  const nuevo = {
    id: `P${Date.now()}`,
    libroId,
    usuario,
    vence: sumarDias(hoy, PLAZO_DIAS),
    devuelto: false,
  }
  return [...prestamos, nuevo]
}
export function cancelarPrestamo(prestamos, id) {
  return prestamos.filter((p) => p.id !== id)
}                                                                 