/**
 * @fileoverview Datos estructurados del temario de la asignatura React Native.
 * Contiene toda la información teórica extraída del README.md organizada por temas,
 * junto con funciones auxiliares para consultar cada tema.
 *
 * Orden actual (10 temas):
 * - Tema 0: Crear el proyecto e instalar dependencias clave.
 * - Tema 1: Navegación con Expo Router.
 * - Tema 2: Componentes nativos (Web vs. Nativo).
 * - Tema 3: Estilos, Flexbox y NativeWind.
 * - Tema 4: Persistencia local (AsyncStorage, SecureStore y useContext).
 * - Tema 5: TanStack Query (React Query).
 * - Tema 6: Área segura, teclado y ciclo de vida (AppState).
 * - Tema 7: Compilación local de la app (APK para el móvil; publicación OPTIONAL).
 * - Tema 8: Despliegue en GitHub Pages.
 * - Tema 9: Componentes extra y animaciones (Reanimated + Gesture Handler).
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
    id: 'tema0',
    numero: 0,
    ruta: '/tema0',
    rutaSample: '/tema0/sample',
    titulo: 'Tema 0: Crear el Proyecto e Instalar Dependencias',
    subtitulo: 'De cero a la primera pantalla: create-expo-app, expo install y Expo Go',
    resumen:
      'Antes de escribir componentes hay que montar el entorno. Con Node.js LTS instalamos la CLI de Expo mediante npx, creamos el proyecto con create-expo-app, añadimos las librerías clave con npx expo install (nunca npm install a ciegas) y lo abrimos en el móvil con Expo Go escaneando un código QR. No hace falta configurar Android Studio ni Xcode para empezar.',
    conceptosClave: [
      {
        titulo: '1. Requisitos previos: Node.js LTS, editor y Expo Go',
        descripcion:
          'Instala Node.js en su versión LTS (incluye npm y npx). En el teléfono descarga Expo Go desde App Store o Google Play. Para el editor VS Code, instala las extensiones React Native Tools y Expo Tools (Expo Go es la app del móvil, no una extensión). Los emuladores de Android/iOS solo son necesarios si quieres probar sin teléfono físico; el emulador de Android es opcional y se explica en el punto OPTIONAL.',
      },
      {
        titulo: '2. Crear el proyecto con npx create-expo-app@latest y elegir plantilla',
        descripcion:
          'npx descarga y ejecuta la herramienta oficial sin instalarla de forma global. Sin opciones, "npx create-expo-app@latest TemarioReactNative" usa la plantilla default: incluye la última versión de Expo SDK, React Native, Expo Router, TypeScript y una pantalla de ejemplo lista para arrancar. Puedes elegir otra plantilla con --template: "blank" crea un proyecto mínimo en JavaScript con App.js y sin navegación (útil para partir de cero o practicar los fundamentos), "blank-typescript" es la misma con TypeScript, "tabs" configura pestañas con Expo Router y "bare-minimum" genera además las carpetas nativas android/ e ios/. Después entras con "cd TemarioReactNative". En este temario usamos la plantilla default porque ya trae Expo Router; package.json tiene main: "expo-router/entry".',
      },
      {
        titulo: '3. Instalar librerías con npx expo install (nunca npm install a ciegas)',
        descripcion:
          'Regla de oro: para añadir un paquete usa "npx expo install <paquete>". Expo consulta tu versión exacta de SDK y elige la versión compatible de la librería; si usas npm install podrías instalar una versión pensada para otra versión de React Native y romper la compilación nativa. Puedes instalar varias a la vez separándolas por espacios.',
      },
      {
        titulo: '4. Arrancar el servidor: npx expo start y Expo Go',
        descripcion:
          'Con "npx expo start" se levanta el servidor de desarrollo en tu ordenador y aparece un código QR. En Android lo escaneas desde la app Expo Go; en iPhone lo escaneas con la cámara del sistema. El móvil descarga el bundle por la red local y se activa Fast Refresh: cada cambio en el código se refleja al instante. En la terminal, las teclas a, i, w y r abren Android, iOS, web o recargan.',
      },
      {
        titulo: '5. Estructura del proyecto: app/ y src/',
        descripcion:
          'La carpeta app/ contiene solo pantallas: cada archivo se convierte en una ruta. app/index.js es "/", app/tema1/index.js es "/tema1" y app/tema1/sample.js es "/tema1/sample".  Cómo se enlazan las rutas y qué papel juega app/_layout.js se explica a fondo en el Tema 1. Todo lo que no es una pantalla (componentes reutilizables, hooks, contextos, datos y utilidades) se guarda en la carpeta src/, fuera de app/, para que Expo Router no lo trate como una URL. assets/ guarda iconos e imágenes, app.json concentra la configuración de la app (nombre, slug, icono, orientación, web...), package.json lista scripts y dependencias y node_modules/ contiene las librerías ya instaladas. Las carpetas ios/ y android/ no existen hasta que generas un build nativo (compilación continua).',
      },
      {
        titulo: '6. Dependencias clave del temario',
        descripcion:
          'Navegación y sistema: expo-router, react-native-screens, react-native-safe-area-context, expo-linking, expo-constants y expo-status-bar. Almacenamiento local: @react-native-async-storage/async-storage. Almacenamiento seguro de datos sensibles: expo-secure-store. Datos de API: @tanstack/react-query. Animaciones y gestos: react-native-reanimated, react-native-worklets y react-native-gesture-handler. Estilos con Tailwind (opcional): nativewind y tailwindcss. Web: react-dom, react-native-web y @expo/metro-runtime. Cada una se explica en su tema correspondiente.',
      },
      {
        titulo: 'OPTIONAL. Emulador de Android con Android Studio (AVD)',
        descripcion:
          'Si no tienes un teléfono Android a mano, puedes probar la app en un emulador. Descarga e instala Android Studio desde developer.android.com/studio y, en su asistente, deja marcados Android SDK, Android Emulator y las herramientas de línea de comandos. Abre More Actions → Virtual Device Manager → Create device, elige un perfil de teléfono (por ejemplo Pixel) y una imagen del sistema Android (API reciente); termina el asistente y arranca el emulador con el botón de play. Comprueba que la virtualización está activada en la BIOS/UEFI (WHPX en Windows, Hypervisor.framework en macOS, KVM en Linux). Con el emulador encendido, ejecuta "npx expo start" y pulsa "a": Expo instala Expo Go automáticamente en el emulador y abre la app. Si tienes teléfono físico, este paso es completamente opcional.',
      },
    ],
    codigoDestacado: `# 1) Comprueba Node.js (debe ser una versión LTS) e instala en VS Code
#    las extensiones React Native Tools y Expo Tools
node -v
npm -v

# 2) Crear el proyecto y entrar en la carpeta
#    Plantillas: default (Expo Router, por defecto), blank (JS mínimo sin navegación),
#    blank-typescript, tabs y bare-minimum
npx create-expo-app@latest TemarioReactNative
# Ejemplo con la plantilla en blanco:
# npx create-expo-app@latest MiApp --template blank
cd TemarioReactNative

# 3) Instalar las dependencias clave (expo elige versiones compatibles)
npx expo install expo-router react-native-safe-area-context react-native-screens \\
  expo-linking expo-constants expo-status-bar \\
  @react-native-async-storage/async-storage expo-secure-store @tanstack/react-query \\
  react-native-reanimated react-native-worklets react-native-gesture-handler

# 4) Arrancar el servidor de desarrollo
npx expo start
# Escanea el QR con Expo Go (Android) o con la cámara (iOS)
# Teclas de la terminal: a = Android, i = iOS, w = web, r = recargar

# OPTIONAL: emulador de Android
# Android Studio -> Virtual Device Manager -> Create device -> arranca el AVD
# Con el emulador encendido, pulsa "a" en la terminal de npx expo start`,
  },
  {
    id: 'tema1',
    numero: 1,
    ruta: '/tema1',
    rutaSample: '/tema1/sample',
    titulo: 'Tema 1: Navegación con Expo Router',
    subtitulo: 'Rutas basadas en archivos, Stack, parámetros y _layout',
    resumen:
      'En dispositivos móviles las pantallas se apilan una encima de otra (Stack), se alternan con pestañas (Tabs) o se abren desde un menú lateral (Drawer). Expo Router funciona igual que Next.js: la estructura de archivos dentro de app/ define automáticamente todas tus URLs, y el archivo app/_layout.js envuelve todas las pantallas con la cabecera y los proveedores globales.',
    conceptosClave: [
      {
        titulo: '1. Enrutamiento basado en archivos (app/)',
        descripcion:
          'Expo Router convierte la carpeta app/ en la tabla de rutas: cada archivo es una URL. app/index.js responde a "/", app/tema1/index.js a "/tema1", app/tema1/sample.js a "/tema1/sample" y app/tema1/detalle.js a "/tema1/detalle". Los segmentos dinámicos se escriben entre corchetes: app/alumno/[id].js responde a /alumno/123. No hay que registrar rutas a mano: crear el archivo es crear la ruta.',
      },
      {
        titulo: '2. _layout.js: el envoltorio común y el Stack',
        descripcion:
          'app/_layout.js no es una pantalla ni tiene URL propia: es el envoltorio que se renderiza alrededor de todas las rutas. Dentro se declara el componente <Stack>, que apila las pantallas una encima de otra como una barra de cartas, dibuja la cabecera con el título y el botón de volver atrás y anima la transición al entrar y salir; como el _layout envuelve a todas las rutas, cada pantalla hereda ese marco sin repetir código. En este proyecto también monta los proveedores globales (tema claro/oscuro, caché de TanStack Query, gestos y áreas seguras). Aviso: el "navigator" o navegador del que habla la documentación no es el navegador web (Chrome, Safari), sino el componente que gestiona la navegación entre pantallas: Stack, Tabs o Drawer.',
      },
      {
        titulo: '3. Stack, Tabs y Drawer: tres formas de navegar',
        descripcion:
          'Expo Router trae tres layouts listos para usar y se pueden combinar. Stack (pila): apila pantallas una encima de otra con animación y botón de volver atrás; es el patrón de lista → detalle. Tabs (pestañas): pinta una barra fija, normalmente abajo, con secciones hermanas (Inicio, Progreso, Ajustes) y cada pestaña conserva su propio historial; se declara en un _layout.js dentro de una carpeta entre paréntesis, por ejemplo app/(tabs)/_layout.js. Drawer (menú lateral): abre un panel deslizante desde un lado con la lista de secciones; necesita react-native-reanimated, react-native-worklets y react-native-gesture-handler, y se importa de "expo-router/drawer". Lo habitual es anidarlos: un Stack raíz que contiene las pestañas o el drawer. Este curso usa Stack porque cada tema es una pantalla que se abre sobre la anterior.',
      },
      {
        titulo: '4. Navegación imperativa y declarativa',
        descripcion:
          'Puedes navegar con router.push("/ruta") desde cualquier evento onPress, volver con router.back(), o usar el componente <Link href="/ruta">. router.push también acepta un objeto { pathname, params } para enviar datos a la pantalla de destino.',
      },
      {
        titulo: '5. Parámetros de ruta con useLocalSearchParams',
        descripcion:
          'La pantalla de destino lee los datos de la URL con useLocalSearchParams(), que devuelve strings (o arrays de strings). router.push({ pathname: "/tema1/detalle", params: { nombre: "Laura" } }) equivale a abrir /tema1/detalle?nombre=Laura. En el proyecto se demuestra en /tema1/sample y /tema1/detalle.',
      },
    ],
    codigoDestacado: `import { router, Link, useLocalSearchParams } from 'expo-router';

// Navegación programática con parámetros
router.push({
  pathname: '/tema1/detalle',
  params: { nombre: 'Laura', origen: 'push' },
});
router.back();

// Navegación declarativa
<Link href="/tema1/detalle" asChild>
  <Pressable><Text>Ir al detalle</Text></Pressable>
</Link>

// En la pantalla de destino: leer los parámetros de la URL
const { nombre, origen } = useLocalSearchParams();`,
  },
  {
    id: 'tema2',
    numero: 2,
    ruta: '/tema2',
    rutaSample: '/tema2/sample',
    titulo: 'Tema 2: Componentes Nativos',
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
        titulo: '5. Listas eficientes: <ScrollView>, <FlatList> y <SectionList>',
        descripcion:
          'ScrollView renderiza todos sus hijos a la vez: es la mejor opción para contenido corto o poco dinámico (formularios, una pantalla de ajustes, el detalle de un elemento). FlatList virtualiza y solo monta los elementos visibles: úsalo para listas largas o dinámicas de elementos del mismo tipo (feeds, contactos, mensajes, resultados de búsqueda) con keyExtractor y renderItem. SectionList es un FlatList con cabeceras de sección: úsalo cuando los elementos se agrupan por categorías (el temario por temas, una agenda por días, ajustes agrupados) con sections: [{ titulo, data: [...] }] y renderSectionHeader. Evita anidar una FlatList dentro de un ScrollView en la misma dirección y recuerda que el antiguo ListView está obsoleto.',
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
      {
        web: 'Listas agrupadas por <h2>',
        nativo: '<SectionList>',
        regla: 'Datos por secciones con cabecera; sustituye al obsoleto ListView.',
      },
    ],
    codigoDestacado: `import {
  View,
  Text,
  Image,
  TextInput,
  Pressable,
  ScrollView,
  FlatList,
  SectionList,
  StyleSheet,
} from 'react-native';

// <View>: contenedor universal con Flexbox en columna por defecto
// <Text>: todo texto DEBE ir dentro de <Text>
<View style={styles.contenedor}>
  <Text style={styles.titulo}>Hola, React Native</Text>

  {/* <Image>: width y height obligatorios */}
  <Image
    source={require('./assets/icon.png')}
    style={{ width: 64, height: 64 }}
  />

  {/* <TextInput>: onChangeText recibe el string directo */}
  <TextInput
    placeholder="Ej. Laura Martínez"
    value={nombreAlumno}
    onChangeText={(texto) => setNombreAlumno(texto)}
  />

  {/* <Pressable>: onPress y estilo según pressed */}
  <Pressable
    style={({ pressed }) => [styles.boton, { opacity: pressed ? 0.7 : 1 }]}
    onPress={() => confirmar()}
  >
    <Text style={styles.textoBoton}>Confirmar</Text>
  </Pressable>
</View>

// <ScrollView>: pinta todos los hijos a la vez (contenido corto o estático)
<ScrollView contentContainerStyle={{ padding: 16 }}>
  <Text>Formulario o detalle corto</Text>
</ScrollView>

// <FlatList>: virtualiza listas largas o dinámicas de elementos iguales
<FlatList
  data={temas}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <Text>{item.titulo}</Text>}
/>

// <SectionList>: FlatList con cabeceras por categoría
<SectionList
  sections={[
    { title: 'Teoría', data: ['Tema 2', 'Tema 3'] },
    { title: 'Prácticas', data: ['Sample 1', 'Sample 2'] },
  ]}
  keyExtractor={(item) => item}
  renderSectionHeader={({ section }) => <Text>{section.title}</Text>}
  renderItem={({ item }) => <Text>{item}</Text>}
/>`,
  },
  {
    id: 'tema3',
    numero: 3,
    ruta: '/tema3',
    rutaSample: '/tema3/sample',
    titulo: 'Tema 3: Estilos y Flexbox en Móvil',
    subtitulo: 'StyleSheet.create, las 3 reglas de oro del diseño y NativeWind',
    resumen:
      'En React Native los estilos se escriben como objetos de JavaScript mediante StyleSheet.create(). Aunque usa Flexbox igual que la web, existen tres diferencias fundamentales que debes recordar al diseñar pantallas móviles. Si vienes de Tailwind CSS, NativeWind permite escribir clases de utilidad (className) también en móvil.',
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
      {
        titulo: 'OPTIONAL. NativeWind: Tailwind CSS en React Native',
        descripcion:
          'NativeWind traduce las clases de utilidad de Tailwind a estilos nativos: <View className="flex-1 items-center justify-center bg-white"> y <Text className="text-xl font-bold text-blue-500">. Se instala con "npx expo install nativewind tailwindcss" (más las peer dependencies react-native-reanimated y react-native-safe-area-context) y se configura con tailwind.config.js (con presets: [require("nativewind/preset")] y content apuntando a app/ y src/), un global.css con las directivas @tailwind base/components/utilities, el preset "nativewind/babel" en babel.config.js, withNativeWind en metro.config.js, web.bundler: "metro" en app.json y un import "./global.css" en app/_layout.js. Las clases se pueden combinar con style, aunque conviene elegir un enfoque por componente. En este curso usamos StyleSheet para aprender la API nativa, pero NativeWind es muy útil si el equipo ya domina Tailwind.',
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
});

// El mismo diseño con NativeWind (clases de Tailwind)
<View className="flex-row justify-between items-center p-4">
  <Text className="text-base font-bold text-slate-900">Hola</Text>
</View>`,
  },
  {
    id: 'tema4',
    numero: 4,
    ruta: '/tema4',
    rutaSample: '/tema4/sample',
    titulo: 'Tema 4: Persistencia Local (AsyncStorage y SecureStore)',
    subtitulo: 'AsyncStorage para datos simples, SecureStore para datos sensibles y estado global con useContext',
    resumen:
      'En móvil no existe window.localStorage. Para guardar datos simples que sobrevivan al cierre de la app usamos AsyncStorage, un almacén clave-valor asíncrono del dispositivo. Para datos sensibles (tokens JWT, contraseñas, claves API) usamos expo-secure-store, que los cifra en el Keychain de iOS y el Keystore de Android. Lo combinamos con useContext y useState para compartir el progreso del curso y la preferencia de tema claro/oscuro entre todas las pantallas y persistir cada cambio.',
    conceptosClave: [
      {
        titulo: '1. AsyncStorage (el equivalente a localStorage)',
        descripcion:
          'Funciona de forma asíncrona: getItem, setItem y removeItem devuelven Promesas, así que se usan con async/await o .then(). Solo guarda strings; para objetos o listas hay que convertirlos con JSON.stringify al guardar y JSON.parse al leer. Usa claves con prefijo propio (por ejemplo @tema4_apunte_demo) para no chocar con otras partes de la app y envuelve las llamadas en try/catch. No cifra los datos: úsalo para progreso, preferencias y apuntes, nunca para credenciales.',
      },
      {
        titulo: '2. Expo Secure Store: datos sensibles cifrados',
        descripcion:
          'Instala la librería con "npx expo install expo-secure-store" (ya viene incluida en Expo Go). Guarda pares clave-valor de forma asíncrona con SecureStore.setItemAsync, getItemAsync y deleteItemAsync. En Android cifra los valores con el Keystore y en iOS los guarda en el Keychain; en web no está disponible. Ideal para tokens JWT, refresh tokens, contraseñas y claves API. Solo admite strings y valores pequeños (unos 2 KB recomendados), así que para objetos usa JSON.stringify. Las claves solo pueden tener letras, números, punto, guion y guion bajo (por ejemplo tema4_token_demo). iOS conserva el valor al reinstalar la app con el mismo bundle ID; Android lo borra al desinstalar.',
      },
      {
        titulo: '3. Comparativa: AsyncStorage vs Expo Secure Store',
        descripcion:
          'AsyncStorage es un almacén clave-valor sin cifrar, rápido y sin límite práctico de tamaño para textos y JSON: la opción para progreso, ajustes, apuntes y caché sencilla. Expo Secure Store cifra cada valor con el sistema operativo y está pensado para secretos de tamaño pequeño: tokens de sesión, contraseñas y claves. AsyncStorage funciona también en web; Secure Store solo en Android, iOS y tvOS. Regla práctica: si el dato no debe aparecer en texto plano si alguien accede al almacenamiento del dispositivo, va en Secure Store; el resto, en AsyncStorage. Ambos se usan con async/await y try/catch.',
      },
      {
        titulo: '4. Estado global con useContext',
        descripcion:
          'No necesitas librerías complejas: createContext + un Provider en la raíz + un hook personalizado (useProgreso) permiten compartir el progreso de temas y el modo claro/oscuro con cualquier pantalla sin pasar props de pantalla en pantalla. El estado en memoria es inmediato y la persistencia se hace en paralelo al modificarlo.',
      },
      {
        titulo: '5. Patrón: leer al montar y guardar al cambiar',
        descripcion:
          'Al montar el Provider, un useEffect lee las claves con AsyncStorage.getItem (a menudo con Promise.all para leer varias en paralelo) y una bandera cargando evita parpadeos. Cuando el usuario marca un tema o cambia el modo oscuro, primero se actualiza el estado de React y después se escribe en AsyncStorage con setItem. Reiniciar el progreso equivale a removeItem. En el proyecto real este patrón está en src/context/ProgresoContext.js. Para una sesión, el mismo patrón se aplica con SecureStore.getItemAsync y setItemAsync.',
      },
    ],
    codigoDestacado: `import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

// ── AsyncStorage: datos NO sensibles ──────────────────────────────────────
// Leer (devuelve Promise<string | null>)
const valor = await AsyncStorage.getItem('@tema4_apunte_demo');

// Guardar (siempre strings)
await AsyncStorage.setItem('@tema4_apunte_demo', 'Mi apunte');
await AsyncStorage.setItem('@progreso', JSON.stringify({ tema2: true }));

// Borrar
await AsyncStorage.removeItem('@tema4_apunte_demo');

// ── Expo Secure Store: datos sensibles (Android/iOS, no web) ─────────────
// Claves solo con letras, números, ".", "-" y "_"
await SecureStore.setItemAsync('tema4_token_demo', 'eyJhbGciOiJIUzI1Ni...');

const token = await SecureStore.getItemAsync('tema4_token_demo');
await SecureStore.deleteItemAsync('tema4_token_demo');

// Comprobar disponibilidad (false en web)
const disponible = await SecureStore.isAvailableAsync();

// Contexto global: Proveedor en app/_layout.js
const ProgresoContext = createContext(null);

export function ProgresoProvider({ children }) {
  const [modoOscuro, setModoOscuro] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('@modo_oscuro').then((valor) => {
      if (valor !== null) setModoOscuro(valor === 'true');
    });
  }, []);

  async function alternarModoOscuro() {
    const nuevoValor = !modoOscuro;
    setModoOscuro(nuevoValor); // 1) UI inmediata
    await AsyncStorage.setItem('@modo_oscuro', String(nuevoValor)); // 2) disco
  }

  return (
    <ProgresoContext.Provider value={{ modoOscuro, alternarModoOscuro }}>
      {children}
    </ProgresoContext.Provider>
  );
}`,
  },
  {
    id: 'tema5',
    numero: 5,
    ruta: '/tema5',
    rutaSample: '/tema5/sample',
    titulo: 'Tema 5: TanStack Query (React Query)',
    subtitulo: 'Datos de servidor con caché, reintentos y estados de carga resueltos',
    resumen:
      'Pedir datos a una API con useEffect y useState obliga a gestionar a mano la carga, los errores, los reintentos, la caché y las peticiones duplicadas. En móvil la cobertura fluctúa, así que TanStack Query (React Query) centraliza ese trabajo en dos hooks: useQuery para leer datos y useMutation para crearlos, modificarlos o borrarlos. Lo que se guarda en la caché es "estado de servidor", distinto del estado local que vive en AsyncStorage.',
    conceptosClave: [
      {
        titulo: '1. El problema de pedir datos a mano',
        descripcion:
          'Con useEffect + useState hay que crear tres estados (datos, cargando, error), controlar condiciones de carrera si se lanzan dos peticiones, decidir cuándo reintentar y acordarse de refrescar al volver a la pantalla. TanStack Query resuelve todo eso con una caché compartida por queryKey, reintentos automáticos y estados listos para la interfaz.',
      },
      {
        titulo: '2. QueryClient y QueryClientProvider en la raíz',
        descripcion:
          'Se instala con "npx expo install @tanstack/react-query". Se crea "const clienteConsultas = new QueryClient({ defaultOptions: { queries: { retry: 1, staleTime: 60000, refetchOnWindowFocus: false } } })" fuera del componente (si se creara dentro, la caché se reiniciaría en cada render) y se envuelve toda la navegación con <QueryClientProvider client={clienteConsultas}> una sola vez en app/_layout.js.',
      },
      {
        titulo: '3. useQuery: leer datos de una API',
        descripcion:
          'useQuery recibe un objeto con queryKey (array que identifica la entrada en caché, por ejemplo ["temario"]) y queryFn (función que devuelve una Promesa, normalmente fetch). Devuelve data, isPending (primera carga sin datos), isFetching (descargando aunque ya haya caché), isError, error, refetch (forzar recarga) y dataUpdatedAt. staleTime indica cuánto tiempo los datos se consideran frescos antes de volver a pedirlos; retry controla los reintentos automáticos.',
      },
      {
        titulo: '4. useMutation: crear, modificar o borrar datos',
        descripcion:
          'Para operaciones POST, PUT, PATCH o DELETE se usa useMutation({ mutationFn }). Devuelve mutate (o mutateAsync), isPending, isError e isSuccess. Lo habitual es que al terminar con éxito se llame a queryClient.invalidateQueries({ queryKey: ["temario"] }) para marcar la caché como obsoleta y que los useQuery activos se refresquen solos. La opción optimista (onMutate) permite actualizar la UI antes de que responda el servidor.',
      },
      {
        titulo: '5. Cuándo usar cada herramienta',
        descripcion:
          'AsyncStorage guarda datos locales que deben sobrevivir al cierre (Tema 4). useContext comparte estado de interfaz en toda la app. TanStack Query gestiona datos que viven en un servidor: listas, detalle, perfil, resultados de búsqueda. Si dos pantallas usan la misma queryKey comparten la misma caché al instante, y al recuperar conexión o volver a la app se pueden refrescar automáticamente.',
      },
    ],
    codigoDestacado: `// app/_layout.js (se crea UNA vez, fuera del componente)
const clienteConsultas = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,                    // reintenta 1 vez si falla la red
      staleTime: 60 * 1000,        // 1 minuto con datos "frescos"
      refetchOnWindowFocus: false, // no recarga al volver a la pestaña (web)
    },
  },
});

<QueryClientProvider client={clienteConsultas}>
  <Stack>...</Stack>
</QueryClientProvider>

// Cualquier pantalla: leer datos
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

const { data, isPending, isError, refetch } = useQuery({
  queryKey: ['temario'],
  queryFn: () => fetch('/api/temario').then((r) => r.json()),
});

if (isPending) return <ActivityIndicator />;
if (isError) return <Button title="Reintentar" onPress={refetch} />;
return <FlatList data={data} renderItem={({ item }) => <Text>{item.titulo}</Text>} />;

// Crear o modificar datos y refrescar la caché
const queryClient = useQueryClient();
const crearTema = useMutation({
  mutationFn: (nuevoTema) =>
    fetch('/api/temario', {
      method: 'POST',
      body: JSON.stringify(nuevoTema),
    }),
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ['temario'] }),
});`,
  },
  {
    id: 'tema6',
    numero: 6,
    ruta: '/tema6',
    rutaSample: '/tema6/sample',
    titulo: 'Tema 6: Área Segura, Teclado y Ciclo de Vida',
    subtitulo: 'SafeAreaView, useSafeAreaInsets, KeyboardAvoidingView, Platform y AppState',
    resumen:
      'El hardware del móvil impone tres condiciones que no existen en el navegador: la pantalla tiene muescas y barra de gestos (área segura), el teclado virtual tapa la mitad inferior al escribir y la app se congela en segundo plano cuando el usuario cambia de aplicación. SafeAreaView, KeyboardAvoidingView y AppState resuelven cada una de ellas.',
    conceptosClave: [
      {
        titulo: '1. SafeAreaView (área segura)',
        descripcion:
          'Evita que el contenido quede detrás del notch, la Dynamic Island o la barra de gestos inferior. Se importa de "react-native-safe-area-context" (no del módulo react-native, cuya versión está obsoleta), se envuelve la pantalla y se elige qué bordes proteger con edges={["top", "bottom"]}. En app/_layout.js se coloca una sola vez <SafeAreaProvider> para que todos los componentes e hooks tengan los datos del dispositivo.',
      },
      {
        titulo: '2. useSafeAreaInsets: los márgenes en números',
        descripcion:
          'El hook useSafeAreaInsets() devuelve { top, bottom, left, right } en píxeles independientes de densidad. Úsalo cuando necesites los valores numéricos para ajustar un diseño propio (una cabecera personalizada, un botón flotante, un modal) en lugar de aplicar relleno automático. En el laboratorio se muestran los cuatro valores reales del dispositivo donde estés viendo la app.',
      },
      {
        titulo: '3. KeyboardAvoidingView y Platform',
        descripcion:
          'Cuando el usuario toca un TextInput, el teclado virtual sube y tapa los campos inferiores. KeyboardAvoidingView reduce o desplaza el contenido mientras el teclado está visible. En Expo las apps Android son edge-to-edge, así que lo recomendado es behavior="padding" en ambas plataformas y pasar como keyboardVerticalOffset la altura de la cabecera (useHeaderHeight() de expo-router/react-navigation o HeaderHeightContext). Platform.OS ("ios", "android", "web") y Platform.select permiten adaptar comportamientos concretos; Keyboard.dismiss() cierra el teclado y keyboardShouldPersistTaps="handled" permite pulsar botones sin cerrarlo antes.',
      },
      {
        titulo: '4. Ciclo de vida con AppState',
        descripcion:
          'Las apps móviles no se cierran al cambiar de aplicación: quedan congeladas en segundo plano. AppState.currentState devuelve el estado actual ("active", "background" o "inactive") y AppState.addEventListener("change", callback) avisa de cada transición. Sirve para guardar borradores, pausar audio o refrescar datos al volver (por ejemplo con refetch o invalidateQueries). El listener devuelve una suscripción y hay que limpiarla con suscripcion.remove() en el return del useEffect para evitar fugas de memoria.',
      },
    ],
    codigoDestacado: `// app/_layout.js: proveedor de área segura
import { SafeAreaProvider } from 'react-native-safe-area-context';
<SafeAreaProvider><App /></SafeAreaProvider>

// Pantalla: proteger bordes automáticamente
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

<SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
  <Text>Contenido seguro</Text>
</SafeAreaView>

// O leer los márgenes exactos
const insets = useSafeAreaInsets(); // { top, right, bottom, left }

// Evitar que el teclado tape el formulario
import { KeyboardAvoidingView, TextInput } from 'react-native';
import { useHeaderHeight } from 'expo-router/react-navigation';

const alturaCabecera = useHeaderHeight();

<KeyboardAvoidingView
  style={{ flex: 1 }}
  behavior="padding"
  keyboardVerticalOffset={alturaCabecera}
>
  <TextInput placeholder="Escribe tus apuntes..." />
</KeyboardAvoidingView>

// Ciclo de vida en segundo plano
import { useEffect } from 'react';
import { AppState } from 'react-native';

useEffect(() => {
  const suscripcion = AppState.addEventListener('change', (estado) => {
    if (estado === 'active') {
      console.log('El alumno volvió a la app');
    }
  });
  return () => suscripcion.remove();
}, []);`,
  },
  {
    id: 'tema7',
    numero: 7,
    ruta: '/tema7',
    rutaSample: '/tema7/sample',
    titulo: 'Tema 7: Compilar la App y Obtener el APK (build local)',
    subtitulo: 'De Expo Go a un APK instalable en tu móvil; publicar en tiendas queda como OPTIONAL',
    resumen:
      'Expo Go sirve para desarrollar, pero no es tu app final: es un contenedor genérico y no genera un instalador propio. En este tema compilamos la app en local para obtener un APK y pasarlo al móvil Android e instalarlo sin depender de ninguna tienda. Con Android Studio y el SDK, configuramos app.json, generamos las carpetas nativas con prebuild, compilamos con Expo CLI o Gradle, copiamos el APK por USB o con adb y lo instalamos. La publicación en Google Play y App Store con EAS Build, Submit y Update se explica como parte OPTIONAL.',
    conceptosClave: [
      {
        titulo: '1. Por qué compilar: Expo Go no es tu app final',
        descripcion:
          'Expo Go es una app genérica de Expo con un conjunto fijo de módulos nativos: se descarga de la tienda y ejecuta el JavaScript de tu proyecto escaneando un QR. Para tener tu propia app con tu icono, nombre, identificador y cualquier librería nativa que añadas, hay que compilar un binario. En Android, compilar en local produce un archivo .apk que puedes copiar al teléfono e instalar directamente, sin cuenta de Google Play ni tienda. En iOS no se pueden instalar APK: un build local exige un Mac con Xcode y, para llevarlo a un iPhone, TestFlight o App Store (parte OPTIONAL).',
      },
      {
        titulo: '2. Preparar el entorno local: Android Studio, SDK y JDK',
        descripcion:
          'Para compilar Android en tu ordenador instala Android Studio y, en su asistente, deja marcados Android SDK, Android SDK Platform-Tools y Build-Tools (Android Emulator solo si quieres probar sin teléfono). Android Studio incluye un JDK: si compilas desde la terminal, comprueba que JAVA_HOME apunta a él. Verifica la instalación con "adb version" y "npx expo-doctor". Para instalar directamente por USB en un móvil, activa en el teléfono las Opciones de desarrollador y la Depuración USB; para copiar el archivo y abrirlo desde el gestor de archivos no necesitas depuración.',
      },
      {
        titulo: '3. Configurar app.json y generar las carpetas nativas',
        descripcion:
          'Antes de compilar revisa app.json: name, slug, version (por ejemplo 1.0.0), icon, splash/adaptiveIcon y, sobre todo, un android.package único (por ejemplo com.tuempresa.temariorn) que identifica la app en el móvil. El comando "npx expo prebuild --platform android" genera la carpeta android/ con el proyecto nativo de Gradle a partir de la configuración de Expo (Continuous Native Generation). Esa carpeta no se edita a mano y suele quedar fuera de Git; si cambias app.json o añades un módulo nativo, vuelve a generarla con "npx expo prebuild --platform android --clean". "npx expo run:android" también ejecuta prebuild automáticamente si android/ no existe.',
      },
      {
        titulo: '4. Compilar el APK en local con Expo CLI o Gradle',
        descripcion:
          'Hay dos caminos principales. "npx expo run:android --device" (o sin --device para un emulador) genera android/, compila la variante debug, la instala en el dispositivo conectado y arranca Metro; el APK queda en android/app/build/outputs/apk/debug/app-debug.apk, pero esa variante necesita Metro para cargar el JavaScript y está pensada para desarrollar. Para un APK autónomo que funcione sin ordenador, compila en release: entra en android/ y ejecuta "./gradlew assembleRelease" (en macOS/Linux) o "gradlew.bat assembleRelease" (en Windows). El archivo queda en android/app/build/outputs/apk/release/app-release.apk, ya incluye el bundle de JavaScript y puede instalarse en cualquier móvil Android. También puedes usar EAS Build en local ("eas build --platform android --profile preview --local" con un perfil android.buildType: "apk"); requiere eas-cli y el SDK/NDK, y está soportado oficialmente en Linux y macOS (en Windows, mediante WSL).',
      },
      {
        titulo: '5. Pasar el APK al móvil e instalarlo',
        descripcion:
          'Conecta el móvil por USB en modo transferencia de archivos, copia app-release.apk a la carpeta Descargas y ábrelo desde el gestor de archivos del teléfono. Android pedirá permitir "Instalar apps desconocidas" para esa app; acepta e instala. Si Play Protect avisa de que la app no es reconocida, elige "Instalar de todas formas". Si prefieres la terminal y tienes la Depuración USB activada, ejecuta "adb install -r android/app/build/outputs/apk/release/app-release.apk" con el móvil conectado. Para actualizar una instalación anterior con el mismo paquete basta reinstalar; si cambias de firma, desinstala primero. Una vez instalada, la app se abre desde el cajón de aplicaciones como cualquier otra y no necesita Expo Go ni el ordenador.',
      },
      {
        titulo: 'OPTIONAL. Publicar en tiendas y actualizaciones OTA con EAS',
        descripcion:
          'Publicar en las tiendas es opcional y no es necesario para probar tu APK en tus dispositivos. Si quieres distribuir la app al público, EAS Build compila en la nube de Expo (sin necesitar Mac para iOS) usando perfiles de eas.json: development genera un Development Client, preview un instalador interno APK/QR y production el paquete firmado para tiendas (.aab en Android e .ipa en iOS). Con "eas login" y "eas build --platform android --profile production" (o --platform all) EAS gestiona las credenciales de firma; "eas submit --platform android --profile production" sube el .aab a Google Play Console y en iOS el .ipa a App Store Connect (requieren cuenta de Google Play y de Apple Developer). EAS Update ("eas update --branch production --message "..."") publica cambios de JavaScript y assets por OTA sin reinstalar mientras no cambies código nativo.',
      },
    ],
    codigoDestacado: `// app.json (datos para compilar e instalar)
{
  "expo": {
    "name": "Temario React Native",
    "slug": "MiApp",
    "version": "1.0.0",
    "icon": "./assets/icon.png",
    "android": {
      "package": "com.tuempresa.temariorn"
    }
  }
}

# 1) Generar las carpetas nativas (CNG: android/ no se edita a mano)
npx expo prebuild --platform android

# 2A) Opción rápida para desarrollar: compila debug, instala por USB y abre Metro
npx expo run:android --device
#    APK debug: android/app/build/outputs/apk/debug/app-debug.apk

# 2B) APK autónomo (release): incluye el JavaScript y funciona sin ordenador
cd android
# En macOS/Linux:
./gradlew assembleRelease
# En Windows:
gradlew.bat assembleRelease
cd ..
#    APK final: android/app/build/outputs/apk/release/app-release.apk

# 3) Copiar el APK al móvil (USB en modo transferencia de archivos) y abrirlo
#    desde el gestor de archivos, o instalar directamente con adb y depuración USB:
adb devices
adb install -r android/app/build/outputs/apk/release/app-release.apk

# ─── OPTIONAL: publicar en tiendas con EAS ───────────────────────────────
# Instalar EAS CLI, iniciar sesión y configurar los perfiles de eas.json
npm install -g eas-cli
eas login
eas build:configure

# Compilar en la nube (production = .aab/.ipa, preview = APK interno)
eas build --platform android --profile production
eas build --platform all --profile production

# Enviar a Google Play / App Store Connect y publicar cambios JS por OTA
eas submit --platform android --profile production
eas update --branch production --message "Corrección de apuntes"`,
  },
  {
    id: 'tema8',
    numero: 8,
    ruta: '/tema8',
    rutaSample: '/tema8/sample',
    titulo: 'Tema 8: Despliegue en GitHub Pages',
    subtitulo: 'Ruta base, GitHub Pages con Actions y pipeline de despliegue',
    resumen:
      'Publicar la app en internet no obliga a pasar por las tiendas: Expo genera la versión web estática, GitHub Pages la sirve gratis en https://usuario.github.io/<repo>/ y una pipeline de GitHub Actions la compila y publica en cada push a master. Solo hay que configurar la ruta base en app.json, activar Pages con origen "GitHub Actions" y añadir el workflow del proyecto; no hace falta compilar ni crear la carpeta dist en tu ordenador.',
    conceptosClave: [
      {
        titulo: '1. Configurar app.json: salida web estática y ruta base (baseUrl)',
        descripcion:
          'En app.json deja web.output: "static" y web.bundler: "metro" para que Expo genere un HTML por cada ruta. GitHub Pages publica los repositorios de proyecto en https://usuario.github.io/<repo>/, no en la raíz, así que declara experiments.baseUrl con el nombre de tu repositorio (en este proyecto "/react-native"): Expo prefijará los assets y las rutas con esa subcarpeta. Si renombras el repositorio, actualiza baseUrl o el sitio saldrá en blanco; si el repositorio es usuario.github.io o usas un dominio propio, déjalo vacío.',
      },
      {
        titulo: '2. Activar GitHub Pages con origen "GitHub Actions"',
        descripcion:
          'En el repositorio: Settings → Pages → Build and deployment → Source: "GitHub Actions". Esto autoriza al workflow a publicar con el GITHUB_TOKEN del propio repositorio (no hay que crear ramas gh-pages ni tokens manuales). Si se deja en "Deploy from a branch", el job deploy falla con "Get Pages site failed"; en organizaciones puede hacer falta permitirlo en la política de Actions.',
      },
      {
        titulo: '3. La pipeline de despliegue (como la de este proyecto)',
        descripcion:
          'El archivo .github/workflows/deploy-pages.yml se dispara en cada push a master y a mano con workflow_dispatch. Necesita permisos contents: read, pages: write e id-token: write, y concurrency: group: pages para no solapar despliegues. El job build descarga el código, configura Node 22, instala dependencias con npm ci, ejecuta npm run build:web:pages (compila la web con Expo y adapta las rutas en la máquina de GitHub), prepara Pages con actions/configure-pages y sube el resultado como artefacto con actions/upload-pages-artifact. El job deploy espera al build y publica ese artefacto con actions/deploy-pages en el entorno github-pages. Tú solo haces push: la pipeline se encarga de todo y no tienes que generar dist/ en local.',
      },
      {
        titulo: '4. Comprobar el resultado y fallos típicos',
        descripcion:
          'Cada push a master relanza la pipeline: se sigue en la pestaña Actions y la URL final aparece en el job deploy y en Settings → Pages. Si la página sale en blanco, casi siempre es un baseUrl incorrecto; si el deploy se cae con "Get Pages site failed", falta activar Pages con origen GitHub Actions; si el workflow no aparece en Actions, revisa que .github/workflows/deploy-pages.yml esté en la rama master; y si falla el job build, abre su log (por ejemplo, un package-lock.json sin subir rompe npm ci).',
      },
    ],
    codigoDestacado: `// app.json
{
  "expo": {
    "web": { "output": "static", "bundler": "metro" },
    "experiments": { "baseUrl": "/react-native" }
  }
}

# .github/workflows/deploy-pages.yml
name: Deploy a GitHub Pages

on:
  push:
    branches: [master]      # cada push a la rama principal
  workflow_dispatch:        # y también a mano

permissions:
  contents: read            # leer el repositorio
  pages: write              # publicar en Pages
  id-token: write           # identidad OIDC para deploy-pages

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run build:web:pages           # compila y adapta el sitio en el runner
      - uses: actions/configure-pages@v6
      - uses: actions/upload-pages-artifact@v5
        with: { path: dist, include-hidden-files: true }

  deploy:
    needs: build
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v5`,
  },
  {
    id: 'tema9',
    numero: 9,
    ruta: '/tema9',
    rutaSample: '/tema9/sample',
    titulo: 'Tema 9: Componentes Extra y Animaciones',
    subtitulo: 'Button, Switch, Modal, RefreshControl... y animaciones con Reanimated + Gesture Handler',
    resumen:
      'Estos siete componentes cubren los huecos que quedaban frente a la web (botón prefabricado, interruptor, imagen de fondo, spinner, barra de estado, modal y deslizar para actualizar). Además, para que una app se sienta nativa, añadimos animaciones fluidas y gestos complejos con react-native-reanimated y react-native-gesture-handler, que se ejecutan en el hilo nativo a 60/120 FPS.',
    conceptosClave: [
      {
        titulo: '1. <Button>: el botón prefabricado',
        descripcion:
          'Es el botón nativo que ya viene estilizado: solo acepta title, onPress, color y disabled. Al no permitir estilos propios se recomienda <Pressable> para cualquier diseño personalizado; <Button> sirve para prototipos rápidos o para el botón de "Aceptar" de un Alert.',
      },
      {
        titulo: '2. <Switch>: interruptor booleano',
        descripcion:
          'Equivale al <input type="checkbox"> de la web, pero se dibuja como el interruptor de los ajustes del teléfono. Se controla con value (booleano) y onValueChange, y admite trackColor, thumbColor y disabled.',
      },
      {
        titulo: '3. <ImageBackground>: imagen de fondo',
        descripcion:
          'Es el equivalente a background-image de CSS: la imagen ocupa todo el contenedor y el contenido se escribe como hijos. La imagen necesita width/height (o style={{ flex: 1 }}) y un imageStyle si quieres redondear o cubrir bordes.',
      },
      {
        titulo: '4. <ActivityIndicator>: rueda de carga',
        descripcion:
          'El spinner nativo. Se muestra condicionalmente con un estado (por ejemplo mientras dura la petición) y acepta size ("small" o "large"), color y animating para pausarlo.',
      },
      {
        titulo: '5. <StatusBar>: barra del sistema',
        descripcion:
          'Controla la barra superior del teléfono (hora, batería, cobertura). Con barStyle="light-content" se ponen los iconos en blanco, backgroundColor solo funciona en Android y hidden la oculta. En Expo Router se declara una vez en app/_layout.js.',
      },
      {
        titulo: '6. <Modal>: ventana superpuesta',
        descripcion:
          'Es el diálogo de la app: se coloca encima de todo el contenido. Necesita la prop visible atada a un estado y onRequestClose para el botón físico "atrás" de Android. No se cierra solo: hay que añadir un botón que ponga visible en false.',
      },
      {
        titulo: '7. <RefreshControl>: deslizar para actualizar',
        descripcion:
          'Se pasa como prop refreshControl a un ScrollView o FlatList: al tirar hacia abajo se ejecuta onRefresh y refreshing debe volver a false al terminar. Es un gesto exclusivo de móvil; en web no existe (react-native-web no lo implementa), por eso allí se ofrece un botón equivalente.',
      },
      {
        titulo: '8. Animaciones con react-native-reanimated',
        descripcion:
          'No animes con useState: cada cambio provoca un re-render en el hilo de JavaScript y la animación pierde fotogramas. Reanimated ejecuta las animaciones en el hilo nativo/UI mediante worklets. Se instala con "npx expo install react-native-reanimated react-native-worklets" y el plugin de Babel lo configura automáticamente babel-preset-expo. Un valor compartido (useSharedValue) guarda el estado animado sin re-renderizar; useAnimatedStyle lo convierte en estilo de un <Animated.View>; withTiming y withSpring calculan la transición. Ejemplo: const escala = useSharedValue(1) y estilo = useAnimatedStyle(() => ({ transform: [{ scale: escala.value }] })); al pulsar: escala.value = withSpring(1.2).',
      },
      {
        titulo: '9. Gestos con react-native-gesture-handler',
        descripcion:
          'Gesture Handler reconoce gestos nativos (pan, tap, pinch, longPress, flings) y los ejecuta sin bloquear el hilo de JavaScript. Se instala con "npx expo install react-native-gesture-handler" y se envuelve la raíz de la app (app/_layout.js) con <GestureHandlerRootView style={{ flex: 1 }}>. Para gestos modernos se usa GestureDetector con Gesture.Pan(), Gesture.Tap(), etc.; sus callbacks onUpdate, onBegin y onEnd pueden escribir directamente en valores compartidos de Reanimated. Combinado con withSpring, un gesto de arrastrar una tarjeta vuelve a su sitio con física natural. También se pueden combinar gestos con Gesture.Race o Gesture.Simultaneous.',
      },
    ],
    comparativaWeb: [
      {
        web: '<button> prefabricado',
        nativo: '<Button>',
        regla: 'Solo title/onPress/color: para diseño propio usa <Pressable>.',
      },
      {
        web: '<input type="checkbox">',
        nativo: '<Switch>',
        regla: 'value + onValueChange; se ve como el interruptor del sistema.',
      },
      {
        web: 'background-image',
        nativo: '<ImageBackground>',
        regla: 'La imagen envuelve a sus hijos; necesita width/height o flex: 1.',
      },
      {
        web: '<div class="spinner">',
        nativo: '<ActivityIndicator>',
        regla: 'Spinner nativo; se muestra condicionalmente con un estado.',
      },
      {
        web: 'barra del navegador (no controlable)',
        nativo: '<StatusBar>',
        regla: 'barStyle y backgroundColor para hora, batería y cobertura.',
      },
      {
        web: '<dialog> / capa con position: fixed',
        nativo: '<Modal>',
        regla: 'visible + onRequestClose; se cierra con un botón propio.',
      },
      {
        web: 'recargar la página (F5)',
        nativo: '<RefreshControl>',
        regla: 'Gesto de tirar hacia abajo; solo móvil, no existe en web.',
      },
      {
        web: 'CSS transition / @keyframes',
        nativo: '<Animated.View> (Reanimated)',
        regla: 'useSharedValue + useAnimatedStyle + withTiming/withSpring en el hilo nativo.',
      },
      {
        web: 'pointer/touch events + librería de gestos',
        nativo: '<GestureDetector> (Gesture Handler)',
        regla: 'Gesture.Pan/Tap en el hilo nativo y combinables con Reanimated.',
      },
    ],
    codigoDestacado: `import { Button, Switch, ActivityIndicator, Modal } from 'react-native';

// Botón prefabricado (poco personalizable)
<Button title="Aceptar" onPress={aceptar} color="#2563eb" />

// Interruptor booleano
<Switch value={activado} onValueChange={setActivado} />

// Rueda de carga mientras dura la petición
{cargando && <ActivityIndicator size="large" color="#2563eb" />}

// Ventana modal con cierre manual
<Modal visible={abierto} animationType="slide" onRequestClose={cerrar}>
  <Text>Contenido del modal</Text>
  <Button title="Cerrar" onPress={cerrar} />
</Modal>

// Animación con Reanimated (hilo nativo)
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

const escala = useSharedValue(1);
const estiloAnimado = useAnimatedStyle(() => ({
  transform: [{ scale: escala.value }],
}));

<Animated.View style={[styles.caja, estiloAnimado]} />
// escala.value = withSpring(1.2);
// escala.value = withTiming(1);

// Gesto de arrastre con Gesture Handler + Reanimated
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

const desplazamientoX = useSharedValue(0);

const gestoPan = Gesture.Pan()
  .onUpdate((evento) => {
    desplazamientoX.value = evento.translationX;
  })
  .onEnd(() => {
    desplazamientoX.value = withSpring(0);
  });

const estiloArrastre = useAnimatedStyle(() => ({
  transform: [{ translateX: desplazamientoX.value }],
}));

<GestureDetector gesture={gestoPan}>
  <Animated.View style={[styles.tarjeta, estiloArrastre]}>
    <Text>Arrástrame</Text>
  </Animated.View>
</GestureDetector>`,
  },
];

/**
 * Busca y devuelve la información completa de un tema por su identificador.
 *
 * @param {string} id - Identificador único del tema (por ejemplo, `'tema2'`).
 * @returns {object | undefined} El objeto del tema encontrado o `undefined` si no existe.
 */
export function obtenerTemaPorId(id) {
  // Paso 1: Recorrer el arreglo TEMARIO buscando coincidencia exacta por id.
  return TEMARIO.find((tema) => tema.id === id);
}
