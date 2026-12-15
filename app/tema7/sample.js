/**
 * @fileoverview Laboratorio interactivo del Tema 7 (`/tema7/sample`).
 *
 * No compila nada real: simula el proceso de compilar la app en local para
 * obtener un APK e instalarlo en un móvil Android. La publicación en tiendas
 * con EAS queda separada como parte OPTIONAL.
 *
 * Contenido:
 * 1. Selector de formas de compilar el APK en local (debug con Expo CLI,
 *    release con Gradle y EAS Build local).
 * 2. Comparativa entre Expo Go, build local debug, APK local release y EAS.
 * 3. Checklist interactivo de 5 pasos: preparar el entorno, configurar
 *    app.json/prebuild, compilar el APK, pasarlo al móvil e instalarlo.
 * 4. Detalle del paso seleccionado con su comando y su comprobación.
 * 5. Bloque de código de referencia con el flujo local completo.
 * 6. Tarjeta OPTIONAL para publicar en tiendas con EAS Build, Submit y Update.
 */

import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import PantallaEjemplo from '../../src/components/PantallaEjemplo';
import CajaCodigo from '../../src/components/CajaCodigo';
import BotonAccion from '../../src/components/BotonAccion';
import { useProgreso } from '../../src/context/ProgresoContext';

/**
 * Formas de compilar la app en local para obtener un APK.
 * Cada opción indica cuándo usarla, qué necesita, dónde deja el APK y el
 * comando exacto.
 *
 * @type {Array<{
 *   id: string,
 *   nombre: string,
 *   paraQue: string,
 *   necesita: string,
 *   salida: string,
 *   comando: string,
 *   nota: string
 * }>}
 */
const MODOS_COMPILACION = [
  {
    id: 'debug',
    nombre: 'Debug con Expo CLI',
    paraQue:
      'Es la opción rápida para desarrollar: genera android/ si no existe, compila la variante debug, la instala en el móvil conectado por USB (o en el emulador) y arranca Metro para servir el JavaScript con Fast Refresh.',
    necesita: 'Móvil con Depuración USB o emulador + Android Studio/SDK',
    salida: 'android/app/build/outputs/apk/debug/app-debug.apk',
    comando: `# Con el móvil conectado por USB o un emulador encendido
npx expo run:android --device

# La app instalada depende de Metro: para abrirla después usa
npx expo start y pulsa "a"`,
    nota: 'La variante debug no es autónoma: si desconectas el ordenador y cierras Metro no cargará el JavaScript. Para instalar la app en un móvil sin ordenador usa la opción release con Gradle.',
  },
  {
    id: 'release',
    nombre: 'APK release con Gradle',
    paraQue:
      'Genera un APK autónomo con el bundle de JavaScript ya incluido: se copia al móvil, se instala y funciona sin ordenador ni Metro. Es el camino principal de este tema para llevar la app a un teléfono Android.',
    necesita: 'Android Studio/SDK + JDK y npx expo prebuild --platform android',
    salida: 'android/app/build/outputs/apk/release/app-release.apk',
    comando: `# 1) Generar la carpeta android/ a partir de app.json
npx expo prebuild --platform android

# 2) Compilar en release
cd android
./gradlew assembleRelease   # Windows: gradlew.bat assembleRelease
cd ..`,
    nota: 'Para uso personal en tu móvil va firmado con la clave de debug de la plantilla. Para subirlo a una tienda necesitas tu propia clave de subida (se explica en la parte OPTIONAL).',
  },
  {
    id: 'eas-local',
    nombre: 'EAS Build local',
    paraQue:
      'Ejecuta en tu propia máquina el mismo tipo de build que haría la nube de Expo usando un perfil de eas.json. Con android.buildType: "apk" obtienes un APK instalable.',
    necesita: 'eas-cli, Android SDK/NDK y Linux o macOS (en Windows, mediante WSL)',
    salida: 'El .apk se copia a la carpeta actual del proyecto al terminar',
    comando: `// eas.json (perfil preview)
"preview": {
  "distribution": "internal",
  "android": { "buildType": "apk" }
}

# Compilar en local (no sube el proyecto a los servidores de Expo)
npx eas-cli build --platform android --profile preview --local`,
    nota: 'No confundas --local con el build en la nube: todo se compila en tu ordenador. EAS local no está soportado oficialmente en Windows; en Windows se usa WSL.',
  },
];

/**
 * Comparativa de los cuatro entornos por los que pasa una app Expo.
 * Sirve para decidir cuándo basta con Expo Go, cuándo conviene un APK local
 * y cuándo se elige EAS Build (publicación OPTIONAL).
 *
 * @type {Array<{
 *   id: string,
 *   nombre: string,
 *   contenedor: string,
 *   modulosNativos: string,
 *   instalar: string
 * }>}
 */
const ENTORNOS = [
  {
    id: 'expo-go',
    nombre: 'Expo Go',
    contenedor: 'App genérica de Expo (ya trae módulos fijos)',
    modulosNativos: 'Solo los incluidos en Expo Go',
    instalar: 'Se descarga de la tienda y se escanea un QR con npx expo start',
  },
  {
    id: 'debug-local',
    nombre: 'Build local en debug',
    contenedor: 'Tu propia app en modo desarrollo',
    modulosNativos: 'Todos los que añadas con npx expo install',
    instalar: 'npx expo run:android --device (instala y usa Metro)',
  },
  {
    id: 'apk-release',
    nombre: 'APK local en release',
    contenedor: 'Instalador autónomo de tu app',
    modulosNativos: 'Todos, compilados en release',
    instalar: 'gradlew assembleRelease y copiar el APK al móvil',
  },
  {
    id: 'eas',
    nombre: 'EAS Build (OPTIONAL)',
    contenedor: 'Binario firmado en la nube para tiendas',
    modulosNativos: 'Todos, con firma de distribución',
    instalar: 'eas build --profile production + eas submit',
  },
];

/**
 * Pasos recomendados para pasar del código al APK instalado en el móvil.
 * Cada paso incluye el comando exacto y qué comprobar antes de continuar.
 *
 * @type {Array<{
 *   id: string,
 *   titulo: string,
 *   donde: string,
 *   detalle: string,
 *   comando: string,
 *   comprobacion: string
 * }>}
 */
const PASOS_APK_LOCAL = [
  {
    id: 'preparar',
    titulo: 'Preparar Android Studio, SDK y JDK',
    donde: 'Android Studio y terminal',
    detalle:
      'Instala Android Studio y, en su asistente, deja marcados Android SDK, Android SDK Platform-Tools y Build-Tools. Android Studio incluye un JDK: si compilas desde la terminal, comprueba que JAVA_HOME apunta a él. Verifica la instalación con adb version y npx expo-doctor. Para instalar por USB en un móvil, activa en el teléfono las Opciones de desarrollador y la Depuración USB.',
    comando: `# Comprobar Android SDK / adb (Platform-Tools)
adb version

# Comprobar dependencias y configuración del proyecto
npx expo-doctor

# Si la terminal no encuentra el JDK, apunta JAVA_HOME al que incluye
# Android Studio (por ejemplo, .../Android Studio/jbr)`,
    comprobacion:
      'adb version muestra una versión y npx expo-doctor termina sin errores; adb devices lista tu móvil si tienes la Depuración USB activada.',
  },
  {
    id: 'configurar',
    titulo: 'Configurar app.json y generar la carpeta android/',
    donde: 'app.json y terminal',
    detalle:
      'Revisa app.json: name, slug, version, icon y, sobre todo, android.package, un identificador único como com.tuempresa.temariorn. Después ejecuta npx expo prebuild --platform android para generar la carpeta android/ con el proyecto de Gradle (Continuous Native Generation). Esa carpeta no se edita a mano; si cambias app.json o añades un módulo nativo, vuelve a generarla con --clean.',
    comando: `// app.json (fragmento)
{
  "expo": {
    "name": "Temario React Native",
    "slug": "MiApp",
    "version": "1.0.0",
    "android": { "package": "com.tuempresa.temariorn" }
  }
}

# Generar las carpetas nativas de Android
npx expo prebuild --platform android`,
    comprobacion:
      'Existe la carpeta android/ con gradlew (o gradlew.bat) y app.json tiene un android.package único.',
  },
  {
    id: 'compilar',
    titulo: 'Compilar el APK en local',
    donde: 'Carpeta android/ (Gradle)',
    detalle:
      'Entra en android/ y ejecuta Gradle en release. La primera vez descarga dependencias y puede tardar varios minutos. El APK resultante incluye el bundle de JavaScript y funciona sin Metro. Si lo que quieres es desarrollar con el móvil conectado por USB, usa npx expo run:android --device: compila e instala la variante debug y arranca Metro.',
    comando: `cd android

# macOS / Linux
./gradlew assembleRelease
# Windows
# gradlew.bat assembleRelease

cd ..

# Alternativa para desarrollo con USB (variante debug + Metro):
# npx expo run:android --device`,
    comprobacion:
      'Termina con BUILD SUCCESSFUL y existe android/app/build/outputs/apk/release/app-release.apk.',
  },
  {
    id: 'pasar',
    titulo: 'Pasar el APK al móvil',
    donde: 'USB o adb',
    detalle:
      'Conecta el teléfono por USB en modo transferencia de archivos y copia app-release.apk a la carpeta Descargas. Si prefieres instalarlo desde la terminal, activa la Depuración USB y usa adb install -r: adb devices debe listar antes tu dispositivo.',
    comando: `# Opción A: copiar el archivo por USB (modo transferencia de archivos)
# a la carpeta Descargas del móvil

# Opción B: instalarlo directamente desde el ordenador con adb
adb devices
adb install -r android/app/build/outputs/apk/release/app-release.apk`,
    comprobacion:
      'adb devices muestra tu dispositivo como "device" o el archivo app-release.apk aparece en Descargas en el gestor de archivos del móvil.',
  },
  {
    id: 'instalar',
    titulo: 'Instalar y probar la app en el móvil',
    donde: 'Móvil Android',
    detalle:
      'Abre el archivo desde el gestor de archivos del teléfono. Android pedirá permitir "Instalar apps desconocidas" para esa aplicación; acepta. Si Play Protect avisa de que no reconoce la app, pulsa "Instalar de todas formas". Para actualizar con el mismo paquete basta reinstalar; si cambias de firma, desinstala antes la versión anterior. Al abrirla ya no necesita Expo Go ni ordenador.',
    comando: `# En el móvil:
# 1. Abrir Descargas -> app-release.apk
# 2. Permitir instalar apps desconocidas para el gestor de archivos
# 3. Play Protect -> Instalar de todas formas
# 4. Abrir "Temario React Native"

# Si falla la instalación por una firma distinta:
adb uninstall com.tuempresa.temariorn`,
    comprobacion:
      'La app aparece en el cajón de aplicaciones con su icono y se abre sin pedir Expo Go ni Metro.',
  },
];

/**
 * Perfiles de `eas.json` para la parte OPTIONAL de publicación en tiendas.
 * La app local no los necesita: solo se usan al compilar en la nube con EAS.
 *
 * @type {Array<{
 *   id: string,
 *   nombre: string,
 *   paraQue: string,
 *   distribucion: string,
 *   formato: string,
 *   comando: string,
 *   configuracion: string
 * }>}
 */
const PERFILES_EAS = [
  {
    id: 'development',
    nombre: 'development',
    paraQue:
      'Crea un Development Client (una versión de desarrollo de tu propia app) para probar módulos nativos que Expo Go no incluye. Se instala en el móvil o emulador y se conecta a Metro igual que Expo Go, conservando Fast Refresh.',
    distribucion: 'internal',
    formato: 'Development Client (developmentClient: true)',
    comando: 'eas build --platform android --profile development',
    configuracion: `"development": {
  "developmentClient": true,
  "distribution": "internal"
}`,
  },
  {
    id: 'preview',
    nombre: 'preview',
    paraQue:
      'Genera un instalador interno para testers o QA sin pasar por las tiendas. En Android pide un APK instalable con un QR; en iOS se firma con un perfil de aprovisionamiento interno.',
    distribucion: 'internal',
    formato: 'APK en Android / build interno en iOS',
    comando: 'eas build --platform android --profile preview',
    configuracion: `"preview": {
  "distribution": "internal",
  "android": { "buildType": "apk" }
}`,
  },
  {
    id: 'production',
    nombre: 'production',
    paraQue:
      'Genera el paquete listo para publicar en las tiendas: Android en formato .aab (Android App Bundle) e iOS en .ipa. Con autoIncrement el número de build sube solo en cada compilación para que App Store y Google Play acepten la nueva subida.',
    distribucion: 'store',
    formato: '.aab en Android / .ipa en iOS',
    comando: 'eas build --platform all --profile production',
    configuracion: `"production": {
  "autoIncrement": true,
  "android": { "buildType": "app-bundle" }
}`,
  },
];

/**
 * Ruta `/tema7/sample`: simulador interactivo de compilación local e
 * instalación del APK, con la publicación en tiendas como parte OPTIONAL.
 *
 * @returns {JSX.Element} Pantalla interactiva del Tema 7.
 */
export default function Tema7Sample() {
  // Paso 1: Paleta global para respetar el modo claro/oscuro.
  const { colores } = useProgreso();

  // Paso 2: Forma de compilación local seleccionada en la tarjeta 1.
  const [indiceModo, setIndiceModo] = useState(0);

  // Paso 3: Índice del paso del checklist que se muestra en detalle.
  const [indicePaso, setIndicePaso] = useState(0);

  // Paso 4: Mapa de pasos marcados como hechos por el alumno ({ preparar: true... }).
  const [pasosCompletados, setPasosCompletados] = useState({});

  // Paso 5: Perfil de EAS seleccionado en la tarjeta OPTIONAL de publicación.
  const [indicePerfil, setIndicePerfil] = useState(0);

  // Paso 6: Datos derivados del modo, paso, perfil y progreso actuales.
  const modoActual = MODOS_COMPILACION[indiceModo];
  const pasoActual = PASOS_APK_LOCAL[indicePaso];
  const perfilActual = PERFILES_EAS[indicePerfil];
  const esPrimerPaso = indicePaso === 0;
  const esUltimoPaso = indicePaso === PASOS_APK_LOCAL.length - 1;
  const cantidadCompletados = PASOS_APK_LOCAL.filter(
    (paso) => pasosCompletados[paso.id]
  ).length;
  const porcentajeCompletado = Math.round(
    (cantidadCompletados / PASOS_APK_LOCAL.length) * 100
  );
  const pasoHecho = Boolean(pasosCompletados[pasoActual.id]);

  /**
   * Retrocede al paso anterior del checklist sin salirse del primero.
   *
   * @returns {void}
   */
  function irPasoAnterior() {
    setIndicePaso((indice) => Math.max(0, indice - 1));
  }

  /**
   * Avanza al siguiente paso del checklist sin pasarse del último.
   *
   * @returns {void}
   */
  function irPasoSiguiente() {
    setIndicePaso((indice) => Math.min(PASOS_APK_LOCAL.length - 1, indice + 1));
  }

  /**
   * Marca o desmarca el paso actual como completado usando la forma funcional
   * de setState para no perder cambios anteriores.
   *
   * @returns {void}
   */
  function alternarPasoActual() {
    setPasosCompletados((mapaAnterior) => ({
      ...mapaAnterior,
      [pasoActual.id]: !mapaAnterior[pasoActual.id],
    }));
  }

  return (
    <PantallaEjemplo
      titulo="Compila tu APK en local e instálalo en el móvil"
      descripcion="Elige cómo compilar en local, recorre el checklist hasta tener el APK instalado en tu Android y, si quieres, consulta la parte OPTIONAL de publicación en tiendas con EAS."
    >
      {/* ─────────────────────────────────────────────────────────────
          TARJETA 1: Selector de formas de compilar en local
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          1. Formas de compilar el APK en local
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          Para tener un APK en tu ordenador hay tres caminos. Elige uno para ver
          cuándo usarlo, qué necesita, dónde deja el archivo y con qué comando
          se lanza:
        </Text>

        {/* Chips para seleccionar la forma de compilación local. */}
        <View style={styles.opcionesFila}>
          {MODOS_COMPILACION.map((modo, indice) => {
            const activo = indice === indiceModo;

            return (
              <Pressable
                key={modo.id}
                accessibilityRole="button"
                accessibilityState={{ selected: activo }}
                onPress={() => setIndiceModo(indice)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: activo
                      ? colores.primario
                      : colores.superficie,
                    borderColor: activo ? colores.primario : colores.borde,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipTexto,
                    { color: activo ? '#ffffff' : colores.textoSecundario },
                  ]}
                >
                  {modo.nombre}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Detalle del modo de compilación seleccionado. */}
        <View
          style={[
            styles.detallePerfil,
            { backgroundColor: colores.superficieSecundaria },
          ]}
        >
          <Text style={[styles.detalleTitulo, { color: colores.textoPrincipal }]}>
            {modoActual.nombre}
          </Text>
          <Text style={[styles.detalleTexto, { color: colores.textoSecundario }]}>
            {modoActual.paraQue}
          </Text>

          <View style={styles.filaDato}>
            <Text style={[styles.etiqueta, { color: colores.textoSecundario }]}>
              Necesita
            </Text>
            <Text style={[styles.valor, { color: colores.primario }]}>
              {modoActual.necesita}
            </Text>
          </View>
          <View style={styles.filaDato}>
            <Text style={[styles.etiqueta, { color: colores.textoSecundario }]}>
              APK en
            </Text>
            <Text style={[styles.valor, { color: colores.primario }]}>
              {modoActual.salida}
            </Text>
          </View>
        </View>

        {/* Comando del modo seleccionado y nota práctica. */}
        <CajaCodigo codigo={modoActual.comando} />
        <Text style={[styles.detalleTexto, { color: colores.textoSecundario }]}>
          {modoActual.nota}
        </Text>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 2: Comparativa de entornos
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          2. Expo Go, debug local, APK release y EAS
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          Expo Go basta para aprender y prototipar, pero no genera tu propio
          instalador. Un build local en debug sirve para desarrollar con USB; el
          APK local en release es autónomo; EAS es la vía opcional para tiendas:
        </Text>

        {ENTORNOS.map((entorno) => (
          <View
            key={entorno.id}
            style={[
              styles.filaEntorno,
              {
                backgroundColor: colores.superficieSecundaria,
                borderColor: colores.borde,
              },
            ]}
          >
            <Text style={[styles.entornoTitulo, { color: colores.primario }]}>
              {entorno.nombre}
            </Text>
            <Text style={[styles.entornoTexto, { color: colores.textoPrincipal }]}>
              {entorno.contenedor}
            </Text>
            <Text style={[styles.entornoTexto, { color: colores.textoSecundario }]}>
              Módulos nativos: {entorno.modulosNativos}
            </Text>
            <Text style={[styles.entornoTexto, { color: colores.textoSecundario }]}>
              Cómo se usa: {entorno.instalar}
            </Text>
          </View>
        ))}
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 3: Checklist del APK local
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          3. Checklist: del código al APK en el móvil
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          Pasos completados: {cantidadCompletados} de {PASOS_APK_LOCAL.length}{' '}
          ({porcentajeCompletado}%)
        </Text>

        {/* Barra de progreso visual del checklist. */}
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

        {/* Lista de pasos: pulsar uno lo selecciona para ver su detalle. */}
        {PASOS_APK_LOCAL.map((paso, indice) => {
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
          TARJETA 4: Detalle del paso seleccionado
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          Paso {indicePaso + 1} de {PASOS_APK_LOCAL.length}: {pasoActual.titulo}
        </Text>

        {/* Insignia con el lugar donde se ejecuta el paso. */}
        <View
          style={[
            styles.insigniaLugar,
            { backgroundColor: colores.superficieSecundaria },
          ]}
        >
          <Text style={[styles.textoLugar, { color: colores.primario }]}>
            📍 {pasoActual.donde}
          </Text>
        </View>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          {pasoActual.detalle}
        </Text>

        {/* Comandos exactos del paso. */}
        <CajaCodigo codigo={pasoActual.comando} />

        {/* Cómo comprobar que el paso ha salido bien. */}
        <Text style={[styles.comprobacion, { color: colores.exito }]}>
          ✔ Comprobación: {pasoActual.comprobacion}
        </Text>

        {/* Acciones para marcar el paso y navegar entre pasos. */}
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
                titulo={esUltimoPaso ? 'Fin del checklist' : 'Siguiente →'}
                deshabilitado={esUltimoPaso}
                onPress={irPasoSiguiente}
              />
            </View>
          </View>
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 5: Código de referencia local
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          5. Código de referencia: compilar e instalar en local
        </Text>

        <CajaCodigo
          codigo={`// app.json (datos para compilar e instalar)
{
  "expo": {
    "name": "Temario React Native",
    "slug": "MiApp",
    "version": "1.0.0",
    "icon": "./assets/icon.png",
    "android": { "package": "com.tuempresa.temariorn" }
  }
}

# 1) Generar las carpetas nativas (CNG: android/ no se edita a mano)
npx expo prebuild --platform android

# 2A) Opción rápida para desarrollar: compila debug, instala por USB y abre Metro
npx expo run:android --device
#    APK debug: android/app/build/outputs/apk/debug/app-debug.apk

# 2B) APK autónomo (release): incluye el JavaScript y funciona sin ordenador
cd android
./gradlew assembleRelease       # Windows: gradlew.bat assembleRelease
cd ..
#    APK final: android/app/build/outputs/apk/release/app-release.apk

# 3) Copiar el APK al móvil por USB (modo transferencia de archivos)
#    y abrirlo desde el gestor de archivos, o instalar con adb:
adb devices
adb install -r android/app/build/outputs/apk/release/app-release.apk`}
        />
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 6 (OPTIONAL): Publicación en tiendas con EAS
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          OPTIONAL. Publicar en tiendas con EAS Build
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          Esta parte es opcional: para instalar tu APK en tus propios móviles no
          la necesitas. Si quieres distribuir la app en Google Play o App Store,
          EAS compila en la nube con perfiles de eas.json y gestiona las
          credenciales de firma. Elige un perfil para ver qué genera:
        </Text>

        {/* Chips para seleccionar el perfil de publicación. */}
        <View style={styles.opcionesFila}>
          {PERFILES_EAS.map((perfil, indice) => {
            const activo = indice === indicePerfil;

            return (
              <Pressable
                key={perfil.id}
                accessibilityRole="button"
                accessibilityState={{ selected: activo }}
                onPress={() => setIndicePerfil(indice)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: activo
                      ? colores.primario
                      : colores.superficie,
                    borderColor: activo ? colores.primario : colores.borde,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.chipTexto,
                    { color: activo ? '#ffffff' : colores.textoSecundario },
                  ]}
                >
                  {perfil.nombre}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Detalle del perfil de publicación seleccionado. */}
        <View
          style={[
            styles.detallePerfil,
            { backgroundColor: colores.superficieSecundaria },
          ]}
        >
          <Text style={[styles.detalleTitulo, { color: colores.textoPrincipal }]}>
            Perfil "{perfilActual.nombre}"
          </Text>
          <Text style={[styles.detalleTexto, { color: colores.textoSecundario }]}>
            {perfilActual.paraQue}
          </Text>

          <View style={styles.filaDato}>
            <Text style={[styles.etiqueta, { color: colores.textoSecundario }]}>
              Distribución
            </Text>
            <Text style={[styles.valor, { color: colores.primario }]}>
              {perfilActual.distribucion}
            </Text>
          </View>
          <View style={styles.filaDato}>
            <Text style={[styles.etiqueta, { color: colores.textoSecundario }]}>
              Formato
            </Text>
            <Text style={[styles.valor, { color: colores.primario }]}>
              {perfilActual.formato}
            </Text>
          </View>
        </View>

        <CajaCodigo
          codigo={`// eas.json -> "build"\n${perfilActual.configuracion}\n\n# Compilar en la nube de Expo con este perfil\n${perfilActual.comando}`}
        />

        <CajaCodigo
          codigo={`# Flujo OPTIONAL completo con EAS
npm install -g eas-cli
eas login
eas build:configure

eas build --platform android --profile production   # .aab
eas submit --platform android --profile production  # Google Play

# Cambios solo de JavaScript/assets sin revisión de tienda (OTA)
eas update --branch production --message "Corrección de apuntes"`}
        />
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
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 12,
  },
  opcionesFila: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipTexto: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  detallePerfil: {
    padding: 12,
    borderRadius: 10,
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
    marginBottom: 10,
  },
  filaDato: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
    gap: 12,
  },
  etiqueta: {
    fontSize: 12,
    fontWeight: '600',
  },
  valor: {
    flex: 1,
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'right',
  },
  filaEntorno: {
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 8,
    gap: 4,
  },
  entornoTitulo: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  entornoTexto: {
    fontSize: 12,
    lineHeight: 18,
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
});
