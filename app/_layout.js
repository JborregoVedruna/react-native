/**
 * @fileoverview Layout raíz de Expo Router (`app/_layout.js`).
 * Configura los proveedores globales (GestureHandlerRootView,
 * QueryClientProvider, SafeAreaProvider y ProgresoProvider), la barra de estado
 * (StatusBar) y el Stack, la pila de pantallas compartida por todas las rutas.
 */

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ProgresoProvider, useProgreso } from '../src/context/ProgresoContext';

/**
 * Cliente de TanStack Query compartido por toda la app (Tema 5).
 *
 * Se crea UNA sola vez, fuera del componente, porque guarda la caché de las
 * consultas: si se creara dentro de `RootLayout` se reiniciaría en cada render
 * y se perderían los datos descargados.
 *
 * @type {QueryClient}
 */
const clienteConsultas = new QueryClient({
  defaultOptions: {
    queries: {
      // Si la petición falla por red, reintenta una sola vez (por defecto reintenta 3).
      retry: 1,
      // Durante 60 s los datos se consideran frescos y no se vuelven a pedir.
      staleTime: 60 * 1000,
      // En web evita que se relancen peticiones solo por volver a la pestaña.
      refetchOnWindowFocus: false,
    },
  },
});

/**
 * Componente interno que configura el Stack (la pila de pantallas) leyendo el
 * tema claro/oscuro desde `ProgresoContext`.
 * Se separa de `RootLayout` porque `useProgreso()` debe ejecutarse dentro de `ProgresoProvider`.
 *
 * @returns {JSX.Element} Stack con todas las pantallas registradas.
 */
function StackNavegacion() {
  // Paso 1: Leer el modo oscuro y los colores globales para estilizar la barra superior.
  const { modoOscuro, colores } = useProgreso();

  return (
    <>
      {/* Paso 2: Ajustar el color de los iconos del sistema (hora, batería) según el tema */}
      <StatusBar style="light" backgroundColor={colores.headerFondo} />

      {/* Paso 3: Configurar el Stack con opciones comunes para todas las cabeceras */}
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colores.headerFondo },
          headerTintColor: colores.headerTexto,
          headerTitleStyle: { fontWeight: 'bold' },
          contentStyle: { backgroundColor: colores.fondo },
        }}
      >
        {/* Pantalla de bienvenida e índice de temas (ruta "/") */}
        <Stack.Screen
          name="index"
          options={{ title: 'Asignatura React Native' }}
        />

        {/* Tema 0: Crear el proyecto e instalar dependencias clave */}
        <Stack.Screen
          name="tema0/index"
          options={{ title: 'Tema 0: Crear Proyecto' }}
        />
        <Stack.Screen
          name="tema0/sample"
          options={{ title: 'Ejemplo Práctico T0' }}
        />

        {/* Tema 1: Componentes Nativos */}
        <Stack.Screen
          name="tema1/index"
          options={{ title: 'Tema 1: Componentes Nativos' }}
        />
        <Stack.Screen
          name="tema1/sample"
          options={{ title: 'Ejemplo Práctico T1' }}
        />

        {/* Tema 2: Estilos, Flexbox y NativeWind */}
        <Stack.Screen
          name="tema2/index"
          options={{ title: 'Tema 2: Estilos y Flexbox' }}
        />
        <Stack.Screen
          name="tema2/sample"
          options={{ title: 'Ejemplo Práctico T2' }}
        />

        {/* Tema 3: Navegación con Expo Router */}
        <Stack.Screen
          name="tema3/index"
          options={{ title: 'Tema 3: Expo Router' }}
        />
        <Stack.Screen
          name="tema3/sample"
          options={{ title: 'Ejemplo Práctico T3' }}
        />
        <Stack.Screen
          name="tema3/detalle"
          options={{ title: 'Detalle con parámetros' }}
        />

        {/* Tema 4: Persistencia local (AsyncStorage, SecureStore y useContext) */}
        <Stack.Screen
          name="tema4/index"
          options={{ title: 'Tema 4: Persistencia' }}
        />
        <Stack.Screen
          name="tema4/sample"
          options={{ title: 'Ejemplo Práctico T4' }}
        />

        {/* Tema 5: TanStack Query (React Query) */}
        <Stack.Screen
          name="tema5/index"
          options={{ title: 'Tema 5: React Query' }}
        />
        <Stack.Screen
          name="tema5/sample"
          options={{ title: 'Ejemplo Práctico T5' }}
        />

        {/* Tema 6: Área Segura, Teclado y Ciclo de Vida */}
        <Stack.Screen
          name="tema6/index"
          options={{ title: 'Tema 6: SafeArea y Teclado' }}
        />
        <Stack.Screen
          name="tema6/sample"
          options={{ title: 'Ejemplo Práctico T6' }}
        />

        {/* Tema 7: Compilación local (APK para el móvil; publicación OPTIONAL) */}
        <Stack.Screen
          name="tema7/index"
          options={{ title: 'Tema 7: Build local y APK' }}
        />
        <Stack.Screen
          name="tema7/sample"
          options={{ title: 'Ejemplo Práctico T7' }}
        />

        {/* Tema 8: Despliegue en GitHub Pages */}
        <Stack.Screen
          name="tema8/index"
          options={{ title: 'Tema 8: GitHub Pages' }}
        />
        <Stack.Screen
          name="tema8/sample"
          options={{ title: 'Ejemplo Práctico T8' }}
        />

        {/* Tema 9: Componentes Extra y Animaciones */}
        <Stack.Screen
          name="tema9/index"
          options={{ title: 'Tema 9: Componentes Extra' }}
        />
        <Stack.Screen
          name="tema9/sample"
          options={{ title: 'Ejemplo Práctico T9' }}
        />
      </Stack>
    </>
  );
}

/**
 * Componente raíz de la aplicación exportado por defecto para Expo Router.
 * Envuelve toda la navegación con los proveedores globales.
 *
 * @returns {JSX.Element} Árbol raíz de la aplicación.
 */
export default function RootLayout() {
  return (
    // Paso 1: GestureHandlerRootView permite detectar gestos nativos en las
    //         pantallas hijas (demo de Gesture Handler del Tema 9).
    //         Debe ser el contenedor más externo y ocupar toda la pantalla.
    <GestureHandlerRootView style={{ flex: 1 }}>
      {/* Paso 2: QueryClientProvider deja disponible la caché de TanStack Query en
          cualquier pantalla (se usa en el laboratorio del Tema 5). */}
      <QueryClientProvider client={clienteConsultas}>
        {/* Paso 3: SafeAreaProvider calcula las zonas seguras (notch, barra de
            gestos) para SafeAreaView y useSafeAreaInsets (Tema 6). */}
        <SafeAreaProvider>
          {/* Paso 4: ProgresoProvider guarda en AsyncStorage el progreso y el
              modo claro/oscuro de toda la app (Temas 4 y 6). */}
          <ProgresoProvider>
            <StackNavegacion />
          </ProgresoProvider>
        </SafeAreaProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
