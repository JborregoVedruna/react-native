# 📱 Guía Práctica y Apuntes de React Native (Para Devs de React Web)

Si ya dominas React básico (`useState`, `useEffect`, `useContext`, props y componentes), **ya tienes el 70% del camino hecho**. En React Native la lógica es exactamente la misma; lo único que cambia es **dónde y cómo se renderiza la interfaz** (pasas del DOM del navegador a vistas nativas reales de iOS y Android) y el acceso al hardware del teléfono.

Para aprender todos los conceptos, usaremos como proyecto hilo conductor una **App Móvil del Temario de la asignatura React Native**.

---

## 🏗️ Arquitectura de nuestro Proyecto Ejemplo

A lo largo de estos apuntes construiremos una aplicación con navegación basada en archivos (**Expo Router**) y 10 temas (del 0 al 9). Cada tema tiene una pantalla de teoría y un laboratorio interactivo:

* **`/` (`app/index.js`):** Pantalla de bienvenida e índice interactivo de temas.
* **`/temaN` (`app/temaN/index.js`):** Explicación teórica del Tema N.
* **`/temaN/sample` (`app/temaN/sample.js`):** Pantalla interactiva ejecutando en vivo el código de ejemplo del Tema N.
* **`app/_layout.js`:** Stack de navegación y proveedores globales (`GestureHandlerRootView`, `QueryClientProvider`, `SafeAreaProvider` y `ProgresoProvider`).
* **`src/data/temario.js`:** Fuente de la teoría de los 10 temas (`TEMARIO` y `obtenerTemaPorId`).
* **`src/context/ProgresoContext.js`:** Progreso del curso y modo claro/oscuro persistidos con `AsyncStorage`.
* **`src/components/`:** Componentes reutilizables (`PantallaEjemplo`, `TemaTeoriaLayout`, `CajaCodigo`, `BotonAccion`).

| Tema | Ruta teoría | Laboratorio | Contenido principal |
| :--- | :--- | :--- | :--- |
| Tema 0 | `/tema0` | `/tema0/sample` | Crear el proyecto e instalar dependencias clave |
| Tema 1 | `/tema1` | `/tema1/sample` | Navegación con Expo Router |
| Tema 2 | `/tema2` | `/tema2/sample` | Componentes nativos (Web vs. Nativo) |
| Tema 3 | `/tema3` | `/tema3/sample` | Estilos, Flexbox y NativeWind |
| Tema 4 | `/tema4` | `/tema4/sample` | Persistencia local (`AsyncStorage`, `SecureStore` y `useContext`) |
| Tema 5 | `/tema5` | `/tema5/sample` | TanStack Query (React Query) |
| Tema 6 | `/tema6` | `/tema6/sample` | Área segura, teclado y ciclo de vida (`AppState`) |
| Tema 7 | `/tema7` | `/tema7/sample` | Compilación local: APK para el móvil (publicación OPTIONAL) |
| Tema 8 | `/tema8` | `/tema8/sample` | Despliegue en GitHub Pages |
| Tema 9 | `/tema9` | `/tema9/sample` | Componentes extra, Reanimated y Gesture Handler |

---

## Tema 0: Crear el Proyecto e Instalar Dependencias

Antes de escribir componentes hay que montar el entorno. Con Node.js LTS instalamos la CLI de Expo mediante `npx`, creamos el proyecto con `create-expo-app`, añadimos las librerías clave con `npx expo install` (nunca `npm install` a ciegas) y lo abrimos en el móvil con Expo Go escaneando un código QR. No hace falta configurar Android Studio ni Xcode para empezar.

### 1. Requisitos previos
* **Node.js LTS:** incluye `npm` y `npx`. Comprueba con `node -v` y `npm -v`.
* **Expo Go:** descárgala en tu teléfono desde App Store o Google Play.
* **Editor:** VS Code con las extensiones **React Native Tools** y **Expo Tools** (Expo Go es la app del móvil, no una extensión de VS Code).
* **Emuladores:** solo si quieres probar sin teléfono físico (el emulador de Android es opcional y se explica al final de este tema).

### 2. Crear el proyecto y elegir plantilla
`npx` descarga y ejecuta la herramienta oficial sin instalarla globalmente:

```bash
npx create-expo-app@latest TemarioReactNative
cd TemarioReactNative

# Ejemplo con la plantilla en blanco:
# npx create-expo-app@latest MiApp --template blank
```

Sin opciones se usa la plantilla **`default`**, que incluye Expo SDK, React Native, **Expo Router**, TypeScript y una pantalla de ejemplo lista para arrancar. El archivo `package.json` tiene `main: "expo-router/entry"`, que arranca Expo Router.

Puedes elegir otra plantilla con `--template`:

| Plantilla | Qué crea |
| :--- | :--- |
| `default` | La plantilla por defecto: Expo Router configurado y TypeScript. Recomendada para este temario. |
| `blank` | Proyecto mínimo en JavaScript con `App.js` y sin navegación. Ideal para partir de cero o practicar los fundamentos. |
| `blank-typescript` | Igual que `blank` pero con TypeScript. |
| `tabs` | Proyecto con pestañas ya configuradas usando Expo Router. |
| `bare-minimum` | Proyecto mínimo que además genera las carpetas nativas `android/` e `ios/`. |

### 3. Instalar librerías con `npx expo install`

> **⚠️ Regla de oro al instalar paquetes:** En React Native usa siempre **`npx expo install <paquete>`** en lugar de `npm install <paquete>`. Expo consulta tu versión exacta de SDK y elige la versión compatible de la librería; con `npm install` podrías romper la compilación nativa. Puedes instalar varias a la vez separándolas por espacios.

```bash
# Navegación y sistema
npx expo install expo-router react-native-safe-area-context react-native-screens \
  expo-linking expo-constants expo-status-bar

# Almacenamiento local y seguro
npx expo install @react-native-async-storage/async-storage expo-secure-store

# Datos de API
npx expo install @tanstack/react-query

# Animaciones y gestos
npx expo install react-native-reanimated react-native-worklets react-native-gesture-handler
```

### 4. Arrancar el servidor: `npx expo start` y Expo Go

```bash
npx expo start
```

Aparece un código QR. En Android lo escaneas desde la app **Expo Go**; en iPhone, con la cámara del sistema. El móvil descarga el bundle por la red local y se activa *Fast Refresh*: cada cambio en el código se refleja al instante. Teclas de la terminal:

* `a`: abrir en Android.
* `i`: abrir en iOS (solo macOS).
* `w`: abrir la versión web en el navegador.
* `r`: recargar la app.

### 5. Estructura del proyecto: `app/` y `src/`

```text
TemarioReactNative/
├── app/                  # Solo pantallas: cada archivo es una ruta
│   └── index.js          # Ruta "/" (pantalla inicial)
├── src/                  # La añadimos nosotros: código que no es una ruta
│   ├── components/       # Componentes reutilizables (botones, tarjetas...)
│   ├── context/          # Estado global con Context
│   └── data/             # Datos estáticos (el temario)
├── assets/               # Icono, splash e imágenes
├── app.json              # Nombre, icono, orientación, web...
├── package.json          # Scripts y dependencias
└── node_modules/         # Librerías instaladas
```

`app/` solo contiene pantallas: cada archivo se convierte en una ruta (`app/index.js` es la raíz). Todo lo que **no** es una pantalla —componentes reutilizables, hooks, contextos, datos y utilidades— va en `src/`, fuera de `app/`, para que Expo Router no lo trate como una URL. `create-expo-app` no genera `src/`: la creamos nosotros para organizar el código.

`assets/` guarda iconos e imágenes, `app.json` concentra la configuración de la app (nombre, slug, icono, orientación, web...), `package.json` lista scripts y dependencias y `node_modules/` contiene las librerías instaladas. Las carpetas `ios/` y `android/` no existen hasta que generas un build nativo (compilación continua); nunca se crean ni editan a mano.

> Cómo se enlazan las rutas y qué papel juega `app/_layout.js` se explica en el **Tema 1**.

### 6. Dependencias clave del temario

| Grupo | Paquetes | Se explica en |
| :--- | :--- | :--- |
| Navegación y área segura | `expo-router`, `react-native-screens`, `react-native-safe-area-context`, `expo-linking`, `expo-constants`, `expo-status-bar` | Temas 1 y 6 |
| Almacenamiento local | `@react-native-async-storage/async-storage` | Tema 4 |
| Almacenamiento seguro | `expo-secure-store` | Tema 4 |
| Datos de API | `@tanstack/react-query` | Tema 5 |
| Animaciones y gestos | `react-native-reanimated`, `react-native-worklets`, `react-native-gesture-handler` | Tema 9 |
| Estilos con Tailwind (opcional) | `nativewind`, `tailwindcss` | Tema 3 |
| Web | `react-dom`, `react-native-web`, `@expo/metro-runtime` | Tema 8 |

### OPTIONAL: Emulador de Android con Android Studio (AVD)

Si no tienes un teléfono Android a mano, puedes probar la app en un emulador:

1. Descarga e instala Android Studio desde [developer.android.com/studio](https://developer.android.com/studio) y, en su asistente, deja marcados **Android SDK**, **Android Emulator** y **Android SDK Command-line Tools**.
2. Comprueba que la virtualización está activada en la BIOS/UEFI (WHPX en Windows, Hypervisor.framework en macOS, KVM en Linux).
3. Abre **More Actions → Virtual Device Manager → Create device**, elige un perfil de teléfono (por ejemplo Pixel) y una imagen del sistema Android (API reciente); termina el asistente y arranca el emulador con el botón de play.
4. Con el emulador encendido, ejecuta `npx expo start` y pulsa `a`: Expo instala Expo Go automáticamente en el emulador y abre la app.

Si tienes teléfono físico, este paso es completamente opcional.

> **Laboratorio:** en `/tema0/sample` tienes un checklist interactivo con los 5 pasos iniciales (más un paso OPTIONAL para el emulador Android), un explorador de dependencias y la estructura de carpetas del proyecto.

---

## Tema 1: Navegación con Expo Router

En móvil las pantallas se apilan una encima de otra (**Stack**), se alternan con pestañas (**Tabs**) o se abren desde un menú lateral (**Drawer**). **Expo Router** funciona igual que Next.js: la estructura de archivos dentro de `app/` define automáticamente todas tus URLs.

### 1. Enrutamiento basado en archivos (`app/`)

```text
app/
 ├── _layout.js          <-- Envoltorio de rutas: declara el Stack (cabecera y botón "Atrás")
 ├── index.js            <-- Ruta: "/" (Bienvenida + Índice de temas)
 └── tema1/
      ├── index.js       <-- Ruta: "/tema1" (Teoría del Tema 1)
      ├── sample.js      <-- Ruta: "/tema1/sample" (Laboratorio del Tema 1)
      └── detalle.js     <-- Ruta: "/tema1/detalle" (Pantalla con parámetros)
```

Cada archivo dentro de `app/` es una URL: `app/index.js` corresponde a `/`, `app/tema1/index.js` a `/tema1` y `app/tema1/sample.js` a `/tema1/sample`. Los segmentos dinámicos van entre corchetes (`app/alumno/[id].js` responde a `/alumno/123`) y no hay que registrar rutas a mano: crear el archivo es crear la ruta.

### 2. Configuración global en `_layout.js`

`app/_layout.js` **no es una pantalla ni tiene URL propia**: es el envoltorio que se renderiza alrededor de todas las rutas. Dentro se declara `<Stack>`, el componente de Expo Router que **apila las pantallas como una barra de cartas**: dibuja la cabecera con el título y el botón «Atrás», anima la transición al entrar y salir y hace que todas las pantallas compartan ese marco sin repetir código. En nuestro proyecto también monta los proveedores globales (tema claro/oscuro, caché de TanStack Query, gestos y áreas seguras; ver Temas 4, 5, 6 y 9):

> ⚠️ Cuando la documentación de React Navigation habla de un *navigator* («navegador»), **no se refiere al navegador web** (Chrome, Safari), sino al componente que gestiona la navegación entre pantallas: el `Stack`, las `Tabs` o el `Drawer`.

```jsx
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ProgresoProvider, useProgreso } from '../src/context/ProgresoContext';

const clienteConsultas = new QueryClient();

function StackNavegacion() {
  const { colores } = useProgreso();
  return (
    <>
      <StatusBar style="light" backgroundColor={colores.headerFondo} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colores.headerFondo },
          headerTintColor: colores.headerTexto,
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: colores.fondo },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Asignatura React Native' }} />
        <Stack.Screen name="tema1/index" options={{ title: 'Tema 1: Expo Router' }} />
        <Stack.Screen name="tema1/sample" options={{ title: 'Ejemplo Práctico T1' }} />
        {/* ...tema0 a tema9... */}
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={clienteConsultas}>
        <SafeAreaProvider>
          <ProgresoProvider>
            <StackNavegacion />
          </ProgresoProvider>
        </SafeAreaProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
```

### 3. Stack, Tabs y Drawer: tres formas de navegar

Expo Router no tiene una única forma de navegar: montas un **layout** (un *navigator*) y ese layout decide cómo se presentan las pantallas. Los tres que trae la librería son:

| Layout | Aspecto en pantalla | Cuándo usarlo |
| :--- | :--- | :--- |
| **Stack** | Pila: una pantalla encima de otra, con cabecera, botón «Atrás» y animación al entrar y salir. | Flujo lista → detalle, formularios por pasos, cualquier pantalla que se «abre» sobre la anterior. **Es el que usa este curso.** |
| **Tabs** | Barra fija (normalmente abajo) con 2–5 secciones hermanas; cada pestaña conserva su propio historial. | Secciones de primer nivel que el usuario cambia todo el rato: Inicio, Progreso, Ajustes. |
| **Drawer** | Panel lateral que se desliza desde un borde; se abre con un gesto o con el botón de la cabecera. | Muchas secciones o apps con menú de hamburguesa; se usa menos en apps nuevas. |

```jsx
// app/(tabs)/_layout.js — los paréntesis agrupan sin añadir nada a la URL
import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#2563eb' }}>
      <Tabs.Screen name="index" options={{ title: 'Inicio' }} />
      <Tabs.Screen name="progreso" options={{ title: 'Progreso' }} />
      <Tabs.Screen name="ajustes" options={{ title: 'Ajustes' }} />
    </Tabs>
  );
}
```

```jsx
// app/_layout.js — Drawer en lugar de Stack
import { Drawer } from 'expo-router/drawer';

export default function RootLayout() {
  return (
    <Drawer>
      <Drawer.Screen name="index" options={{ title: 'Inicio' }} />
      <Drawer.Screen name="progreso" options={{ title: 'Progreso' }} />
    </Drawer>
  );
}
```

> `Drawer` se importa de `expo-router/drawer` (viene incluido en `expo-router` desde el SDK 56) y en Android/iOS necesita `react-native-reanimated`, `react-native-worklets` y `react-native-gesture-handler`.

Lo normal es **combinarlos**: un `Stack` en el `_layout.js` raíz que contiene una pantalla `(tabs)` (con `headerShown: false`) y, dentro de la carpeta `(tabs)`, otro `_layout.js` con las pestañas. En este proyecto usamos solo un `Stack` porque cada tema es una pantalla que se abre sobre la anterior y se cierra con «Atrás»; las pestañas y el drawer se explican aquí para que sepas cuándo te conviene cada uno.

### 4. Navegación imperativa y declarativa

Puedes navegar con `router.push('/ruta')` desde cualquier evento `onPress`, volver con `router.back()`, o usar el componente `<Link href="/ruta">`:

```jsx
import { router, Link } from 'expo-router';

// Navegación programática
router.push('/tema1/sample');
router.back();

// Navegación declarativa
<Link href="/tema1/detalle" asChild>
  <Pressable><Text>Ir al detalle</Text></Pressable>
</Link>
```

### 5. Parámetros de ruta (`useLocalSearchParams`)

Para leer los parámetros enviados a otra pantalla se usa `useLocalSearchParams()` (se demuestra en `/tema1/detalle`):

```jsx
import { useLocalSearchParams } from 'expo-router';

const { nombre, origen } = useLocalSearchParams();
```

> **Laboratorio:** en `/tema1/sample` se prueban las tres formas de navegar (`router.push` con parámetros, `<Link>` y `router.back()`) y el botón lleva a `/tema1/detalle`, que muestra los parámetros recibidos.

---

## Tema 2: Componentes Nativos (Traducción mental Web vs. Nativo)

En React Native **no existe HTML ni CSS**. Importas componentes de `'react-native'` que se compilan a vistas nativas reales (`UIView` en iOS y `android.view` en Android).

| Concepto Web (React) | Equivalente React Native | Regla / Diferencia clave |
| :--- | :--- | :--- |
| `<div>`, `<section>` | `<View>` | Contenedor universal. Ya tiene `display: flex` por defecto, pero no hace scroll automático si el contenido se desborda. |
| `<p>`, `<span>`, `<h1>` | `<Text>` | **Regla de oro:** Todo texto DEBE ir dentro de un `<Text>`. Si pones texto suelto en un `<View>`, la app lanza un error fatal. |
| `<img src="..." />` | `<Image source={...} />` | Para imágenes externas es obligatorio definir `width` y `height`. |
| `<input type="text" />` | `<TextInput>` | Usa `onChangeText` (entrega el string directo) en lugar de `onChange` (`e.target.value`). |
| `<button>`, `onClick` | `<Pressable>` | Usa `onPress` en lugar de `onClick`. Permite estilos dinámicos con `({ pressed }) => ...` para dar feedback visual. |
| `overflow: scroll` | `<ScrollView>` | Renderiza todos sus hijos a la vez; ideal para formularios o pantallas cortas. |
| `.map()` para listas | `<FlatList>` | Virtualiza: solo crea los elementos visibles en pantalla para ahorrar memoria RAM. |
| Listas agrupadas por `<h2>` | `<SectionList>` | Un `FlatList` con cabeceras de sección: `sections={[{ title, data }]}` y `renderSectionHeader`. El antiguo `ListView` está obsoleto. |

> **Punto 5 del Tema 2 (listas y mejores casos de uso):**
> * **`ScrollView`:** pinta todos sus hijos de golpe, así que úsalo solo con contenido corto o poco dinámico (formularios, una pantalla de ajustes, el detalle de un elemento).
> * **`FlatList`:** virtualiza y solo monta los elementos visibles; es la mejor opción para listas largas o dinámicas de elementos del mismo tipo (feeds, contactos, mensajes, resultados de búsqueda) con `keyExtractor` y `renderItem`.
> * **`SectionList`:** un `FlatList` con cabeceras de sección; úsalo cuando los elementos se agrupan por categorías (temario por temas, agenda por días, ajustes agrupados) con `sections={[{ titulo, data: [...] }]}` y `renderSectionHeader`.
> * **Regla práctica:** evita anidar una `FlatList` dentro de un `ScrollView` en la misma dirección. Los tres se ven en vivo en `/tema2/sample`.

### Ejemplo Práctico: Pantalla `/tema2/sample` (`app/tema2/sample.js`)

```jsx
import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';

export default function Tema2Sample() {
  const [nombreAlumno, setNombreAlumno] = useState('');
  const [asistenciaConfirmada, setAsistenciaConfirmada] = useState(false);

  return (
    <View style={styles.container}>
      {/* Todo texto va envuelto en <Text> */}
      <Text style={styles.titulo}>Laboratorio Tema 2</Text>

      <Text style={styles.saludo}>
        {asistenciaConfirmada
          ? `✅ ¡Bienvenido a clase, ${nombreAlumno || 'Estudiante'}!`
          : 'Escribe tu nombre para pasar lista:'}
      </Text>

      {/* onChangeText nos da el string directamente */}
      <TextInput
        style={styles.input}
        placeholder="Ej. Laura Martínez"
        value={nombreAlumno}
        onChangeText={(texto) => {
          setNombreAlumno(texto);
          setAsistenciaConfirmada(false);
        }}
      />

      {/* Pressable con feedback visual al presionar */}
      <Pressable
        style={({ pressed }) => [styles.boton, { opacity: pressed ? 0.7 : 1 }]}
        onPress={() => setAsistenciaConfirmada(true)}
      >
        <Text style={styles.textoBoton}>Confirmar Asistencia</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#fff' },
  titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  saludo: { fontSize: 16, marginBottom: 15, color: '#334155' },
  input: { borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 8, padding: 12, marginBottom: 15 },
  boton: { backgroundColor: '#2563eb', padding: 14, borderRadius: 8, alignItems: 'center' },
  textoBoton: { color: '#ffffff', fontWeight: 'bold', fontSize: 16 },
});
```

### Sintaxis de referencia de los componentes nativos

```jsx
import {
  View, Text, Image, TextInput, Pressable,
  ScrollView, FlatList, SectionList, StyleSheet,
} from 'react-native';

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
    value={nombreAlumno}
    onChangeText={(texto) => setNombreAlumno(texto)}
  />

  {/* Pressable: onPress y estilo según pressed */}
  <Pressable
    style={({ pressed }) => [styles.boton, { opacity: pressed ? 0.7 : 1 }]}
    onPress={() => confirmar()}
  >
    <Text style={styles.textoBoton}>Confirmar</Text>
  </Pressable>
</View>

// ScrollView: pinta todos los hijos a la vez (contenido corto o estático)
<ScrollView contentContainerStyle={{ padding: 16 }}>
  <Text>Formulario o detalle corto</Text>
</ScrollView>

// FlatList: virtualiza listas largas o dinámicas de elementos iguales
<FlatList
  data={temas}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => <Text>{item.titulo}</Text>}
/>

// SectionList: FlatList con cabeceras por categoría
<SectionList
  sections={[
    { title: 'Teoría', data: ['Tema 2', 'Tema 3'] },
    { title: 'Prácticas', data: ['Sample 1', 'Sample 2'] },
  ]}
  keyExtractor={(item) => item}
  renderSectionHeader={({ section }) => <Text>{section.title}</Text>}
  renderItem={({ item }) => <Text>{item}</Text>}
/>
```

También se muestra `<SectionList>` con secciones de teoría y prácticas, y `<Image>` con tamaños obligatorios.

---

## Tema 3: Estilos y Flexbox en Móvil (y NativeWind)

Los estilos se escriben como objetos de JavaScript mediante `StyleSheet.create()`. Aunque Flexbox funciona igual que en la web, hay tres diferencias fundamentales al diseñar pantallas móviles:

### Las 3 reglas de oro del diseño en React Native

1. **Flexbox por defecto en columna:** Todos los `<View>` tienen `display: 'flex'`, pero su dirección inicial es **`flexDirection: 'column'`** (vertical), al revés que en la web (`row`).
2. **Sin unidades de medida:** No existen `'px'`, `'rem'` o `'em'`. Todo son números puros (`fontSize: 16`, `padding: 20`) que representan píxeles independientes de densidad (dp/pt) para verse proporcionales en cualquier pantalla.
3. **Sin herencia de estilos en cascada:** Si aplicas `color: 'red'` o `fontSize: 20` a un `<View>`, los `<Text>` de su interior **no** heredarán ese estilo. Cada `<Text>` debe definir sus propios estilos tipográficos.

```jsx
const styles = StyleSheet.create({
  // Por defecto flexDirection es 'column'
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16, // Sin 'px' ni 'rem'
  },
});
```

> **Laboratorio:** en `/tema3/sample` puedes cambiar en caliente `flexDirection`, `justifyContent` y `alignItems` sobre tres cajas reales, comprobar que los estilos no se heredan y comparar StyleSheet con NativeWind.

### OPTIONAL: NativeWind: Tailwind CSS en React Native

Si vienes de Tailwind CSS, **NativeWind** traduce las clases de utilidad al prop `className` también en móvil:

```jsx
// El mismo diseño con NativeWind (clases de Tailwind)
<View className="flex-row justify-between items-center p-4">
  <Text className="text-base font-bold text-slate-900">Hola</Text>
</View>
```

**Instalación y configuración resumida:**

```bash
npx expo install nativewind tailwindcss
```

1. `tailwind.config.js` con `presets: [require('nativewind/preset')]` y `content` apuntando a `./app/**/*.{js,jsx}` y `./src/**/*.{js,jsx}`.
2. `global.css` con las directivas `@tailwind base; @tailwind components; @tailwind utilities;`.
3. `metro.config.js` con `withNativeWind(config, { input: './global.css' })`.
4. `babel.config.js` con el preset `nativewind/babel`.
5. `web.bundler: "metro"` en `app.json`.
6. Importar `./global.css` una sola vez en `app/_layout.js`.

NativeWind también requiere como peer dependencies `react-native-reanimated` y `react-native-safe-area-context`. Las clases se pueden combinar con el prop `style`, aunque conviene elegir un enfoque por componente. En este curso el proyecto usa `StyleSheet` para aprender la API nativa, pero NativeWind es muy útil si el equipo ya domina Tailwind.

---

## Tema 4: Persistencia Local (`AsyncStorage`, `SecureStore` y `useContext`)

En móvil no existe `window.localStorage`. Para guardar datos simples que sobrevivan al cierre de la app usamos **AsyncStorage**, un almacén clave-valor asíncrono del dispositivo. Para datos sensibles (tokens JWT, contraseñas, claves API) usamos **expo-secure-store**, que los cifra en el Keychain de iOS y el Keystore de Android. Lo combinamos con `useContext` y `useState` para compartir el progreso del curso y la preferencia de tema claro/oscuro entre todas las pantallas y persistir cada cambio.

### 1. AsyncStorage (el equivalente a `localStorage`)

* Funciona de forma asíncrona: `getItem`, `setItem` y `removeItem` devuelven Promesas (usa `async/await` o `.then()`).
* **Solo guarda strings:** para objetos o listas hay que convertir con `JSON.stringify` al guardar y `JSON.parse` al leer.
* Usa claves con prefijo propio (por ejemplo `@tema4_apunte_demo`) para no chocar con otras partes de la app.
* Envuelve las llamadas en `try/catch`.
* **No cifra los datos:** úsalo para progreso, preferencias y apuntes, nunca para credenciales.

```js
import AsyncStorage from '@react-native-async-storage/async-storage';

// Leer (devuelve Promise<string | null>)
const valor = await AsyncStorage.getItem('@tema4_apunte_demo');

// Guardar (siempre strings)
await AsyncStorage.setItem('@tema4_apunte_demo', 'Mi apunte');
await AsyncStorage.setItem('@progreso', JSON.stringify({ tema2: true }));

// Borrar
await AsyncStorage.removeItem('@tema4_apunte_demo');
```

### 2. Expo Secure Store (datos sensibles cifrados)

```bash
npx expo install expo-secure-store
```

`expo-secure-store` guarda pares clave-valor de forma asíncrona y cifrada. En **Android** usa el Keystore del sistema; en **iOS**, el Keychain. Está incluido en Expo Go y no está disponible en web.

```js
import * as SecureStore from 'expo-secure-store';

// Guardar un token (solo strings; para objetos usa JSON.stringify)
await SecureStore.setItemAsync('tema4_token_demo', 'eyJhbGciOiJIUzI1Ni...');

// Leer (Promise<string | null>)
const token = await SecureStore.getItemAsync('tema4_token_demo');

// Borrar
await SecureStore.deleteItemAsync('tema4_token_demo');

// Comprobar si está disponible (false en web)
const disponible = await SecureStore.isAvailableAsync();
```

* Las claves solo pueden contener letras, números, `.`, `-` y `_` (por ejemplo `tema4_token_demo`).
* Está pensado para **valores pequeños**: la documentación recomienda no superar unos 2 KB.
* En iOS el valor puede persistir al reinstalar la app con el mismo bundle ID; en Android se borra al desinstalar.
* Para exigir huella/Face ID al leer un secreto existe la opción `requireAuthentication`, pero necesita configuración nativa y un build propio.

### 3. Comparativa: AsyncStorage vs Expo Secure Store

| Criterio | AsyncStorage | Expo Secure Store |
| :--- | :--- | :--- |
| **Qué guarda** | Progreso, preferencias, apuntes, caché sencilla | Tokens de sesión, contraseñas, claves API y otros secretos |
| **Cifrado** | No | Sí: Keystore en Android y Keychain en iOS |
| **API** | `getItem`, `setItem`, `removeItem` | `getItemAsync`, `setItemAsync`, `deleteItemAsync` |
| **Tamaño** | Sin límite práctico para textos y JSON | Valores pequeños (unos 2 KB recomendados) |
| **Plataformas** | Android, iOS y web | Android, iOS y tvOS (no web) |
| **Cuándo usarlo** | El dato no es sensible si alguien accede al almacenamiento | El dato debe quedar cifrado en el dispositivo |

Regla práctica: si el dato no debe aparecer en texto plano si alguien accede al almacenamiento del dispositivo, va en **Secure Store**; el resto, en **AsyncStorage**. Ambos se usan con `async/await` y `try/catch`.

### 4. Estado global con `useContext`

No necesitas librerías complejas: `createContext` + un Provider en la raíz + un hook personalizado (`useProgreso`) permiten compartir el progreso de temas y el modo claro/oscuro con cualquier pantalla sin pasar props de pantalla en pantalla. El estado en memoria es inmediato y la persistencia se hace en paralelo al modificarlo.

### 5. Patrón: leer al montar y guardar al cambiar

Al montar el Provider, un `useEffect` lee las claves con `AsyncStorage.getItem` (a menudo con `Promise.all` para leer varias en paralelo) y una bandera `cargando` evita parpadeos. Cuando el usuario marca un tema o cambia el modo oscuro, primero se actualiza el estado de React y después se escribe en AsyncStorage con `setItem`. Reiniciar el progreso equivale a `removeItem`. Para una sesión, el mismo patrón se aplica con `SecureStore.getItemAsync` y `setItemAsync`.

```jsx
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
}
```

En el proyecto real este patrón está en `src/context/ProgresoContext.js`, que usa las claves `@temario_rn_progreso` y `@temario_rn_modo_oscuro`.

> **Laboratorio:** en `/tema4/sample` se guarda, lee y borra un apunte con AsyncStorage, se compara AsyncStorage con Secure Store y se guarda, lee y borra un token con Expo Secure Store (en web se muestra el aviso de que no está disponible). También se modifica el progreso global mediante `useProgreso()` (`useContext`).

---

## Tema 5: TanStack Query (React Query)

Pedir datos a una API con `useEffect` y `useState` obliga a gestionar a mano la carga, los errores, los reintentos, la caché y las peticiones duplicadas. En móvil la cobertura fluctúa, así que **TanStack Query (React Query)** centraliza ese trabajo en dos hooks: `useQuery` para leer datos y `useMutation` para crearlos, modificarlos o borrarlos. Lo que se guarda en la caché es **estado de servidor**, distinto del estado local que vive en AsyncStorage.

### 1. El problema de pedir datos a mano

Con `useEffect` + `useState` hay que crear tres estados (datos, cargando, error), controlar condiciones de carrera si se lanzan dos peticiones, decidir cuándo reintentar y acordarse de refrescar al volver a la pantalla. TanStack Query resuelve todo eso con una caché compartida por `queryKey`, reintentos automáticos y estados listos para la interfaz.

### 2. Instalación y `QueryClientProvider`

```bash
npx expo install @tanstack/react-query
```

El `QueryClient` se crea **una sola vez, fuera del componente** (si se creara dentro, la caché se reiniciaría en cada render) y se envuelve toda la navegación con `<QueryClientProvider>` en `app/_layout.js`:

```jsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const clienteConsultas = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,                    // reintenta 1 vez si falla la red
      staleTime: 60 * 1000,        // 1 minuto con datos "frescos"
      refetchOnWindowFocus: false, // no recarga al cambiar de pestaña (web)
    },
  },
});

<QueryClientProvider client={clienteConsultas}>
  <Stack>...</Stack>
</QueryClientProvider>
```

### 3. `useQuery`: leer datos de una API

`useQuery` recibe un objeto con `queryKey` (array que identifica la entrada en caché, por ejemplo `['temario']`) y `queryFn` (función que devuelve una Promesa, normalmente `fetch`). Devuelve `data`, `isPending` (primera carga sin datos), `isFetching` (descargando aunque ya haya caché), `isError`, `error`, `refetch` (forzar recarga) y `dataUpdatedAt`. `staleTime` indica cuánto tiempo los datos se consideran frescos antes de volver a pedirlos; `retry` controla los reintentos automáticos.

```jsx
import { useQuery } from '@tanstack/react-query';

const { data, isPending, isError, isFetching, refetch } = useQuery({
  queryKey: ['temario'],                 // nombre de la entrada en caché
  queryFn: () => fetch('/api/temario').then((r) => r.json()), // descarga
  staleTime: 60 * 1000,                  // 1 minuto sin volver a pedir
});

if (isPending) return <ActivityIndicator />;
if (isError) return <Button title="Reintentar" onPress={refetch} />;
return <FlatList data={data} renderItem={({ item }) => <Text>{item.titulo}</Text>} />;
```

### 4. `useMutation`: crear, modificar o borrar datos

Para operaciones `POST`, `PUT`, `PATCH` o `DELETE` se usa `useMutation({ mutationFn })`. Devuelve `mutate` (o `mutateAsync`), `isPending`, `isError` e `isSuccess`. Lo habitual es que al terminar con éxito se llame a `queryClient.invalidateQueries({ queryKey: ['temario'] })` para marcar la caché como obsoleta y que los `useQuery` activos se refresquen solos. La opción optimista (`onMutate`) permite actualizar la UI antes de que responda el servidor.

```jsx
import { useMutation, useQueryClient } from '@tanstack/react-query';

const queryClient = useQueryClient();

const crearTema = useMutation({
  mutationFn: (nuevoTema) =>
    fetch('/api/temario', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevoTema),
    }),
  onSuccess: () => queryClient.invalidateQueries({ queryKey: ['temario'] }),
});

// En un botón: crearTema.mutate({ titulo: 'Nuevo tema' })
```

### 5. Cuándo usar cada herramienta

* **AsyncStorage (Tema 4):** datos locales que deben sobrevivir al cierre (progreso, preferencias, borradores). Para secretos, usa **SecureStore** (también en el Tema 4).
* **`useContext`:** estado de interfaz compartido en toda la app (modo claro/oscuro, tema actual).
* **TanStack Query:** datos que viven en un servidor (listas, detalle, perfil, resultados de búsqueda).

Si dos pantallas usan la misma `queryKey` comparten la misma caché al instante, y al recuperar conexión o volver a la app se pueden refrescar automáticamente.

> **Laboratorio:** en `/tema5/sample` hay una demostración real de `useQuery` con una API simulada (`isPending`, `isFetching`, `refetch()`, `dataUpdatedAt`), además de la explicación con código de `useMutation` e `invalidateQueries`.

---

## Tema 6: Área Segura, Teclado y Ciclo de Vida

El hardware del móvil impone tres condiciones que no existen en el navegador: la pantalla tiene muescas y barra de gestos (**área segura**), el teclado virtual tapa la mitad inferior al escribir y la app se congela en segundo plano cuando el usuario cambia de aplicación. `SafeAreaView`, `KeyboardAvoidingView` y `AppState` resuelven cada una de ellas.

### 1. `SafeAreaView` (área segura)

Evita que el contenido quede detrás del notch, la Dynamic Island o la barra de gestos inferior. Se importa de `react-native-safe-area-context` (no del módulo `react-native`, cuya versión está obsoleta), se envuelve la pantalla y se elige qué bordes proteger con `edges={['top', 'bottom']}`. En `app/_layout.js` se coloca una sola vez `<SafeAreaProvider>` para que todos los componentes y hooks tengan los datos del dispositivo.

```jsx
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

// app/_layout.js
<SafeAreaProvider><App /></SafeAreaProvider>

// Pantalla
<SafeAreaView style={{ flex: 1 }} edges={['top', 'bottom']}>
  <Text>Contenido seguro</Text>
</SafeAreaView>
```

### 2. `useSafeAreaInsets`: los márgenes en números

El hook `useSafeAreaInsets()` devuelve `{ top, bottom, left, right }` en píxeles independientes de densidad. Úsalo cuando necesites los valores numéricos para ajustar un diseño propio (una cabecera personalizada, un botón flotante, un modal) en lugar de aplicar relleno automático:

```jsx
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function Pantalla() {
  const insets = useSafeAreaInsets(); // { top, right, bottom, left }
  return <View style={{ paddingTop: insets.top }}>...</View>;
}
```

### 3. `KeyboardAvoidingView` y `Platform`

Cuando el usuario toca un `TextInput`, el teclado virtual sube y tapa los campos inferiores. `KeyboardAvoidingView` reduce o desplaza el contenido mientras el teclado está visible. En Expo las apps Android son *edge-to-edge*, así que lo recomendado es `behavior="padding"` en ambas plataformas y pasar como `keyboardVerticalOffset` la altura de la cabecera (`useHeaderHeight()` de `expo-router/react-navigation` o `HeaderHeightContext`). `Platform.OS` (`'ios'`, `'android'`, `'web'`) y `Platform.select` permiten adaptar comportamientos concretos; `Keyboard.dismiss()` cierra el teclado y `keyboardShouldPersistTaps="handled"` permite pulsar botones sin cerrarlo antes.

```jsx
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
```

### 4. Ciclo de vida con `AppState`

Las apps móviles no se cierran al cambiar de aplicación: quedan congeladas en segundo plano. `AppState.currentState` devuelve el estado actual (`'active'`, `'background'` o `'inactive'`) y `AppState.addEventListener('change', callback)` avisa de cada transición. Sirve para guardar borradores, pausar audio o refrescar datos al volver (por ejemplo con `refetch` o `invalidateQueries`). El listener devuelve una suscripción y hay que limpiarla con `suscripcion.remove()` en el `return` del `useEffect` para evitar fugas de memoria:

```jsx
import { useEffect } from 'react';
import { AppState } from 'react-native';

useEffect(() => {
  const suscripcion = AppState.addEventListener('change', (estado) => {
    if (estado === 'background') guardarBorrador();
    if (estado === 'active') refrescarDatos();
  });

  // Limpieza obligatoria al desmontar
  return () => suscripcion.remove();
}, []);
```

> **Laboratorio:** en `/tema6/sample` se muestran los cuatro márgenes seguros reales del dispositivo, se prueba `KeyboardAvoidingView` con un input (la prop `evitarTeclado` de `PantallaEjemplo`) y se registra un historial de cambios de `AppState` con su hora.

---

## Tema 7: Compilar la App y Obtener el APK (build local)

Expo Go sirve para desarrollar, pero **no es tu app final**: es un contenedor genérico y no genera un instalador propio. En este tema compilamos la app en local para obtener un **APK** y pasarlo al móvil Android e instalarlo sin depender de ninguna tienda. Con Android Studio y el SDK, configuramos `app.json`, generamos las carpetas nativas con `prebuild`, compilamos con Expo CLI o Gradle, copiamos el APK por USB o con `adb` y lo instalamos. La publicación en Google Play y App Store con **EAS Build**, **Submit** y **Update** se explica como parte **OPTIONAL**.

### 1. Por qué compilar: Expo Go no es tu app final

Expo Go es una app genérica de Expo con un conjunto fijo de módulos nativos: se descarga de la tienda y ejecuta el JavaScript de tu proyecto escaneando un QR. Para tener tu propia app con tu icono, nombre, identificador y cualquier librería nativa que añadas, hay que compilar un binario. En Android, compilar en local produce un archivo `.apk` que puedes copiar al teléfono e instalar directamente, sin cuenta de Google Play ni tienda. En iOS no se pueden instalar APK: un build local exige un Mac con Xcode y, para llevarlo a un iPhone, TestFlight o App Store (parte OPTIONAL).

| Entorno | Contenedor | Módulos nativos | Cómo se usa |
| :--- | :--- | :--- | :--- |
| **Expo Go** | App genérica de Expo (módulos fijos) | Solo los incluidos en Expo Go | Se descarga de la tienda y se escanea un QR con `npx expo start` |
| **Build local en debug** | Tu propia app en modo desarrollo | Todos los que añadas con `npx expo install` | `npx expo run:android --device` (instala y usa Metro) |
| **APK local en release** | Instalador autónomo de tu app | Todos, compilados en release | `gradlew assembleRelease` y copiar el APK al móvil |
| **EAS Build (OPTIONAL)** | Binario firmado en la nube para tiendas | Todos, con firma de distribución | `eas build --profile production` + `eas submit` |

### 2. Preparar el entorno local: Android Studio, SDK y JDK

Para compilar Android en tu ordenador instala **Android Studio** y, en su asistente, deja marcados **Android SDK**, **Android SDK Platform-Tools** y **Build-Tools** (Android Emulator solo si quieres probar sin teléfono). Android Studio incluye un JDK: si compilas desde la terminal, comprueba que `JAVA_HOME` apunta a él. Para instalar directamente por USB en un móvil, activa en el teléfono las **Opciones de desarrollador** y la **Depuración USB**; para copiar el archivo y abrirlo desde el gestor de archivos no necesitas depuración.

```bash
adb version        # Comprobar Android SDK Platform-Tools
npx expo-doctor    # Comprobar dependencias y configuración del proyecto
adb devices        # Ver el móvil conectado con Depuración USB activada
```

> **iOS:** compilar en local para iOS requiere macOS con Xcode, y para instalarlo en un iPhone sin Mac hay que pasar por EAS Build/TestFlight o App Store (parte OPTIONAL).

### 3. Configurar `app.json` y generar las carpetas nativas

Antes de compilar revisa `app.json`: `name`, `slug`, `version` (por ejemplo `1.0.0`), `icon`, splash/`adaptiveIcon` y, sobre todo, un `android.package` único (por ejemplo `com.tuempresa.temariorn`) que identifica la app en el móvil.

```json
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
```

`npx expo prebuild --platform android` genera la carpeta `android/` con el proyecto nativo de Gradle a partir de la configuración de Expo (**Continuous Native Generation**). Esa carpeta no se edita a mano y suele quedar fuera de Git; si cambias `app.json` o añades un módulo nativo, vuelve a generarla con `npx expo prebuild --platform android --clean`. `npx expo run:android` también ejecuta `prebuild` automáticamente si `android/` no existe.

```bash
npx expo prebuild --platform android
```

### 4. Compilar el APK en local

Hay dos caminos principales y una alternativa con EAS local:

* **Debug con Expo CLI (`npx expo run:android --device`):** genera `android/`, compila la variante debug, la instala en el dispositivo conectado por USB (o en un emulador) y arranca Metro. Deja el APK en `android/app/build/outputs/apk/debug/app-debug.apk`, pero esa variante necesita Metro para cargar el JavaScript y está pensada para desarrollar.

  ```bash
  npx expo run:android --device
  ```

* **APK autónomo en release con Gradle (la opción principal de este tema):** entra en `android/` y ejecuta Gradle en release. El archivo queda en `android/app/build/outputs/apk/release/app-release.apk`, ya incluye el bundle de JavaScript y funciona sin ordenador ni Metro, así que se puede copiar e instalar en cualquier móvil Android. Para uso personal va firmado con la clave de debug de la plantilla; para subirlo a una tienda necesitas tu propia clave de subida (parte OPTIONAL).

  ```bash
  cd android
  ./gradlew assembleRelease       # macOS / Linux
  gradlew.bat assembleRelease     # Windows
  cd ..
  ```

* **EAS Build local (alternativa):** ejecuta en tu máquina el mismo build que haría la nube de Expo usando un perfil de `eas.json` con `android.buildType: "apk"`. Requiere `eas-cli` y el SDK/NDK de Android; está soportado oficialmente en Linux y macOS (en Windows, mediante WSL). El `.apk` se copia a la carpeta actual del proyecto al terminar.

  ```bash
  npx eas-cli build --platform android --profile preview --local
  ```

### 5. Pasar el APK al móvil e instalarlo

1. Conecta el móvil por USB en modo **transferencia de archivos**, copia `app-release.apk` a la carpeta **Descargas** y ábrelo desde el gestor de archivos del teléfono.
2. Android pedirá permitir **"Instalar apps desconocidas"** para esa app; acepta e instala. Si Play Protect avisa de que la app no es reconocida, elige **"Instalar de todas formas"**.
3. Para futuras actualizaciones con el mismo paquete basta reinstalar; si cambias de firma, desinstala antes la versión anterior.

Si prefieres instalar desde la terminal con la Depuración USB activada:

```bash
adb devices
adb install -r android/app/build/outputs/apk/release/app-release.apk
```

Una vez instalada, la app se abre desde el cajón de aplicaciones como cualquier otra y no necesita Expo Go ni el ordenador.

### OPTIONAL: Publicar en tiendas y actualizaciones OTA con EAS

Publicar en las tiendas es opcional y no es necesario para probar tu APK en tus dispositivos. Si quieres distribuir la app al público, **EAS Build** compila en la nube de Expo (sin necesitar Mac para iOS) usando perfiles de `eas.json`, **EAS Submit** envía el paquete a las tiendas y **EAS Update** permite publicar cambios de JavaScript sin pasar por revisión.

#### Instalar EAS CLI e iniciar sesión

```bash
npm install -g eas-cli   # o usar npx eas-cli
eas login
eas whoami
```

En la primera compilación, EAS vincula el proyecto creando un `projectId` en `app.json` y genera `eas.json` con `eas build:configure` si no existe. El plan gratuito incluye builds en cola en los servidores de Expo.

#### Perfiles de compilación en `eas.json`

* **`development`:** genera un Development Client con `developmentClient: true` y `distribution: 'internal'` para probar módulos nativos.
* **`preview`:** genera un instalador interno (APK en Android, `buildType: 'apk'`) para testers o QA.
* **`production`:** genera el paquete de tiendas: Android en formato `.aab` (`buildType: 'app-bundle'`) y iOS `.ipa`, con `autoIncrement` para subir el número de build automáticamente.

```json
{
  "cli": { "version": ">= 16.0.0" },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "android": { "buildType": "apk" }
    },
    "production": {
      "autoIncrement": true,
      "android": { "buildType": "app-bundle" }
    }
  },
  "submit": {
    "production": {}
  }
}
```

#### Compilar en la nube, enviar a tiendas y publicar por OTA

```bash
# Compilar en la nube (production = .aab/.ipa, preview = APK interno)
eas build --platform android --profile production
eas build --platform all --profile production
eas build:list

# Enviar a Google Play Console / App Store Connect
eas submit --platform android --profile production
eas submit --platform ios --profile production

# Publicar cambios solo de JavaScript/assets por OTA
eas update --branch production --message "Corrección de apuntes"
```

La primera vez EAS crea y guarda las credenciales de firma (keystore de Android, certificados y provisioning profile de iOS) para que no tengas que gestionarlas a mano. `eas submit` sube el `.aab` a Google Play Console (requiere cuenta de Google Play y cuenta de servicio configurada); en iOS se envía a App Store Connect (requiere cuenta de Apple Developer y revisión). **EAS Update** publica cambios de JavaScript y assets por OTA: los usuarios reciben la actualización sin reinstalar, siempre que no cambies código nativo; para cambios nativos o de versión hay que compilar y volver a enviar a las tiendas.

> **Laboratorio:** en `/tema7/sample` puedes elegir entre las formas de compilar en local, comparar Expo Go / debug local / APK release / EAS, recorrer un checklist de 5 pasos hasta instalar el APK en tu Android y consultar la tarjeta OPTIONAL de perfiles de `eas.json` para publicar en tiendas.

---

## Tema 8: Despliegue en GitHub Pages

Publicar la app en internet no obliga a pasar por las tiendas: Expo genera la versión web estática, GitHub Pages la sirve gratis en `https://usuario.github.io/<repo>/` y una pipeline de GitHub Actions la compila y publica en cada push a `master`. Solo hay que configurar la ruta base en `app.json`, activar Pages con origen "GitHub Actions" y añadir el workflow del proyecto; no hace falta compilar ni crear la carpeta `dist/` en tu ordenador. Todo el proceso está explicado también dentro de la app (Tema 8: `/tema8` y `/tema8/sample`).

* **URL del sitio de este proyecto:** https://jborregovedruna.github.io/react-native/
* **Pipeline de este proyecto:** `.github/workflows/deploy-pages.yml`

### 1. Configurar `app.json`: salida web estática y `baseUrl`

```json
{
  "expo": {
    "web": {
      "output": "static",
      "bundler": "metro"
    },
    "experiments": {
      "baseUrl": "/react-native"
    }
  }
}
```

* `web.output: "static"`: Expo genera un HTML por cada ruta del proyecto. Con `single` solo habría un único `index.html` (SPA) y con `server` haría falta un servidor con Node, algo que GitHub Pages no ofrece.
* `experiments.baseUrl: "/react-native"`: GitHub Pages publica los repositorios de proyecto en `https://usuario.github.io/<repo>/`, no en la raíz. Este valor prefija todas las URLs de assets y rutas con esa subcarpeta. **Si renombras el repositorio, actualiza `baseUrl`** o la web saldrá en blanco; si el repositorio es `usuario.github.io` o usas un dominio propio, este valor debe quedar vacío.

### 2. Activar GitHub Pages con origen "GitHub Actions"

En el repositorio: **Settings → Pages → Build and deployment → Source: "GitHub Actions"**.

Esto autoriza al workflow a publicar con el `GITHUB_TOKEN` del propio repositorio (no hay que crear ramas `gh-pages` ni tokens manuales). Si se deja en "Deploy from a branch", el job `deploy` falla con *"Get Pages site failed"*; y si el repositorio es de una organización, puede hacer falta permitirlo en la política de Actions.

### 3. La pipeline de despliegue (`.github/workflows/deploy-pages.yml`)

Es la misma pipeline que usa este proyecto: trabaja siempre en la nube de GitHub, así que no tienes que ejecutar el build ni crear `dist/` en local. En cada push a `master` (o al lanzarla a mano desde *Actions*) instala dependencias, compila la web estática, la adapta y la publica.

| Parte | Qué hace |
| :--- | :--- |
| `on.push` + `workflow_dispatch` | Despliega en cada push a `master` y también a mano desde *Actions*. |
| `permissions` | `contents: read` (leer código), `pages: write` (publicar) e `id-token: write` (identidad OIDC que usa `deploy-pages`). |
| `concurrency` | Un despliegue a la vez, sin cancelar el que está en curso. |
| job `build` | `checkout` → Node 22 (lo exige Expo SDK 58) → `npm ci` → `npm run build:web:pages` (compila y adapta las rutas en el runner) → `configure-pages` → sube `dist/` como artefacto. |
| job `deploy` | `actions/deploy-pages@v5` publica el artefacto en el entorno `github-pages`. |

```yaml
name: Deploy a GitHub Pages

on:
  push:
    branches: [master]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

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
      - run: npm run build:web:pages
      - uses: actions/configure-pages@v6
      - uses: actions/upload-pages-artifact@v5
        with: { path: dist, include-hidden-files: true }

  deploy:
    needs: build
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v5
```

### 4. Comprobar el resultado y fallos típicos

1. Pestaña **Actions** → workflow *"Deploy a GitHub Pages"* → el job `deploy` debe terminar en verde.
2. Abre `https://usuario.github.io/<repo>/` y navega por los temas.
3. Recarga con F5 en una ruta interna (`/tema1/detalle`): si carga, la pipeline ha generado bien las rutas.

| Síntoma | Causa habitual |
| :--- | :--- |
| Página en blanco | `baseUrl` no coincide con el nombre del repositorio. |
| La portada va, pero `/tema2/sample` da 404 al recargar | El job `build` no generó las carpetas por ruta: revisa su log y que `npm run build:web:pages` termine sin errores. |
| El job `deploy` falla con *"Get Pages site failed"* | Pages no está activado con origen "GitHub Actions". |
| El workflow no aparece en *Actions* | El archivo no está en `.github/workflows/` de la rama `master`. |
| El job `build` falla en `npm ci` | `package-lock.json` no está subido o está desactualizado. |

> **Laboratorio:** en `/tema8/sample` se recorren los cuatro pasos (configurar `app.json`, activar Pages con origen Actions, añadir la pipeline y hacer push) con comprobaciones, diagnóstico de fallos y un botón para abrir el sitio publicado.

---

## Tema 9: Componentes Extra, Animaciones y Gestos

Estos siete componentes cubren los huecos que quedaban frente a la web (botón prefabricado, interruptor, imagen de fondo, spinner, barra de estado, modal y deslizar para actualizar). Además, para que una app se sienta nativa, añadimos animaciones fluidas y gestos complejos con **`react-native-reanimated`** y **`react-native-gesture-handler`**, que se ejecutan en el hilo nativo a 60/120 FPS.

### 1. Los siete componentes extra

| Componente | Para qué sirve | Detalle clave |
| :--- | :--- | :--- |
| `<Button>` | Botón nativo prefabricado | Solo acepta `title`, `onPress`, `color` y `disabled`; al no permitir estilos propios, para diseño personalizado se usa `<Pressable>`. Sirve para prototipos rápidos o botones de `Alert`. |
| `<Switch>` | Interruptor booleano (checkbox) | Equivale a `<input type="checkbox">`, pero se dibuja como el interruptor de los ajustes del teléfono. Se controla con `value` y `onValueChange`, y admite `trackColor`, `thumbColor` y `disabled`. |
| `<ImageBackground>` | Imagen de fondo (`background-image`) | La imagen ocupa todo el contenedor y el contenido se escribe como hijos. Necesita `width`/`height` (o `flex: 1`) en `style`, e `imageStyle` para redondear o cubrir bordes. |
| `<ActivityIndicator>` | Rueda de carga (spinner) | Spinner nativo. Se muestra condicionalmente con un estado y acepta `size` (`"small"` o `"large"`), `color` y `animating` para pausarlo. |
| `<StatusBar>` | Barra del sistema (hora, batería, cobertura) | Con `barStyle="light-content"` los iconos son blancos; `backgroundColor` solo funciona en Android y `hidden` la oculta. En Expo Router se declara una vez en `app/_layout.js`. |
| `<Modal>` | Ventana superpuesta (diálogo) | Se coloca encima de todo. Necesita `visible` atado a un estado y `onRequestClose` para el botón físico "atrás" de Android. No se cierra solo: hay que añadir un botón que ponga `visible` en `false`. |
| `<RefreshControl>` | Gesto de deslizar para actualizar | Se pasa como prop `refreshControl` a un `ScrollView` o `FlatList`: al tirar hacia abajo se ejecuta `onRefresh` y `refreshing` debe volver a `false` al terminar. Es exclusivo de móvil: `react-native-web` no lo implementa, por eso en web se ofrece un botón equivalente. |

```jsx
import { Button, Switch, ActivityIndicator, Modal, RefreshControl } from 'react-native';

// Botón prefabricado (poco personalizable)
<Button title="Aceptar" onPress={aceptar} color="#2563eb" />

// Interruptor booleano
<Switch
  value={activado}
  onValueChange={setActivado}
  trackColor={{ false: '#cbd5e1', true: '#2563eb' }}
/>

// Rueda de carga mientras dura la petición
{cargando && <ActivityIndicator size="large" color="#2563eb" />}

// Ventana modal con cierre manual
<Modal visible={abierto} animationType="slide" onRequestClose={cerrar}>
  <Text>Contenido del modal</Text>
  <Button title="Cerrar" onPress={cerrar} />
</Modal>

// Lista con gesto de actualizar
<FlatList
  data={noticias}
  refreshControl={<RefreshControl refreshing={refrescando} onRefresh={refrescar} />}
/>
```

### 2. Animaciones con `react-native-reanimated`

No animes con `useState`: cada cambio provoca un re-render en el hilo de JavaScript y la animación pierde fotogramas. **Reanimated** ejecuta las animaciones en el hilo nativo/UI mediante *worklets*.

```bash
npx expo install react-native-reanimated react-native-worklets
```

El plugin de Babel lo configura automáticamente `babel-preset-expo` (Reanimated 4 requiere `react-native-worklets`).

* **`useSharedValue`:** guarda el estado animado sin re-renderizar (`const escala = useSharedValue(1)`).
* **`useAnimatedStyle`:** convierte los valores compartidos en estilos que lee el hilo nativo (`useAnimatedStyle(() => ({ transform: [{ scale: escala.value }] }))`).
* **`withTiming`:** transición con duración fija en milisegundos.
* **`withSpring`:** transición con física de muelle y rebote natural.
* **`<Animated.View>`:** aplica el estilo animado en cada fotograma.

```jsx
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

function CajaAnimada() {
  const escala = useSharedValue(1);
  const rotacion = useSharedValue(0);

  const estiloAnimado = useAnimatedStyle(() => ({
    transform: [
      { scale: escala.value },
      { rotate: `${rotacion.value}deg` },
    ],
  }));

  return <Animated.View style={[styles.caja, estiloAnimado]} />;
}

// Al pulsar: escala.value = withSpring(1.35, { damping: 6 });
//            escala.value = withTiming(0.75, { duration: 450 });
```

### 3. Gestos con `react-native-gesture-handler`

**Gesture Handler** reconoce gestos nativos (`pan`, `tap`, `pinch`, `longPress`, flings...) y los ejecuta sin bloquear el hilo de JavaScript.

```bash
npx expo install react-native-gesture-handler
```

Hay que envolver la raíz de la app (`app/_layout.js`) con `<GestureHandlerRootView style={{ flex: 1 }}>`. Para gestos modernos se usa `GestureDetector` con `Gesture.Pan()`, `Gesture.Tap()`, etc.; sus callbacks `onBegin`, `onUpdate` y `onEnd` pueden escribir directamente en valores compartidos de Reanimated. Combinado con `withSpring`, un gesto de arrastrar una tarjeta vuelve a su sitio con física natural. También se pueden combinar gestos con `Gesture.Race` o `Gesture.Simultaneous`.

```jsx
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

function TarjetaArrastrable() {
  const desplazamientoX = useSharedValue(0);
  const desplazamientoY = useSharedValue(0);
  const escala = useSharedValue(1);

  const gestoPan = Gesture.Pan()
    .onBegin(() => {
      escala.value = withSpring(1.06, { damping: 10 });
    })
    .onUpdate((evento) => {
      desplazamientoX.value = evento.translationX;
      desplazamientoY.value = evento.translationY;
    })
    .onEnd(() => {
      desplazamientoX.value = withSpring(0, { damping: 12 });
      desplazamientoY.value = withSpring(0, { damping: 12 });
      escala.value = withSpring(1, { damping: 12 });
    });

  const estiloArrastre = useAnimatedStyle(() => ({
    transform: [
      { translateX: desplazamientoX.value },
      { translateY: desplazamientoY.value },
      { scale: escala.value },
    ],
  }));

  return (
    <GestureDetector gesture={gestoPan}>
      <Animated.View style={[styles.tarjeta, estiloArrastre]}>
        <Text>Arrástrame</Text>
      </Animated.View>
    </GestureDetector>
  );
}

// app/_layout.js: raíz envuelta con GestureHandlerRootView
<GestureHandlerRootView style={{ flex: 1 }}>
  <Stack>...</Stack>
</GestureHandlerRootView>
```

> **Laboratorio:** en `/tema9/sample` se prueban los siete componentes extra y se incluyen dos demos reales: una caja animada con `useSharedValue`, `useAnimatedStyle`, `withSpring` y `withTiming`, y una tarjeta arrastrable con `Gesture.Pan()` + `GestureDetector` que vuelve a su sitio con `withSpring(0)`. En web el `RefreshControl` se sustituye por un botón equivalente.

---

## 🛠️ Cómo ejecutar y comprobar este proyecto

```bash
npx expo start          # Servidor de desarrollo (móvil con Expo Go o web con w)
npx expo-doctor         # Diagnóstico de dependencias y configuración
npx expo install --fix  # Corrige versiones incompatibles con el SDK
```

* Las carpetas `ios/` y `android/` no están en el repositorio: son generadas por Continuous Native Generation y nunca se editan a mano.
* Si añades una librería con código nativo (Reanimated, Gesture Handler...), la app necesita un Development Build para móvil (`npx expo run:ios|android` o `eas build --profile development`), aunque en web y en Expo Go (paquetes incluidos) puede seguir probándose.
* Recuerda hacer `git push` a `master` incluyendo `package-lock.json` para que el workflow de GitHub Pages ejecute `npm ci` correctamente.
