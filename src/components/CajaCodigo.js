/**
 * @fileoverview Caja de código reutilizable.
 *
 * Muestra fragmentos de código con tipografía monoespaciada y fondo oscuro,
 * imitando un editor. Se usa tanto en las pantallas de teoría como en los
 * laboratorios interactivos para comparar el código con el resultado en vivo.
 */

import { Platform, Text, View, StyleSheet } from 'react-native';
import { useProgreso } from '../context/ProgresoContext';

/**
 * Familia tipográfica monoespaciada según la plataforma.
 *
 * - iOS usa `Menlo`, la fuente monoespaciada clásica de macOS/iOS.
 * - Android incluye `monospace` como alias de su fuente monoespaciada del sistema.
 *
 * @type {string}
 */
const FUENTE_MONOESPACIADA = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
});

/**
 * Caja que renderiza un bloque de código fuente con colores del tema activo.
 *
 * @param {object} props - Propiedades del componente.
 * @param {string} props.codigo - Texto con el código a mostrar (puede incluir saltos de línea).
 * @param {string} [props.titulo] - Título opcional mostrado sobre el código.
 * @returns {JSX.Element} Bloque oscuro con el código seleccionable (se puede copiar manteniendo pulsado).
 */
export default function CajaCodigo({ codigo, titulo }) {
  // Paso 1: Leer la paleta para adaptar el fondo y el texto al modo claro/oscuro.
  const { colores } = useProgreso();

  return (
    <View
      style={[styles.contenedor, { backgroundColor: colores.codigoFondo }]}
    >
      {/* Paso 2: El título es opcional; solo se pinta si el consumidor lo envía. */}
      {titulo ? (
        <Text style={styles.titulo}>{titulo}</Text>
      ) : null}

      {/* Paso 3: `selectable` permite copiar el código manteniendo pulsado sobre él. */}
      <Text
        selectable
        style={[styles.codigo, { color: colores.codigoTexto }]}
      >
        {codigo}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    padding: 14,
    borderRadius: 10,
    marginVertical: 4,
  },
  titulo: {
    color: '#94a3b8',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  codigo: {
    fontFamily: FUENTE_MONOESPACIADA,
    fontSize: 12,
    lineHeight: 18,
  },
});
