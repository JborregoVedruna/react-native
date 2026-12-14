/**
 * @fileoverview Pantalla de teoría del Tema 7 (`/tema7`).
 *
 * Reutiliza `TemaTeoriaLayout` para mostrar el resumen, los conceptos clave,
 * el workflow de referencia y el botón hacia el laboratorio interactivo
 * (`/tema7/sample`).
 */

import TemaTeoriaLayout from '../../src/components/TemaTeoriaLayout';
import { obtenerTemaPorId } from '../../src/data/temario';

/**
 * Datos completos del Tema 7 extraídos de `src/data/temario.js`
 * (despliegue de la app web en GitHub Pages con GitHub Actions).
 *
 * @type {object}
 */
const TEMA = obtenerTemaPorId('tema7');

/**
 * Ruta `/tema7`: muestra los apuntes teóricos del despliegue en GitHub Pages.
 *
 * @returns {JSX.Element} Pantalla de teoría del Tema 7.
 */
export default function Tema7Teoria() {
  // Delegamos todo el diseño en el layout común de teoría para no duplicar estilos.
  return <TemaTeoriaLayout tema={TEMA} />;
}
