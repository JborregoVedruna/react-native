/**
 * @fileoverview Pantalla de teoría del Tema 0 (`/tema0`).
 *
 * Reutiliza `TemaTeoriaLayout`, que pinta el resumen, los conceptos clave,
 * el código de referencia y el botón hacia el laboratorio interactivo
 * (`/tema0/sample`) sobre la creación del proyecto y las dependencias clave.
 */

import TemaTeoriaLayout from '../../src/components/TemaTeoriaLayout';
import { obtenerTemaPorId } from '../../src/data/temario';

/**
 * Datos completos del Tema 0 extraídos de `src/data/temario.js`
 * (create-expo-app, npx expo install, npx expo start, Expo Go y estructura).
 *
 * @type {object}
 */
const TEMA = obtenerTemaPorId('tema0');

/**
 * Ruta `/tema0`: muestra los apuntes teóricos para crear el proyecto desde cero.
 *
 * @returns {JSX.Element} Pantalla de teoría del Tema 0.
 */
export default function Tema0Teoria() {
  // Delegamos todo el diseño en el layout común de teoría para no duplicar estilos.
  return <TemaTeoriaLayout tema={TEMA} />;
}
