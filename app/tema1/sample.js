/**
 * @fileoverview Laboratorio interactivo del Tema 1 (`/tema1/sample`).
 *
 * Demuestra las tres formas principales de navegar con Expo Router:
 * 1. `router.push()` imperativo con parámetros.
 * 2. `<Link>` declarativo (renderizando un `<Text>` o usando `asChild`).
 * 3. `router.back()` para volver a la pantalla anterior del Stack.
 */

import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from 'react-native';
import { router, Link, usePathname } from 'expo-router';
import PantallaEjemplo from '../../src/components/PantallaEjemplo';
import CajaCodigo from '../../src/components/CajaCodigo';
import BotonAccion from '../../src/components/BotonAccion';
import { useProgreso } from '../../src/context/ProgresoContext';

/**
 * Ruta `/tema1/sample`: laboratorio de navegación.
 *
 * @returns {JSX.Element} Pantalla interactiva del Tema 1.
 */
export default function Tema1Sample() {
  // Paso 1: Paleta global para respetar el modo claro/oscuro.
  const { colores } = useProgreso();

  // Paso 2: Hook que devuelve la ruta actual (por ejemplo, "/tema1/sample").
  const rutaActual = usePathname();

  // Paso 3: Nombre que enviaremos como parámetro de búsqueda a la pantalla de detalle.
  const [nombreVisitante, setNombreVisitante] = useState('');

  // Paso 4: Indica si el Stack tiene una pantalla anterior a la que volver.
  //         Se calcula después del montaje porque el router imperativo todavía
  //         no está disponible durante el primer render (especialmente en web).
  const [puedeVolver, setPuedeVolver] = useState(false);

  // Paso 5: Consultar el historial cuando el componente ya está montado.
  useEffect(() => {
    /**
     * Comprueba si existe una pantalla anterior en la pila de navegación.
     *
     * @returns {void}
     */
    function comprobarHistorial() {
      setPuedeVolver(router.canGoBack());
    }

    comprobarHistorial();
  }, []);

  /**
   * Navega a `/tema1/detalle` usando el router imperativo y parámetros.
   * Si el input está vacío enviamos un nombre por defecto para que el detalle
   * siempre tenga algo que mostrar.
   *
   * @returns {void}
   */
  function navegarConPush() {
    router.push({
      pathname: '/tema1/detalle',
      params: {
        nombre: nombreVisitante.trim() || 'Estudiante anónimo',
        origen: 'router.push()',
      },
    });
  }

  /**
   * Vuelve a la pantalla anterior del Stack (la teoría del Tema 1).
   *
   * @returns {void}
   */
  function volverAtras() {
    router.back();
  }

  return (
    <PantallaEjemplo
      titulo="Navegación en acción"
      descripcion="Prueba a navegar con router.push(), con un Link y con router.back(). Fíjate en cómo la ruta de la pantalla cambia."
    >
      {/* Tarjeta informativa con la ruta actual resuelta por Expo Router. */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          Ruta actual
        </Text>
        <CajaCodigo codigo={`usePathname() → "${rutaActual}"`} />
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 1: router.push() con parámetros
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          1. router.push() + parámetros
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          Escribe un nombre y lo enviaremos a `/tema1/detalle` como parámetro
          de búsqueda (`?nombre=...`).
        </Text>

        <TextInput
          style={[
            styles.input,
            {
              color: colores.textoPrincipal,
              borderColor: colores.borde,
              backgroundColor: colores.fondo,
            },
          ]}
          placeholder="Ej. Laura"
          placeholderTextColor={colores.textoSecundario}
          value={nombreVisitante}
          onChangeText={setNombreVisitante}
          autoCapitalize="words"
        />

        <BotonAccion
          titulo="Ir con router.push()"
          onPress={navegarConPush}
        />
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 2: <Link> declarativo
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          2. Componente Link (declarativo)
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          {'<Link>'} funciona como un enlace web. Aquí usamos `asChild` para que el
          elemento pulsable sea un {'<Pressable>'} y podamos darle estilo propio.
        </Text>

        {/* `asChild` clona el hijo y le inyecta la acción de navegación. */}
        <Link
          href={{
            pathname: '/tema1/detalle',
            params: { nombre: 'Visitante de Link', origen: '<Link>' },
          }}
          asChild
        >
          <Pressable
            accessibilityRole="link"
            style={({ pressed }) => [
              styles.enlace,
              {
                backgroundColor: colores.superficieSecundaria,
                borderColor: colores.primario,
                opacity: pressed ? 0.75 : 1,
              },
            ]}
          >
            <Text style={[styles.enlaceTexto, { color: colores.primario }]}>
              Ir con {'<Link>'} →
            </Text>
          </Pressable>
        </Link>

        <Text style={[styles.nota, { color: colores.textoSecundario }]}>
          Tip: sin `asChild`, {'<Link>'} renderiza su contenido dentro de un
          {'<Text>'}, ideal para enlaces simples de texto.
        </Text>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 3: router.back()
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          3. router.back()
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          Vuelve a la pantalla anterior del Stack, igual que el botón nativo de
          la cabecera. El botón se desactiva si no hay historial.
        </Text>

        <BotonAccion
          titulo="Volver atrás"
          tipo="secundario"
          onPress={volverAtras}
          deshabilitado={!puedeVolver}
        />
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 4: Código de referencia
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          Código de referencia
        </Text>

        <CajaCodigo
          codigo={`import { router, Link, usePathname } from 'expo-router';

// Navegación imperativa con parámetros
router.push({
  pathname: '/tema1/detalle',
  params: { nombre: 'Laura', origen: 'push' },
});

// Navegación declarativa
<Link href="/tema1/detalle" asChild>
  <Pressable><Text>Ir al detalle</Text></Pressable>
</Link>

// Volver atrás
router.back();`}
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
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    marginBottom: 12,
  },
  enlace: {
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
    marginBottom: 12,
  },
  enlaceTexto: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  nota: {
    fontSize: 12,
    lineHeight: 18,
  },
});
