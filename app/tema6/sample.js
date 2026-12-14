/**
 * @fileoverview Laboratorio interactivo del Tema 6 (`/tema6/sample`).
 *
 * Demuestra en vivo los siete componentes que no aparecían en el temario:
 * - `<Button>`: el botón nativo prefabricado (poco personalizable).
 * - `<Switch>`: interruptor booleano, como el de los ajustes del teléfono.
 * - `<ActivityIndicator>`: rueda de carga que se muestra mientras dura una tarea.
 * - `<ImageBackground>`: imagen de fondo con contenido encima.
 * - `<Modal>`: ventana superpuesta que se cierra desde dentro.
 * - `<RefreshControl>`: gesto de "deslizar para actualizar" (solo móvil).
 * - `<StatusBar>`: se configura en `app/_layout.js`; aquí solo se explica.
 */

import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Button,
  FlatList,
  ImageBackground,
  Modal,
  Platform,
  RefreshControl,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import PantallaEjemplo from '../../src/components/PantallaEjemplo';
import CajaCodigo from '../../src/components/CajaCodigo';
import BotonAccion from '../../src/components/BotonAccion';
import { useProgreso } from '../../src/context/ProgresoContext';

/**
 * Noticias de ejemplo para la lista del `<RefreshControl>`.
 * Se guardan en el estado del componente para poder añadir una nueva al refrescar.
 *
 * @type {Array<{ id: string, texto: string }>}
 */
const NOTICIAS_INICIALES = [
  { id: '1', texto: 'Se ha publicado el Tema 6 del temario.' },
  { id: '2', texto: 'El laboratorio del Tema 1 ya incluye SectionList.' },
];

/**
 * Ruta `/tema6/sample`: laboratorio de los componentes extra.
 *
 * @returns {JSX.Element} Pantalla interactiva del Tema 6.
 */
export default function Tema6Sample() {
  // Paso 1: Paleta global (modo claro/oscuro) y modo oscuro activo.
  const { colores, modoOscuro } = useProgreso();

  // Paso 2: Estado de cada demostración.
  const [pulsacionesButton, setPulsacionesButton] = useState(0);
  const [notificacionesActivas, setNotificacionesActivas] = useState(true);
  const [cargando, setCargando] = useState(false);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [refrescando, setRefrescando] = useState(false);
  const [noticias, setNoticias] = useState(NOTICIAS_INICIALES);

  // Paso 3: Referencia al temporizador de la carga simulada. Se guarda en un ref
  //          (y no en el estado) porque no afecta al render y así podemos cancelarlo
  //          si el alumno sale de la pantalla antes de que termine.
  const temporizadorCarga = useRef(null);
  const temporizadorRefresco = useRef(null);

  /**
   * Cancela los temporizadores pendientes al desmontar la pantalla.
   * Evita actualizar el estado de un componente que ya no está en pantalla.
   *
   * @returns {void}
   */
  useEffect(() => {
    return () => {
      if (temporizadorCarga.current) clearTimeout(temporizadorCarga.current);
      if (temporizadorRefresco.current) clearTimeout(temporizadorRefresco.current);
    };
  }, []);

  /**
   * Simula una petición de 1,5 segundos para enseñar el `<ActivityIndicator>`.
   * En una app real aquí iría un `fetch()` o un `useQuery` de TanStack Query (Tema 4).
   *
   * @returns {void}
   */
  function simularCarga() {
    if (temporizadorCarga.current) clearTimeout(temporizadorCarga.current);

    setCargando(true);
    temporizadorCarga.current = setTimeout(() => {
      setCargando(false);
      temporizadorCarga.current = null;
    }, 1500);
  }

  /**
   * Simula el gesto de "deslizar para actualizar": marca `refrescando`,
   * espera 1,2 segundos y añade una noticia nueva al principio de la lista.
   *
   * @returns {void}
   */
  function simularRefresco() {
    if (temporizadorRefresco.current) clearTimeout(temporizadorRefresco.current);

    setRefrescando(true);
    temporizadorRefresco.current = setTimeout(() => {
      setNoticias((noticiasAnteriores) => [
        {
          id: String(Date.now()),
          texto: `Noticia nueva generada a las ${new Date().toLocaleTimeString()}`,
        },
        ...noticiasAnteriores,
      ]);
      setRefrescando(false);
      temporizadorRefresco.current = null;
    }, 1200);
  }

  return (
    <PantallaEjemplo
      titulo="Siete componentes que faltaban"
      descripcion="Pulsa, activa, desliza y abre el modal para comprobar cómo se comportan estos componentes nativos que no son de la web."
    >
      {/* ─────────────────────────────────────────────────────────────
          TARJETA 1: <Button>, el botón prefabricado
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          1. Button
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          Es el botón nativo ya estilizado: solo acepta title, onPress, color y
          disabled. No permite cambiar padding, tipografía ni bordes, por eso en
          este temario usamos Pressable para los botones con diseño propio.
        </Text>

        {/* `Button` es un componente de una sola línea: no admite hijos ni estilos. */}
        <Button
          title={`Pulsar (${pulsacionesButton})`}
          color={colores.primario}
          onPress={() => setPulsacionesButton((valor) => valor + 1)}
          accessibilityLabel="Botón nativo prefabricado"
        />

        {/* `disabled` atenúa el botón y bloquea la pulsación. */}
        <View style={styles.espaciador} />
        <Button
          title="Deshabilitado"
          color={colores.textoSecundario}
          disabled
          onPress={() => {}}
        />
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 2: <Switch> + <ActivityIndicator>
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          2. Switch y ActivityIndicator
        </Text>

        {/* Fila con etiqueta a la izquierda e interruptor a la derecha. */}
        <View style={styles.filaSwitch}>
          <Text style={[styles.etiqueta, { color: colores.textoPrincipal }]}>
            Notificaciones: {notificacionesActivas ? 'activadas' : 'silenciadas'}
          </Text>

          {/* `value` + `onValueChange` son el equivalente a un checkbox controlado. */}
          <Switch
            value={notificacionesActivas}
            onValueChange={setNotificacionesActivas}
            trackColor={{ false: colores.borde, true: colores.primario }}
            thumbColor="#ffffff"
          />
        </View>

        <View style={styles.espaciador} />

        {/* La rueda de carga se muestra de forma condicional con un estado. */}
        {cargando ? (
          <View style={styles.filaCarga}>
            <ActivityIndicator size="small" color={colores.primario} />
            <Text style={[styles.textoCarga, { color: colores.textoSecundario }]}>
              Descargando datos...
            </Text>
          </View>
        ) : (
          <BotonAccion titulo="Simular petición de 1,5 s" onPress={simularCarga} />
        )}
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 3: <ImageBackground>
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          3. ImageBackground
        </Text>

        {/* La imagen actúa de fondo y todo lo que escribes dentro se pinta encima. */}
        <ImageBackground
          source={require('../../assets/icon.png')}
          style={styles.fondoImagen}
          imageStyle={styles.fondoImagenEstilo}
          resizeMode="cover"
          accessibilityLabel="Icono de la aplicación como imagen de fondo"
        >
          {/* Capa oscura semitransparente para que el texto se lea sobre la imagen. */}
          <View style={styles.capaOscura}>
            <Text style={styles.textoFondo}>Texto sobre la imagen</Text>
            <Text style={styles.textoFondoPequeno}>
              style pone el tamaño del contenedor; imageStyle, el de la imagen.
            </Text>
          </View>
        </ImageBackground>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 4: <Modal>
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          4. Modal
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          El modal se dibuja encima de toda la app. Se abre con un estado y solo
          se cierra cuando tú lo decides, así que necesita su propio botón (y
          onRequestClose para el botón físico "atrás" de Android).
        </Text>

        <BotonAccion titulo="Abrir modal" onPress={() => setModalAbierto(true)} />

        {/* `visible` controla si el modal está en pantalla. */}
        <Modal
          visible={modalAbierto}
          animationType="fade"
          transparent
          onRequestClose={() => setModalAbierto(false)}
        >
          {/* Fondo semitransparente que centra la tarjeta del modal. */}
          <View style={styles.fondoModal}>
            <View
              style={[
                styles.tarjetaModal,
                { backgroundColor: colores.superficie },
              ]}
            >
              <Text
                style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}
              >
                Ventana modal
              </Text>
              <Text style={[styles.texto, { color: colores.textoSecundario }]}>
                Esta tarjeta no forma parte del flujo normal de la pantalla:
                aparece por encima del contenido cuando visible es true.
              </Text>

              {/* Cierre explícito: sin este botón el usuario podría quedarse atrapado. */}
              <BotonAccion
                titulo="Cerrar modal"
                tipo="peligro"
                onPress={() => setModalAbierto(false)}
              />
            </View>
          </View>
        </Modal>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 5: <RefreshControl>
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          5. RefreshControl
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          {Platform.OS === 'web'
            ? 'En web no existe el gesto de deslizar hacia abajo (react-native-web no implementa RefreshControl), así que aquí lo simulamos con un botón. Abre la app en el móvil para probar el gesto real.'
            : 'Desliza la lista hacia abajo para refrescarla: es el mismo gesto que usas en cualquier app para actualizar el correo o las noticias.'}
        </Text>

        {/* Lista con RefreshControl: scrollEnabled=false porque ya estamos dentro de un ScrollView. */}
        <FlatList
          data={noticias}
          keyExtractor={(noticia) => noticia.id}
          scrollEnabled={false}
          // En web la prop se omite: RefreshControl no está implementado en react-native-web.
          refreshControl={
            Platform.OS === 'web' ? undefined : (
              <RefreshControl
                refreshing={refrescando}
                onRefresh={simularRefresco}
                colors={[colores.primario]}
                tintColor={colores.primario}
              />
            )
          }
          renderItem={({ item }) => (
            <Text style={[styles.itemLista, { color: colores.textoPrincipal }]}>
              • {item.texto}
            </Text>
          )}
        />

        {/* Botón equivalente para web y para este laboratorio (la lista no es el scroll principal). */}
        <View style={styles.espaciador} />
        <BotonAccion
          titulo={refrescando ? 'Actualizando...' : 'Simular deslizar para actualizar'}
          tipo="secundario"
          deshabilitado={refrescando}
          onPress={simularRefresco}
        />

        {refrescando ? (
          <View style={styles.filaCarga}>
            <ActivityIndicator size="small" color={colores.primario} />
            <Text style={[styles.textoCarga, { color: colores.textoSecundario }]}>
              refreshing = true
            </Text>
          </View>
        ) : null}
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 6: <StatusBar>
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          6. StatusBar
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          No se puede demostrar dentro de una tarjeta: afecta a la barra del
          sistema (hora, batería y cobertura). En esta app ya está configurada en
          app/_layout.js y cambia según el modo claro/oscuro. Ahora mismo los
          iconos son {modoOscuro ? 'claros' : 'claros sobre fondo oscuro'} porque
          la cabecera siempre es oscura.
        </Text>

        <CajaCodigo
          titulo="app/_layout.js"
          codigo={`import { StatusBar } from 'expo-status-bar';

<StatusBar
  style="light"                  // iconos blancos
  backgroundColor={colores.headerFondo}  // solo Android
/>`}
        />
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 7: Código de referencia conjunto
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          7. El mismo código que acabas de usar
        </Text>

        <CajaCodigo
          codigo={`<Button title="Pulsar" color="#2563eb" onPress={pulsar} />

<Switch
  value={activado}
  onValueChange={setActivado}
  trackColor={{ false: '#cbd5e1', true: '#2563eb' }}
/>

{cargando && <ActivityIndicator size="small" color="#2563eb" />}

<ImageBackground
  source={require('./assets/icon.png')}
  style={{ width: '100%', height: 150 }}
  imageStyle={{ borderRadius: 12 }}
>
  <Text>Encima de la imagen</Text>
</ImageBackground>

<Modal visible={abierto} transparent onRequestClose={cerrar}>
  <Button title="Cerrar" onPress={cerrar} />
</Modal>

<FlatList
  data={noticias}
  refreshControl={
    <RefreshControl refreshing={refrescando} onRefresh={refrescar} />
  }
/>`}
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
    marginBottom: 8,
  },
  texto: {
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 12,
  },
  filaSwitch: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  etiqueta: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  filaCarga: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
  },
  textoCarga: {
    fontSize: 13,
  },
  espaciador: {
    height: 12,
  },
  fondoImagen: {
    // Sin alto explícito la imagen de fondo no ocupa espacio.
    width: '100%',
    height: 150,
  },
  fondoImagenEstilo: {
    borderRadius: 12,
  },
  capaOscura: {
    flex: 1,
    borderRadius: 12,
    // Fondo semitransparente para que el texto se lea sobre la imagen.
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    padding: 16,
    justifyContent: 'flex-end',
  },
  textoFondo: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  textoFondoPequeno: {
    color: '#e2e8f0',
    fontSize: 12,
    lineHeight: 17,
  },
  fondoModal: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.65)',
    justifyContent: 'center',
    padding: 24,
  },
  tarjetaModal: {
    borderRadius: 14,
    padding: 20,
    gap: 4,
  },
  itemLista: {
    fontSize: 14,
    lineHeight: 21,
    paddingVertical: 3,
  },
});
