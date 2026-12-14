/**
 * @fileoverview Pantalla de teoría del Tema 1 (`/tema1`).
 *
 * Reutiliza `TemaTeoriaLayout`, que pinta el resumen, los conceptos clave,
 * la tabla comparativa Web vs. Nativo y el botón hacia el laboratorio.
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
 * Ruta `/tema1`: muestra los apuntes teóricos de los componentes nativos.
 *
 * @returns {JSX.Element} Pantalla de teoría del Tema 1.
 */
export default function Tema1Teoria() {
  return <TemaTeoriaLayout tema={TEMA} />;
}
