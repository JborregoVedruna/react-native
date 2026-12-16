/**
 * @fileoverview Botón reutilizable de la aplicación.
 *
 * En React Native no existe el elemento HTML `<button>`: usamos `<Pressable>`
 * (ver README, Tema 2). Este componente centraliza el estilo, el feedback visual
 * al pulsar (`pressed`) y la paleta de colores del modo claro/oscuro, para que
 * todas las pantallas del temario tengan botones coherentes.
 */

import { Pressable, Text, StyleSheet } from 'react-native';
import { useProgreso } from '../context/ProgresoContext';

/**
 * Calcula los colores de fondo, borde y texto de cada variante visual del botón.
 *
 * @param {'primario' | 'exito' | 'secundario' | 'peligro'} tipo - Variante visual del botón.
 * @param {ReturnType<typeof useProgreso>['colores']} colores - Paleta activa (clara u oscura).
 * @returns {{ fondo: string, borde: string, texto: string, conBorde: boolean }} Colores y si lleva borde.
 */
function obtenerEstiloPorTipo(tipo, colores) {
  // Paso 1: Evaluar cada variante y devolver sus tokens de color.
  switch (tipo) {
    case 'exito':
      // Botón verde para acciones de confirmación (por ejemplo, guardar).
      return {
        fondo: colores.exito,
        borde: colores.exito,
        texto: '#ffffff',
        conBorde: false,
      };

    case 'peligro':
      // Botón rojo para acciones destructivas (por ejemplo, borrar o reiniciar).
      return {
        fondo: colores.peligro,
        borde: colores.peligro,
        texto: '#ffffff',
        conBorde: false,
      };

    case 'secundario':
      // Botón neutro: fondo de superficie y borde visible.
      return {
        fondo: colores.superficie,
        borde: colores.borde,
        texto: colores.textoPrincipal,
        conBorde: true,
      };

    case 'primario':
    default:
      // Variante por defecto: el azul principal de la aplicación.
      return {
        fondo: colores.primario,
        borde: colores.primario,
        texto: '#ffffff',
        conBorde: false,
      };
  }
}

/**
 * Botón temático reutilizable en todas las pantallas del temario.
 *
 * @param {object} props - Propiedades del componente.
 * @param {string} props.titulo - Texto visible dentro del botón.
 * @param {() => void} props.onPress - Acción que se ejecuta al pulsar (equivalente a `onClick` en web).
 * @param {'primario' | 'exito' | 'secundario' | 'peligro'} [props.tipo='primario'] - Variante visual.
 * @param {boolean} [props.deshabilitado=false] - Si es `true`, el botón no responde a pulsaciones.
 * @returns {JSX.Element} Botón nativo con feedback visual y colores del tema activo.
 */
export default function BotonAccion({
  titulo,
  onPress,
  tipo = 'primario',
  deshabilitado = false,
}) {
  // Paso 1: Leer la paleta global desde el contexto para respetar el modo claro/oscuro.
  const { colores } = useProgreso();

  // Paso 2: Obtener los colores concretos de la variante solicitada.
  const estiloTipo = obtenerEstiloPorTipo(tipo, colores);

  return (
    <Pressable
      // Accesibilidad: anunciamos al lector de pantalla que es un botón y si está desactivado.
      accessibilityRole="button"
      accessibilityState={{ disabled: deshabilitado }}
      disabled={deshabilitado}
      onPress={onPress}
      // El estilo es una función: React Native nos entrega `pressed` para cambiar la opacidad al tocar.
      style={({ pressed }) => [
        styles.boton,
        {
          backgroundColor: estiloTipo.fondo,
          borderColor: estiloTipo.borde,
          borderWidth: estiloTipo.conBorde ? 1.5 : 0,
          // Si está deshabilitado se ve atenuado; si está pulsado, ligeramente transparente.
          opacity: deshabilitado ? 0.45 : pressed ? 0.8 : 1,
        },
      ]}
    >
      <Text style={[styles.texto, { color: estiloTipo.texto }]}>{titulo}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: {
    // Relleno generoso para que sea fácil de pulsar con el dedo (target táctil mínimo ~44pt).
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: {
    fontSize: 15,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
