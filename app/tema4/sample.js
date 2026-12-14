/**
 * @fileoverview Laboratorio interactivo del Tema 4 (`/tema4/sample`).
 *
 * Tres demostraciones prácticas de la Fase 5 del README:
 * 1. Guardar y recuperar un apunte con `AsyncStorage` (el "localStorage" móvil).
 * 2. Consultar los márgenes seguros reales del dispositivo con `useSafeAreaInsets()`.
 * 3. Leer y modificar el estado global del curso mediante `useProgreso()` (`useContext`).
 */

import { useEffect, useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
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
 * Ruta `/tema4/sample`: laboratorio de persistencia, SafeArea y contexto global.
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

  // Paso 2: Márgenes seguros reales del dispositivo (notch, barra de gestos...).
  //         `useSafeAreaInsets` devuelve los valores en píxeles independientes de densidad.
  const insets = useSafeAreaInsets();

  // Paso 3: Estado local del apunte que se está escribiendo en el input.
  const [textoApunte, setTextoApunte] = useState('');

  // Paso 4: Copia del último apunte confirmado que existe en disco (`null` si no hay).
  const [apunteGuardado, setApunteGuardado] = useState(null);

  // Paso 5: Bandera para mostrar "Leyendo..." mientras AsyncStorage responde.
  const [cargandoApunte, setCargandoApunte] = useState(true);

  // Paso 6: Al montar la pantalla, leer el apunte persistido en el teléfono.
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

  // Paso 7: Calcular el progreso global del temario a partir del contexto.
  const totalTemas = TEMARIO.length;
  const temasEstudiados = TEMARIO.filter(
    (tema) => temasCompletados[tema.id]
  ).length;
  const tema4Completado = Boolean(temasCompletados.tema4);

  return (
    <PantallaEjemplo
      titulo="Persistencia y área segura"
      descripcion="Escribe un apunte, ciérralo y vuelve a entrar en la app: seguirá guardado. Además verás los márgenes seguros del dispositivo y el estado global del curso."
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
          TARJETA 2: useSafeAreaInsets
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          2. Márgenes seguros reales (useSafeAreaInsets)
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          `SafeAreaView` protege el contenido automáticamente. Si necesitas los
          valores numéricos para ajustar un diseño, usa este hook:
        </Text>

        {/* Rejilla 2x2 con los cuatro márgenes seguros del dispositivo. */}
        <View style={styles.rejilla}>
          <View
            style={[
              styles.celda,
              { backgroundColor: colores.superficieSecundaria },
            ]}
          >
            <Text style={[styles.celdaEtiqueta, { color: colores.textoSecundario }]}>
              top
            </Text>
            <Text style={[styles.celdaValor, { color: colores.primario }]}>
              {Math.round(insets.top)} pt
            </Text>
          </View>

          <View
            style={[
              styles.celda,
              { backgroundColor: colores.superficieSecundaria },
            ]}
          >
            <Text style={[styles.celdaEtiqueta, { color: colores.textoSecundario }]}>
              bottom
            </Text>
            <Text style={[styles.celdaValor, { color: colores.primario }]}>
              {Math.round(insets.bottom)} pt
            </Text>
          </View>

          <View
            style={[
              styles.celda,
              { backgroundColor: colores.superficieSecundaria },
            ]}
          >
            <Text style={[styles.celdaEtiqueta, { color: colores.textoSecundario }]}>
              left
            </Text>
            <Text style={[styles.celdaValor, { color: colores.primario }]}>
              {Math.round(insets.left)} pt
            </Text>
          </View>

          <View
            style={[
              styles.celda,
              { backgroundColor: colores.superficieSecundaria },
            ]}
          >
            <Text style={[styles.celdaEtiqueta, { color: colores.textoSecundario }]}>
              right
            </Text>
            <Text style={[styles.celdaValor, { color: colores.primario }]}>
              {Math.round(insets.right)} pt
            </Text>
          </View>
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 3: Estado global con useContext
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          3. Estado global con useContext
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
          TARJETA 4: Código de referencia
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          Código de referencia
        </Text>

        <CajaCodigo
          codigo={`import AsyncStorage from '@react-native-async-storage/async-storage';

// Leer (es asíncrono, devuelve Promise<string | null>)
const valor = await AsyncStorage.getItem('@tema4_apunte_demo');

// Guardar (siempre strings)
await AsyncStorage.setItem('@tema4_apunte_demo', 'Mi apunte');

// Borrar
await AsyncStorage.removeItem('@tema4_apunte_demo');`}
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
  rejilla: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  celda: {
    // Dos celdas por fila: 50% menos la mitad del gap aproximada.
    width: '47%',
    flexGrow: 1,
    padding: 12,
    borderRadius: 10,
  },
  celdaEtiqueta: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  celdaValor: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  contadorGlobal: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 12,
  },
});
