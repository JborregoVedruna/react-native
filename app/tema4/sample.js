/**
 * @fileoverview Laboratorio interactivo del Tema 4 (`/tema4/sample`).
 *
 * Dos demostraciones prácticas de persistencia local:
 * 1. Guardar, leer y borrar un apunte con `AsyncStorage` (el "localStorage" móvil).
 * 2. Leer y modificar el estado global del curso mediante `useProgreso()`
 *    (`useContext` + persistencia en AsyncStorage).
 */

import { useEffect, useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PantallaEjemplo from '../../src/components/PantallaEjemplo';
import CajaCodigo from '../../src/components/CajaCodigo';
import BotonAccion from '../../src/components/BotonAccion';
import { useProgreso } from '../../src/context/ProgresoContext';
import { TEMARIO } from '../../src/data/temario';

/**
 * Clave (key) con la que se guarda el apunte de ejemplo en AsyncStorage.
 * Se usa un prefijo propio para no chocar con el progreso global del curso.
 *
 * @type {string}
 */
const CLAVE_APUNTE_DEMO = '@tema4_apunte_demo';

/**
 * Ruta `/tema4/sample`: laboratorio de persistencia y contexto global.
 *
 * @returns {JSX.Element} Pantalla interactiva del Tema 4.
 */
export default function Tema4Sample() {
  // Paso 1: Paleta y estado global del curso desde el contexto de la app.
  const {
    colores,
    temasCompletados,
    alternarTemaCompletado,
  } = useProgreso();

  // Paso 2: Estado local del apunte que se está escribiendo en el input.
  const [textoApunte, setTextoApunte] = useState('');

  // Paso 3: Copia del último apunte confirmado que existe en disco (`null` si no hay).
  const [apunteGuardado, setApunteGuardado] = useState(null);

  // Paso 4: Bandera para mostrar "Leyendo..." mientras AsyncStorage responde.
  const [cargandoApunte, setCargandoApunte] = useState(true);

  // Paso 5: Al montar la pantalla, leer el apunte persistido en el teléfono.
  useEffect(() => {
    /**
     * Lee de forma asíncrona el apunte guardado en AsyncStorage.
     * Si existe, lo coloca tanto en el input como en la vista de "guardado".
     *
     * @returns {Promise<void>} Promesa que se resuelve al terminar la lectura.
     */
    async function cargarApunte() {
      try {
        const valorGuardado = await AsyncStorage.getItem(CLAVE_APUNTE_DEMO);
        setApunteGuardado(valorGuardado);
        setTextoApunte(valorGuardado ?? '');
      } catch (error) {
        // Si falla la lectura, avisamos en consola sin romper la interfaz.
        console.warn('No se pudo leer el apunte de AsyncStorage:', error);
      } finally {
        // Pase lo que pase, terminamos el estado de carga.
        setCargandoApunte(false);
      }
    }

    cargarApunte();
  }, []);

  /**
   * Guarda el apunte escrito en AsyncStorage (o lo borra si el input está vacío).
   *
   * @returns {Promise<void>} Promesa que se resuelve cuando termina la escritura.
   */
  async function guardarApunte() {
    const apunteLimpio = textoApunte.trim();

    try {
      if (apunteLimpio.length === 0) {
        // Un apunte vacío equivale a borrar el valor guardado.
        await AsyncStorage.removeItem(CLAVE_APUNTE_DEMO);
        setApunteGuardado(null);
        return;
      }

      // AsyncStorage solo guarda strings: el texto ya lo es, así que se almacena tal cual.
      await AsyncStorage.setItem(CLAVE_APUNTE_DEMO, apunteLimpio);
      setApunteGuardado(apunteLimpio);
      setTextoApunte(apunteLimpio);
    } catch (error) {
      console.warn('No se pudo guardar el apunte en AsyncStorage:', error);
    }
  }

  /**
   * Elimina definitivamente el apunte de AsyncStorage y limpia la interfaz.
   *
   * @returns {Promise<void>} Promesa que se resuelve cuando termina el borrado.
   */
  async function borrarApunte() {
    try {
      await AsyncStorage.removeItem(CLAVE_APUNTE_DEMO);
      setApunteGuardado(null);
      setTextoApunte('');
    } catch (error) {
      console.warn('No se pudo borrar el apunte de AsyncStorage:', error);
    }
  }

  // Paso 6: Calcular el progreso global del temario a partir del contexto.
  const totalTemas = TEMARIO.length;
  const temasEstudiados = TEMARIO.filter(
    (tema) => temasCompletados[tema.id]
  ).length;
  const tema4Completado = Boolean(temasCompletados.tema4);

  return (
    <PantallaEjemplo
      titulo="Persistencia local"
      descripcion="Escribe un apunte, ciérralo y vuelve a entrar en la app: seguirá guardado. Además verás cómo el progreso del curso se comparte entre todas las pantallas con useContext."
    >
      {/* ─────────────────────────────────────────────────────────────
          TARJETA 1: AsyncStorage
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          1. AsyncStorage (persistencia local)
        </Text>

        <TextInput
          style={[
            styles.inputMultilinea,
            {
              color: colores.textoPrincipal,
              borderColor: colores.borde,
              backgroundColor: colores.fondo,
            },
          ]}
          placeholder="Escribe tus apuntes aquí..."
          placeholderTextColor={colores.textoSecundario}
          value={textoApunte}
          onChangeText={setTextoApunte}
          multiline
          textAlignVertical="top"
        />

        <View style={styles.acciones}>
          <BotonAccion
            titulo="💾 Guardar"
            tipo="exito"
            onPress={guardarApunte}
          />
          <BotonAccion
            titulo="🗑️ Borrar"
            tipo="peligro"
            onPress={borrarApunte}
            deshabilitado={apunteGuardado === null && textoApunte.length === 0}
          />
        </View>

        {/* Estado actual de lo que hay persistido en el teléfono. */}
        <Text style={[styles.estado, { color: colores.textoSecundario }]}>
          {cargandoApunte
            ? 'Leyendo AsyncStorage...'
            : apunteGuardado
              ? `✅ Guardado en disco: "${apunteGuardado}"`
              : '⏳ No hay ningún apunte guardado todavía.'}
        </Text>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 2: Estado global con useContext
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          2. Estado global con useContext
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          El progreso del temario y el modo claro/oscuro viven en
          `ProgresoContext` y se persisten con AsyncStorage. Desde esta pantalla
          lo leemos y modificamos sin pasar props entre navegadores:
        </Text>

        <Text style={[styles.contadorGlobal, { color: colores.textoPrincipal }]}>
          Temas estudiados: {temasEstudiados} de {totalTemas}
        </Text>

        <BotonAccion
          titulo={
            tema4Completado
              ? 'Marcar Tema 4 como pendiente'
              : '✅ Marcar Tema 4 como estudiado'
          }
          tipo={tema4Completado ? 'secundario' : 'primario'}
          onPress={() => alternarTemaCompletado('tema4')}
        />
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 3: Código de referencia
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          3. Código de referencia
        </Text>

        <CajaCodigo
          codigo={`import AsyncStorage from '@react-native-async-storage/async-storage';

// Leer (es asíncrono, devuelve Promise<string | null>)
const valor = await AsyncStorage.getItem('@tema4_apunte_demo');

// Guardar (siempre strings; para objetos usa JSON.stringify)
await AsyncStorage.setItem('@tema4_apunte_demo', 'Mi apunte');
await AsyncStorage.setItem('@progreso', JSON.stringify({ tema1: true }));

// Borrar
await AsyncStorage.removeItem('@tema4_apunte_demo');

// Leer varias claves en paralelo al arrancar
const [progreso, modo] = await Promise.all([
  AsyncStorage.getItem('@temario_rn_progreso'),
  AsyncStorage.getItem('@temario_rn_modo_oscuro'),
]);

// Estado global con useContext: Provider en app/_layout.js
const ProgresoContext = createContext(null);

export function ProgresoProvider({ children }) {
  const [modoOscuro, setModoOscuro] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('@temario_rn_modo_oscuro').then((valor) => {
      if (valor !== null) setModoOscuro(valor === 'true');
    });
  }, []);

  async function alternarModoOscuro() {
    const nuevoValor = !modoOscuro;
    setModoOscuro(nuevoValor);
    await AsyncStorage.setItem('@temario_rn_modo_oscuro', String(nuevoValor));
  }

  return (
    <ProgresoContext.Provider value={{ modoOscuro, alternarModoOscuro }}>
      {children}
    </ProgresoContext.Provider>
  );
}

// Consumir el contexto desde cualquier pantalla
const { modoOscuro, alternarModoOscuro } = useContext(ProgresoContext);`}
        />
      </View>
    </PantallaEjemplo>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 14,
  },
  tarjetaTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  texto: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  inputMultilinea: {
    minHeight: 100,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 12,
  },
  acciones: {
    gap: 10,
    marginBottom: 12,
  },
  estado: {
    fontSize: 13,
    lineHeight: 19,
  },
  contadorGlobal: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12,
  },
});
