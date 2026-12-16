/**
 * @fileoverview Pantalla de teoría del Tema 3 (`/tema3`).
 *
 * Reutiliza `TemaTeoriaLayout` con la información de estilos, Flexbox y
 * NativeWind recogida en el Tema 3 del README.
 */

import TemaTeoriaLayout from '../../src/components/TemaTeoriaLayout';
import { obtenerTemaPorId } from '../../src/data/temario';

/**
 * Datos completos del Tema 3 extraídos de `src/data/temario.js`.
 *
 * @type {object}
 */
const TEMA = obtenerTemaPorId('tema3');

/**
 * Ruta `/tema3`: muestra los apuntes teóricos de estilos, Flexbox y NativeWind.
 *
 * @returns {JSX.Element} Pantalla de teoría del Tema 3.
 */
export default function Tema3Teoria() {
  return <TemaTeoriaLayout tema={TEMA} />;
}
