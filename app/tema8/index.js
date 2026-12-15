/**
 * @fileoverview Pantalla de teoría del Tema 8 (`/tema8`).
 *
 * Reutiliza `TemaTeoriaLayout` para mostrar el resumen, los conceptos clave,
 * el workflow de referencia y el botón hacia el laboratorio interactivo
 * (`/tema8/sample`).
 */

import TemaTeoriaLayout from '../../src/components/TemaTeoriaLayout';
import { obtenerTemaPorId } from '../../src/data/temario';

/**
 * Datos completos del Tema 8 extraídos de `src/data/temario.js`
 * (baseUrl, activación de GitHub Pages con origen Actions y pipeline de despliegue).
 *
 * @type {object}
 */
const TEMA = obtenerTemaPorId('tema8');

/**
 * Ruta `/tema8`: muestra los apuntes teóricos del despliegue en GitHub Pages.
 *
 * @returns {JSX.Element} Pantalla de teoría del Tema 8.
 */
export default function Tema8Teoria() {
  // Delegamos todo el diseño en el layout común de teoría para no duplicar estilos.
  return <TemaTeoriaLayout tema={TEMA} />;
}
