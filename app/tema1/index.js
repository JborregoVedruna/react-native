/**
 * @fileoverview Pantalla de teoría del Tema 1 (`/tema1`).
 *
 * Reutiliza `TemaTeoriaLayout` con la teoría de navegación basada en archivos
 * del Tema 1 del README.
 */

import TemaTeoriaLayout from '../../src/components/TemaTeoriaLayout';
import { obtenerTemaPorId } from '../../src/data/temario';

/**
 * Datos completos del Tema 1 extraídos de `src/data/temario.js`.
 *
 * @type {object}
 */
const TEMA = obtenerTemaPorId('tema1');

/**
 * Ruta `/tema1`: muestra los apuntes teóricos de Expo Router.
 *
 * @returns {JSX.Element} Pantalla de teoría del Tema 1.
 */
export default function Tema1Teoria() {
  return <TemaTeoriaLayout tema={TEMA} />;
}
