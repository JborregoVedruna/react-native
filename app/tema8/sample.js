/**
 * @fileoverview Laboratorio interactivo del Tema 8 (`/tema8/sample`).
 *
 * No ejecuta ningún despliegue real (eso lo hace GitHub Actions): simula paso a
 * paso el proceso completo para que el alumno vea, en orden, qué archivo se toca
 * en cada paso, qué comando se ejecuta y qué se comprueba en GitHub.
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
 * Pasos del despliegue, en el orden en que hay que hacerlos.
 * Cada paso indica qué archivo o pantalla se toca, qué se escribe en él y por qué.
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
    titulo: '1. Elegir el tipo de export web',
    archivo: 'app.json',
    detalle:
      'Expo puede exportar la web de tres formas: "single" (un único index.html, es una SPA), "server" (necesita un servidor con Node) y "static" (un HTML por ruta). GitHub Pages solo sabe servir archivos, así que usamos "static".',
    codigo: `{
  "expo": {
    "web": {
      "output": "static",
      "bundler": "metro"
    }
  }
}`,
    comprobacion:
      'Comprueba que npx expo export --platform web termina y crea la carpeta dist/.',
  },
  {
    titulo: '2. Declarar la ruta base del repositorio',
    archivo: 'app.json',
    detalle:
      'El sitio vive en https://usuario.github.io/<repo>/, no en la raíz del dominio. baseUrl hace que Expo prefije los assets y las rutas con esa subcarpeta. Si el nombre del repositorio cambia, este valor hay que actualizarlo.',
    codigo: `{
  "expo": {
    "experiments": {
      "baseUrl": "/react-native"
    }
  }
}`,
    comprobacion:
      'Abre dist/index.html y verifica que los <script src="..."> empiezan por /react-native/.',
  },
  {
    titulo: '3. Adaptar dist/ a lo que Pages entiende',
    archivo: 'scripts/preparar-github-pages.mjs',
    detalle:
      'Expo genera dist/tema1/sample.html, pero Pages solo responde en /tema1/sample si existe la carpeta tema1/sample/index.html. El script duplica cada página en su carpeta, copia +not-found.html a 404.html y crea .nojekyll para que no se ignore _expo.',
    codigo: `// package.json
"build:web": "expo export --platform web",
"build:web:pages": "npm run build:web && node scripts/preparar-github-pages.mjs"`,
    comprobacion:
      'Tras ejecutarlo deben existir dist/tema1/sample/index.html, dist/404.html y dist/.nojekyll.',
  },
  {
    titulo: '4. Activar Pages con origen "GitHub Actions"',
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
    titulo: '5. Añadir el workflow de despliegue',
    archivo: '.github/workflows/deploy-pages.yml',
    detalle:
      'Dos jobs: "build" instala dependencias, exporta la web y sube el artefacto; "deploy" lo publica. Los permisos pages: write e id-token: write son obligatorios, y concurrency evita dos despliegues simultáneos.',
    codigo: `on:
  push:
    branches: [master]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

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
      'El archivo debe estar commiteado y en la rama master; si no, la pestaña Actions no muestra el workflow.',
  },
  {
    titulo: '6. Hacer push y comprobar el resultado',
    archivo: 'Pestaña Actions',
    detalle:
      'Cada push a master relanza el despliegue. Cuando el job "deploy" termina en verde, el sitio ya está actualizado en la URL del repositorio; los enlaces directos a cada tema también funcionan.',
    codigo: `git add .
git commit -m "deploy"
git push origin master

# Después: pestaña Actions → "Deploy a GitHub Pages" → job deploy
# URL final: https://jborregovedruna.github.io/react-native/`,
    comprobacion:
      'Recarga con F5 una ruta interna (por ejemplo /tema1/sample): si carga sin 404, el paso 3 está bien hecho.',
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
    sintoma: 'La portada va, pero /tema1/sample da 404 al recargar.',
    causa:
      'Falta tema1/sample/index.html: no se ejecutó el script del paso 3.',
  },
  {
    sintoma: 'El job deploy falla con "Get Pages site failed".',
    causa: 'Pages no está activado con origen "GitHub Actions" (paso 4).',
  },
  {
    sintoma: 'El workflow no aparece en Actions.',
    causa:
      'El archivo no está en .github/workflows/ de la rama master, o el push no llegó al remoto.',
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
      descripcion="Recorre los seis pasos del despliegue: qué archivo se edita, qué se comprueba y qué hace GitHub Actions por ti."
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
