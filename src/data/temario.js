/**
 * @fileoverview Datos estructurados del temario de la asignatura React Native.
 * Contiene toda la información teórica extraída del README.md organizada por temas,
 * junto con funciones auxiliares para consultar cada tema.
 */

/**
 * Lista ordenada de los temas del curso de React Native.
 * Cada objeto representa una unidad didáctica con su ruta de teoría,
 * su ruta de ejemplo interactivo y sus conceptos clave.
 *
 * @type {Array<{
 *   id: string,
 *   numero: number,
 *   ruta: string,
 *   rutaSample: string,
 *   titulo: string,
 *   subtitulo: string,
 *   resumen: string,
 *   conceptosClave: Array<{ titulo: string, descripcion: string }>,
 *   comparativaWeb?: Array<{ web: string, nativo: string, regla: string }>,
 *   codigoDestacado: string
 * }>}
 */
export const TEMARIO = [
  {
    id: 'tema1',
    numero: 1,
    ruta: '/tema1',
    rutaSample: '/tema1/sample',
    titulo: 'Tema 1: Componentes Nativos',
    subtitulo: 'Traducción mental: Web vs. React Native',
    resumen:
      'En React Native no existe HTML ni CSS. La lógica de React (useState, useEffect, props) es idéntica, pero importas componentes de "react-native" que se compilan a vistas nativas reales de iOS (UIView) y Android (android.view).',
    conceptosClave: [
      {
        titulo: '1. Contenedor <View> en lugar de <div>',
        descripcion:
          'Es el bloque de construcción universal. Ya trae display: "flex" activado por defecto, pero no hace scroll automático si el contenido se desborda.',
      },
      {
        titulo: '2. Regla de oro del <Text>',
        descripcion:
          'Todo texto DEBE ir dentro de un componente <Text>. Si colocas una cadena de texto suelta directamente dentro de un <View>, la aplicación lanzará un error fatal y se cerrará.',
      },
      {
        titulo: '3. Entrada de texto con <TextInput>',
        descripcion:
          'Sustituye a <input>. Utiliza la prop onChangeText={(texto) => ...} que entrega directamente el string escrito, en lugar de onChange(e.target.value).',
      },
      {
        titulo: '4. Interacción táctil con <Pressable>',
        descripcion:
          'Reemplaza a <button> y onClick. Usa onPress y permite pasar una función a style={({ pressed }) => ...} para dar feedback visual inmediato al tocar la pantalla.',
      },
      {
        titulo: '5. Listas eficientes: <ScrollView> vs <FlatList>',
        descripcion:
          'ScrollView renderiza todos sus hijos a la vez (ideal para formularios o pantallas cortas). FlatList solo renderiza los elementos visibles en pantalla para ahorrar memoria RAM en listas largas.',
      },
    ],
    comparativaWeb: [
      {
        web: '<div>, <section>',
        nativo: '<View>',
        regla: 'Contenedor universal con Flexbox por defecto.',
      },
      {
        web: '<p>, <span>, <h1>',
        nativo: '<Text>',
        regla: 'Todo texto debe ir envuelto en <Text> o la app crashea.',
      },
      {
        web: '<img src="..." />',
        nativo: '<Image source={...} />',
        regla: 'Obligatorio definir width y height para imágenes remotas.',
      },
      {
        web: '<input type="text" />',
        nativo: '<TextInput>',
        regla: 'Usa onChangeText (recibe string directo) en vez de onChange.',
      },
      {
        web: '<button> / onClick',
        nativo: '<Pressable>',
        regla: 'Usa onPress y permite estilos dinámicos según pressed.',
      },
      {
        web: '.map() en listas',
        nativo: '<FlatList>',
        regla: 'Virtualiza elementos para no saturar la RAM del móvil.',
      },
    ],
    codigoDestacado: `<TextInput
  placeholder="Ej. Laura Martínez"
  value={nombreAlumno}
  onChangeText={(texto) => setNombreAlumno(texto)}
/>

<Pressable
  style={({ pressed }) => [styles.boton, { opacity: pressed ? 0.7 : 1 }]}
  onPress={() => confirmar()}
>
  <Text style={styles.textoBoton}>Confirmar</Text>
</Pressable>`,
  },
  {
    id: 'tema2',
    numero: 2,
    ruta: '/tema2',
    rutaSample: '/tema2/sample',
    titulo: 'Tema 2: Estilos y Flexbox en Móvil',
    subtitulo: 'StyleSheet.create y las 3 reglas de oro del diseño',
    resumen:
      'En React Native los estilos se escriben como objetos de JavaScript mediante StyleSheet.create(). Aunque usa Flexbox igual que la web, existen tres diferencias fundamentales que debes recordar al diseñar pantallas móviles.',
    conceptosClave: [
      {
        titulo: '1. Flexbox por defecto en columna (column)',
        descripcion:
          'Todos los <View> tienen display: "flex", pero su dirección inicial es flexDirection: "column" (vertical), al revés que en CSS web donde es "row" (horizontal).',
      },
      {
        titulo: '2. Sin unidades de medida (px, rem, em)',
        descripcion:
          'Todo se expresa con números puros (fontSize: 16, padding: 20). Representan píxeles independientes de densidad (dp/pt) para verse proporcionales en cualquier pantalla.',
      },
      {
        titulo: '3. Sin herencia de estilos en cascada',
        descripcion:
          'Si aplicas color: "red" o fontSize: 20 a un <View>, los <Text> de su interior NO heredarán ese estilo. Cada <Text> debe definir sus propios estilos tipográficos.',
      },
    ],
    codigoDestacado: `const styles = StyleSheet.create({
  // Por defecto flexDirection es 'column'
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16, // Sin 'px' ni 'rem'
  },
});`,
  },
  {
    id: 'tema3',
    numero: 3,
    ruta: '/tema3',
    rutaSample: '/tema3/sample',
    titulo: 'Tema 3: Navegación con Expo Router',
    subtitulo: 'Rutas basadas en archivos, Stack y parámetros',
    resumen:
      'En dispositivos móviles las pantallas se apilan una encima de otra (Stack) o se alternan con pestañas (Tabs). Expo Router funciona igual que Next.js: la estructura de archivos dentro de app/ define automáticamente todas tus URLs.',
    conceptosClave: [
      {
        titulo: '1. Enrutamiento basado en archivos (app/)',
        descripcion:
          'El archivo app/index.js corresponde a "/". Un archivo app/tema1/index.js responde a "/tema1" y app/tema1/sample.js a "/tema1/sample".',
      },
      {
        titulo: '2. Configuración global en _layout.js',
        descripcion:
          'El componente <Stack> en app/_layout.js define la barra superior común, colores de cabecera y el botón nativo de volver atrás.',
      },
      {
        titulo: '3. Navegación imperativa y declarativa',
        descripcion:
          'Puedes navegar con router.push("/ruta") desde cualquier evento onPress, volver con router.back(), o usar el componente <Link href="/ruta">.',
      },
    ],
    codigoDestacado: `import { router, Link } from 'expo-router';

// Navegación programática
router.push('/tema1/sample');
router.back();

// Navegación declarativa
<Link href="/tema1" asChild>
  <Pressable><Text>Ir al Tema 1</Text></Pressable>
</Link>`,
  },
  {
    id: 'tema4',
    numero: 4,
    ruta: '/tema4',
    rutaSample: '/tema4/sample',
    titulo: 'Tema 4: Persistencia y Área Segura',
    subtitulo: 'AsyncStorage, useContext global y SafeAreaView',
    resumen:
      'En móvil no existe window.localStorage ni el navegador protege los bordes físicos de la pantalla. Combinamos AsyncStorage para guardar datos de forma persistente, useContext para estado global y SafeAreaView para evitar muescas (notch).',
    conceptosClave: [
      {
        titulo: '1. AsyncStorage (equivalente a localStorage)',
        descripcion:
          'Guarda pares clave-valor en la memoria del teléfono de forma asíncrona (usando async/await o Promesas). Ideal para progreso del curso y preferencias.',
      },
      {
        titulo: '2. Estado Global con useContext',
        descripcion:
          'No necesitas librerías externas complejas: useContext + useState/useReducer permite compartir el progreso de temas y el modo claro/oscuro en toda la app.',
      },
      {
        titulo: '3. SafeAreaView (Área Segura)',
        descripcion:
          'Importado desde "react-native-safe-area-context", añade automáticamente el relleno necesario para que tu interfaz no quede tapada por el notch o la barra de gestos.',
      },
    ],
    codigoDestacado: `// Leer y guardar en AsyncStorage
const valor = await AsyncStorage.getItem('tema1_completado');
await AsyncStorage.setItem('tema1_completado', 'true');

// Proteger bordes físicos
<SafeAreaView style={{ flex: 1 }}>
  <Text>Contenido seguro</Text>
</SafeAreaView>`,
  },
  {
    id: 'tema5',
    numero: 5,
    ruta: '/tema5',
    rutaSample: '/tema5/sample',
    titulo: 'Tema 5: Detalles de Producción',
    subtitulo: 'KeyboardAvoidingView, AppState, Platform y EAS Build',
    resumen:
      'Al llevar una app real a producción en iOS y Android aparecen 4 situaciones propias del hardware móvil: el teclado virtual tapa formularios, las animaciones requieren hilo nativo, la app pasa a segundo plano y hay que compilar binarios.',
    conceptosClave: [
      {
        titulo: '1. KeyboardAvoidingView y Platform',
        descripcion:
          'Cuando el usuario toca un TextInput, el teclado sube y puede tapar el campo. KeyboardAvoidingView ajusta el layout; en Expo (Android edge-to-edge) lo recomendado es behavior="padding" en ambas plataformas y usar useHeaderHeight() como keyboardVerticalOffset.',
      },
      {
        titulo: '2. Ciclo de vida con AppState',
        descripcion:
          'Las apps móviles quedan congeladas en segundo plano al cambiar de aplicación. AppState.addEventListener("change", ...) detecta estados "active", "background" o "inactive".',
      },
      {
        titulo: '3. Animaciones a 60/120 FPS',
        descripcion:
          'Evita animar con useState porque bloquea el hilo de JavaScript. Para gestos y transiciones fluidas en producción se usan Reanimated y Gesture Handler en el hilo nativo.',
      },
      {
        titulo: '4. Compilación en la nube con EAS Build',
        descripcion:
          'Expo Go sirve para desarrollar, pero para publicar en App Store y Google Play se usa "eas build --platform all" generando los archivos .ipa y .aab sin necesitar un Mac.',
      },
    ],
    codigoDestacado: `import { useHeaderHeight } from 'expo-router/react-navigation';

const alturaCabecera = useHeaderHeight();

<KeyboardAvoidingView
  behavior="padding"
  keyboardVerticalOffset={alturaCabecera}
  style={{ flex: 1 }}
>
  <TextInput placeholder="Escribe tus apuntes..." />
</KeyboardAvoidingView>`,
  },
];

/**
 * Busca y devuelve la información completa de un tema por su identificador.
 *
 * @param {string} id - Identificador único del tema (por ejemplo, `'tema1'`).
 * @returns {object | undefined} El objeto del tema encontrado o `undefined` si no existe.
 */
export function obtenerTemaPorId(id) {
  // Paso 1: Recorrer el arreglo TEMARIO buscando coincidencia exacta por id.
  return TEMARIO.find((tema) => tema.id === id);
}
