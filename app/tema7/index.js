/**
 * @fileoverview Pantalla de teoría del Tema 7 (`/tema7`).
 *
 * Reutiliza `TemaTeoriaLayout`, que pinta el resumen, los conceptos clave,
 * el código de referencia y el botón hacia el laboratorio interactivo
 * (`/tema7/sample`) sobre la compilación y publicación con EAS Build.
 */

import TemaTeoriaLayout from '../../src/components/TemaTeoriaLayout';
import { obtenerTemaPorId } from '../../src/data/temario';

/**
 * Datos completos del Tema 7 extraídos de `src/data/temario.js`
 * (EAS CLI, perfiles de eas.json, identificación en app.json, eas build/submit/update).
 *
 * @type {object}
 */
const TEMA = obtenerTemaPorId('tema7');

/**
 * Ruta `/tema7`: muestra los apuntes teóricos de la compilación con EAS Build.
 *
 * @returns {JSX.Element} Pantalla de teoría del Tema 7.
 */
export default function Tema7Teoria() {
  // Delegamos todo el diseño en el layout común de teoría para no duplicar estilos.
  return <TemaTeoriaLayout tema={TEMA} />;
}
