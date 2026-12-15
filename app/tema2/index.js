/**
 * @fileoverview Pantalla de teoría del Tema 2 (`/tema2`).
 *
 * Reutiliza `TemaTeoriaLayout` con la información de estilos, Flexbox y
 * NativeWind recogida en el Tema 2 del README.
 */

import TemaTeoriaLayout from '../../src/components/TemaTeoriaLayout';
import { obtenerTemaPorId } from '../../src/data/temario';

/**
 * Datos completos del Tema 2 extraídos de `src/data/temario.js`.
 *
 * @type {object}
 */
const TEMA = obtenerTemaPorId('tema2');

/**
 * Ruta `/tema2`: muestra los apuntes teóricos de estilos, Flexbox y NativeWind.
 *
 * @returns {JSX.Element} Pantalla de teoría del Tema 2.
 */
export default function Tema2Teoria() {
  return <TemaTeoriaLayout tema={TEMA} />;
}
