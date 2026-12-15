/**
 * @fileoverview Laboratorio interactivo del Tema 1 (`/tema1/sample`).
 *
 * Traduce a código real la teoría del Tema 1 del README:
 * - `<View>` como contenedor universal.
 * - `<Text>` obligatorio para cualquier cadena de texto.
 * - `<TextInput>` con `onChangeText` (entrega el string directo).
 * - `<Pressable>` con `onPress` y feedback visual usando `pressed`.
 * - `<Image>` con `width` y `height` obligatorios.
 */

import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  Image,
  SectionList,
  StyleSheet,
} from 'react-native';
import PantallaEjemplo from '../../src/components/PantallaEjemplo';
import CajaCodigo from '../../src/components/CajaCodigo';
import BotonAccion from '../../src/components/BotonAccion';
import { useProgreso } from '../../src/context/ProgresoContext';

/**
 * Secciones de ejemplo para la demostración de `<SectionList>`.
 * Cada sección tiene un título (`titulo`) y su lista de elementos (`data`).
 *
 * @type {Array<{ titulo: string, data: string[] }>}
 */
const SECCIONES_LISTA = [
  {
    titulo: 'Teoría',
    data: ['Tema 1: Componentes Nativos', 'Tema 2: Estilos y Flexbox'],
  },
  {
    titulo: 'Prácticas',
    data: ['Lab 1: pasar lista', 'Lab 2: estilos en vivo'],
  },
];

/**
 * Ruta `/tema1/sample`: laboratorio tipo "pasar lista" para probar los
 * componentes nativos básicos en vivo.
 *
 * @returns {JSX.Element} Pantalla interactiva del Tema 1.
 */
export default function Tema1Sample() {
  // Paso 1: Leer la paleta global para respetar el modo claro/oscuro.
  const { colores } = useProgreso();

  // Paso 2: Estado del nombre escrito en el `<TextInput>`.
  const [nombreAlumno, setNombreAlumno] = useState('');

  // Paso 3: Estado que indica si el alumno ya confirmó su asistencia.
  const [asistenciaConfirmada, setAsistenciaConfirmada] = useState(false);

  // Paso 4: Contador de pulsaciones para demostrar que `onPress` se ejecuta en cada toque.
  const [toques, setToques] = useState(0);

  /**
   * Maneja cada cambio del `<TextInput>`.
   * En React Native `onChangeText` entrega directamente el string, sin `e.target.value`.
   *
   * @param {string} texto - Texto actual completo del input.
   * @returns {void}
   */
  function manejarCambioNombre(texto) {
    setNombreAlumno(texto);
    // Si el alumno edita su nombre, la asistencia vuelve a quedar pendiente.
    setAsistenciaConfirmada(false);
  }

  /**
   * Confirma la asistencia del alumno y suma un toque al contador.
   *
   * @returns {void}
   */
  function confirmarAsistencia() {
    setAsistenciaConfirmada(true);
    setToques((valorAnterior) => valorAnterior + 1);
  }

  /**
   * Restablece el laboratorio a su estado inicial para repetir la prueba.
   *
   * @returns {void}
   */
  function reiniciarLaboratorio() {
    setNombreAlumno('');
    setAsistenciaConfirmada(false);
    setToques(0);
  }

  return (
    <PantallaEjemplo
      titulo="Componentes nativos en vivo"
      descripcion="Escribe tu nombre, confirma tu asistencia y observa cómo se comportan TextInput, Pressable, Image y SectionList sin usar HTML."
    >
      {/* ─────────────────────────────────────────────────────────────
          TARJETA 1: TextInput + Pressable + Text
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          1. TextInput + Pressable
        </Text>

        {/* Todo texto dinámico va SIEMPRE dentro de <Text>. */}
        <Text style={[styles.saludo, { color: colores.textoSecundario }]}>
          {asistenciaConfirmada
            ? `✅ ¡Bienvenido a clase, ${nombreAlumno.trim() || 'Estudiante'}!`
            : 'Escribe tu nombre para pasar lista:'}
        </Text>

        {/* `onChangeText` recibe el string directamente (diferencia clave con la web). */}
        <TextInput
          style={[
            styles.input,
            {
              color: colores.textoPrincipal,
              borderColor: colores.borde,
              backgroundColor: colores.fondo,
            },
          ]}
          placeholder="Ej. Laura Martínez"
          placeholderTextColor={colores.textoSecundario}
          value={nombreAlumno}
          onChangeText={manejarCambioNombre}
          autoCapitalize="words"
        />

        {/* Pressable reemplaza a <button>. El estilo recibe `pressed` para el feedback táctil. */}
        <Pressable
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.botonPrincipal,
            {
              backgroundColor: colores.primario,
              opacity: pressed ? 0.75 : 1,
            },
          ]}
          onPress={confirmarAsistencia}
        >
          <Text style={styles.botonPrincipalTexto}>
            Confirmar asistencia
          </Text>
        </Pressable>

        {/* Contador que demuestra cuántas veces se ejecutó `onPress`. */}
        <Text style={[styles.contador, { color: colores.textoSecundario }]}>
          Toques registrados: {toques}
        </Text>

        <View style={styles.acciones}>
          <BotonAccion
            titulo="Reiniciar laboratorio"
            tipo="secundario"
            onPress={reiniciarLaboratorio}
          />
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 2: Image con width y height obligatorios
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          2. Image con tamaño obligatorio
        </Text>

        <View style={styles.filaImagen}>
          {/* Las imágenes en React Native necesitan width y height explícitos. */}
          <Image
            source={require('../../assets/icon.png')}
            style={styles.imagen}
            accessibilityLabel="Icono de la aplicación"
          />

          <Text style={[styles.explicacion, { color: colores.textoSecundario }]}>
            A diferencia de {'<img>'} en la web, una imagen nativa no conoce su
            tamaño: si omites `width` y `height` no se verá. Aquí usamos 64 x 64
            píxeles independientes de densidad.
          </Text>
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 3: SectionList (FlatList con cabeceras de sección)
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          3. SectionList: listas con cabeceras
        </Text>

        <Text style={[styles.explicacionLista, { color: colores.textoSecundario }]}>
          SectionList es un FlatList que agrupa sus elementos en secciones.
          Acepta las mismas props que FlatList (keyExtractor y renderItem) y
          añade sections = {'[{ titulo, data }]'} junto a renderSectionHeader.
        </Text>

        {/* scrollEnabled={false} evita un segundo scroll dentro del ScrollView de PantallaEjemplo. */}
        <SectionList
          sections={SECCIONES_LISTA}
          keyExtractor={(item) => item}
          scrollEnabled={false}
          stickySectionHeadersEnabled={false}
          renderSectionHeader={({ section }) => (
            <Text style={[styles.seccionCabecera, { color: colores.primario }]}>
              {section.titulo}
            </Text>
          )}
          renderItem={({ item }) => (
            <Text style={[styles.seccionItem, { color: colores.textoPrincipal }]}>
              • {item}
            </Text>
          )}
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
          4. Sintaxis de referencia de todos los componentes
        </Text>

        <CajaCodigo
          codigo={`import {
  View, Text, Image, TextInput, Pressable,
  ScrollView, FlatList, SectionList, StyleSheet,
} from 'react-native';

const [nombre, setNombre] = useState('');

// View: contenedor universal (Flexbox en columna por defecto)
<View style={styles.contenedor}>
  {/* Text: todo texto DEBE ir dentro de <Text> */}
  <Text style={styles.titulo}>Hola, React Native</Text>

  {/* Image: width y height obligatorios */}
  <Image
    source={require('./assets/icon.png')}
    style={{ width: 64, height: 64 }}
  />

  {/* TextInput: onChangeText recibe el string directo */}
  <TextInput
    placeholder="Ej. Laura Martínez"
    value={nombre}
    onChangeText={(texto) => setNombre(texto)}
  />

  {/* Pressable: onPress y estilo según pressed */}
  <Pressable
    style={({ pressed }) => ({ opacity: pressed ? 0.7 : 1 })}
    onPress={() => confirmarAsistencia()}
  >
    <Text>Confirmar asistencia</Text>
  </Pressable>
</View>

// ScrollView: pinta todos los hijos a la vez (contenido corto)
<ScrollView contentContainerStyle={{ padding: 16 }}>
  <Text>Formulario o detalle corto</Text>
</ScrollView>

// FlatList: virtualiza listas largas o dinámicas
<FlatList
  data={temas}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <Text>{item.titulo}</Text>}
/>

// SectionList: FlatList con cabeceras por categoría
<SectionList
  sections={[
    { titulo: 'Teoría', data: ['Tema 1', 'Tema 2'] },
    { titulo: 'Prácticas', data: ['Sample 1', 'Sample 2'] },
  ]}
  keyExtractor={(item) => item}
  renderSectionHeader={({ section }) => <Text>{section.titulo}</Text>}
  renderItem={({ item }) => <Text>{item}</Text>}
/>`}
        />
      </View>

      {/* Recordatorio de la regla de oro del README. */}
      <View
        style={[
          styles.aviso,
          {
            backgroundColor: colores.superficieSecundaria,
            borderColor: colores.advertencia,
          },
        ]}
      >
        <Text style={[styles.avisoTexto, { color: colores.textoPrincipal }]}>
          ⚠️ Regla de oro: si escribes texto suelto dentro de un {'<View>'} la app
          falla. Todo string debe ir dentro de un {'<Text>'}.
        </Text>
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
  saludo: {
    fontSize: 15,
    lineHeight: 21,
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 12,
  },
  botonPrincipal: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  botonPrincipalTexto: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  contador: {
    fontSize: 13,
    marginBottom: 12,
  },
  acciones: {
    // `gap` separa hijos en Flexbox sin necesidad de márgenes manuales.
    gap: 10,
  },
  filaImagen: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  imagen: {
    // Sin width/height una imagen nativa no se renderiza.
    width: 64,
    height: 64,
    borderRadius: 14,
  },
  explicacion: {
    flex: 1,
    fontSize: 13,
    lineHeight: 19,
  },
  explicacionLista: {
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 10,
  },
  seccionCabecera: {
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  seccionItem: {
    fontSize: 14,
    lineHeight: 21,
    paddingLeft: 6,
  },
  aviso: {
    padding: 14,
    borderRadius: 10,
    borderWidth: 1.5,
    borderStyle: 'dashed',
  },
  avisoTexto: {
    fontSize: 13,
    lineHeight: 19,
  },
});
