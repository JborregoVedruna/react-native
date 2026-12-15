/**
 * @fileoverview Laboratorio interactivo del Tema 2 (`/tema2/sample`).
 *
 * Permite cambiar en caliente `flexDirection`, `justifyContent` y `alignItems`
 * y ver el resultado sobre tres cajas reales. También muestra el código
 * equivalente de `StyleSheet.create`, la ausencia de herencia de estilos y una
 * comparación interactiva entre StyleSheet y las clases de NativeWind.
 */

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import PantallaEjemplo from '../../src/components/PantallaEjemplo';
import CajaCodigo from '../../src/components/CajaCodigo';
import BotonAccion from '../../src/components/BotonAccion';
import { useProgreso } from '../../src/context/ProgresoContext';

/**
 * Opciones posibles para la dirección del eje principal.
 * @type {Array<{ valor: 'column' | 'row', etiqueta: string }>}
 */
const OPCIONES_DIRECCION = [
  { valor: 'column', etiqueta: 'column' },
  { valor: 'row', etiqueta: 'row' },
];

/**
 * Opciones posibles para el reparto del eje principal.
 * @type {Array<{ valor: string, etiqueta: string }>}
 */
const OPCIONES_JUSTIFICADO = [
  { valor: 'flex-start', etiqueta: 'flex-start' },
  { valor: 'center', etiqueta: 'center' },
  { valor: 'space-between', etiqueta: 'space-between' },
  { valor: 'space-around', etiqueta: 'space-around' },
];

/**
 * Opciones posibles para la alineación del eje transversal.
 * @type {Array<{ valor: string, etiqueta: string }>}
 */
const OPCIONES_ALINEACION = [
  { valor: 'stretch', etiqueta: 'stretch' },
  { valor: 'flex-start', etiqueta: 'flex-start' },
  { valor: 'center', etiqueta: 'center' },
  { valor: 'flex-end', etiqueta: 'flex-end' },
];

/**
 * Código del mismo componente escrito con StyleSheet.create.
 * Se muestra como primera opción de la tarjeta comparativa de NativeWind.
 *
 * @type {string}
 */
const CODIGO_TARJETA_STYLESHEET = `import { View, Text, StyleSheet } from 'react-native';

export default function Fila() {
  return (
    <View style={styles.fila}>
      <Text style={styles.titulo}>Hola</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fila: { flexDirection: 'row', alignItems: 'center', padding: 16, gap: 8 },
  titulo: { fontSize: 18, fontWeight: 'bold', color: '#0f172a' },
});`;

/**
 * El mismo componente escrito con NativeWind usando clases de Tailwind.
 * NativeWind traduce cada className a estilos nativos en tiempo de compilación.
 *
 * @type {string}
 */
const CODIGO_TARJETA_NATIVEWIND = `import { View, Text } from 'react-native';

// Se importa './global.css' una sola vez en app/_layout.js
export default function Fila() {
  return (
    <View className="flex-row items-center p-4 gap-2">
      <Text className="text-lg font-bold text-slate-900">Hola</Text>
    </View>
  );
}

// Instalación y configuración resumida:
// npx expo install nativewind tailwindcss
// tailwind.config.js -> presets: [require('nativewind/preset')], content: ['./app/**/*.{js,jsx}', './src/**/*.{js,jsx}']
// global.css        -> @tailwind base; @tailwind components; @tailwind utilities;
// metro.config.js   -> withNativeWind(config, { input: './global.css' })`;

/**
 * Fila de "chips" presionables para elegir un valor de estilo Flexbox.
 *
 * @param {object} props - Propiedades del componente.
 * @param {string} props.etiqueta - Nombre de la propiedad (por ejemplo, `flexDirection`).
 * @param {Array<{ valor: string, etiqueta: string }>} props.opciones - Valores disponibles.
 * @param {string} props.valorActual - Opción seleccionada en este momento.
 * @param {(valor: string) => void} props.alSeleccionar - Callback al pulsar una opción.
 * @param {ReturnType<typeof useProgreso>['colores']} props.colores - Paleta activa.
 * @returns {JSX.Element} Selector horizontal de opciones.
 */
function SelectorOpciones({
  etiqueta,
  opciones,
  valorActual,
  alSeleccionar,
  colores,
}) {
  return (
    <View style={styles.selector}>
      <Text style={[styles.selectorEtiqueta, { color: colores.textoSecundario }]}>
        {etiqueta}
      </Text>

      {/* Envolvemos las opciones para que bajen de línea si no caben en pantallas estrechas. */}
      <View style={styles.opcionesFila}>
        {opciones.map((opcion) => {
          const activa = opcion.valor === valorActual;

          return (
            <Pressable
              key={opcion.valor}
              accessibilityRole="button"
              accessibilityState={{ selected: activa }}
              onPress={() => alSeleccionar(opcion.valor)}
              style={[
                styles.chip,
                {
                  backgroundColor: activa
                    ? colores.primario
                    : colores.superficie,
                  borderColor: activa ? colores.primario : colores.borde,
                },
              ]}
            >
              <Text
                style={[
                  styles.chipTexto,
                  {
                    color: activa ? '#ffffff' : colores.textoSecundario,
                  },
                ]}
              >
                {opcion.etiqueta}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

/**
 * Ruta `/tema2/sample`: laboratorio visual de Flexbox.
 *
 * @returns {JSX.Element} Pantalla interactiva del Tema 2.
 */
export default function Tema2Sample() {
  // Paso 1: Paleta global para respetar el modo claro/oscuro.
  const { colores } = useProgreso();

  // Paso 2: Estado de las tres propiedades Flexbox que vamos a experimentar.
  //          Los valores iniciales coinciden con los que trae React Native por defecto.
  const [direccion, setDireccion] = useState('column');
  const [justificado, setJustificado] = useState('flex-start');
  const [alineacion, setAlineacion] = useState('stretch');

  // Paso 2b: Indica si la tarjeta de NativeWind muestra el código con className
  //           (true) o el equivalente con StyleSheet (false).
  const [usarNativeWind, setUsarNativeWind] = useState(false);

  /**
   * Devuelve todos los controles a los valores por defecto de React Native.
   *
   * @returns {void}
   */
  function restablecerFlexbox() {
    setDireccion('column');
    setJustificado('flex-start');
    setAlineacion('stretch');
  }

  // Paso 3: Generar el código que corresponde a la selección actual.
  //          Así el alumno ve la relación entre el control y `StyleSheet.create`.
  const codigoActual = `const estilos = StyleSheet.create({
  caja: {
    height: 240,
    padding: 12,
    gap: 8,
    flexDirection: '${direccion}',
    justifyContent: '${justificado}',
    alignItems: '${alineacion}',
  },
});`;

  return (
    <PantallaEjemplo
      titulo="Flexbox en tiempo real"
      descripcion="Cambia las propiedades y observa cómo se recolocan las tres cajas. Por defecto React Native usa flexDirection: 'column'."
    >
      {/* ─────────────────────────────────────────────────────────────
          TARJETA 1: Controles + previsualización
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <SelectorOpciones
          etiqueta="flexDirection (eje principal)"
          opciones={OPCIONES_DIRECCION}
          valorActual={direccion}
          alSeleccionar={setDireccion}
          colores={colores}
        />

        <SelectorOpciones
          etiqueta="justifyContent (reparto del eje principal)"
          opciones={OPCIONES_JUSTIFICADO}
          valorActual={justificado}
          alSeleccionar={setJustificado}
          colores={colores}
        />

        <SelectorOpciones
          etiqueta="alignItems (eje transversal)"
          opciones={OPCIONES_ALINEACION}
          valorActual={alineacion}
          alSeleccionar={setAlineacion}
          colores={colores}
        />

        {/* Zona de previsualización: aplicamos los estilos elegidos en caliente. */}
        <View
          style={[
            styles.zonaPreview,
            {
              backgroundColor: colores.superficieSecundaria,
              borderColor: colores.borde,
              flexDirection: direccion,
              justifyContent: justificado,
              alignItems: alineacion,
            },
          ]}
        >
          {/* Cada caja lleva su propio color; el texto va dentro de <Text>. */}
          <View style={[styles.caja, { backgroundColor: colores.primario }]}>
            <Text style={styles.cajaTexto}>Caja A</Text>
          </View>
          <View style={[styles.caja, { backgroundColor: colores.exito }]}>
            <Text style={styles.cajaTexto}>Caja B</Text>
          </View>
          <View style={[styles.caja, { backgroundColor: colores.advertencia }]}>
            <Text style={styles.cajaTexto}>Caja C</Text>
          </View>
        </View>

        <View style={styles.acciones}>
          <BotonAccion
            titulo="Restablecer valores por defecto"
            tipo="secundario"
            onPress={restablecerFlexbox}
          />
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 2: Código generado dinámicamente
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          Código equivalente
        </Text>

        <CajaCodigo codigo={codigoActual} />
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 3: Sin unidades y sin herencia en cascada
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          Sin px y sin herencia
        </Text>

        {/* Aunque el View define color y fontSize, el <Text> NO los hereda. */}
        <View style={styles.demoHerencia}>
          <Text style={[styles.textoDemo, { color: colores.textoPrincipal }]}>
            Este Text no hereda color ni tamaño del View que lo contiene.
          </Text>
          <Text
            style={[
              styles.textoDemo,
              styles.textoDemoDestacado,
              { color: colores.peligro },
            ]}
          >
            En cambio, este Text sí define color y tamaño propios.
          </Text>
        </View>

        <Text style={[styles.nota, { color: colores.textoSecundario }]}>
          Recuerda: en React Native todo son números puros (`fontSize: 16`,
          `padding: 20`) y las propiedades tipográficas deben aplicarse
          directamente sobre cada {'<Text>'}.
        </Text>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 4: NativeWind (Tailwind CSS para React Native)
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          OPTIONAL. NativeWind: Tailwind CSS en React Native
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          NativeWind permite escribir clases de utilidad de Tailwind en el prop
          className (flex-row, p-4, text-lg, font-bold...) en lugar de objetos
          StyleSheet. Compara las dos formas de escribir el mismo componente:
        </Text>

        {/* Chips para alternar entre StyleSheet y NativeWind. */}
        <View style={styles.selector}>
          <Text
            style={[styles.selectorEtiqueta, { color: colores.textoSecundario }]}
          >
            Elige el enfoque para ver su código
          </Text>
          <View style={styles.opcionesFila}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: !usarNativeWind }}
              onPress={() => setUsarNativeWind(false)}
              style={[
                styles.chip,
                {
                  backgroundColor: !usarNativeWind
                    ? colores.primario
                    : colores.superficie,
                  borderColor: !usarNativeWind
                    ? colores.primario
                    : colores.borde,
                },
              ]}
            >
              <Text
                style={[
                  styles.chipTexto,
                  {
                    color: !usarNativeWind
                      ? '#ffffff'
                      : colores.textoSecundario,
                  },
                ]}
              >
                StyleSheet (nativo)
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              accessibilityState={{ selected: usarNativeWind }}
              onPress={() => setUsarNativeWind(true)}
              style={[
                styles.chip,
                {
                  backgroundColor: usarNativeWind
                    ? colores.primario
                    : colores.superficie,
                  borderColor: usarNativeWind ? colores.primario : colores.borde,
                },
              ]}
            >
              <Text
                style={[
                  styles.chipTexto,
                  {
                    color: usarNativeWind
                      ? '#ffffff'
                      : colores.textoSecundario,
                  },
                ]}
              >
                NativeWind (className)
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Caja de código que cambia según el enfoque seleccionado. */}
        <CajaCodigo
          codigo={
            usarNativeWind
              ? CODIGO_TARJETA_NATIVEWIND
              : CODIGO_TARJETA_STYLESHEET
          }
        />

        <Text style={[styles.nota, { color: colores.textoSecundario }]}>
          Para usar NativeWind hay que instalar las dependencias (npx expo
          install nativewind tailwindcss), crear tailwind.config.js y global.css,
          configurar metro.config.js con withNativeWind e importar global.css en
          app/_layout.js. En este proyecto de apuntes mantenemos StyleSheet para
          que veas la API nativa, pero puedes combinar className con style.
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
  texto: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  selector: {
    marginBottom: 12,
  },
  selectorEtiqueta: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 6,
  },
  opcionesFila: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
  },
  chipTexto: {
    fontSize: 12,
    fontWeight: '600',
  },
  zonaPreview: {
    // Altura fija para ver con claridad cómo cambia el reparto del espacio.
    height: 240,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    gap: 8,
    marginTop: 4,
  },
  caja: {
    // Sin width fijo: así se aprecia el efecto de alignItems: 'stretch'.
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 8,
  },
  cajaTexto: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  acciones: {
    gap: 10,
    marginTop: 14,
  },
  demoHerencia: {
    gap: 8,
    marginBottom: 12,
  },
  textoDemo: {
    fontSize: 14,
    lineHeight: 20,
  },
  textoDemoDestacado: {
    fontSize: 17,
    fontWeight: 'bold',
  },
  nota: {
    fontSize: 13,
    lineHeight: 19,
    marginTop: 10,
  },
});
