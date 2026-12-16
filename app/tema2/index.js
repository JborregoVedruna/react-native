/**
 * @fileoverview Pantalla de teoría del Tema 2 (`/tema2`).
 *
 * Reutiliza `TemaTeoriaLayout`, que pinta el resumen, los conceptos clave,
 * la tabla comparativa Web vs. Nativo y el botón hacia el laboratorio.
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
 * Ruta `/tema2`: muestra los apuntes teóricos de los componentes nativos.
 *
 * @returns {JSX.Element} Pantalla de teoría del Tema 2.
 */
export default function Tema2Teoria() {
  return <TemaTeoriaLayout tema={TEMA} />;
}
