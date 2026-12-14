/**
 * @fileoverview Contexto global de la aplicación para gestionar el progreso de estudio
 * del alumno y la preferencia de tema claro/oscuro, persistidos en AsyncStorage.
 *
 * Sigue la recomendación de la Fase 1 y Fase 5 del README.md:
 * usar React Context (`useContext` + `useState`) junto con `@react-native-async-storage/async-storage`.
 */

import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Clave utilizada en AsyncStorage para guardar el mapa de temas completados.
 * @type {string}
 */
const CLAVE_PROGRESO = '@temario_rn_progreso';

/**
 * Clave utilizada en AsyncStorage para guardar la preferencia de modo oscuro.
 * @type {string}
 */
const CLAVE_MODO_OSCURO = '@temario_rn_modo_oscuro';

/**
 * Contexto de React que almacena el estado global del temario.
 * @type {React.Context<object | null>}
 */
const ProgresoContext = createContext(null);

/**
 * Devuelve la paleta de colores adaptada al modo claro u oscuro.
 * Centraliza los colores para mantener consistencia visual en todas las pantallas.
 *
 * @param {boolean} modoOscuro - Indica si el modo oscuro está activado.
 * @returns {{
 *   fondo: string,
 *   superficie: string,
 *   superficieSecundaria: string,
 *   borde: string,
 *   textoPrincipal: string,
 *   textoSecundario: string,
 *   primario: string,
 *   exito: string,
 *   advertencia: string,
 *   peligro: string,
 *   codigoFondo: string,
 *   codigoTexto: string,
 *   headerFondo: string,
 *   headerTexto: string
 * }} Objeto con los tokens de color de la interfaz.
 */
export function obtenerColores(modoOscuro) {
  if (modoOscuro) {
    return {
      fondo: '#0f172a',
      superficie: '#1e293b',
      superficieSecundaria: '#334155',
      borde: '#334155',
      textoPrincipal: '#f8fafc',
      textoSecundario: '#cbd5e1',
      primario: '#3b82f6',
      exito: '#10b981',
      advertencia: '#f59e0b',
      peligro: '#ef4444',
      codigoFondo: '#020617',
      codigoTexto: '#e2e8f0',
      headerFondo: '#020617',
      headerTexto: '#f8fafc',
    };
  }

  return {
    fondo: '#f8fafc',
    superficie: '#ffffff',
    superficieSecundaria: '#f1f5f9',
    borde: '#e2e8f0',
    textoPrincipal: '#0f172a',
    textoSecundario: '#475569',
    primario: '#2563eb',
    exito: '#10b981',
    advertencia: '#d97706',
    peligro: '#dc2626',
    codigoFondo: '#1e293b',
    codigoTexto: '#f8fafc',
    headerFondo: '#1e293b',
    headerTexto: '#ffffff',
  };
}

/**
 * Proveedor del contexto global `ProgresoContext`.
 * Envuelve la aplicación raíz para que cualquier pantalla pueda consultar y modificar
 * los temas completados y el tema claro/oscuro.
 *
 * @param {object} props - Propiedades del componente.
 * @param {React.ReactNode} props.children - Componentes hijos envueltos por el proveedor.
 * @returns {JSX.Element} El proveedor con el estado y las acciones disponibles.
 */
export function ProgresoProvider({ children }) {
  // Paso 1: Definir el estado en memoria para los temas completados (ej. { tema1: true }).
  const [temasCompletados, setTemasCompletados] = useState({});

  // Paso 2: Definir el estado en memoria para el modo oscuro (false = modo claro por defecto).
  const [modoOscuro, setModoOscuro] = useState(false);

  // Paso 3: Bandera para saber si ya terminamos de leer los datos iniciales del teléfono.
  const [cargando, setCargando] = useState(true);

  // Paso 4: Al montar el componente por primera vez, leer la persistencia desde AsyncStorage.
  useEffect(() => {
    /**
     * Carga asíncronamente el progreso y el tema visual guardados en el dispositivo.
     *
     * @returns {Promise<void>} Promesa resuelta cuando finaliza la lectura inicial.
     */
    async function cargarDatosGuardados() {
      try {
        // Leer ambas claves en paralelo para acelerar el arranque de la app.
        const [progresoGuardado, temaGuardado] = await Promise.all([
          AsyncStorage.getItem(CLAVE_PROGRESO),
          AsyncStorage.getItem(CLAVE_MODO_OSCURO),
        ]);

        // Si había progreso guardado en JSON, parsearlo y cargarlo en el estado.
        if (progresoGuardado !== null) {
          setTemasCompletados(JSON.parse(progresoGuardado));
        }

        // Si había preferencia de modo oscuro guardada, aplicarla.
        if (temaGuardado !== null) {
          setModoOscuro(temaGuardado === 'true');
        }
      } catch (error) {
        // En caso de fallo de lectura, registramos el error sin romper la interfaz.
        console.warn('Error al leer datos de AsyncStorage:', error);
      } finally {
        // Indicamos que la carga inicial ha terminado.
        setCargando(false);
      }
    }

    cargarDatosGuardados();
  }, []);

  /**
   * Guarda el objeto de progreso actualizado tanto en el estado de React como en AsyncStorage.
   *
   * @param {Record<string, boolean>} nuevoMapa - Nuevo diccionario de temas completados.
   * @returns {Promise<void>} Promesa resuelta tras persistir en disco.
   */
  async function guardarProgreso(nuevoMapa) {
    // Paso 1: Actualizar la UI de inmediato para una respuesta instantánea.
    setTemasCompletados(nuevoMapa);

    // Paso 2: Persistir la cadena JSON en la memoria del dispositivo.
    try {
      await AsyncStorage.setItem(CLAVE_PROGRESO, JSON.stringify(nuevoMapa));
    } catch (error) {
      console.warn('No se pudo guardar el progreso en AsyncStorage:', error);
    }
  }

  /**
   * Alterna el estado de completado (estudiado / pendiente) de un tema concreto.
   *
   * @param {string} temaId - Identificador del tema (ej. `'tema1'`).
   * @returns {Promise<void>} Promesa resuelta tras actualizar y guardar el progreso.
   */
  async function alternarTemaCompletado(temaId) {
    // Creamos una copia inmutable del estado actual invirtiendo el valor del temaId.
    const nuevoMapa = {
      ...temasCompletados,
      [temaId]: !temasCompletados[temaId],
    };
    await guardarProgreso(nuevoMapa);
  }

  /**
   * Marca explícitamente un tema como completado (true) y lo guarda en AsyncStorage.
   *
   * @param {string} temaId - Identificador del tema (ej. `'tema1'`).
   * @returns {Promise<void>} Promesa resuelta tras guardar el estado.
   */
  async function marcarTemaCompletado(temaId) {
    if (temasCompletados[temaId]) {
      return;
    }
    const nuevoMapa = {
      ...temasCompletados,
      [temaId]: true,
    };
    await guardarProgreso(nuevoMapa);
  }

  /**
   * Reinicia todo el progreso de estudio del alumno borrando la clave en AsyncStorage.
   *
   * @returns {Promise<void>} Promesa resuelta tras limpiar el almacenamiento.
   */
  async function reiniciarProgreso() {
    setTemasCompletados({});
    try {
      await AsyncStorage.removeItem(CLAVE_PROGRESO);
    } catch (error) {
      console.warn('No se pudo reiniciar el progreso en AsyncStorage:', error);
    }
  }

  /**
   * Alterna entre tema claro y tema oscuro y persiste la elección en AsyncStorage.
   *
   * @returns {Promise<void>} Promesa resuelta tras guardar la preferencia visual.
   */
  async function alternarModoOscuro() {
    const nuevoValor = !modoOscuro;
    setModoOscuro(nuevoValor);
    try {
      await AsyncStorage.setItem(CLAVE_MODO_OSCURO, String(nuevoValor));
    } catch (error) {
      console.warn('No se pudo guardar el modo oscuro en AsyncStorage:', error);
    }
  }

  // Paso 5: Calcular la paleta de colores actual según el estado de modoOscuro.
  const colores = obtenerColores(modoOscuro);

  // Paso 6: Exponer estado, colores y acciones a toda la jerarquía de pantallas.
  return (
    <ProgresoContext.Provider
      value={{
        temasCompletados,
        modoOscuro,
        cargando,
        colores,
        alternarTemaCompletado,
        marcarTemaCompletado,
        reiniciarProgreso,
        alternarModoOscuro,
      }}
    >
      {children}
    </ProgresoContext.Provider>
  );
}

/**
 * Hook personalizado para consumir el contexto `ProgresoContext` de forma segura.
 * Evita importar `useContext` y `ProgresoContext` en cada pantalla.
 *
 * @returns {{
 *   temasCompletados: Record<string, boolean>,
 *   modoOscuro: boolean,
 *   cargando: boolean,
 *   colores: ReturnType<typeof obtenerColores>,
 *   alternarTemaCompletado: (temaId: string) => Promise<void>,
 *   marcarTemaCompletado: (temaId: string) => Promise<void>,
 *   reiniciarProgreso: () => Promise<void>,
 *   alternarModoOscuro: () => Promise<void>
 * }} Objeto con el estado global y las funciones de actualización.
 */
export function useProgreso() {
  const contexto = useContext(ProgresoContext);

  // Validación defensiva para detectar si se usa fuera del ProgresoProvider.
  if (!contexto) {
    throw new Error('useProgreso debe utilizarse dentro de un ProgresoProvider.');
  }

  return contexto;
}
