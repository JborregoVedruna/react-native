/**
 * @fileoverview Pantalla de detalle del Tema 3 (`/tema3/detalle`).
 *
 * Es la pantalla de destino de las navegaciones del laboratorio. Su objetivo es
 * demostrar cómo leer los parámetros de la URL con `useLocalSearchParams()`.
 *
 * Ejemplos de URL que la abren:
 * - `/tema3/detalle?nombre=Laura&origen=router.push()`
 * - `/tema3/detalle?nombre=Visitante+de+Link&origen=%3CLink%3E`
 */

import { View, Text, StyleSheet } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import PantallaEjemplo from '../../src/components/PantallaEjemplo';
import CajaCodigo from '../../src/components/CajaCodigo';
import BotonAccion from '../../src/components/BotonAccion';
import { useProgreso } from '../../src/context/ProgresoContext';

/**
 * Ruta `/tema3/detalle`: muestra los parámetros recibidos y permite volver.
 *
 * @returns {JSX.Element} Pantalla de detalle con los parámetros de la URL.
 */
export default function Tema3Detalle() {
  // Paso 1: Paleta global para respetar el modo claro/oscuro.
  const { colores } = useProgreso();

  // Paso 2: Leer los parámetros de ESTA pantalla.
  //          `useLocalSearchParams` solo se actualiza cuando la URL coincide con esta ruta,
  //          a diferencia de `useGlobalSearchParams`, que reacciona a cambios de toda la app.
  const parametros = useLocalSearchParams();

  // Paso 3: Normalizar los valores porque un parámetro puede ser string o string[].
  const nombre = String(parametros.nombre ?? 'Sin nombre');
  const origen = String(parametros.origen ?? 'Desconocido');

  /**
   * Vuelve a la pantalla que abrió este detalle (el laboratorio del Tema 3).
   *
   * @returns {void}
   */
  function volverAlLaboratorio() {
    router.back();
  }

  /**
   * Regresa directamente al inicio del Stack (`/`) eliminando las pantallas intermedias.
   *
   * @returns {void}
   */
  function volverAlInicio() {
    router.dismissTo('/');
  }

  return (
    <PantallaEjemplo
      insignia="PARÁMETROS"
      titulo={`Hola, ${nombre}`}
      descripcion="Esta pantalla ha recibido datos a través de la URL. Expo Router los entrega como strings listos para usar."
    >
      {/* Tarjeta con los parámetros recibidos. */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          Parámetros recibidos
        </Text>

        <View style={styles.filaParametro}>
          <Text style={[styles.etiqueta, { color: colores.textoSecundario }]}>
            nombre
          </Text>
          <Text style={[styles.valor, { color: colores.primario }]}>
            {nombre}
          </Text>
        </View>

        <View style={styles.filaParametro}>
          <Text style={[styles.etiqueta, { color: colores.textoSecundario }]}>
            origen
          </Text>
          <Text style={[styles.valor, { color: colores.primario }]}>
            {origen}
          </Text>
        </View>
      </View>

      {/* Explicación del hook. */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          ¿Cómo se leen estos datos?
        </Text>

        <CajaCodigo
          codigo={`import { useLocalSearchParams } from 'expo-router';

const { nombre, origen } = useLocalSearchParams();

// Los parámetros SIEMPRE llegan como string
// (o string[] si la ruta usa sintaxis de resto).`}
        />

        <Text style={[styles.nota, { color: colores.textoSecundario }]}>
          `useLocalSearchParams` es la opción recomendada para leer datos de la
          pantalla actual. `useGlobalSearchParams` provoca re-renderizados en
          pantallas que están en segundo plano dentro del Stack.
        </Text>
      </View>

      {/* Botones de salida. */}
      <View style={styles.acciones}>
        <BotonAccion titulo="Volver al laboratorio" onPress={volverAlLaboratorio} />
        <BotonAccion
          titulo="Volver al inicio"
          tipo="secundario"
          onPress={volverAlInicio}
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
  filaParametro: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 12,
  },
  etiqueta: {
    fontSize: 13,
    fontWeight: '600',
  },
  valor: {
    flexShrink: 1,
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'right',
  },
  nota: {
    fontSize: 12,
    lineHeight: 18,
    marginTop: 10,
  },
  acciones: {
    gap: 12,
  },
});
