/**
 * @fileoverview Laboratorio interactivo del Tema 7 (`/tema7/sample`).
 *
 * No compila nada real (eso se hace en la nube de Expo con `eas build`):
 * 1. Selector interactivo de los perfiles de `eas.json` (development, preview y production).
 * 2. Comparativa entre Expo Go, Development Build y los binarios de preview/production.
 * 3. Checklist de publicación (iniciar sesión, configurar, compilar, enviar y actualizar).
 * 4. Bloque de código de referencia con `eas.json`, `app.json` y los comandos EAS.
 */

import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import PantallaEjemplo from '../../src/components/PantallaEjemplo';
import CajaCodigo from '../../src/components/CajaCodigo';
import BotonAccion from '../../src/components/BotonAccion';
import { useProgreso } from '../../src/context/ProgresoContext';

/**
 * Perfiles que se pueden declarar dentro de `build` en `eas.json`.
 * Cada perfil responde a una necesidad distinta: desarrollar con módulos nativos,
 * repartir una versión interna a testers o generar el paquete para las tiendas.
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
      'Crea un Development Client (una versión de desarrollo de tu propia app) para probar módulos nativos que Expo Go no incluye. Se instala en el móvil o emulador y se conecta al servidor de Metro igual que Expo Go, conservando Fast Refresh.',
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
      'Genera un instalador interno para testers o QA sin pasar por las tiendas. En Android se suele pedir un APK instalable directamente con un QR; en iOS se firma con un perfil de aprovisionamiento interno.',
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
 * Comparativa de los cuatro entornos por los que pasa una app Expo.
 * Sirve para decidir cuándo basta con Expo Go y cuándo hace falta un build propio.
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
    instalar: 'Se descarga de la tienda y se escanea un QR',
  },
  {
    id: 'development-build',
    nombre: 'Development Build',
    contenedor: 'Tu propia app en modo desarrollo',
    modulosNativos: 'Todos los que añadas con npx expo install',
    instalar: 'Se compila con eas build --profile development',
  },
  {
    id: 'preview',
    nombre: 'Preview',
    contenedor: 'Instalador interno de tu app',
    modulosNativos: 'Todos, ya compilados en release',
    instalar: 'Se compila con eas build --profile preview (APK/QR)',
  },
  {
    id: 'production',
    nombre: 'Production',
    contenedor: 'Paquete firmado para tiendas',
    modulosNativos: 'Todos, con firma de distribución',
    instalar: 'eas build --profile production + eas submit',
  },
];

/**
 * Pasos recomendados para llevar la app de Expo Go a las tiendas.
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
const PASOS_PUBLICACION = [
  {
    id: 'cli',
    titulo: 'Instalar EAS CLI e iniciar sesión',
    donde: 'Terminal de tu ordenador',
    detalle:
      'EAS CLI es la herramienta oficial de Expo para compilar, enviar a tiendas y publicar actualizaciones. Se instala de forma global con npm (o se ejecuta con npx eas-cli). Después inicia sesión con tu cuenta de Expo y comprueba con whoami que estás identificado.',
    comando: `npm install -g eas-cli
eas login
eas whoami`,
    comprobacion:
      'eas whoami muestra tu nombre de usuario de Expo sin pedir credenciales de nuevo.',
  },
  {
    id: 'configurar',
    titulo: 'Configurar el proyecto y sus identificadores',
    donde: 'app.json y eas.json',
    detalle:
      'eas build:configure crea eas.json y vincula el proyecto con tu cuenta de Expo (añade un projectId). Antes de compilar revisa app.json: name, slug, version, icono y, sobre todo, ios.bundleIdentifier y android.package, que deben ser identificadores únicos que no se repitan en las tiendas. Las carpetas ios/ y android/ no se editan a mano: se generan al compilar.',
    comando: `eas build:configure

# app.json (fragmento)
# "ios": { "bundleIdentifier": "com.tuempresa.temariorn" }
# "android": { "package": "com.tuempresa.temariorn" }`,
    comprobacion:
      'Existen eas.json y un projectId en app.json; bundleIdentifier y package están completos y son únicos.',
  },
  {
    id: 'compilar',
    titulo: 'Compilar en la nube con eas build',
    donde: 'Servidores de Expo',
    detalle:
      'El comando sube tu código, elige el perfil indicado con --profile y compila el binario en los servidores de Expo (no necesitas un Mac para iOS). La primera vez EAS genera y guarda las credenciales de firma (keystore de Android, certificados de iOS) de forma automática. Al terminar ofrece un enlace y un QR de descarga.',
    comando: `eas build --platform android --profile preview
eas build --platform ios --profile production
eas build --platform all --profile production
eas build:list`,
    comprobacion:
      'La terminal muestra un enlace al build, un QR para instalar el APK de preview y el estado finishes sin errores.',
  },
  {
    id: 'enviar',
    titulo: 'Enviar a Google Play y App Store con eas submit',
    donde: 'Google Play Console / App Store Connect',
    detalle:
      'eas submit sube automáticamente el último build de production a Google Play Console o a App Store Connect. En Android necesita la cuenta de servicio de Google Play configurada; en iOS requiere una cuenta de Apple Developer y pasa por la revisión de Apple antes de publicarse.',
    comando: `eas submit --platform android --profile production
eas submit --platform ios --profile production`,
    comprobacion:
      'El build aparece en Google Play Console (pista de pruebas) o en App Store Connect (TestFlight) listo para revisión.',
  },
  {
    id: 'actualizar',
    titulo: 'Publicar cambios JS sin revisión con eas update',
    donde: 'Actualización OTA (Over The Air)',
    detalle:
      'Si solo cambias JavaScript, estilos o assets (no añades ni actualizas código nativo), eas update publica esa nueva versión en un canal por OTA: los usuarios la reciben al abrir la app sin reinstalar. Si cambias módulos nativos, permisos o la versión, hay que volver a compilar con eas build y enviar a las tiendas.',
    comando: `eas update --branch production --message "Corrección de apuntes"
eas update:list`,
    comprobacion:
      'eas update:list muestra la actualización publicada en la rama production y la app la descarga al reabrirse.',
  },
];

/**
 * Ruta `/tema7/sample`: simulador interactivo de EAS Build y publicación.
 *
 * @returns {JSX.Element} Pantalla interactiva del Tema 7.
 */
export default function Tema7Sample() {
  // Paso 1: Paleta global para respetar el modo claro/oscuro.
  const { colores } = useProgreso();

  // Paso 2: Perfil de eas.json seleccionado en el selector de la tarjeta 1.
  const [indicePerfil, setIndicePerfil] = useState(0);

  // Paso 3: Índice del paso de publicación que se muestra en detalle.
  const [indicePaso, setIndicePaso] = useState(0);

  // Paso 4: Mapa de pasos marcados como hechos por el alumno ({ cli: true... }).
  const [pasosCompletados, setPasosCompletados] = useState({});

  // Paso 5: Datos derivados del perfil, paso y progreso actuales.
  const perfilActual = PERFILES_EAS[indicePerfil];
  const pasoActual = PASOS_PUBLICACION[indicePaso];
  const esPrimerPaso = indicePaso === 0;
  const esUltimoPaso = indicePaso === PASOS_PUBLICACION.length - 1;
  const cantidadCompletados = PASOS_PUBLICACION.filter(
    (paso) => pasosCompletados[paso.id]
  ).length;
  const porcentajeCompletado = Math.round(
    (cantidadCompletados / PASOS_PUBLICACION.length) * 100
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
    setIndicePaso((indice) => Math.min(PASOS_PUBLICACION.length - 1, indice + 1));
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
      titulo="De Expo Go a las tiendas con EAS Build"
      descripcion="Elige un perfil de eas.json, compara los entornos de compilación y recorre el checklist para publicar tu app en Google Play y App Store."
    >
      {/* ─────────────────────────────────────────────────────────────
          TARJETA 1: Selector de perfiles de eas.json
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          1. Perfiles de eas.json
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          eas.json agrupa la configuración de compilación en perfiles. Elige uno
          para ver para qué sirve, qué formato genera y con qué comando se lanza:
        </Text>

        {/* Chips para seleccionar el perfil de compilación. */}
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

        {/* Detalle del perfil seleccionado. */}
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

        {/* Configuración del perfil y comando para lanzarlo. */}
        <CajaCodigo
          codigo={`// eas.json → "build"\n${perfilActual.configuracion}\n\n# Compilar con este perfil\n${perfilActual.comando}`}
        />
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
          2. Expo Go, Development Build, Preview y Production
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          Expo Go basta para aprender y prototipar, pero no puede incluir
          módulos nativos propios ni generar los paquetes que piden las tiendas.
          Estas son las diferencias clave:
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
          TARJETA 3: Checklist de publicación
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          3. Checklist de publicación
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          Pasos completados: {cantidadCompletados} de {PASOS_PUBLICACION.length}{' '}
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
        {PASOS_PUBLICACION.map((paso, indice) => {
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
          TARJETA 4: Detalle del paso de publicación seleccionado
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          Paso {indicePaso + 1} de {PASOS_PUBLICACION.length}: {pasoActual.titulo}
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
          TARJETA 5: Código de referencia completo
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          5. Código de referencia
        </Text>

        <CajaCodigo
          codigo={`// eas.json (perfiles de compilación)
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

// app.json (identificadores únicos para las tiendas)
{
  "expo": {
    "name": "Temario React Native",
    "slug": "MiApp",
    "version": "1.0.0",
    "ios": { "bundleIdentifier": "com.tuempresa.temariorn" },
    "android": { "package": "com.tuempresa.temariorn" }
  }
}

# Flujo completo con EAS
npm install -g eas-cli
eas login
eas build:configure

eas build --platform android --profile preview
eas build --platform all --profile production

eas submit --platform android --profile production
eas submit --platform ios --profile production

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
