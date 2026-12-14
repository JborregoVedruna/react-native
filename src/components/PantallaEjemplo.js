/**
 * @fileoverview Contenedor reutilizable para las pantallas de laboratorio
 * (`/temaX/sample`).
 *
 * Agrupa el patrón que repiten todas las prácticas del temario:
 * 1. `<SafeAreaView>` para no quedar detrás del notch ni de la barra de gestos.
 * 2. `<ScrollView>` porque el contenido suele ser más alto que la pantalla.
 * 3. Cabecera común con insignia, título y descripción.
 * 4. Soporte opcional de `<KeyboardAvoidingView>` (se usa en el Tema 5).
 */

import { useContext } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { HeaderHeightContext } from 'expo-router/react-navigation';
import { useProgreso } from '../context/ProgresoContext';

/**
 * Pantalla base de los ejercicios interactivos.
 *
 * @param {object} props - Propiedades del componente.
 * @param {string} props.titulo - Título principal del laboratorio.
 * @param {string} props.descripcion - Texto breve que explica qué se va a probar.
 * @param {string} [props.insignia='LABORATORIO'] - Etiqueta pequeña sobre el título.
 * @param {boolean} [props.evitarTeclado=false] - Si es `true`, envuelve el contenido en `KeyboardAvoidingView`.
 * @param {React.ReactNode} props.children - Tarjetas y controles propios de cada práctica.
 * @returns {JSX.Element} Pantalla desplazable, segura y con el tema visual activo.
 */
export default function PantallaEjemplo({
  titulo,
  descripcion,
  insignia = 'LABORATORIO',
  evitarTeclado = false,
  children,
}) {
  // Paso 1: Obtener la paleta global para pintar fondos, textos y bordes.
  const { colores } = useProgreso();

  // Paso 2: Altura real de la cabecera del Stack (incluye la barra de estado).
  //         Se pasa como `keyboardVerticalOffset` para que el ajuste del teclado
  //         no cuente dos veces el espacio que ya ocupa la cabecera.
  //         Leemos el contexto (en lugar de `useHeaderHeight`) porque esa función
  //         lanza un error si no existe cabecera nativa, como ocurre en web.
  const alturaCabeceraContexto = useContext(HeaderHeightContext);
  const alturaCabecera = alturaCabeceraContexto ?? 0;

  // Paso 3: Construir el contenido desplazable una sola vez para no duplicar JSX
  //          cuando se activa o desactiva `KeyboardAvoidingView`.
  const contenido = (
    <ScrollView
      contentContainerStyle={styles.contenido}
      showsVerticalScrollIndicator={Platform.OS === 'web'}
      // Permite pulsar botones mientras el teclado está abierto sin cerrarlo primero.
      keyboardShouldPersistTaps="handled"
    >
      {/* Cabecera común: insignia, título y descripción de la práctica. */}
      <View
        style={[styles.insignia, { backgroundColor: colores.primario }]}
      >
        <Text style={styles.insigniaTexto}>{insignia}</Text>
      </View>

      <Text style={[styles.titulo, { color: colores.textoPrincipal }]}>
        {titulo}
      </Text>
      <Text style={[styles.descripcion, { color: colores.textoSecundario }]}>
        {descripcion}
      </Text>

      {/* Aquí cada pantalla inyecta sus tarjetas, inputs y botones. */}
      {children}
    </ScrollView>
  );

  return (
    // Paso 4: `edges={['bottom']}` protege la barra de gestos inferior.
    //          El borde superior ya lo gestiona la cabecera del Stack de Expo Router.
    <SafeAreaView
      edges={['bottom']}
      style={[styles.safeArea, { backgroundColor: colores.fondo }]}
    >
      {evitarTeclado ? (
        // Paso 4a: En Expo las apps Android son "edge-to-edge": la ventana ya no
        //          se redimensiona con el teclado. `padding` es el comportamiento
        //          recomendado en iOS y Android; `keyboardVerticalOffset` descuenta
        //          la altura de la cabecera del Stack.
        <KeyboardAvoidingView
          style={styles.flex}
          behavior="padding"
          keyboardVerticalOffset={alturaCabecera}
        >
          {contenido}
        </KeyboardAvoidingView>
      ) : (
        // Paso 4b: En el resto de pantallas el ScrollView es suficiente.
        contenido
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  contenido: {
    padding: 20,
    paddingBottom: 32,
  },
  insignia: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 10,
  },
  insigniaTexto: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 0.8,
  },
  titulo: {
    fontSize: 23,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  descripcion: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 18,
  },
});
