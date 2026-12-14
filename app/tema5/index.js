/**
 * @fileoverview Pantalla de teoría del Tema 5 (`/tema5`).
 *
 * Reutiliza `TemaTeoriaLayout` con la teoría de producción de la Fase 6
 * del README (KeyboardAvoidingView, animaciones nativas, AppState y EAS Build).
 */

import TemaTeoriaLayout from '../../src/components/TemaTeoriaLayout';
import { obtenerTemaPorId } from '../../src/data/temario';

/**
 * Datos completos del Tema 5 extraídos de `src/data/temario.js`.
 *
 * @type {object}
 */
const TEMA = obtenerTemaPorId('tema5');

/**
 * Ruta `/tema5`: muestra los apuntes teóricos de los detalles de producción.
 *
 * @returns {JSX.Element} Pantalla de teoría del Tema 5.
 */
export default function Tema5Teoria() {
  return <TemaTeoriaLayout tema={TEMA} />;
}
