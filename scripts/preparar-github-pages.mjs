/**
 * @fileoverview Prepara la carpeta `dist/` generada por `expo export --platform web`
 * para poder publicarse en GitHub Pages como página de proyecto.
 *
 * GitHub Pages sirve los sitios de proyecto en `https://usuario.github.io/<repo>/`,
 * por eso `app.json` configura `experiments.baseUrl` con la ruta del repositorio.
 *
 * Qué hace este script:
 * 1. `expo export` genera rutas planas como `dist/tema1/sample.html`, pero GitHub Pages
 *    solo resuelve `/tema1/sample` si existe la carpeta `tema1/sample/index.html`.
 *    Para cada `.html` se crea su carpeta equivalente con un `index.html` copiado.
 * 2. Copia `+not-found.html` a `404.html` para que GitHub Pages muestre la pantalla
 *    "no encontrado" de la app en lugar de su página de error por defecto.
 * 3. Crea `.nojekyll` para que GitHub Pages no procese los archivos con Jekyll
 *    (la app usa la carpeta reservada `_expo`, que Jekyll ignoraría).
 *
 * Uso: `npm run build:web:pages`
 */

import { copyFile, mkdir, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

/** Carpeta que genera `expo export --platform web`. */
const CARPETA_DIST = path.resolve(process.cwd(), 'dist');

/**
 * Recorre un directorio de forma recursiva y devuelve todas las rutas de archivo absolutas.
 *
 * @param {string} directorio - Ruta absoluta del directorio a recorrer.
 * @returns {Promise<string[]>} Lista de rutas absolutas de los archivos encontrados.
 */
async function listarArchivos(directorio) {
  const entradas = await readdir(directorio, { withFileTypes: true });
  const archivos = await Promise.all(
    entradas.map((entrada) => {
      const rutaCompleta = path.join(directorio, entrada.name);
      return entrada.isDirectory() ? listarArchivos(rutaCompleta) : [rutaCompleta];
    })
  );

  return archivos.flat();
}

/**
 * Indica si un archivo HTML debe tener una versión en carpeta (`ruta/index.html`).
 * Se descartan `index.html` (ya es la versión de carpeta) y los archivos internos
 * de Expo Router que empiezan por `+` o `_` (`+not-found.html`, `_sitemap.html`).
 *
 * @param {string} rutaArchivo - Ruta absoluta del archivo HTML.
 * @returns {boolean} `true` si hay que generar `ruta/index.html`.
 */
function necesitaVersionCarpeta(rutaArchivo) {
  const nombre = path.basename(rutaArchivo).toLowerCase();
  return nombre.endsWith('.html') && nombre !== 'index.html' && !/^[+_]/.test(nombre);
}

/**
 * Punto de entrada: aplica los tres ajustes sobre la carpeta `dist`.
 *
 * @returns {Promise<void>} Promesa que se resuelve cuando la carpeta está lista.
 */
async function main() {
  const archivos = await listarArchivos(CARPETA_DIST);
  const paginasHtml = archivos.filter((archivo) => archivo.toLowerCase().endsWith('.html'));

  // Paso 1: duplicar cada página plana como `<ruta>/index.html`.
  let paginasDuplicadas = 0;
  for (const pagina of paginasHtml) {
    if (!necesitaVersionCarpeta(pagina)) continue;

    const carpeta = pagina.replace(/\.html$/i, '');
    await mkdir(carpeta, { recursive: true });
    await copyFile(pagina, path.join(carpeta, 'index.html'));
    paginasDuplicadas += 1;
  }

  // Paso 2: usar la pantalla "no encontrado" de Expo Router como 404 de GitHub Pages.
  const paginaNoEncontrada = path.join(CARPETA_DIST, '+not-found.html');
  if (archivos.includes(paginaNoEncontrada)) {
    await copyFile(paginaNoEncontrada, path.join(CARPETA_DIST, '404.html'));
  }

  // Paso 3: desactivar Jekyll para que sirva la carpeta `_expo` sin filtrarla.
  await writeFile(path.join(CARPETA_DIST, '.nojekyll'), '');

  console.log(
    `GitHub Pages listo: ${paginasDuplicadas} rutas con index.html, 404.html y .nojekyll.`
  );
}

main().catch((error) => {
  console.error('No se pudo preparar la carpeta dist para GitHub Pages:', error);
  process.exit(1);
});
