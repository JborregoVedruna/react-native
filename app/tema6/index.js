/**
 * @fileoverview Pantalla de teoría del Tema 6 (`/tema6`).
 *
 * Reutiliza `TemaTeoriaLayout`, que pinta el resumen, los conceptos clave,
 * la tabla comparativa Web vs. Nativo, el código de referencia y el botón
 * hacia el laboratorio interactivo (`/tema6/sample`).
 */

import TemaTeoriaLayout from '../../src/components/TemaTeoriaLayout';
import { obtenerTemaPorId } from '../../src/data/temario';

/**
 * Datos completos del Tema 6 extraídos de `src/data/temario.js`
 * (Button, Switch, ImageBackground, ActivityIndicator, StatusBar, Modal y RefreshControl).
 *
 * @type {object}
 */
const TEMA = obtenerTemaPorId('tema6');

/**
 * Ruta `/tema6`: muestra los apuntes teóricos de los componentes extra.
 *
 * @returns {JSX.Element} Pantalla de teoría del Tema 6.
 */
export default function Tema6Teoria() {
  // Delegamos todo el diseño en el layout común de teoría para no duplicar estilos.
  return <TemaTeoriaLayout tema={TEMA} />;
}
