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
        titulo: '5. Listas eficientes: <ScrollView>, <FlatList> y <SectionList>',
        descripcion:
          'ScrollView renderiza todos sus hijos a la vez (ideal para formularios o pantallas cortas). FlatList solo crea los elementos visibles en pantalla para ahorrar memoria RAM en listas largas. SectionList es un FlatList con cabeceras: recibe secciones con formato [{ titulo, data: [...] }] y agrupa los elementos por categorías. El antiguo ListView está obsoleto y ya no se usa.',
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
</Pressable>

// SectionList: FlatList con cabeceras de sección
<SectionList
  sections={[
    { title: 'Teoría', data: ['Tema 1', 'Tema 2'] },
    { title: 'Prácticas', data: ['Sample 1', 'Sample 2'] },
  ]}
  keyExtractor={(item) => item}
  renderSectionHeader={({ section }) => <Text>{section.title}</Text>}
  renderItem={({ item }) => <Text>{item}</Text>}
/>`,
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
    subtitulo: 'AsyncStorage, useContext global, SafeAreaView y TanStack Query',
    resumen:
      'En móvil no existe window.localStorage ni el navegador protege los bordes físicos de la pantalla. Combinamos AsyncStorage para guardar datos de forma persistente, useContext para estado global, SafeAreaView para evitar muescas (notch) y TanStack Query para descargar datos de una API con caché, reintentos y estados de carga resueltos.',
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
      {
        titulo: '4. TanStack Query (React Query) para datos de API',
        descripcion:
          'En móvil se pierde cobertura constantemente, así que pedir datos a mano con useEffect y useState obliga a gestionar carga, errores, reintentos y caché. useQuery lo resuelve: recibe queryKey (nombre de la entrada en caché) y queryFn (la función que descarga) y devuelve data, isPending, isError y refetch. Se configura una vez con <QueryClientProvider client={...}> en app/_layout.js. Para crear o modificar datos (POST, PUT, DELETE) se usa useMutation e invalidateQueries para refrescar la caché.',
      },
    ],
    codigoDestacado: `// Leer y guardar en AsyncStorage
const valor = await AsyncStorage.getItem('tema1_completado');
await AsyncStorage.setItem('tema1_completado', 'true');

// Proteger bordes físicos
<SafeAreaView style={{ flex: 1 }}>
  <Text>Contenido seguro</Text>
</SafeAreaView>

// Descargar datos con TanStack Query (el proveedor ya está en _layout.js)
const { data, isPending, isError, refetch } = useQuery({
  queryKey: ['temario'],
  queryFn: () => fetch('/api/temario').then((r) => r.json()),
  staleTime: 60 * 1000, // durante 1 minuto no vuelve a pedir
});

if (isPending) return <ActivityIndicator />;
if (isError) return <Button title="Reintentar" onPress={refetch} />;
return <FlatList data={data} renderItem={({ item }) => <Text>{item.titulo}</Text>} />;`,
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
  {
    id: 'tema6',
    numero: 6,
    ruta: '/tema6',
    rutaSample: '/tema6/sample',
    titulo: 'Tema 6: Componentes Extra',
    subtitulo: 'Button, Switch, ImageBackground, ActivityIndicator, StatusBar, Modal y RefreshControl',
    resumen:
      'Estos siete componentes cubren los huecos que quedaban frente a la web: el botón prefabricado, el interruptor booleano, la imagen de fondo, el indicador de carga, la barra de estado del sistema, las ventanas modales y el gesto de deslizar para actualizar.',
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
</Modal>`,
  },
  {
    id: 'tema7',
    numero: 7,
    ruta: '/tema7',
    rutaSample: '/tema7/sample',
    titulo: 'Tema 7: Despliegue en GitHub Pages',
    subtitulo: 'Export web estático, ruta base y pipeline de GitHub Actions',
    resumen:
      'Publicar la app en internet no obliga a pasar por las tiendas: Expo exporta la versión web a HTML estático y GitHub Pages la sirve gratis en https://usuario.github.io/repo/. Lo importante son tres piezas: exportar con rutas estáticas, declarar la ruta base correcta y automatizar el despliegue con un workflow de GitHub Actions.',
    conceptosClave: [
      {
        titulo: '1. Exportar la versión web con Expo',
        descripcion:
          'web.output: "static" en app.json hace que "npx expo export --platform web" genere un HTML por cada ruta del proyecto dentro de dist/ (index.html, tema1/index.html...). Con "single" solo habría un index.html y con "server" harían falta un servidor y Node, algo que GitHub Pages no ofrece: Pages solo sirve archivos estáticos.',
      },
      {
        titulo: '2. La ruta base (baseUrl) apunta a la subcarpeta del repositorio',
        descripcion:
          'GitHub Pages publica los repositorios de proyecto en https://usuario.github.io/<repo>/, no en la raíz. Con experiments.baseUrl: "/react-native" Expo prefija todas las URLs de assets y rutas con esa subcarpeta. Si el repositorio se llamase usuario.github.io, o si usas un dominio propio, este valor debe quedar vacío.',
      },
      {
        titulo: '3. Adaptar dist/ a lo que GitHub Pages espera',
        descripcion:
          'Expo exporta rutas planas como tema1/sample.html, pero GitHub Pages solo resuelve /tema1/sample si existe tema1/sample/index.html. El script scripts/preparar-github-pages.mjs duplica cada página en su carpeta, copia +not-found.html a 404.html y crea .nojekyll para que Jekyll no ignore la carpeta _expo (las carpetas que empiezan por guion bajo se descartan por defecto).',
      },
      {
        titulo: '4. Activar Pages con origen "GitHub Actions" en el repositorio',
        descripcion:
          'En el repositorio: Settings → Pages → Build and deployment → Source: "GitHub Actions". Esto es lo que autoriza al workflow a publicar con el GITHUB_TOKEN del repositorio. Si se deja en "Deploy from a branch", el job deploy-pages falla; y si el repositorio es de una organización, puede hacer falta permitirlo en la política de Actions.',
      },
      {
        titulo: '5. La pipeline: dos jobs y tres permisos',
        descripcion:
          'El workflow .github/workflows/deploy-pages.yml se dispara en cada push a master y a mano con workflow_dispatch. Necesita permissions: pages: write (publicar), id-token: write (identidad OIDC que usa deploy-pages) y contents: read (leer el código). El job build exporta y sube el artefacto; el job deploy lo publica usando las acciones oficiales actions/upload-pages-artifact y actions/deploy-pages.',
      },
      {
        titulo: '6. Comprobar el resultado y los fallos típicos',
        descripcion:
          'Cada push a master relanza la pipeline: se sigue en la pestaña Actions y la URL final aparece en el job deploy. Si la página sale en blanco, casi siempre es un baseUrl incorrecto; si solo fallan los enlaces directos o al recargar, faltan los archivos <ruta>/index.html del paso 3; y si el deploy se cae con "Get Pages site failed", falta activar Pages con origen GitHub Actions.',
      },
    ],
    codigoDestacado: `name: Deploy a GitHub Pages

on:
  push:
    branches: [master]      # cada push a la rama principal
  workflow_dispatch:        # y también a mano

permissions:
  contents: read            # leer el repositorio
  pages: write              # publicar en Pages
  id-token: write           # identidad OIDC para deploy-pages

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run build:web:pages           # expo export + retoques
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
