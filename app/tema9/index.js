/**
 * @fileoverview Pantalla de teoría del Tema 9 (`/tema9`).
 *
 * Reutiliza `TemaTeoriaLayout`, que pinta el resumen, los conceptos clave,
 * la tabla comparativa Web vs. Nativo, el código de referencia y el botón
 * hacia el laboratorio interactivo (`/tema9/sample`).
 */

import TemaTeoriaLayout from '../../src/components/TemaTeoriaLayout';
import { obtenerTemaPorId } from '../../src/data/temario';

/**
 * Datos completos del Tema 9 extraídos de `src/data/temario.js`
 * (Button, Switch, ImageBackground, ActivityIndicator, StatusBar, Modal,
 * RefreshControl y animaciones/gestos con Reanimated + Gesture Handler).
 *
 * @type {object}
 */
const TEMA = obtenerTemaPorId('tema9');

/**
 * Ruta `/tema9`: muestra los apuntes teóricos de los componentes extra y animaciones.
 *
 * @returns {JSX.Element} Pantalla de teoría del Tema 9.
 */
export default function Tema9Teoria() {
  // Delegamos todo el diseño en el layout común de teoría para no duplicar estilos.
  return <TemaTeoriaLayout tema={TEMA} />;
}
