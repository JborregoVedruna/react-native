/**
 * @fileoverview Pantalla de teoría del Tema 5 (`/tema5`).
 *
 * Reutiliza `TemaTeoriaLayout` con la teoría de TanStack Query (React Query):
 * QueryClientProvider, useQuery, useMutation y gestión de caché.
 */

import TemaTeoriaLayout from '../../src/components/TemaTeoriaLayout';
import { obtenerTemaPorId } from '../../src/data/temario';

/**
 * Datos completos del Tema 5 extraídos de `src/data/temario.js`
 * (TanStack Query para datos de API con caché y reintentos).
 *
 * @type {object}
 */
const TEMA = obtenerTemaPorId('tema5');

/**
 * Ruta `/tema5`: muestra los apuntes teóricos de TanStack Query.
 *
 * @returns {JSX.Element} Pantalla de teoría del Tema 5.
 */
export default function Tema5Teoria() {
  // Delegamos todo el diseño en el layout común de teoría para no duplicar estilos.
  return <TemaTeoriaLayout tema={TEMA} />;
}
