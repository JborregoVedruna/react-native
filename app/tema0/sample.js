/**
 * @fileoverview Laboratorio interactivo del Tema 0 (`/tema0/sample`).
 *
 * Simula el arranque de un proyecto Expo desde cero sin ejecutar nada real:
 * 1. Checklist con los 5 pasos iniciales (Node, crear proyecto, instalar,
 *    arrancar y abrir en Expo Go) más un paso OPTIONAL para el emulador Android.
 * 2. Detalle del paso seleccionado con su comando y cómo comprobarlo.
 * 3. Explorador de dependencias clave: qué instala cada grupo y en qué tema
 *    del temario se explica.
 * 4. Estructura de carpetas que genera `create-expo-app`.
 */

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import PantallaEjemplo from '../../src/components/PantallaEjemplo';
import CajaCodigo from '../../src/components/CajaCodigo';
import BotonAccion from '../../src/components/BotonAccion';
import { useProgreso } from '../../src/context/ProgresoContext';

/**
 * Pasos iniciales para pasar de una carpeta vacía a la primera pantalla en el móvil.
 * Cada paso guarda dónde se ejecuta, el comando exacto, por qué se hace y cómo
 * saber que ha funcionado.
 *
 * @type {Array<{
 *   id: string,
 *   titulo: string,
 *   lugar: string,
 *   comando: string,
 *   detalle: string,
 *   comprobacion: string
 * }>}
 */
const PASOS_INICIO = [
  {
    id: 'node',
    titulo: 'Comprobar Node.js y preparar VS Code',
    lugar: 'Terminal y VS Code',
    comando: `node -v
npm -v
# Si no aparecen versiones, instala Node.js LTS desde nodejs.org
# En VS Code instala las extensiones React Native Tools y Expo Tools`,
    detalle:
      'Expo se ejecuta con Node.js. La versión LTS incluye npm y npx, que son las herramientas con las que se descarga la CLI y se instalan las dependencias. Para el editor VS Code, instala las extensiones React Native Tools y Expo Tools (Expo Go es la app del móvil, no una extensión). No hace falta instalar Android Studio ni Xcode para empezar: basta un teléfono con Expo Go.',
    comprobacion:
      'Los dos comandos deben mostrar un número de versión (por ejemplo v22.x.x y 10.x.x) sin errores.',
  },
  {
    id: 'crear',
    titulo: 'Crear el proyecto con create-expo-app',
    lugar: 'Terminal',
    comando: `npx create-expo-app@latest TemarioReactNative
cd TemarioReactNative

# Otras plantillas con --template:
#   blank            -> JavaScript mínimo con App.js, sin navegación
#   blank-typescript -> igual que blank, con TypeScript
#   tabs             -> pestañas con Expo Router
#   bare-minimum     -> incluye carpetas nativas android/ e ios/`,
    detalle:
      'npx descarga y ejecuta la herramienta oficial de Expo sin instalarla de forma global. Sin opciones se usa la plantilla default, que crea la carpeta TemarioReactNative con la última versión del SDK de Expo, React Native, Expo Router, TypeScript, un icono de ejemplo y app.json ya configurado. Si prefieres empezar de cero sin navegación, puedes pasar --template blank (por ejemplo: npx create-expo-app@latest MiApp --template blank); crear un proyecto con la plantilla en blanco es una buena forma de practicar los componentes nativos antes de añadir rutas. cd entra en la carpeta para ejecutar el resto de comandos dentro.',
    comprobacion:
      'Dentro de la carpeta deben aparecer app/ (con blank, App.js), assets/, app.json, package.json y node_modules/.',
  },
  {
    id: 'instalar',
    titulo: 'Instalar las dependencias clave',
    lugar: 'Terminal (dentro del proyecto)',
    comando: `npx expo install expo-router react-native-safe-area-context react-native-screens \\
  expo-linking expo-constants expo-status-bar \\
  @react-native-async-storage/async-storage expo-secure-store @tanstack/react-query \\
  react-native-reanimated react-native-worklets react-native-gesture-handler`,
    detalle:
      'Usa SIEMPRE npx expo install en lugar de npm install a ciegas: Expo mira tu versión exacta de SDK y elige la versión compatible de cada librería nativa. Aquí instalamos navegación y área segura, almacenamiento local y seguro, TanStack Query y animaciones con gestos. En el explorador de la tarjeta 3 puedes ver cada grupo por separado.',
    comprobacion:
      'Al terminar, las librerías aparecen en la sección dependencies de package.json y no hay avisos de versiones incompatibles.',
  },
  {
    id: 'arrancar',
    titulo: 'Arrancar el servidor de desarrollo',
    lugar: 'Terminal (dentro del proyecto)',
    comando: `npx expo start

# Atajos de la terminal:
#   r -> recargar la app
#   a -> abrir en emulador/dispositivo Android
#   i -> abrir en simulador iOS (solo macOS)
#   w -> abrir la versión web en el navegador`,
    detalle:
      'Expo levanta un servidor de desarrollo local y muestra un código QR. Las teclas de la terminal permiten abrir la app en emulador, simulador o navegador, o recargar el bundle. Mientras el servidor siga abierto, cada archivo que guardes se recompila y se envía al dispositivo con Fast Refresh.',
    comprobacion:
      'La terminal muestra el QR y la URL del servidor (normalmente exp://192.168.x.x:8081) sin errores rojos.',
  },
  {
    id: 'expo-go',
    titulo: 'Abrir la app en Expo Go',
    lugar: 'Teléfono móvil',
    comando: `# 1) Instala Expo Go desde App Store o Google Play
# 2) Android: abre Expo Go y pulsa "Scan QR code"
# 3) iPhone: escanea el QR con la cámara del sistema
# 4) Asegúrate de que el móvil y el ordenador están en la misma red Wi-Fi`,
    detalle:
      'Expo Go descarga el bundle JavaScript del servidor y lo ejecuta en tu teléfono. Al cambiar un archivo en tu editor, la pantalla del móvil se actualiza al instante sin volver a escanear. Cuando añadas código nativo propio o quieras instalar tu propia app, tocará compilar un build (se explica en el Tema 7).',
    comprobacion:
      'Ves la pantalla inicial de la app en el móvil. Prueba a modificar un texto en app/index.js y guarda: debe cambiar al instante.',
  },
  {
    id: 'emulador-android',
    titulo: 'OPTIONAL: Emulador de Android (AVD)',
    lugar: 'Android Studio (opcional)',
    comando: `# 1) Descarga e instala Android Studio desde developer.android.com/studio
# 2) En el asistente deja marcados Android SDK, Android Emulator y
#    Android SDK Command-line Tools
# 3) More Actions -> Virtual Device Manager -> Create device
#    Elige un perfil (ej. Pixel) y una imagen del sistema Android (API reciente)
# 4) Arranca el emulador con el botón de play del Virtual Device Manager
# 5) Con el emulador encendido:
npx expo start
#    Pulsa "a" para abrir la app en el emulador`,
    detalle:
      'Si no tienes un teléfono Android a mano, el emulador te permite probar la app en el ordenador. Android Studio incluye el gestor de dispositivos virtuales (AVD): descarga una imagen del sistema Android, crea un dispositivo virtual y arráncalo. Asegúrate de tener la virtualización activada en la BIOS/UEFI (WHPX en Windows, Hypervisor.framework en macOS, KVM en Linux). Con el emulador ya encendido, Expo instala Expo Go automáticamente en él al pulsar "a". Si tienes teléfono físico, este paso es opcional.',
    comprobacion:
      'El emulador muestra la pantalla inicial de la app y, al guardar un cambio en el editor, se actualiza con Fast Refresh igual que en un teléfono real.',
  },
];

/**
 * Dependencias y grupos de paquetes recomendados en el temario.
 * Cada entrada enlaza con el tema donde se explica para qué sirve.
 *
 * @type {Array<{ id: string, nombre: string, tema: string, paraQue: string, comando: string }>}
 */
const DEPENDENCIAS_CLAVE = [
  {
    id: 'navegacion',
    nombre: 'expo-router + pantallas + área segura',
    tema: 'Tema 1 y Tema 6',
    paraQue:
      'Navegación basada en archivos con Stack, enlaces profundos (linking), constantes del proyecto y barra de estado. react-native-screens acelera las transiciones y react-native-safe-area-context protege el notch y la barra de gestos.',
    comando: `npx expo install expo-router react-native-safe-area-context \\
  react-native-screens expo-linking expo-constants expo-status-bar`,
  },
  {
    id: 'storage',
    nombre: '@react-native-async-storage/async-storage',
    tema: 'Tema 4',
    paraQue:
      'Guardar pares clave-valor de forma persistente en el dispositivo (progreso del curso, apuntes, preferencia de modo oscuro). Es el equivalente asíncrono a localStorage.',
    comando: 'npx expo install @react-native-async-storage/async-storage',
  },
  {
    id: 'secure-store',
    nombre: 'expo-secure-store',
    tema: 'Tema 4',
    paraQue:
      'Guardar datos sensibles (tokens JWT, contraseñas, claves API) cifrados en el Keychain de iOS o el Keystore de Android. No está disponible en web y está pensado para valores pequeños.',
    comando: 'npx expo install expo-secure-store',
  },
  {
    id: 'query',
    nombre: '@tanstack/react-query',
    tema: 'Tema 5',
    paraQue:
      'Gestionar datos que vienen de una API con caché, reintentos automáticos y estados de carga/error listos para la interfaz mediante useQuery y useMutation.',
    comando: 'npx expo install @tanstack/react-query',
  },
  {
    id: 'animaciones',
    nombre: 'reanimated + worklets + gesture-handler',
    tema: 'Tema 9',
    paraQue:
      'Animaciones fluidas a 60/120 FPS en el hilo nativo (useSharedValue, withTiming, withSpring) y gestos complejos como arrastrar tarjetas con GestureDetector y Gesture.Pan.',
    comando: `npx expo install react-native-reanimated \\
  react-native-worklets react-native-gesture-handler`,
  },
  {
    id: 'nativewind',
    nombre: 'nativewind + tailwindcss (opcional)',
    tema: 'Tema 3',
    paraQue:
      'Escribir clases de utilidad de Tailwind CSS (className="flex-1 bg-white p-4") en componentes de React Native. En este curso el proyecto usa StyleSheet, pero NativeWind es una alternativa muy extendida.',
    comando: 'npx expo install nativewind tailwindcss',
  },
  {
    id: 'web',
    nombre: 'react-native-web + react-dom + metro-runtime',
    tema: 'Tema 8',
    paraQue:
      'Permitir que la misma app se ejecute en el navegador y se pueda exportar como HTML estático para publicarla en GitHub Pages. create-expo-app ya suele incluirlos.',
    comando: 'npx expo install react-dom react-native-web @expo/metro-runtime',
  },
];

/**
 * Árbol de carpetas del proyecto: `app/` (solo rutas) y `src/` (código que no
 * es una pantalla). Se muestra como texto monoespaciado en la tarjeta de estructura.
 *
 * @type {string}
 */
const ESTRUCTURA_PROYECTO = `TemarioReactNative/
├── app/                  # Solo pantallas: cada archivo es una ruta
│   └── index.js          # Ruta "/" (pantalla inicial)
├── src/                  # La añadimos nosotros: código que no es una ruta
│   ├── components/       # Componentes reutilizables
│   ├── context/          # Estado global con Context
│   └── data/             # Datos estáticos (el temario)
├── assets/               # Icono, splash e imágenes
├── app.json              # Nombre, icono, orientación, web...
├── package.json          # Scripts y dependencias
└── node_modules/         # Librerías instaladas`;

/**
 * Ruta `/tema0/sample`: asistente interactivo para crear el proyecto paso a paso.
 *
 * @returns {JSX.Element} Pantalla interactiva del Tema 0.
 */
export default function Tema0Sample() {
  // Paso 1: Paleta global para respetar el modo claro/oscuro.
  const { colores } = useProgreso();

  // Paso 2: Índice del paso de inicio que se muestra en detalle (0 = primero).
  const [indicePaso, setIndicePaso] = useState(0);

  // Paso 3: Mapa de pasos marcados como hechos ({ node: true, crear: true... }).
  const [pasosCompletados, setPasosCompletados] = useState({});

  // Paso 4: Índice de la dependencia seleccionada en el explorador.
  const [indiceDependencia, setIndiceDependencia] = useState(0);

  // Paso 5: Datos derivados del paso actual y de la dependencia elegida.
  const pasoActual = PASOS_INICIO[indicePaso];
  const esPrimerPaso = indicePaso === 0;
  const esUltimoPaso = indicePaso === PASOS_INICIO.length - 1;
  const dependenciaActual = DEPENDENCIAS_CLAVE[indiceDependencia];
  const cantidadCompletados = PASOS_INICIO.filter(
    (paso) => pasosCompletados[paso.id]
  ).length;
  const porcentajeCompletado = Math.round(
    (cantidadCompletados / PASOS_INICIO.length) * 100
  );

  /**
   * Retrocede al paso anterior del checklist (sin salirse del primero).
   *
   * @returns {void}
   */
  function irPasoAnterior() {
    setIndicePaso((indice) => Math.max(0, indice - 1));
  }

  /**
   * Avanza al siguiente paso del checklist (sin pasarse del último).
   *
   * @returns {void}
   */
  function irPasoSiguiente() {
    setIndicePaso((indice) => Math.min(PASOS_INICIO.length - 1, indice + 1));
  }

  /**
   * Marca o desmarca el paso actual como completado.
   * Se usa la forma funcional de setState para no perder cambios previos.
   *
   * @returns {void}
   */
  function alternarPasoActual() {
    setPasosCompletados((mapaAnterior) => ({
      ...mapaAnterior,
      [pasoActual.id]: !mapaAnterior[pasoActual.id],
    }));
  }

  const pasoHecho = Boolean(pasosCompletados[pasoActual.id]);

  return (
    <PantallaEjemplo
      titulo="De cero a la primera pantalla"
      descripcion="Recorre los comandos que convierten una carpeta vacía en una app Expo lista para abrir en el móvil con Expo Go. Marca los pasos que ya hayas hecho en tu ordenador."
    >
      {/* ─────────────────────────────────────────────────────────────
          TARJETA 1: Checklist con barra de progreso
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          1. Checklist de inicio
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          Pasos completados: {cantidadCompletados} de {PASOS_INICIO.length} (
          {porcentajeCompletado}%)
        </Text>

        {/* Barra de progreso visual calculada con el porcentaje completado. */}
        <View
          style={[
            styles.barraFondo,
            { backgroundColor: colores.superficieSecundaria },
          ]}
        >
          <View
            style={[
              styles.barraRelleno,
              { backgroundColor: colores.exito, width: `${porcentajeCompletado}%` },
            ]}
          />
        </View>

        {/* Cada fila selecciona un paso; el icono indica si está marcado. */}
        {PASOS_INICIO.map((paso, indice) => {
          const completado = Boolean(pasosCompletados[paso.id]);
          const activo = indice === indicePaso;

          return (
            <Pressable
              key={paso.id}
              accessibilityRole="button"
              accessibilityState={{ selected: activo }}
              onPress={() => setIndicePaso(indice)}
              style={[
                styles.filaPaso,
                {
                  backgroundColor: activo
                    ? colores.superficieSecundaria
                    : 'transparent',
                  borderColor: activo ? colores.primario : colores.borde,
                },
              ]}
            >
              <Text
                style={[
                  styles.pasoTexto,
                  {
                    color: activo
                      ? colores.primario
                      : completado
                        ? colores.exito
                        : colores.textoPrincipal,
                    fontWeight: activo ? 'bold' : 'normal',
                  },
                ]}
              >
                {completado ? '✅' : '⬜'} {indice + 1}. {paso.titulo}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 2: Detalle del paso seleccionado
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          Paso {indicePaso + 1} de {PASOS_INICIO.length}: {pasoActual.titulo}
        </Text>

        {/* Insignia con el lugar donde se ejecuta el comando. */}
        <View
          style={[
            styles.insigniaLugar,
            { backgroundColor: colores.superficieSecundaria },
          ]}
        >
          <Text style={[styles.textoLugar, { color: colores.primario }]}>
            📍 {pasoActual.lugar}
          </Text>
        </View>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          {pasoActual.detalle}
        </Text>

        {/* Comando exacto que hay que escribir en la terminal. */}
        <CajaCodigo codigo={pasoActual.comando} />

        {/* Cómo comprobar que el paso ha salido bien. */}
        <Text style={[styles.comprobacion, { color: colores.exito }]}>
          ✔ Comprobación: {pasoActual.comprobacion}
        </Text>

        {/* Botón para marcar/desmarcar el paso y navegación anterior/siguiente. */}
        <View style={styles.acciones}>
          <BotonAccion
            titulo={
              pasoHecho
                ? '↩️ Marcar este paso como pendiente'
                : '✅ Marcar este paso como hecho'
            }
            tipo={pasoHecho ? 'secundario' : 'exito'}
            onPress={alternarPasoActual}
          />
          <View style={styles.filaBotones}>
            <View style={styles.botonMitad}>
              <BotonAccion
                titulo="← Anterior"
                tipo="secundario"
                deshabilitado={esPrimerPaso}
                onPress={irPasoAnterior}
              />
            </View>
            <View style={styles.botonMitad}>
              <BotonAccion
                titulo={esUltimoPaso ? 'Fin del inicio' : 'Siguiente →'}
                deshabilitado={esUltimoPaso}
                onPress={irPasoSiguiente}
              />
            </View>
          </View>
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 3: Explorador de dependencias clave
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          3. Explorador de dependencias clave
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          Pulsa cada grupo para ver para qué sirve y su comando de instalación
          con npx expo install:
        </Text>

        {/* Lista vertical de dependencias: la activa se resalta con el color primario. */}
        {DEPENDENCIAS_CLAVE.map((dependencia, indice) => {
          const activa = indice === indiceDependencia;

          return (
            <Pressable
              key={dependencia.id}
              accessibilityRole="button"
              accessibilityState={{ selected: activa }}
              onPress={() => setIndiceDependencia(indice)}
              style={[
                styles.filaDependencia,
                {
                  backgroundColor: activa
                    ? colores.superficieSecundaria
                    : 'transparent',
                  borderColor: activa ? colores.primario : colores.borde,
                },
              ]}
            >
              <Text
                style={[
                  styles.nombreDependencia,
                  {
                    color: activa ? colores.primario : colores.textoPrincipal,
                    fontWeight: activa ? 'bold' : '600',
                  },
                ]}
              >
                {dependencia.nombre}
              </Text>
              <Text style={[styles.temaDependencia, { color: colores.textoSecundario }]}>
                {dependencia.tema}
              </Text>
            </Pressable>
          );
        })}

        {/* Detalle de la dependencia seleccionada. */}
        <View
          style={[
            styles.detalleDependencia,
            { backgroundColor: colores.superficieSecundaria },
          ]}
        >
          <Text
            style={[styles.detalleTitulo, { color: colores.textoPrincipal }]}
          >
            {dependenciaActual.nombre}
          </Text>
          <Text style={[styles.detalleTexto, { color: colores.textoSecundario }]}>
            {dependenciaActual.paraQue}
          </Text>
          <Text style={[styles.detalleTema, { color: colores.primario }]}>
            Se explica en: {dependenciaActual.tema}
          </Text>
        </View>

        <CajaCodigo codigo={dependenciaActual.comando} />
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 4: Estructura de carpetas del proyecto
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          4. Estructura del proyecto: app/ y src/
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          app/ solo contiene pantallas: cada archivo es una ruta. El resto del
          código (componentes, hooks, contextos y datos) va en src/, fuera de
          app/, para que Expo Router no lo trate como una URL. package.json
          arranca con main: "expo-router/entry"; las carpetas ios/ y android/ no
          existen hasta que compilas un binario nativo. Cómo funcionan las rutas
          y el archivo _layout.js se ve en el Tema 1.
        </Text>

        <CajaCodigo codigo={ESTRUCTURA_PROYECTO} />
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
    marginBottom: 8,
  },
  texto: {
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 10,
  },
  barraFondo: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  barraRelleno: {
    height: '100%',
    borderRadius: 4,
  },
  filaPaso: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 6,
  },
  pasoTexto: {
    fontSize: 13,
    lineHeight: 18,
  },
  insigniaLugar: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 10,
  },
  textoLugar: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  comprobacion: {
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 12,
  },
  acciones: {
    gap: 10,
  },
  filaBotones: {
    flexDirection: 'row',
    gap: 10,
  },
  botonMitad: {
    flex: 1,
  },
  filaDependencia: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  nombreDependencia: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
  temaDependencia: {
    fontSize: 11,
    fontWeight: '600',
  },
  detalleDependencia: {
    padding: 12,
    borderRadius: 10,
    marginTop: 8,
    marginBottom: 10,
  },
  detalleTitulo: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  detalleTexto: {
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 6,
  },
  detalleTema: {
    fontSize: 12,
    fontWeight: '700',
  },
});
