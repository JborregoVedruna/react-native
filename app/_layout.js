/**
 * @fileoverview Layout raíz de Expo Router (`app/_layout.js`).
 * Configura los proveedores globales (SafeAreaProvider y ProgresoProvider),
 * la barra de estado (StatusBar) y el navegador tipo pila (Stack) para todas las rutas.
 */

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ProgresoProvider, useProgreso } from '../src/context/ProgresoContext';

/**
 * Componente interno que configura el navegador Stack leyendo el tema claro/oscuro
 * desde `ProgresoContext`.
 * Se separa de `RootLayout` porque `useProgreso()` debe ejecutarse dentro de `ProgresoProvider`.
 *
 * @returns {JSX.Element} Navegador Stack con todas las pantallas registradas.
 */
function StackNavegacion() {
  // Paso 1: Leer el modo oscuro y los colores globales para estilizar la barra superior.
  const { modoOscuro, colores } = useProgreso();

  return (
    <>
      {/* Paso 2: Ajustar el color de los iconos del sistema (hora, batería) según el tema */}
      <StatusBar style="light" backgroundColor={colores.headerFondo} />

      {/* Paso 3: Configurar el Stack Navigator con opciones comunes para todas las cabeceras */}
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

        {/* Tema 1: Componentes Nativos */}
        <Stack.Screen
          name="tema1/index"
          options={{ title: 'Tema 1: Fundamentos' }}
        />
        <Stack.Screen
          name="tema1/sample"
          options={{ title: 'Ejemplo Práctico T1' }}
        />

        {/* Tema 2: Estilos y Flexbox */}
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

        {/* Tema 4: Persistencia y Área Segura */}
        <Stack.Screen
          name="tema4/index"
          options={{ title: 'Tema 4: Persistencia y SafeArea' }}
        />
        <Stack.Screen
          name="tema4/sample"
          options={{ title: 'Ejemplo Práctico T4' }}
        />

        {/* Tema 5: Detalles de Producción */}
        <Stack.Screen
          name="tema5/index"
          options={{ title: 'Tema 5: Producción' }}
        />
        <Stack.Screen
          name="tema5/sample"
          options={{ title: 'Ejemplo Práctico T5' }}
        />
      </Stack>
    </>
  );
}

/**
 * Componente raíz de la aplicación exportado por defecto para Expo Router.
 * Envuelve toda la navegación con `SafeAreaProvider` y `ProgresoProvider`.
 *
 * @returns {JSX.Element} Árbol raíz de la aplicación.
 */
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ProgresoProvider>
        <StackNavegacion />
      </ProgresoProvider>
    </SafeAreaProvider>
  );
}
