/**
 * @fileoverview Pantalla de teoría del Tema 7 (`/tema7`).
 *
 * Reutiliza `TemaTeoriaLayout`, que pinta el resumen, los conceptos clave,
 * el código de referencia y el botón hacia el laboratorio interactivo
 * (`/tema7/sample`) sobre la compilación local para obtener un APK y la
 * publicación en tiendas como parte OPTIONAL.
 */

import TemaTeoriaLayout from '../../src/components/TemaTeoriaLayout';
import { obtenerTemaPorId } from '../../src/data/temario';

/**
 * Datos completos del Tema 7 extraídos de `src/data/temario.js`
 * (Android Studio/SDK, app.json, prebuild, Gradle y adb para el APK local;
 * EAS Build, Submit y Update como parte OPTIONAL).
 *
 * @type {object}
 */
const TEMA = obtenerTemaPorId('tema7');

/**
 * Ruta `/tema7`: muestra los apuntes teóricos de la compilación local del APK.
 *
 * @returns {JSX.Element} Pantalla de teoría del Tema 7.
 */
export default function Tema7Teoria() {
  // Delegamos todo el diseño en el layout común de teoría para no duplicar estilos.
  return <TemaTeoriaLayout tema={TEMA} />;
}
