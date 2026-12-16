/**
 * @fileoverview Laboratorio interactivo del Tema 8 (`/tema8/sample`).
 *
 * No ejecuta ningún despliegue real (eso lo hace GitHub Actions): simula paso a
 * paso la configuración necesaria (app.json con baseUrl, activar Pages con
 * origen GitHub Actions, añadir la pipeline y hacer push) para que el alumno vea
 * qué archivo se toca en cada paso, qué hace el workflow y qué se comprueba en
 * GitHub. No hay ningún paso de compilación manual ni carpeta dist local: la
 * pipeline se encarga de compilar y publicar en la nube.
 */

import { useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import PantallaEjemplo from '../../src/components/PantallaEjemplo';
import CajaCodigo from '../../src/components/CajaCodigo';
import BotonAccion from '../../src/components/BotonAccion';
import { useProgreso } from '../../src/context/ProgresoContext';

/**
 * URL real del sitio publicado de este repositorio.
 * Se usa en el último paso para abrir la app desplegada en una pestaña nueva.
 *
 * @type {string}
 */
const URL_DEL_SITIO = 'https://jborregovedruna.github.io/react-native/';

/**
 * Pasos que hay que dejar configurados para que la pipeline de GitHub Actions
 * publique la app. No incluye ningún trabajo manual de compilación ni carpeta
 * dist: la pipeline del paso 3 se encarga de construir y subir el sitio.
 *
 * @type {Array<{
 *   titulo: string,
 *   archivo: string,
 *   detalle: string,
 *   codigo: string,
 *   comprobacion: string
 * }>}
 */
const PASOS_DESPLIEGUE = [
  {
    titulo: '1. Configurar app.json: salida web y baseUrl',
    archivo: 'app.json',
    detalle:
      'Expo puede exportar la web como "single" (un único index.html), "server" (necesita un servidor con Node) o "static" (un HTML por ruta). GitHub Pages solo sirve archivos estáticos, así que usamos output: "static" con bundler: "metro". Además el sitio vive en https://usuario.github.io/<repo>/, no en la raíz: experiments.baseUrl debe coincidir con el nombre del repositorio (en este proyecto "/react-native") para prefijar assets y rutas. Si cambias el nombre del repositorio, actualiza baseUrl o la web saldrá en blanco.',
    codigo: `{
  "expo": {
    "web": {
      "output": "static",
      "bundler": "metro"
    },
    "experiments": {
      "baseUrl": "/react-native"
    }
  }
}`,
    comprobacion:
      'app.json contiene web.output: "static", bundler: "metro" y experiments.baseUrl con el nombre exacto de tu repositorio (por ejemplo "/react-native").',
  },
  {
    titulo: '2. Activar Pages con origen "GitHub Actions"',
    archivo: 'Settings → Pages del repositorio',
    detalle:
      'Sin este ajuste el job de despliegue falla con "Get Pages site failed". No hace falta rama gh-pages ni tokens: el workflow publica con el GITHUB_TOKEN del propio repositorio.',
    codigo: `GitHub → tu repositorio → Settings
  → Pages
  → Build and deployment
  → Source: "GitHub Actions"`,
    comprobacion:
      'La sección Pages debe mostrar "GitHub Actions" como origen (no "Deploy from a branch").',
  },
  {
    titulo: '3. Añadir la pipeline de despliegue',
    archivo: '.github/workflows/deploy-pages.yml',
    detalle:
      'Es el mismo workflow que usa este proyecto. Se dispara en cada push a master o a mano (workflow_dispatch) y trabaja siempre en la nube de GitHub: no tienes que ejecutar el build ni crear dist/ en tu ordenador. El job build hace checkout, configura Node 22, ejecuta npm ci, compila y adapta la web con npm run build:web:pages, prepara Pages y sube el resultado como artefacto. El job deploy espera al build y publica el artefacto en el entorno github-pages. Los permisos contents: read, pages: write e id-token: write son obligatorios; concurrency evita dos despliegues simultáneos.',
    codigo: `name: Deploy a GitHub Pages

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
    steps:
      - uses: actions/deploy-pages@v5`,
    comprobacion:
      'El workflow está commiteado en la rama master y en la pestaña Actions aparece "Deploy a GitHub Pages".',
  },
  {
    titulo: '4. Hacer push y comprobar el resultado',
    archivo: 'Pestaña Actions',
    detalle:
      'Solo haces push a master: la pipeline instala dependencias, compila la web en la nube y publica el artefacto en la URL del repositorio. Cuando el job "deploy" termina en verde, el sitio ya está actualizado y los enlaces directos a cada tema también funcionan. No hace falta crear ninguna carpeta dist en local.',
    codigo: `git add .
git commit -m "deploy"
git push origin master

# Después: pestaña Actions → "Deploy a GitHub Pages" → job deploy
# URL final: https://jborregovedruna.github.io/react-native/`,
    comprobacion:
      'El job "deploy" termina en verde y la URL del entorno github-pages carga la app; recarga con F5 una ruta interna (por ejemplo /tema2/sample) y comprueba que no da 404.',
  },
];

/**
 * Errores habituales y su causa, para la tarjeta de diagnóstico final.
 *
 * @type {Array<{ sintoma: string, causa: string }>}
 */
const PROBLEMAS_FRECUENTES = [
  {
    sintoma: 'La página sale en blanco.',
    causa:
      'baseUrl no coincide con el nombre del repositorio: los assets se piden a una ruta que no existe.',
  },
  {
    sintoma: 'La portada va, pero /tema2/sample da 404 al recargar.',
    causa:
      'El job build no generó las carpetas por ruta: revisa su log y confirma que npm run build:web:pages termina sin errores en la pipeline.',
  },
  {
    sintoma: 'El job deploy falla con "Get Pages site failed".',
    causa: 'Pages no está activado con origen "GitHub Actions" (paso 2).',
  },
  {
    sintoma: 'El workflow no aparece en Actions.',
    causa:
      'El archivo no está en .github/workflows/ de la rama master, o el push no llegó al remoto.',
  },
  {
    sintoma: 'El job build falla en npm ci.',
    causa:
      'package-lock.json no está subido o está desactualizado: ejecuta npm install y súbelo con el resto de cambios.',
  },
];

/**
 * Ruta `/tema8/sample`: simulador paso a paso del despliegue en GitHub Pages.
 *
 * @returns {JSX.Element} Pantalla interactiva del Tema 8.
 */
export default function Tema8Sample() {
  // Paso 1: Paleta global para respetar el modo claro/oscuro.
  const { colores } = useProgreso();

  // Paso 2: Índice del paso que se está mostrando (0 = primero).
  const [indicePaso, setIndicePaso] = useState(0);

  // Paso 3: Datos del paso actual y utilidades de navegación.
  const pasoActual = PASOS_DESPLIEGUE[indicePaso];
  const esPrimerPaso = indicePaso === 0;
  const esUltimoPaso = indicePaso === PASOS_DESPLIEGUE.length - 1;

  /**
   * Avanza al siguiente paso del simulador (nunca más allá del último).
   *
   * @returns {void}
   */
  function pasoAnterior() {
    setIndicePaso((indice) => Math.max(0, indice - 1));
  }

  /**
   * Retrocede al paso anterior del simulador (nunca antes del primero).
   *
   * @returns {void}
   */
  function pasoSiguiente() {
    setIndicePaso((indice) => Math.min(PASOS_DESPLIEGUE.length - 1, indice + 1));
  }

  /**
   * Abre el sitio publicado en el navegador o en el navegador del teléfono.
   * `Linking.openURL` es el equivalente nativo a `window.open`; en web
   * react-native-web lo traduce a una navegación del navegador.
   *
   * @returns {Promise<void>}
   */
  async function abrirSitioPublicado() {
    try {
      await Linking.openURL(URL_DEL_SITIO);
    } catch (error) {
      // Si el dispositivo no puede abrir enlaces, al menos dejamos rastro en consola.
      console.warn('No se pudo abrir el sitio publicado:', error);
    }
  }

  return (
    <PantallaEjemplo
      titulo="Despliegue paso a paso"
      descripcion="Recorre los cuatro pasos del despliegue: qué archivo se edita, qué se comprueba y qué hace la pipeline de GitHub Actions por ti."
    >
      {/* ─────────────────────────────────────────────────────────────
          TARJETA 1: Barra de progreso del proceso
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          Progreso del despliegue
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          Paso {indicePaso + 1} de {PASOS_DESPLIEGUE.length}
        </Text>

        {/* Barra de progreso calculada con el porcentaje de pasos visitados. */}
        <View style={[styles.barraFondo, { backgroundColor: colores.superficieSecundaria }]}>
          <View
            style={[
              styles.barraRelleno,
              {
                backgroundColor: colores.exito,
                width: `${
                  ((indicePaso + 1) / PASOS_DESPLIEGUE.length) * 100
                }%`,
              },
            ]}
          />
        </View>

        {/* Lista de comprobación: los pasos ya recorridos salen marcados. */}
        <View style={styles.listaPasos}>
          {PASOS_DESPLIEGUE.map((paso, indice) => {
            const completado = indice <= indicePaso;
            const activo = indice === indicePaso;

            return (
              <Text
                key={paso.titulo}
                style={[
                  styles.filaPaso,
                  {
                    color: activo
                      ? colores.primario
                      : completado
                        ? colores.exito
                        : colores.textoSecundario,
                    fontWeight: activo ? 'bold' : 'normal',
                  },
                ]}
              >
                {completado ? '✅' : '⬜'} {paso.titulo}
              </Text>
            );
          })}
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 2: Detalle del paso actual (archivo, motivo y código)
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          {pasoActual.titulo}
        </Text>

        {/* Archivo o pantalla que hay que tocar en este paso. */}
        <View
          style={[
            styles.insigniaArchivo,
            { backgroundColor: colores.superficieSecundaria },
          ]}
        >
          <Text style={[styles.textoArchivo, { color: colores.primario }]}>
            📄 {pasoActual.archivo}
          </Text>
        </View>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          {pasoActual.detalle}
        </Text>

        {/* Bloque de código exacto que se escribe en ese archivo. */}
        <CajaCodigo codigo={pasoActual.codigo} />

        {/* Cómo saber que ese paso ha quedado bien. */}
        <Text style={[styles.comprobacion, { color: colores.exito }]}>
          ✔ Comprobación: {pasoActual.comprobacion}
        </Text>

        {/* Navegación entre pasos, deshabilitando los extremos. */}
        <View style={styles.acciones}>
          <BotonAccion
            titulo="← Anterior"
            tipo="secundario"
            deshabilitado={esPrimerPaso}
            onPress={pasoAnterior}
          />
          <BotonAccion
            titulo={esUltimoPaso ? 'Fin del recorrido' : 'Siguiente →'}
            deshabilitado={esUltimoPaso}
            onPress={pasoSiguiente}
          />
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 3: Resultado final
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          Resultado
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          Cuando el workflow termina en verde, la app queda publicada en esta
          dirección (con HTTPS incluido y sin coste):
        </Text>

        <Text selectable style={[styles.url, { color: colores.primario }]}>
          {URL_DEL_SITIO}
        </Text>

        <BotonAccion titulo="Abrir el sitio publicado" tipo="exito" onPress={abrirSitioPublicado} />
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 4: Diagnóstico de los fallos más habituales
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          Si algo falla
        </Text>

        {PROBLEMAS_FRECUENTES.map((problema) => (
          <View key={problema.sintoma} style={styles.problema}>
            <Text style={[styles.problemaSintoma, { color: colores.peligro }]}>
              {problema.sintoma}
            </Text>
            <Text style={[styles.problemaCausa, { color: colores.textoSecundario }]}>
              {problema.causa}
            </Text>
          </View>
        ))}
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
  listaPasos: {
    gap: 4,
  },
  filaPaso: {
    fontSize: 13,
    lineHeight: 19,
  },
  insigniaArchivo: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 10,
  },
  textoArchivo: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  comprobacion: {
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '600',
    marginTop: 8,
    marginBottom: 12,
  },
  acciones: {
    gap: 10,
  },
  url: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  problema: {
    marginBottom: 10,
  },
  problemaSintoma: {
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  problemaCausa: {
    fontSize: 13,
    lineHeight: 18,
  },
});
