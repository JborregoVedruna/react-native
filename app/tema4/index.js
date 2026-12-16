/**
 * @fileoverview Pantalla de teoría del Tema 4 (`/tema4`).
 *
 * Reutiliza `TemaTeoriaLayout` con la teoría de persistencia local
 * (AsyncStorage para datos simples, Expo Secure Store para datos sensibles
 * y estado global persistido con `useContext`).
 */

import TemaTeoriaLayout from '../../src/components/TemaTeoriaLayout';
import { obtenerTemaPorId } from '../../src/data/temario';

/**
 * Datos completos del Tema 4 extraídos de `src/data/temario.js`.
 *
 * @type {object}
 */
const TEMA = obtenerTemaPorId('tema4');

/**
 * Ruta `/tema4`: muestra los apuntes teóricos de persistencia local.
 *
 * @returns {JSX.Element} Pantalla de teoría del Tema 4.
 */
export default function Tema4Teoria() {
  // Delegamos todo el diseño en el layout común de teoría para no duplicar estilos.
  return <TemaTeoriaLayout tema={TEMA} />;
}
