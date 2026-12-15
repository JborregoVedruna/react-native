/**
 * @fileoverview Pantalla de teoría del Tema 6 (`/tema6`).
 *
 * Reutiliza `TemaTeoriaLayout` con la teoría de área segura (SafeAreaView y
 * useSafeAreaInsets), teclado (KeyboardAvoidingView y Platform) y ciclo de
 * vida de la app (AppState).
 */

import TemaTeoriaLayout from '../../src/components/TemaTeoriaLayout';
import { obtenerTemaPorId } from '../../src/data/temario';

/**
 * Datos completos del Tema 6 extraídos de `src/data/temario.js`.
 *
 * @type {object}
 */
const TEMA = obtenerTemaPorId('tema6');

/**
 * Ruta `/tema6`: muestra los apuntes teóricos de área segura, teclado y ciclo de vida.
 *
 * @returns {JSX.Element} Pantalla de teoría del Tema 6.
 */
export default function Tema6Teoria() {
  // Delegamos todo el diseño en el layout común de teoría para no duplicar estilos.
  return <TemaTeoriaLayout tema={TEMA} />;
}
