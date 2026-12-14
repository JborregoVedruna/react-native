# 📱 Guía Práctica y Apuntes de React Native (Para Devs de React Web)

Si ya dominas React básico (`useState`, `useEffect`, `useContext`, props y componentes), **ya tienes el 70% del camino hecho**. En React Native la lógica es exactamente la misma; lo único que cambia es **dónde y cómo se renderiza la interfaz** (pasas del DOM del navegador a vistas nativas reales de iOS y Android) y el acceso al hardware del teléfono.

Para aprender todos los conceptos, usaremos como proyecto hilo conductor una **App Móvil del Temario de la asignatura React Native**.

---

## 🏗️ Arquitectura de nuestro Proyecto Ejemplo

A lo largo de estos apuntes construiremos una aplicación con navegación basada en archivos (**Expo Router**) con la siguiente estructura:

* **`/` (`app/index.js`):** Pantalla de bienvenida e índice interactivo de temas.
* **`/tema1` (`app/tema1/index.js`):** Explicación teórica del Tema 1 (Componentes Nativos).
* **`/tema1/sample` (`app/tema1/sample.js`):** Pantalla interactiva ejecutando en vivo el código de ejemplo del Tema 1.
* *(Y así sucesivamente con `/tema2`, `/tema2/sample`, etc.)*

---

## Fase 1: El entorno de trabajo (Expo)

Olvídate de configurar Android Studio o Xcode desde cero al principio. El estándar oficial recomendado por el propio equipo de React es **Expo**.

### 1. Instalación y arranque
1. Asegúrate de tener instalado **Node.js** (versión LTS).
2. Descarga la app **Expo Go** en tu teléfono físico (desde App Store o Google Play).
3. Crea el proyecto e instala las dependencias básicas de navegación y almacenamiento:

```bash
npx create-expo-app@latest TemarioReactNative
cd TemarioReactNative
npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar @react-native-async-storage/async-storage
```

4. Inicia el servidor de desarrollo:
```bash
npx expo start
```
5. Escanea el código QR que aparece en tu terminal con tu teléfono. Verás la app corriendo de forma nativa con *Fast Refresh* (cambias el código y se actualiza en tu móvil al instante).

---

## 🧰 Ecosistema y Bibliotecas Externas Esenciales

> **⚠️ Regla de oro al instalar paquetes:** En React Native usa siempre **`npx expo install <paquete>`** en lugar de `npm install <paquete>`. Expo verifica tu versión exacta de React Native e instala automáticamente la versión compatible de la librería para evitar errores nativos de compilación.

A continuación se detallan las bibliotecas estándar del ecosistema, indicando cuáles vienen incluidas por defecto y cómo instalar las que no:

### 1. Navegación y Área Segura *(Incluidas por defecto)*
Si creas tu proyecto con `npx create-expo-app@latest`, estas dos ya vienen instaladas y configuradas:
* **`expo-router`:** Enrutamiento basado en archivos (estilo Next.js). Gestiona todas las rutas (`/`, `/tema1`, `/tema1/sample`).
* **`react-native-safe-area-context`:** Indispensable para proteger la interfaz del *notch* de la cámara superior y la barra de gestos inferior.
* **`@expo/vector-icons`:** También viene preinstalado e incluye miles de iconos listos para usar (Ionicons, MaterialIcons, FontAwesome, etc.).

### 2. Estilos e Interfaz Visual (UI)
* **NativeWind (Tailwind CSS para React Native):** Permite escribir clases de utilidad (`className="flex-1 bg-slate-900 p-4"`) en lugar de objetos `StyleSheet.create`.
  ```bash
  npx expo install nativewind tailwindcss
  ```
* **Lucide React Native (Iconos modernos):** Alternativa minimalista a `@expo/vector-icons` muy usada actualmente.
  ```bash
  npx expo install lucide-react-native react-native-svg
  ```

### 3. Almacenamiento Local y Estado Global
* **Estado Global (`useContext`):** No necesitas librerías externas. El hook nativo `useContext` de React combinado con `useState` o `useReducer` es más que suficiente y didáctico para compartir el progreso del temario o el tema claro/oscuro entre todas las pantallas.
* **AsyncStorage:** El equivalente a `localStorage` en la web. Sirve para guardar datos simples (temas completados, preferencias) de forma persistente en el teléfono.
  ```bash
  npx expo install @react-native-async-storage/async-storage
  ```
* **Expo Secure Store:** Para guardar datos sensibles (como *tokens* de sesión JWT o contraseñas) de forma encriptada en el llavero nativo del teléfono (Keychain en iOS / Keystore en Android).
  ```bash
  npx expo install expo-secure-store
  ```

### 4. Peticiones a APIs y Caché
* **TanStack Query (React Query):** En móvil es vital porque los usuarios pierden cobertura constantemente. Gestiona automáticamente el estado de carga, reintentos, caché offline y actualización al volver a abrir la app.
  ```bash
  npx expo install @tanstack/react-query
  ```

### 5. Hardware y Multimedia (Paquetes oficiales de Expo)
Cuando necesites acceder a las capacidades físicas del teléfono, instala los módulos oficiales según los vayas necesitando:
* **`expo-image`:** Sustituto mejorado del `<Image>` básico; soporta caché automática en disco, transiciones suaves y formatos WebP/AVIF.
  ```bash
  npx expo install expo-image
  ```
* **`expo-image-picker`:** Para pedir permisos y abrir la cámara o la galería de fotos del usuario.
  ```bash
  npx expo install expo-image-picker
  ```
* **`expo-location`:** Para acceder al GPS y obtener coordenadas.
  ```bash
  npx expo install expo-location
  ```
* **`expo-haptics`:** Para emitir pequeñas vibraciones táctiles al pulsar botones importantes.
  ```bash
  npx expo install expo-haptics
  ```

### 6. Animaciones y Gestos Avanzados
* **React Native Reanimated y Gesture Handler:** El estándar absoluto para animaciones fluidas a 60/120 FPS y gestos complejos (como deslizar una tarjeta para borrarla). *(Nota: suelen venir preinstalados en la plantilla por defecto de Expo, pero si necesitas instalarlos manualmente:)*
  ```bash
  npx expo install react-native-reanimated react-native-gesture-handler
  ```

---

## Fase 2: Traducción mental (Web vs. Nativo)

En React Native **no existe HTML ni CSS**. Importas componentes de `'react-native'` que se compilan a vistas nativas (`UIView` en iOS y `android.view` en Android).

| Concepto Web (React) | Equivalente React Native | Regla / Diferencia clave |
| :--- | :--- | :--- |
| `<div>`, `<section>` | `<View>` | Contenedor universal. Ya tiene `display: flex` por defecto. |
| `<p>`, `<span>`, `<h1>` | `<Text>` | **Regla de oro:** Todo texto DEBE ir dentro de un `<Text>`. Si pones texto suelto en un `<View>`, la app crashea. |
| `<img src="..." />` | `<Image source={...} />` | Para imágenes externas es obligatorio definir `width` y `height`. |
| `<input type="text" />` | `<TextInput>` | Usa `onChangeText` (entrega el string directo) en lugar de `onChange` (`e.target.value`). |
| `<button>`, `onClick` | `<Pressable>` | Usa `onPress` en lugar de `onClick`. Permite personalizar efectos al tocar. |
| `overflow: scroll` | `<ScrollView>` | Los `<View>` no hacen scroll automático si el contenido se desborda. |
| `.map()` para listas | `<FlatList>` | Renderiza solo los elementos visibles en pantalla para no saturar la memoria RAM del móvil. |
| Listas agrupadas por `<h2>` | `<SectionList>` | Un `FlatList` con cabeceras de sección: `sections={[{ title, data }]}` y `renderSectionHeader`. El antiguo `ListView` está obsoleto y ya no se usa. |

> **Sección 5 del Tema 1 (listas):** `ScrollView` pinta todos los hijos de golpe (bien para formularios), `FlatList` virtualiza listas largas y `SectionList` añade cabeceras por categoría. Los tres se ven en vivo en `/tema1/sample`.

### Ejemplo Práctico: Pantalla `/tema1/sample` (`app/tema1/sample.js`)
Aquí vemos cómo funciona la traducción mental en un componente interactivo donde el alumno puede probar inputs y botones nativos:

```jsx
import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';

export default function Tema1Sample() {
  const [nombreAlumno, setNombreAlumno] = useState('');
  const [asistenciaConfirmada, setAsistenciaConfirmada] = useState(false);

  return (
    <View style={styles.container}>
      {/* Todo texto va envuelto en <Text> */}
      <Text style={styles.titulo}>Laboratorio Tema 1</Text>
      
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
        style={({ pressed }) => [
          styles.boton,
          { opacity: pressed ? 0.7 : 1 }
        ]}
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
  textoBoton: { color: '#ffffff', fontWeight: 'bold', fontSize: 16 }
});
```

---

## Fase 3: Estilos y Flexbox en Móvil

Los estilos se escriben en objetos de JavaScript usando `StyleSheet.create` (también puedes usar **NativeWind** si prefieres Tailwind CSS).

### Las 3 reglas de oro del diseño en React Native:
1. **Flexbox por defecto en columna:** Todos los `<View>` tienen `display: 'flex'`, pero su dirección por defecto es **`flexDirection: 'column'`** (vertical), al revés que en la web (`row`).
2. **Sin unidades de medida:** No existen `'px'`, `'rem'` o `'em'`. Todo son números puros (`fontSize: 16`, `padding: 20`) que representan píxeles independientes de densidad.
3. **Sin herencia de estilos en cascada:** Si pones `color: 'red'` en un `<View>`, el `<Text>` de su interior **no** será rojo. Los estilos de fuente y color deben aplicarse directamente al componente `<Text>`.

---

## Fase 4: Navegación con Expo Router

En móvil, las pantallas se apilan una encima de otra (**Stack**) o se alternan mediante pestañas inferiores (**Tabs**). **Expo Router** funciona igual que Next.js: la estructura de carpetas dentro de `app/` define tus URLs.

### Estructura de carpetas para nuestra App de Temario:
```text
app/
 ├── _layout.js          <-- Configura el navegador Stack (cabeceras y botón "Atrás")
 ├── index.js            <-- Ruta: "/" (Bienvenida + Índice de temas)
 └── tema1/
      ├── index.js       <-- Ruta: "/tema1" (Teoría del Tema 1)
      └── sample.js      <-- Ruta: "/tema1/sample" (Código práctico del Tema 1)
```

### 1. Configuración del Stack (`app/_layout.js`)
```jsx
import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#1e293b' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Asignatura React Native' }} />
      <Stack.Screen name="tema1/index" options={{ title: 'Tema 1: Fundamentos' }} />
      <Stack.Screen name="tema1/sample" options={{ title: 'Ejemplo Práctico T1' }} />
    </Stack>
  );
}
```

### 2. Ruta Principal `/` con Índice de Temas (`app/index.js`)
Aquí usamos `<FlatList>` para renderizar el índice y `router.push()` para navegar dinámicamente a `/tema1`, `/tema2`, etc.

```jsx
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { router } from 'expo-router';

const TEMARIO = [
  { id: '1', ruta: '/tema1', titulo: 'Tema 1: Componentes Nativos', desc: 'View, Text, TextInput y Pressable' },
  { id: '2', ruta: '/tema2', titulo: 'Tema 2: Estilos y Flexbox', desc: 'StyleSheet y diseño adaptable' },
  { id: '3', ruta: '/tema3', titulo: 'Tema 3: Navegación', desc: 'Rutas con Expo Router' },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.bienvenida}>👋 ¡Bienvenido al curso!</Text>
      <Text style={styles.subtitulo}>Selecciona un tema para estudiar y probar su código:</Text>

      <FlatList
        data={TEMARIO}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable 
            style={styles.card} 
            onPress={() => router.push(item.ruta)}
          >
            <Text style={styles.cardTitulo}>{item.titulo}</Text>
            <Text style={styles.cardDesc}>{item.desc}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8fafc' },
  bienvenida: { fontSize: 26, fontWeight: 'bold', color: '#0f172a', marginBottom: 6 },
  subtitulo: { fontSize: 15, color: '#64748b', marginBottom: 20 },
  card: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  cardTitulo: { fontSize: 18, fontWeight: 'bold', color: '#2563eb', marginBottom: 4 },
  cardDesc: { fontSize: 14, color: '#475569' },
});
```

### 3. Ruta del Tema `/tema1` (`app/tema1/index.js`)
Muestra la teoría y un botón que lleva directamente a `/tema1/sample`:

```jsx
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { router } from 'expo-router';

export default function Tema1Teoria() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>1. Introducción a las Vistas Nativas</Text>
      <Text style={styles.parrafo}>
        En React Native sustituimos las etiquetas HTML por componentes nativos. 
        Recuerda que todo texto debe ir dentro de una etiqueta Text y que los 
        contenedores principales son View.
      </Text>

      {/* Botón hacia la subruta /tema1/sample */}
      <Pressable 
        style={styles.botonSample} 
        onPress={() => router.push('/tema1/sample')}
      >
        <Text style={styles.textoBoton}>🚀 Ver ejemplo en vivo (/tema1/sample)</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: '#fff' },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 12, color: '#0f172a' },
  parrafo: { fontSize: 16, lineHeight: 24, color: '#334155', marginBottom: 24 },
  botonSample: { backgroundColor: '#10b981', padding: 16, borderRadius: 10, alignItems: 'center' },
  textoBoton: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
```

---

## Fase 5: APIs Nativas, Persistencia y Área Segura

En React Native no existe `localStorage` ni el navegador gestiona los bordes de la pantalla.

* **Almacenamiento local (`AsyncStorage`):** Funciona de forma asíncrona (con `async/await`) y guarda pares clave-valor en la memoria del dispositivo. Ideal para guardar qué temas ya ha completado el alumno.
* **Área Segura (`SafeAreaView`):** Evita que el contenido quede oculto detrás del *notch* (muesca de cámara superior) o la barra de gestos inferior de iOS/Android.

```jsx
import { useState, useEffect } from 'react';
import { Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProgresoTema() {
  const [completado, setCompletado] = useState(false);

  // Leer estado guardado al montar el componente
  useEffect(() => {
    AsyncStorage.getItem('tema1_completado').then((valor) => {
      if (valor === 'true') setCompletado(true);
    });
  }, []);

  // Guardar estado en la memoria del teléfono
  const marcarCompletado = async () => {
    setCompletado(true);
    await AsyncStorage.setItem('tema1_completado', 'true');
  };

  return (
    <SafeAreaView style={{ flex: 1, padding: 20 }}>
      <Text>Estado del Tema 1: {completado ? 'Completado ✅' : 'Pendiente ⏳'}</Text>
      <Pressable onPress={marcarCompletado}>
        <Text style={{ color: 'blue', marginTop: 10 }}>Marcar como estudiado</Text>
      </Pressable>
    </SafeAreaView>
  );
}
```

### TanStack Query (React Query) para datos de API

Pedir datos "a mano" con `useEffect` + `useState` obliga a gestionar tú mismo la carga, los errores, los reintentos y la caché. En móvil esto importa el doble porque los usuarios pierden cobertura constantemente. **TanStack Query** lo resuelve con un hook:

1. Instálalo con `npx expo install @tanstack/react-query`.
2. Envuelve la app una sola vez en `app/_layout.js` con `<QueryClientProvider client={clienteConsultas}>`.
3. Usa `useQuery` para leer datos y `useMutation` (+ `invalidateQueries`) para crearlos o modificarlos.

```jsx
import { useQuery } from '@tanstack/react-query';

const { data, isPending, isError, refetch } = useQuery({
  queryKey: ['temario'],                 // nombre de la entrada en caché
  queryFn: () => fetch('/api/temario').then((r) => r.json()), // descarga
  staleTime: 60 * 1000,                  // 1 minuto sin volver a pedir
});

if (isPending) return <ActivityIndicator />;
if (isError) return <Button title="Reintentar" onPress={refetch} />;
return <FlatList data={data} renderItem={({ item }) => <Text>{item.titulo}</Text>} />;
```

* `queryKey` identifica la consulta en la caché: dos pantallas con la misma clave comparten datos sin volver a descargarlos.
* `staleTime` indica cuánto tiempo los datos se consideran "frescos".
* `isPending` (primera carga), `isFetching` (recargando en segundo plano), `isError` y `refetch()` cubren todos los estados de la interfaz.
* En el laboratorio del Tema 4 (`/tema4/sample`) tienes una demostración en vivo de `useQuery` con una API simulada.

---

## Fase 6: Los 4 detalles clave para apps reales (Producción)

Con las 5 fases anteriores puedes construir el 80% de cualquier app. Sin embargo, al pasar a producción te encontrarás con estas 4 situaciones propias de dispositivos móviles:

### 1. Evitar que el teclado tape los inputs (`KeyboardAvoidingView`)
Cuando el usuario toca un `<TextInput>`, el teclado sube y tapa la mitad inferior de la pantalla. Se soluciona envolviendo el formulario en `KeyboardAvoidingView`:

```jsx
import { KeyboardAvoidingView, Platform, TextInput, StyleSheet } from 'react-native';

export default function FormularioSeguro() {
  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <TextInput placeholder="Escribe tus apuntes aquí..." style={styles.input} />
    </KeyboardAvoidingView>
  );
}
```

### 2. Gestos táctiles y animaciones a 60/120 FPS
No uses `useState` para animar elementos (bloquearía el hilo de JavaScript). Para deslizar tarjetas (*swipe*) o transiciones complejas, utiliza **React Native Reanimated** y **React Native Gesture Handler**, que ejecutan las animaciones directamente en el hilo nativo del teléfono.

### 3. Ciclo de vida en segundo plano (`AppState`)
Las apps móviles no se cierran al cambiar de aplicación; quedan congeladas en segundo plano. Usa `AppState` para detectar si el usuario salió de tu app o regresó:

```jsx
import { useEffect } from 'react';
import { AppState } from 'react-native';

useEffect(() => {
  const suscripcion = AppState.addEventListener('change', (estado) => {
    if (estado === 'active') {
      console.log('El alumno volvió a la app del temario');
    }
  });
  return () => suscripcion.remove();
}, []);
```

### 4. Compilar y subir a tiendas (`EAS Build`)
`Expo Go` sirve para desarrollar, pero no permite incluir código nativo personalizado (pagos reales, Bluetooth, etc.) ni generar los instaladores finales. Cuando tu app esté lista:
1. Instala la CLI de EAS: `npm install -g eas-cli`
2. Genera tu binario `.aab` (Android) o `.ipa` (iOS) en los servidores en la nube de Expo (sin necesidad de tener una Mac para compilar para iPhone):
```bash
eas build --platform all
```

---

## Componentes extra (Tema 6)

Estos siete componentes cierran los huecos que quedaban frente a la web y todos tienen demostración en vivo en `/tema6/sample`.

| Componente | Para qué sirve | Detalle clave |
| :--- | :--- | :--- |
| `<Button>` | Botón nativo prefabricado | Solo `title`, `onPress`, `color` y `disabled`: no admite estilos propios. Para diseño personalizado se usa `<Pressable>`. |
| `<Switch>` | Interruptor booleano (checkbox) | `value` + `onValueChange`, más `trackColor` y `thumbColor`. Se ve como el interruptor de los ajustes del sistema. |
| `<ImageBackground>` | Imagen de fondo (`background-image`) | La imagen envuelve a sus hijos; necesita `width`/`height` (o `flex: 1`) en `style`, e `imageStyle` para sus bordes. |
| `<ActivityIndicator>` | Rueda de carga (spinner) | Se pinta de forma condicional: `{cargando && <ActivityIndicator size="large" />}`. |
| `<StatusBar>` | Barra del sistema (hora, batería, cobertura) | `barStyle="light-content"` pone los iconos en blanco; `backgroundColor` solo funciona en Android. Se declara una vez en `app/_layout.js`. |
| `<Modal>` | Ventana superpuesta (diálogo) | `visible` + `onRequestClose`; no se cierra solo, necesita un botón propio que ponga `visible` en `false`. |
| `<RefreshControl>` | Gesto de deslizar para actualizar | Se pasa en la prop `refreshControl` de `ScrollView`/`FlatList`. Es exclusivo de móvil: `react-native-web` no lo implementa. |

```jsx
<Switch value={activado} onValueChange={setActivado} trackColor={{ false: '#cbd5e1', true: '#2563eb' }} />

{cargando && <ActivityIndicator size="small" color="#2563eb" />}

<Modal visible={abierto} transparent onRequestClose={cerrar}>
  <Button title="Cerrar" onPress={cerrar} />
</Modal>

<FlatList
  data={noticias}
  refreshControl={<RefreshControl refreshing={refrescando} onRefresh={refrescar} />}
/>
```

---

## Fase 7: Publicar la versión web en GitHub Pages

Desplegar en GitHub Pages no requiere tiendas ni servidores: Expo exporta la app a HTML estático y Pages lo sirve gratis en `https://usuario.github.io/<repo>/`. Todo el proceso está también explicado dentro de la app (Tema 7: `/tema7` y `/tema7/sample`).

* **URL del sitio de este proyecto:** https://jborregovedruna.github.io/react-native/

### 1. Elegir el tipo de export web

En `app.json`:

```json
{
  "expo": {
    "web": {
      "output": "static",
      "bundler": "metro"
    }
  }
}
```

* `single`: un único `index.html` (SPA). Los enlaces directos a `/tema1` no existen como archivo.
* `server`: HTML renderizado en cada petición. Necesita un servidor con Node; Pages no puede.
* `static`: **el que usamos**. Genera un HTML por ruta, así funcionan los enlaces directos y el SEO.

### 2. Declarar la ruta base

GitHub Pages publica los repositorios de proyecto en una subcarpeta (`/react-native/`), no en la raíz. `baseUrl` hace que Expo prefije con ella los assets y las rutas:

```json
{
  "expo": {
    "experiments": {
      "baseUrl": "/react-native"
    }
  }
}
```

**Si renombras el repositorio, actualiza este valor** (o la web saldrá en blanco). Si el repositorio fuese `usuario.github.io` o usases un dominio propio, se dejaría vacío.

### 3. Adaptar `dist/` a lo que GitHub Pages entiende

`npx expo export --platform web` genera rutas planas (`tema1/sample.html`), pero Pages solo responde en `/tema1/sample` si existe la carpeta `tema1/sample/index.html`. El script `scripts/preparar-github-pages.mjs` hace tres cosas:

1. Duplica cada página como `<ruta>/index.html`.
2. Copia `+not-found.html` a `404.html` (página de error de la app).
3. Crea `.nojekyll`, porque Jekyll ignora por defecto las carpetas que empiezan por guion bajo (`_expo`).

```bash
npm run build:web        # Solo exporta la web en dist/
npm run build:web:pages  # Exporta dist/ y lo adapta a GitHub Pages
```

### 4. Activar Pages con origen "GitHub Actions"

En el repositorio: **Settings → Pages → Build and deployment → Source: "GitHub Actions"**.

Esto es lo que autoriza al workflow a publicar con el `GITHUB_TOKEN` del propio repositorio (no hay que crear ramas `gh-pages` ni tokens manuales). Si se deja en "Deploy from a branch", el job `deploy` falla con *"Get Pages site failed"*.

### 5. La pipeline `.github/workflows/deploy-pages.yml`

| Parte | Qué hace |
| :--- | :--- |
| `on.push` + `workflow_dispatch` | Despliega en cada push a `master` y también a mano desde *Actions*. |
| `permissions` | `contents: read` (leer código), `pages: write` (publicar) e `id-token: write` (identidad OIDC que usa `deploy-pages`). |
| `concurrency` | Un despliegue a la vez, sin cancelar el que está en curso. |
| job `build` | `checkout` → Node 22 (lo exige Expo SDK 58) → `npm ci` → `npm run build:web:pages` → `configure-pages` → sube `dist/` como artefacto. |
| job `deploy` | `actions/deploy-pages@v5` publica el artefacto en el entorno `github-pages`. |

### 6. Comprobar el resultado

1. Pestaña **Actions** → workflow *"Deploy a GitHub Pages"* → el job `deploy` debe terminar en verde.
2. Abre `https://usuario.github.io/<repo>/` y navega por los temas.
3. Recarga con F5 en una ruta interna (`/tema3/detalle`): si carga, el paso 3 está bien hecho.

### 7. Fallos típicos

| Síntoma | Causa habitual |
| :--- | :--- |
| Página en blanco | `baseUrl` no coincide con el nombre del repositorio. |
| La portada va, pero `/tema1/sample` da 404 al recargar | Faltan los `<ruta>/index.html` del paso 3. |
| El job `deploy` falla con *"Get Pages site failed"* | Pages no está activado con origen "GitHub Actions". |
| El workflow no aparece en *Actions* | El archivo no está en `.github/workflows/` de la rama `master`. |