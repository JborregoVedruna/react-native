/**
 * @fileoverview Laboratorio interactivo del Tema 4 (`/tema4/sample`).
 *
 * Tres demostraciones prácticas de persistencia local:
 * 1. Guardar, leer y borrar un apunte con `AsyncStorage` (el "localStorage" móvil).
 * 2. Comparar AsyncStorage con `expo-secure-store` y guardar, leer y borrar un
 *    token sensible con Secure Store (solo Android/iOS; en web se avisa).
 * 3. Leer y modificar el estado global del curso mediante `useProgreso()`
 *    (`useContext` + persistencia en AsyncStorage).
 */

import { useEffect, useState } from 'react';
import { Platform, View, Text, TextInput, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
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
 * Clave del token de ejemplo en Expo Secure Store.
 * Las claves de Secure Store solo admiten letras, números, ".", "-" y "_",
 * así que no puede llevar el prefijo "@" que usa AsyncStorage.
 *
 * @type {string}
 */
const CLAVE_TOKEN_DEMO = 'tema4_token_demo';

/**
 * Comparativa breve entre AsyncStorage y Expo Secure Store.
 * Se muestra en la tarjeta 2 para decidir qué almacén usar según el dato.
 *
 * @type {Array<{
 *   criterio: string,
 *   asyncStorage: string,
 *   secureStore: string
 * }>}
 */
const COMPARATIVA_ALMACENAMIENTO = [
  {
    criterio: 'Qué guardar',
    asyncStorage: 'Progreso, preferencias, apuntes y caché sencilla',
    secureStore: 'Tokens JWT, contraseñas, claves API y otros secretos',
  },
  {
    criterio: 'Cifrado',
    asyncStorage: 'No: el contenido queda en texto plano',
    secureStore: 'Sí: Keystore en Android y Keychain en iOS',
  },
  {
    criterio: 'Plataformas',
    asyncStorage: 'Android, iOS y web',
    secureStore: 'Android, iOS y tvOS (no web)',
  },
  {
    criterio: 'Tamaño',
    asyncStorage: 'Sin límite práctico para textos y JSON',
    secureStore: 'Valores pequeños (unos 2 KB recomendados)',
  },
  {
    criterio: 'Cuándo usar',
    asyncStorage: 'El dato no es sensible si alguien accede al almacenamiento',
    secureStore: 'El dato debe quedar cifrado en el dispositivo',
  },
];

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

  // Paso 5: Token de ejemplo para la demostración de Expo Secure Store.
  const [tokenDemo, setTokenDemo] = useState('');

  // Paso 6: Último token cifrado que hay en Secure Store (`null` si no existe).
  const [tokenGuardado, setTokenGuardado] = useState(null);

  // Paso 7: Bandera de carga mientras Secure Store responde.
  const [cargandoToken, setCargandoToken] = useState(true);

  // Paso 8: Secure Store no tiene implementación web; en web mostramos un aviso.
  const secureStoreDisponible = Platform.OS !== 'web';

  // Paso 9: Al montar la pantalla, leer el apunte persistido en el teléfono.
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

  // Paso 10: Al montar, comprobar si Secure Store está disponible y leer el token.
  useEffect(() => {
    /**
     * Consulta `isAvailableAsync` y recupera el token cifrado si existe.
     * En web se omite la llamada porque Secure Store no está implementado.
     *
     * @returns {Promise<void>} Promesa que se resuelve al terminar la lectura.
     */
    async function cargarToken() {
      if (!secureStoreDisponible) {
        // En web no hay Secure Store: terminamos la carga sin llamar a la API.
        setCargandoToken(false);
        return;
      }

      try {
        const disponible = await SecureStore.isAvailableAsync();
        if (!disponible) return;

        const valorGuardado = await SecureStore.getItemAsync(CLAVE_TOKEN_DEMO);
        setTokenGuardado(valorGuardado);
        setTokenDemo(valorGuardado ?? '');
      } catch (error) {
        // Un fallo de Secure Store (por ejemplo, un valor inválido) no rompe la UI.
        console.warn('No se pudo leer el token de Secure Store:', error);
      } finally {
        // En nativo terminamos la carga tanto si hay token como si no.
        setCargandoToken(false);
      }
    }

    cargarToken();
  }, [secureStoreDisponible]);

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

  /**
   * Guarda el token en Secure Store o lo borra si el input está vacío.
   * Solo se ejecuta en Android/iOS: en web Secure Store no existe.
   *
   * @returns {Promise<void>} Promesa que se resuelve al terminar la escritura.
   */
  async function guardarToken() {
    if (!secureStoreDisponible) return;

    const tokenLimpio = tokenDemo.trim();

    try {
      if (tokenLimpio.length === 0) {
        // Un token vacío equivale a borrar el secreto guardado.
        await SecureStore.deleteItemAsync(CLAVE_TOKEN_DEMO);
        setTokenGuardado(null);
        return;
      }

      // Secure Store también trabaja con strings.
      await SecureStore.setItemAsync(CLAVE_TOKEN_DEMO, tokenLimpio);
      setTokenGuardado(tokenLimpio);
      setTokenDemo(tokenLimpio);
    } catch (error) {
      console.warn('No se pudo guardar el token en Secure Store:', error);
    }
  }

  /**
   * Lee el token cifrado de Secure Store y lo refleja en la interfaz.
   *
   * @returns {Promise<void>} Promesa que se resuelve al terminar la lectura.
   */
  async function leerToken() {
    if (!secureStoreDisponible) return;

    try {
      const valorGuardado = await SecureStore.getItemAsync(CLAVE_TOKEN_DEMO);
      setTokenGuardado(valorGuardado);
      if (valorGuardado) setTokenDemo(valorGuardado);
    } catch (error) {
      console.warn('No se pudo leer el token de Secure Store:', error);
    }
  }

  /**
   * Elimina definitivamente el token de Secure Store y limpia la interfaz.
   *
   * @returns {Promise<void>} Promesa que se resuelve al terminar el borrado.
   */
  async function borrarToken() {
    if (!secureStoreDisponible) return;

    try {
      await SecureStore.deleteItemAsync(CLAVE_TOKEN_DEMO);
      setTokenGuardado(null);
      setTokenDemo('');
    } catch (error) {
      console.warn('No se pudo borrar el token de Secure Store:', error);
    }
  }

  // Paso 11: Calcular el progreso global del temario a partir del contexto.
  const totalTemas = TEMARIO.length;
  const temasEstudiados = TEMARIO.filter(
    (tema) => temasCompletados[tema.id]
  ).length;
  const tema4Completado = Boolean(temasCompletados.tema4);

  return (
    <PantallaEjemplo
      titulo="Persistencia local y datos seguros"
      descripcion="Escribe un apunte con AsyncStorage, guarda un token cifrado con Secure Store y comprueba cómo el progreso del curso se comparte entre todas las pantallas con useContext."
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
          TARJETA 2: Expo Secure Store (datos sensibles)
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          2. Expo Secure Store (datos sensibles)
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          AsyncStorage no cifra nada: sirve para progreso, ajustes y apuntes.
          Para tokens JWT, contraseñas o claves API usa Secure Store, que cifra
          cada valor con el Keystore de Android o el Keychain de iOS. Comparativa:
        </Text>

        {/* Tabla breve de decisión entre los dos almacenes. */}
        {COMPARATIVA_ALMACENAMIENTO.map((fila) => (
          <View
            key={fila.criterio}
            style={[styles.filaComparativa, { borderColor: colores.borde }]}
          >
            <Text
              style={[
                styles.comparativaCriterio,
                { color: colores.textoPrincipal },
              ]}
            >
              {fila.criterio}
            </Text>
            <Text
              style={[
                styles.comparativaValor,
                { color: colores.textoSecundario },
              ]}
            >
              AsyncStorage: {fila.asyncStorage}
            </Text>
            <Text
              style={[styles.comparativaValor, { color: colores.primario }]}
            >
              Secure Store: {fila.secureStore}
            </Text>
          </View>
        ))}

        <TextInput
          style={[
            styles.inputToken,
            {
              color: colores.textoPrincipal,
              borderColor: colores.borde,
              backgroundColor: colores.fondo,
            },
          ]}
          placeholder="Token de ejemplo (ej. eyJhbGciOi...)"
          placeholderTextColor={colores.textoSecundario}
          value={tokenDemo}
          onChangeText={setTokenDemo}
          autoCapitalize="none"
          autoCorrect={false}
        />

        <View style={styles.acciones}>
          <BotonAccion
            titulo="🔐 Guardar token cifrado"
            tipo="exito"
            onPress={guardarToken}
            deshabilitado={
              !secureStoreDisponible || tokenDemo.trim().length === 0
            }
          />
          <BotonAccion
            titulo="🔎 Leer token"
            tipo="secundario"
            onPress={leerToken}
            deshabilitado={!secureStoreDisponible || cargandoToken}
          />
          <BotonAccion
            titulo="🗑️ Borrar token"
            tipo="peligro"
            onPress={borrarToken}
            deshabilitado={!secureStoreDisponible || tokenGuardado === null}
          />
        </View>

        {/* Estado del token y aviso específico para la versión web. */}
        <Text style={[styles.estado, { color: colores.textoSecundario }]}>
          {!secureStoreDisponible
            ? '⚠️ Secure Store no está disponible en web: pruébalo en Android o iOS con Expo Go.'
            : cargandoToken
              ? 'Leyendo Secure Store...'
              : tokenGuardado
                ? '🔐 Token guardado y cifrado en el dispositivo.'
                : '⏳ No hay ningún token guardado todavía.'}
        </Text>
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
          lo leemos y modificamos sin pasar props de pantalla en pantalla:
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
          4. Código de referencia
        </Text>

        <CajaCodigo
          codigo={`import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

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

// Expo Secure Store: datos sensibles cifrados (solo Android/iOS)
await SecureStore.setItemAsync('tema4_token_demo', 'eyJhbGciOiJIUzI1Ni...');
const token = await SecureStore.getItemAsync('tema4_token_demo');
await SecureStore.deleteItemAsync('tema4_token_demo');

// Comprobar disponibilidad (false en web)
const disponible = await SecureStore.isAvailableAsync();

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
  inputToken: {
    minHeight: 46,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    marginTop: 12,
    marginBottom: 12,
  },
  filaComparativa: {
    borderTopWidth: 1,
    paddingVertical: 8,
    gap: 2,
  },
  comparativaCriterio: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  comparativaValor: {
    fontSize: 12,
    lineHeight: 17,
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
