/**
 * @fileoverview Laboratorio interactivo del Tema 6 (`/tema6/sample`).
 *
 * Reúne tres comportamientos propios del hardware móvil:
 * 1. Márgenes seguros reales del dispositivo con `useSafeAreaInsets()`.
 * 2. Detección de plataforma (`Platform`) y `KeyboardAvoidingView` para que el
 *    teclado virtual no tape el input.
 * 3. Ciclo de vida con `AppState`: primer plano, segundo plano y limpieza del
 *    listener al desmontar.
 */

import { useEffect, useState } from 'react';
import {
  AppState,
  Keyboard,
  Platform,
  TextInput,
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import PantallaEjemplo from '../../src/components/PantallaEjemplo';
import CajaCodigo from '../../src/components/CajaCodigo';
import BotonAccion from '../../src/components/BotonAccion';
import { useProgreso } from '../../src/context/ProgresoContext';

/**
 * Máximo de eventos de `AppState` que guardamos en el historial visible.
 * @type {number}
 */
const MAXIMO_EVENTOS_HISTORIAL = 5;

/**
 * Traduce el estado de `AppState` a una etiqueta legible con emoji.
 *
 * @param {string} estado - Estado del ciclo de vida (`'active'`, `'background'`, `'inactive'`...).
 * @returns {string} Etiqueta amigable para mostrar en pantalla.
 */
function formatearEstadoApp(estado) {
  switch (estado) {
    case 'active':
      return '🟢 En primer plano (active)';
    case 'background':
      return '⚫ En segundo plano (background)';
    case 'inactive':
      return '🟡 Inactiva (inactive)';
    default:
      return `❔ ${estado ?? 'desconocido'}`;
  }
}

/**
 * Devuelve la hora local actual formateada como HH:MM:SS.
 *
 * @returns {string} Hora actual en formato de 24 horas.
 */
function obtenerHoraActual() {
  const ahora = new Date();

  // `padStart(2, '0')` asegura siempre dos dígitos (por ejemplo, "09:05:03").
  const horas = String(ahora.getHours()).padStart(2, '0');
  const minutos = String(ahora.getMinutes()).padStart(2, '0');
  const segundos = String(ahora.getSeconds()).padStart(2, '0');

  return `${horas}:${minutos}:${segundos}`;
}

/**
 * Ruta `/tema6/sample`: laboratorio de área segura, teclado y ciclo de vida.
 *
 * @returns {JSX.Element} Pantalla interactiva del Tema 6.
 */
export default function Tema6Sample() {
  // Paso 1: Paleta global para respetar el modo claro/oscuro.
  const { colores } = useProgreso();

  // Paso 2: Márgenes seguros reales del dispositivo (notch, barra de gestos...).
  //         `useSafeAreaInsets` devuelve los valores en píxeles independientes de densidad.
  const insets = useSafeAreaInsets();

  // Paso 3: Texto del input que probará el comportamiento del teclado.
  const [borrador, setBorrador] = useState('');

  // Paso 4: Estado actual de la app según AppState (se inicializa con el valor real).
  const [estadoApp, setEstadoApp] = useState(AppState.currentState);

  // Paso 5: Historial de los últimos cambios de estado con su hora.
  const [historialEstados, setHistorialEstados] = useState([]);

  // Paso 6: Suscribirse al ciclo de vida de la app mientras la pantalla esté montada.
  useEffect(() => {
    /**
     * Callback que se ejecuta cada vez que la app cambia de estado
     * (por ejemplo, al pasar a segundo plano o al volver).
     *
     * @param {string} nuevoEstado - Nuevo estado entregado por AppState.
     * @returns {void}
     */
    function manejarCambioEstado(nuevoEstado) {
      // Actualizamos el estado visible.
      setEstadoApp(nuevoEstado);

      // Añadimos el evento al principio del historial y recortamos a los últimos 5.
      setHistorialEstados((historialAnterior) =>
        [
          {
            estado: nuevoEstado,
            hora: obtenerHoraActual(),
            clave: `${Date.now()}-${Math.random()}`,
          },
          ...historialAnterior,
        ].slice(0, MAXIMO_EVENTOS_HISTORIAL)
      );
    }

    // `addEventListener` devuelve una suscripción con método `.remove()`.
    const suscripcion = AppState.addEventListener('change', manejarCambioEstado);

    // Paso 7: Limpieza obligatoria al desmontar la pantalla para evitar fugas de memoria.
    return () => suscripcion.remove();
  }, []);

  /**
   * Cierra el teclado virtual manualmente.
   * Es útil cuando el usuario termina de escribir y quiere ver todo el contenido.
   *
   * @returns {void}
   */
  function ocultarTeclado() {
    Keyboard.dismiss();
  }

  /**
   * Limpia el historial de cambios de AppState para repetir la prueba.
   *
   * @returns {void}
   */
  function limpiarHistorial() {
    setHistorialEstados([]);
  }

  // Descripción legible de la plataforma actual para mostrarla en la tarjeta 2.
  const descripcionPlataforma = Platform.select({
    ios: 'iOS (UIKit)',
    android: 'Android (Views nativas)',
    web: 'Navegador web',
    default: 'Plataforma desconocida',
  });

  return (
    // `evitarTeclado` activa KeyboardAvoidingView alrededor del ScrollView:
    // behavior="padding" y keyboardVerticalOffset con la altura de la cabecera.
    <PantallaEjemplo
      evitarTeclado
      titulo="Área segura, teclado y ciclo de vida"
      descripcion="Consulta los márgenes seguros del dispositivo, escribe con el teclado abierto y envía la app a segundo plano para ver cómo AppState registra el ciclo de vida."
    >
      {/* ─────────────────────────────────────────────────────────────
          TARJETA 1: Márgenes seguros reales (useSafeAreaInsets)
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          1. Márgenes seguros reales (useSafeAreaInsets)
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          SafeAreaView protege el contenido automáticamente. Si necesitas los
          valores numéricos para ajustar un diseño propio (cabecera, botón
          flotante, modal), usa este hook:
        </Text>

        {/* Rejilla 2x2 con los cuatro márgenes seguros del dispositivo. */}
        <View style={styles.rejilla}>
          <View
            style={[
              styles.celda,
              { backgroundColor: colores.superficieSecundaria },
            ]}
          >
            <Text
              style={[styles.celdaEtiqueta, { color: colores.textoSecundario }]}
            >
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
            <Text
              style={[styles.celdaEtiqueta, { color: colores.textoSecundario }]}
            >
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
            <Text
              style={[styles.celdaEtiqueta, { color: colores.textoSecundario }]}
            >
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
            <Text
              style={[styles.celdaEtiqueta, { color: colores.textoSecundario }]}
            >
              right
            </Text>
            <Text style={[styles.celdaValor, { color: colores.primario }]}>
              {Math.round(insets.right)} pt
            </Text>
          </View>
        </View>

        <View style={styles.espaciadoSuperior}>
          <CajaCodigo
            codigo={`import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

// Protección automática de los bordes
<SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
  <Text>Contenido seguro</Text>
</SafeAreaView>

// O leer los márgenes en píxeles para un diseño propio
function Pantalla() {
  const insets = useSafeAreaInsets(); // { top, right, bottom, left }
  return <View style={{ paddingTop: insets.top }}>...</View>;
}`}
          />
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 2: Platform + KeyboardAvoidingView
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          2. Platform y KeyboardAvoidingView
        </Text>

        <View style={styles.filaDato}>
          <Text style={[styles.etiqueta, { color: colores.textoSecundario }]}>
            Platform.OS
          </Text>
          <Text style={[styles.valor, { color: colores.primario }]}>
            {Platform.OS}
          </Text>
        </View>

        <View style={styles.filaDato}>
          <Text style={[styles.etiqueta, { color: colores.textoSecundario }]}>
            Platform.Version
          </Text>
          <Text style={[styles.valor, { color: colores.primario }]}>
            {String(Platform.Version)}
          </Text>
        </View>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          Plataforma detectada: {descripcionPlataforma}. Toca el campo de abajo:
          el teclado subirá y esta pantalla se ajustará para que nunca quede
          tapado (gracias a `evitarTeclado`). En Expo las apps Android son
          edge-to-edge, por eso usamos `behavior="padding"` en ambas plataformas.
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
          value={borrador}
          onChangeText={setBorrador}
          multiline
          textAlignVertical="top"
        />

        <Text style={[styles.contadorCaracteres, { color: colores.textoSecundario }]}>
          Caracteres escritos: {borrador.length}
        </Text>

        <BotonAccion
          titulo="Ocultar teclado"
          tipo="secundario"
          onPress={ocultarTeclado}
        />

        <View style={styles.espaciadoSuperior}>
          <CajaCodigo
            codigo={`import { KeyboardAvoidingView, TextInput } from 'react-native';
import { useHeaderHeight } from 'expo-router/react-navigation';

const alturaCabecera = useHeaderHeight();

<KeyboardAvoidingView
  style={{ flex: 1 }}
  behavior="padding"
  keyboardVerticalOffset={alturaCabecera}
>
  <TextInput placeholder="Escribe tus apuntes..." />
</KeyboardAvoidingView>`}
          />
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 3: AppState (ciclo de vida)
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          3. Ciclo de vida con AppState
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          Las apps móviles no se cierran al cambiar de aplicación: quedan
          congeladas en segundo plano. Sube la app al fondo (o bloquea el
          teléfono) y vuelve para ver los cambios registrados.
        </Text>

        {/* Estado actual resaltado como insignia. */}
        <View
          style={[
            styles.insigniaEstado,
            { backgroundColor: colores.superficieSecundaria },
          ]}
        >
          <Text
            style={[styles.insigniaEstadoTexto, { color: colores.textoPrincipal }]}
          >
            Estado actual: {formatearEstadoApp(estadoApp)}
          </Text>
        </View>

        {/* Lista de los últimos eventos capturados por el listener. */}
        {historialEstados.length === 0 ? (
          <Text style={[styles.nota, { color: colores.textoSecundario }]}>
            Todavía no se ha registrado ningún cambio desde que abriste esta
            pantalla.
          </Text>
        ) : (
          historialEstados.map((evento) => (
            <View
              key={evento.clave}
              style={[styles.filaEvento, { borderBottomColor: colores.borde }]}
            >
              <Text style={[styles.eventoHora, { color: colores.textoSecundario }]}>
                {evento.hora}
              </Text>
              <Text style={[styles.eventoTexto, { color: colores.textoPrincipal }]}>
                {formatearEstadoApp(evento.estado)}
              </Text>
            </View>
          ))
        )}

        {historialEstados.length > 0 ? (
          <View style={styles.espaciadoSuperior}>
            <BotonAccion
              titulo="Limpiar historial"
              tipo="secundario"
              onPress={limpiarHistorial}
            />
          </View>
        ) : null}

        <View style={styles.espaciadoSuperior}>
          <CajaCodigo
            codigo={`useEffect(() => {
  const suscripcion = AppState.addEventListener('change', (estado) => {
    if (estado === 'active') {
      console.log('El alumno volvió a la app');
    }
  });

  // Limpieza obligatoria al desmontar
  return () => suscripcion.remove();
}, []);`}
          />
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 4: Código de referencia completo
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          4. Código de referencia completo
        </Text>

        <CajaCodigo
          codigo={`import { useEffect, useState } from 'react';
import { AppState, KeyboardAvoidingView, TextInput } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function FormularioSeguro() {
  const insets = useSafeAreaInsets();
  const [texto, setTexto] = useState('');
  // alturaCabecera = useHeaderHeight() de expo-router/react-navigation

  useEffect(() => {
    const suscripcion = AppState.addEventListener('change', (estado) => {
      if (estado === 'background') guardarBorrador(texto);
      if (estado === 'active') refrescarDatos();
    });
    return () => suscripcion.remove();
  }, [texto]);

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior="padding"
        keyboardVerticalOffset={alturaCabecera}
      >
        <TextInput value={texto} onChangeText={setTexto} />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}`}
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
  filaDato: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    gap: 12,
  },
  etiqueta: {
    fontSize: 13,
    fontWeight: '600',
  },
  valor: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  nota: {
    fontSize: 13,
    lineHeight: 19,
    marginTop: 8,
  },
  inputMultilinea: {
    minHeight: 84,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 8,
  },
  contadorCaracteres: {
    fontSize: 12,
    marginBottom: 12,
  },
  insigniaEstado: {
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  insigniaEstadoTexto: {
    fontSize: 14,
    fontWeight: '700',
  },
  filaEvento: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
  },
  eventoHora: {
    fontSize: 12,
    fontFamily: Platform.select({
      ios: 'Menlo',
      android: 'monospace',
      default: 'monospace',
    }),
  },
  eventoTexto: {
    flex: 1,
    fontSize: 13,
  },
  espaciadoSuperior: {
    marginTop: 12,
  },
});
