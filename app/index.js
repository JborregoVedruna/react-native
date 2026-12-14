/**
 * @fileoverview Pantalla principal de la aplicación (`app/index.js`, ruta `/`).
 * Muestra la bienvenida, el progreso general del curso guardado en AsyncStorage,
 * un selector de tema claro/oscuro y la lista interactiva de temas mediante `<FlatList>`.
 */

import {
  View,
  Text,
  FlatList,
  Pressable,
  Platform,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { TEMARIO } from '../src/data/temario';
import { useProgreso } from '../src/context/ProgresoContext';

/**
 * Pantalla de inicio e índice interactivo del temario de React Native.
 *
 * @returns {JSX.Element} Vista principal con resumen de progreso y listado de temas.
 */
export default function HomeScreen() {
  // Paso 1: Obtener el estado global del progreso, modo oscuro y acciones del contexto.
  const {
    temasCompletados,
    modoOscuro,
    cargando,
    colores,
    alternarModoOscuro,
    reiniciarProgreso,
  } = useProgreso();

  // Paso 2: Calcular cuántos temas ha marcado como estudiados el alumno.
  const totalTemas = TEMARIO.length;
  const cantidadCompletados = TEMARIO.filter(
    (tema) => temasCompletados[tema.id]
  ).length;
  const porcentaje = Math.round((cantidadCompletados / totalTemas) * 100);

  /**
   * Renderiza cada tarjeta individual de tema dentro de `<FlatList>`.
   *
   * @param {object} info - Objeto entregado por FlatList con los datos del elemento.
   * @param {object} info.item - Objeto del tema actual dentro de `TEMARIO`.
   * @returns {JSX.Element} Tarjeta presionable que navega a la teoría del tema.
   */
  function renderizarTema({ item }) {
    const completado = Boolean(temasCompletados[item.id]);

    return (
      <Pressable
        style={({ pressed }) => [
          styles.card,
          {
            backgroundColor: colores.superficie,
            borderColor: completado ? colores.exito : colores.borde,
            opacity: pressed ? 0.85 : 1,
          },
        ]}
        onPress={() => router.push(item.ruta)}
      >
        <View style={styles.cardCabecera}>
          <Text style={[styles.cardTitulo, { color: colores.primario }]}>
            {item.titulo}
          </Text>
          <Text
            style={[
              styles.cardEstado,
              { color: completado ? colores.exito : colores.textoSecundario },
            ]}
          >
            {completado ? '✅ Estudiado' : '⏳ Pendiente'}
          </Text>
        </View>

        <Text style={[styles.cardDesc, { color: colores.textoSecundario }]}>
          {item.subtitulo}
        </Text>

        <Text style={[styles.cardEnlace, { color: colores.primario }]}>
          Abrir apuntes y ejemplo →
        </Text>
      </Pressable>
    );
  }

  return (
    <SafeAreaView
      edges={['bottom']}
      style={[styles.safeArea, { backgroundColor: colores.fondo }]}
    >
      <View style={styles.container}>
        {/* Paso 3: Cabecera de bienvenida y botón para cambiar entre modo claro/oscuro */}
        <View style={styles.filaSuperior}>
          <View style={styles.textosBienvenida}>
            <Text style={[styles.bienvenida, { color: colores.textoPrincipal }]}>
              👋 ¡Bienvenido al curso!
            </Text>
            <Text style={[styles.subtitulo, { color: colores.textoSecundario }]}>
              Selecciona un tema para estudiar y probar su código en vivo:
            </Text>
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.botonTema,
              {
                backgroundColor: colores.superficie,
                borderColor: colores.borde,
                opacity: pressed ? 0.75 : 1,
              },
            ]}
            onPress={alternarModoOscuro}
          >
            <Text style={[styles.botonTemaTexto, { color: colores.textoPrincipal }]}>
              {modoOscuro ? '☀️ Claro' : '🌙 Oscuro'}
            </Text>
          </Pressable>
        </View>

        {/* Paso 4: Panel resumen de progreso persistido con AsyncStorage */}
        <View
          style={[
            styles.panelProgreso,
            {
              backgroundColor: colores.superficie,
              borderColor: colores.borde,
            },
          ]}
        >
          <View style={styles.progresoFila}>
            <Text
              style={[styles.progresoTitulo, { color: colores.textoPrincipal }]}
            >
              {cargando
                ? 'Cargando progreso...'
                : `Progreso: ${cantidadCompletados} de ${totalTemas} temas (${porcentaje}%)`}
            </Text>

            {cantidadCompletados > 0 && (
              <Pressable onPress={reiniciarProgreso}>
                <Text style={[styles.reiniciarTexto, { color: colores.peligro }]}>
                  Reiniciar
                </Text>
              </Pressable>
            )}
          </View>

          {/* Barra de progreso visual */}
          <View
            style={[
              styles.barraFondo,
              { backgroundColor: colores.superficieSecundaria },
            ]}
          >
            <View
              style={[
                styles.barraRelleno,
                {
                  backgroundColor: colores.exito,
                  width: `${porcentaje}%`,
                },
              ]}
            />
          </View>
        </View>

        {/* Paso 5: FlatList virtualiza el listado para rendir bien incluso con muchos temas */}
        {/*
          En web mostramos la barra del navegador: es la única pista de que hay más
          temas abajo, porque el HTML raíz de Expo Router desactiva el scroll de la
          página (`body { overflow: hidden }`) y solo se desplaza esta lista.
          En móvil mantenemos oculto el indicador nativo.
        */}
        <FlatList
          data={TEMARIO}
          keyExtractor={(item) => item.id}
          renderItem={renderizarTema}
          showsVerticalScrollIndicator={Platform.OS === 'web'}
          contentContainerStyle={styles.listaContenido}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    paddingBottom: 0,
  },
  filaSuperior: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 14,
  },
  textosBienvenida: {
    flex: 1,
  },
  bienvenida: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitulo: {
    fontSize: 14,
    lineHeight: 20,
  },
  botonTema: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  botonTemaTexto: {
    fontSize: 13,
    fontWeight: '600',
  },
  panelProgreso: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  progresoFila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progresoTitulo: {
    fontSize: 14,
    fontWeight: '700',
  },
  reiniciarTexto: {
    fontSize: 13,
    fontWeight: '600',
  },
  barraFondo: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  barraRelleno: {
    height: '100%',
    borderRadius: 4,
  },
  listaContenido: {
    paddingBottom: 24,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1.5,
  },
  cardCabecera: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  cardTitulo: {
    flex: 1,
    fontSize: 17,
    fontWeight: 'bold',
  },
  cardEstado: {
    fontSize: 12,
    fontWeight: '600',
  },
  cardDesc: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 8,
  },
  cardEnlace: {
    fontSize: 13,
    fontWeight: '600',
  },
});
