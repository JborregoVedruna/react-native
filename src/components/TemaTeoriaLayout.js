/**
 * @fileoverview Componente reutilizable para renderizar la pantalla de teoría
 * de cualquier tema del curso (`/tema2`, `/tema3`, etc.).
 * Muestra el resumen, tarjetas de conceptos clave, tabla comparativa (si aplica),
 * fragmento de código destacado, botón para marcar como estudiado y acceso al ejemplo en vivo.
 */

import { View, Text, ScrollView, Pressable, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useProgreso } from '../context/ProgresoContext';
import CajaCodigo from './CajaCodigo';

/**
 * Renderiza la vista teórica completa de un tema del temario.
 *
 * @param {object} props - Propiedades del componente.
 * @param {object} props.tema - Objeto del tema obtenido desde `TEMARIO` en `src/data/temario.js`.
 * @returns {JSX.Element} Pantalla desplazable con la teoría y controles de navegación.
 */
export default function TemaTeoriaLayout({ tema }) {
  // Paso 1: Obtener estado de completado, paleta de colores y acción de alternar progreso.
  const { temasCompletados, colores, alternarTemaCompletado } = useProgreso();
  const estaCompletado = Boolean(temasCompletados[tema.id]);

  /**
   * Navega hacia la pantalla interactiva (`/temaX/sample`) del tema actual.
   *
   * @returns {void}
   */
  function irAlEjemploEnVivo() {
    router.push(tema.rutaSample);
  }

  /**
   * Cambia el estado de estudio del tema actual (estudiado <-> pendiente) en AsyncStorage.
   *
   * @returns {Promise<void>}
   */
  async function manejarCambioEstado() {
    await alternarTemaCompletado(tema.id);
  }

  return (
    // Paso 2: SafeAreaView protege el borde inferior (barra de gestos) sin duplicar el header superior.
    <SafeAreaView
      edges={['bottom']}
      style={[styles.safeArea, { backgroundColor: colores.fondo }]}
    >
      {/*
        Paso 3: ScrollView permite desplazar contenido largo que supera el alto de pantalla.
        En web mostramos la barra del navegador para que se note que queda contenido.
      */}
      <ScrollView
        contentContainerStyle={styles.scrollContenido}
        showsVerticalScrollIndicator={Platform.OS === 'web'}
      >
        {/* Cabecera del tema con insignia de número y estado */}
        <View style={styles.cabecera}>
          <View style={[styles.badge, { backgroundColor: colores.primario }]}>
            <Text style={styles.badgeTexto}>TEMA {tema.numero}</Text>
          </View>

          <View
            style={[
              styles.estadoBadge,
              {
                backgroundColor: estaCompletado
                  ? colores.exito
                  : colores.superficieSecundaria,
              },
            ]}
          >
            <Text
              style={[
                styles.estadoBadgeTexto,
                {
                  color: estaCompletado ? '#ffffff' : colores.textoSecundario,
                },
              ]}
            >
              {estaCompletado ? '✅ Estudiado' : '⏳ Pendiente'}
            </Text>
          </View>
        </View>

        {/* Título y subtítulo */}
        <Text style={[styles.titulo, { color: colores.textoPrincipal }]}>
          {tema.titulo}
        </Text>
        <Text style={[styles.subtitulo, { color: colores.primario }]}>
          {tema.subtitulo}
        </Text>

        {/* Tarjeta de resumen introductorio */}
        <View
          style={[
            styles.tarjeta,
            {
              backgroundColor: colores.superficie,
              borderColor: colores.borde,
            },
          ]}
        >
          <Text style={[styles.resumenTexto, { color: colores.textoSecundario }]}>
            {tema.resumen}
          </Text>
        </View>

        {/* Sección de conceptos clave */}
        <Text style={[styles.seccionTitulo, { color: colores.textoPrincipal }]}>
          Conceptos Clave
        </Text>

        {tema.conceptosClave.map((concepto, indice) => (
          <View
            key={indice}
            style={[
              styles.tarjeta,
              {
                backgroundColor: colores.superficie,
                borderColor: colores.borde,
              },
            ]}
          >
            <Text
              style={[styles.conceptoTitulo, { color: colores.textoPrincipal }]}
            >
              {concepto.titulo}
            </Text>
            <Text
              style={[styles.conceptoDesc, { color: colores.textoSecundario }]}
            >
              {concepto.descripcion}
            </Text>
          </View>
        ))}

        {/* Tabla comparativa opcional (utilizada en el Tema 2: Web vs Nativo) */}
        {Array.isArray(tema.comparativaWeb) && tema.comparativaWeb.length > 0 && (
          <View style={styles.bloqueExtra}>
            <Text
              style={[styles.seccionTitulo, { color: colores.textoPrincipal }]}
            >
              Equivalencias Web vs. Nativo
            </Text>
            <View
              style={[
                styles.tablaContenedor,
                {
                  backgroundColor: colores.superficie,
                  borderColor: colores.borde,
                },
              ]}
            >
              {tema.comparativaWeb.map((fila, idx) => (
                <View
                  key={idx}
                  style={[
                    styles.filaTabla,
                    idx < tema.comparativaWeb.length - 1 && {
                      borderBottomWidth: 1,
                      borderBottomColor: colores.borde,
                    },
                  ]}
                >
                  <Text
                    style={[styles.celdaWeb, { color: colores.textoSecundario }]}
                  >
                    Web: {fila.web}
                  </Text>
                  <Text style={[styles.celdaNativo, { color: colores.primario }]}>
                    Nativo: {fila.nativo}
                  </Text>
                  <Text
                    style={[styles.celdaRegla, { color: colores.textoSecundario }]}
                  >
                    {fila.regla}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Bloque de código destacado reutilizando la caja común de código */}
        <Text style={[styles.seccionTitulo, { color: colores.textoPrincipal }]}>
          Sintaxis de referencia
        </Text>
        <CajaCodigo codigo={tema.codigoDestacado} />

        {/* Paso 4: Botones de acción al final de la teoría */}
        <View style={styles.accionesContenedor}>
          {/* Botón para navegar al ejemplo interactivo (/temaX/sample) */}
          <Pressable
            style={({ pressed }) => [
              styles.botonSample,
              {
                backgroundColor: colores.exito,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
            onPress={irAlEjemploEnVivo}
          >
            <Text style={styles.textoBoton}>
              🚀 Ver ejemplo en vivo ({tema.rutaSample})
            </Text>
          </Pressable>

          {/* Botón para marcar/desmarcar el tema como estudiado */}
          <Pressable
            style={({ pressed }) => [
              styles.botonCompletar,
              {
                backgroundColor: estaCompletado
                  ? colores.superficie
                  : colores.primario,
                borderColor: colores.primario,
                borderWidth: estaCompletado ? 1.5 : 0,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
            onPress={manejarCambioEstado}
          >
            <Text
              style={[
                styles.textoBoton,
                {
                  color: estaCompletado ? colores.primario : '#ffffff',
                },
              ]}
            >
              {estaCompletado
                ? 'Marcar como pendiente'
                : '✅ Marcar tema como estudiado'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContenido: {
    padding: 20,
    paddingBottom: 32,
  },
  cabecera: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeTexto: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  estadoBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  estadoBadgeTexto: {
    fontSize: 12,
    fontWeight: '600',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitulo: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 16,
  },
  tarjeta: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  resumenTexto: {
    fontSize: 15,
    lineHeight: 22,
  },
  seccionTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 10,
  },
  conceptoTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  conceptoDesc: {
    fontSize: 14,
    lineHeight: 21,
  },
  bloqueExtra: {
    marginTop: 4,
    marginBottom: 8,
  },
  tablaContenedor: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
  },
  filaTabla: {
    padding: 12,
  },
  celdaWeb: {
    fontSize: 13,
    fontWeight: '600',
  },
  celdaNativo: {
    fontSize: 14,
    fontWeight: 'bold',
    marginTop: 2,
  },
  celdaRegla: {
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
  accionesContenedor: {
    gap: 12,
    marginTop: 4,
  },
  botonSample: {
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  botonCompletar: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  textoBoton: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
