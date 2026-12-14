/**
 * @fileoverview Pantalla de teoría del Tema 4 (`/tema4`).
 *
 * Reutiliza `TemaTeoriaLayout` con la teoría de persistencia (AsyncStorage),
 * estado global con `useContext` y área segura de la Fase 5 del README.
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
 * Ruta `/tema4`: muestra los apuntes teóricos de persistencia y SafeArea.
 *
 * @returns {JSX.Element} Pantalla de teoría del Tema 4.
 */
export default function Tema4Teoria() {
  return <TemaTeoriaLayout tema={TEMA} />;
}
