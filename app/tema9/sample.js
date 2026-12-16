/**
 * @fileoverview Laboratorio interactivo del Tema 9 (`/tema9/sample`).
 *
 * Demuestra en vivo los siete componentes extra y las animaciones/gestos:
 * - `<Button>`: el botón nativo prefabricado (poco personalizable).
 * - `<Switch>`: interruptor booleano, como el de los ajustes del teléfono.
 * - `<ActivityIndicator>`: rueda de carga que se muestra mientras dura una tarea.
 * - `<ImageBackground>`: imagen de fondo con contenido encima.
 * - `<Modal>`: ventana superpuesta que se cierra desde dentro.
 * - `<RefreshControl>`: gesto de "deslizar para actualizar" (solo móvil).
 * - `<StatusBar>`: se configura en `app/_layout.js`; aquí solo se explica.
 * - Reanimated: animaciones de escala y rotación en el hilo nativo.
 * - Gesture Handler: tarjeta que se arrastra con el dedo y vuelve con física.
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
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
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
  { id: '1', texto: 'Se ha publicado el Tema 9 del temario.' },
  { id: '2', texto: 'El laboratorio del Tema 2 ya incluye SectionList.' },
];

/**
 * Caja animada con Reanimated.
 *
 * Demuestra el patrón básico de animaciones fluidas:
 * - `useSharedValue` guarda el estado animado (escala y rotación) sin re-renderizar.
 * - `useAnimatedStyle` lo convierte en estilos que lee el hilo nativo/UI.
 * - `withSpring` y `withTiming` calculan la transición al cambiar `.value`.
 * - `<Animated.View>` aplica el estilo animado en cada fotograma.
 *
 * @returns {JSX.Element} Escenario con la caja y sus botones de animación.
 */
function CajaAnimada() {
  // Paso 1: Paleta global para respetar el modo claro/oscuro.
  const { colores } = useProgreso();

  // Paso 2: Valores compartidos que viven en el hilo de animaciones.
  //          No provocan re-renders de React cuando cambian.
  const escala = useSharedValue(1);
  const rotacion = useSharedValue(0);

  // Paso 3: Estilo animado derivado de los valores compartidos.
  const estiloAnimado = useAnimatedStyle(() => ({
    transform: [
      { scale: escala.value },
      { rotate: `${rotacion.value}deg` },
    ],
  }));

  /**
   * Aplica una animación con física de muelle (rebote natural).
   *
   * @returns {void}
   */
  function animarConSpring() {
    // withSpring interpola hasta el nuevo valor con física de resorte.
    escala.value = withSpring(1.35, { damping: 6, stiffness: 140 });
    rotacion.value = withSpring(12, { damping: 7 });
  }

  /**
   * Aplica una animación por tiempo (duración fija en milisegundos).
   *
   * @returns {void}
   */
  function animarConTiming() {
    // withTiming llega al valor en una duración exacta, sin rebote.
    escala.value = withTiming(0.75, { duration: 450 });
    rotacion.value = withTiming(-15, { duration: 450 });
  }

  /**
   * Devuelve la caja a su tamaño y rotación iniciales con un muelle.
   *
   * @returns {void}
   */
  function reiniciarAnimacion() {
    escala.value = withSpring(1, { damping: 8 });
    rotacion.value = withSpring(0, { damping: 8 });
  }

  return (
    <View style={styles.escenarioAnimacion}>
      {/* Animated.View lee `estiloAnimado` en el hilo nativo a 60/120 FPS. */}
      <Animated.View
        style={[
          styles.cajaAnimada,
          { backgroundColor: colores.primario },
          estiloAnimado,
        ]}
      >
        <Text style={styles.cajaAnimadaTexto}>Reanimated</Text>
      </Animated.View>

      {/* Tres disparadores para comparar muelle, tiempo y reinicio. */}
      <View style={styles.acciones}>
        <BotonAccion
          titulo="🎯 withSpring(1.35)"
          onPress={animarConSpring}
        />
        <BotonAccion
          titulo="⏱️ withTiming(0.75, 450ms)"
          tipo="secundario"
          onPress={animarConTiming}
        />
        <BotonAccion
          titulo="↩️ Reiniciar con withSpring(1)"
          tipo="secundario"
          onPress={reiniciarAnimacion}
        />
      </View>
    </View>
  );
}

/**
 * Tarjeta arrastrable con Gesture Handler + Reanimated.
 *
 * `Gesture.Pan()` detecta el arrastre del dedo; sus callbacks (`onBegin`,
 * `onUpdate`, `onEnd`) escriben directamente en valores compartidos de
 * Reanimated. Al soltar, `withSpring(0)` devuelve la tarjeta a su sitio con
 * física natural. No hay ni un solo `setState` durante el gesto.
 *
 * @returns {JSX.Element} Tarjeta que el alumno puede arrastrar y soltar.
 */
function TarjetaArrastrable() {
  // Paso 1: Paleta global para respetar el modo claro/oscuro.
  const { colores } = useProgreso();

  // Paso 2: Desplazamiento en X/Y y escala mientras se arrastra.
  const desplazamientoX = useSharedValue(0);
  const desplazamientoY = useSharedValue(0);
  const escala = useSharedValue(1);

  // Paso 3: Gesto de arrastre (pan). Los callbacks son worklets que corren en el
  //          hilo nativo y pueden escribir directamente en los valores compartidos.
  const gestoPan = Gesture.Pan()
    .onBegin(() => {
      // Al empezar a tocar, la tarjeta crece ligeramente con un muelle.
      escala.value = withSpring(1.06, { damping: 10 });
    })
    .onUpdate((evento) => {
      // `translationX/Y` es el desplazamiento en píxeles desde que empezó el gesto.
      desplazamientoX.value = evento.translationX;
      desplazamientoY.value = evento.translationY;
    })
    .onEnd(() => {
      // Al soltar, vuelve a su posición original con un resorte y algo de rebote.
      desplazamientoX.value = withSpring(0, { damping: 12, stiffness: 150 });
      desplazamientoY.value = withSpring(0, { damping: 12, stiffness: 150 });
      escala.value = withSpring(1, { damping: 12 });
    });

  // Paso 4: Estilo animado que aplica el desplazamiento y la escala al Animated.View.
  const estiloArrastre = useAnimatedStyle(() => ({
    transform: [
      { translateX: desplazamientoX.value },
      { translateY: desplazamientoY.value },
      { scale: escala.value },
    ],
  }));

  return (
    <View style={styles.escenarioGesto}>
      {/* GestureDetector conecta el gesto con el Animated.View que hay dentro. */}
      <GestureDetector gesture={gestoPan}>
        <Animated.View
          style={[
            styles.tarjetaArrastrable,
            { backgroundColor: colores.primario },
            estiloArrastre,
          ]}
        >
          <Text style={styles.tarjetaArrastrableTexto}>✋ Arrástrame</Text>
          <Text style={styles.tarjetaArrastrableSubtexto}>
            Suéltame y vuelvo a mi sitio con withSpring(0)
          </Text>
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

/**
 * Ruta `/tema9/sample`: laboratorio de componentes extra, animaciones y gestos.
 *
 * @returns {JSX.Element} Pantalla interactiva del Tema 9.
 */
export default function Tema9Sample() {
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
   * En una app real aquí iría un `fetch()` o un `useQuery` de TanStack Query (Tema 5).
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
      titulo="Componentes extra, animaciones y gestos"
      descripcion="Pulsa, activa, desliza y abre el modal para probar los componentes extra. Después anima la caja con Reanimated y arrastra la tarjeta con Gesture Handler."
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
          7. Código de referencia de los componentes extra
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

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 8: Animaciones con react-native-reanimated
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          8. Animaciones con Reanimated
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          Reanimated ejecuta las animaciones en el hilo nativo/UI a 60/120 FPS.
          `useSharedValue` guarda escala y rotación sin re-renderizar React,
          `useAnimatedStyle` las convierte en estilos y `withSpring`/`withTiming`
          calculan la transición. Prueba los tres botones:
        </Text>

        {/* Demostración real: caja que cambia de escala y rotación. */}
        <CajaAnimada />

        <CajaCodigo
          codigo={`import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

function CajaAnimada() {
  const escala = useSharedValue(1);
  const rotacion = useSharedValue(0);

  const estiloAnimado = useAnimatedStyle(() => ({
    transform: [
      { scale: escala.value },
      { rotate: \`\${rotacion.value}deg\` },
    ],
  }));

  return (
    <Animated.View style={[styles.caja, estiloAnimado]}>
      <Text>Reanimated</Text>
    </Animated.View>
  );
}

// Al pulsar un botón:
escala.value = withSpring(1.35, { damping: 6 }); // rebote natural
escala.value = withTiming(0.75, { duration: 450 }); // duración fija`}
        />
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 9: Gestos con react-native-gesture-handler
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          9. Gestos con Gesture Handler
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          `Gesture.Pan()` detecta el arrastre del dedo sin bloquear el hilo de
          JavaScript. Sus callbacks (`onBegin`, `onUpdate`, `onEnd`) escriben
          directamente en valores compartidos de Reanimated; al soltar,
          `withSpring(0)` devuelve la tarjeta a su sitio con física natural.
          Arrastra la tarjeta:
        </Text>

        {/* Demostración real: tarjeta arrastrable que vuelve con muelle. */}
        <TarjetaArrastrable />

        <CajaCodigo
          codigo={`import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';

function TarjetaArrastrable() {
  const desplazamientoX = useSharedValue(0);
  const desplazamientoY = useSharedValue(0);
  const escala = useSharedValue(1);

  const gestoPan = Gesture.Pan()
    .onBegin(() => {
      escala.value = withSpring(1.06, { damping: 10 });
    })
    .onUpdate((evento) => {
      desplazamientoX.value = evento.translationX;
      desplazamientoY.value = evento.translationY;
    })
    .onEnd(() => {
      desplazamientoX.value = withSpring(0, { damping: 12 });
      desplazamientoY.value = withSpring(0, { damping: 12 });
      escala.value = withSpring(1, { damping: 12 });
    });

  const estiloArrastre = useAnimatedStyle(() => ({
    transform: [
      { translateX: desplazamientoX.value },
      { translateY: desplazamientoY.value },
      { scale: escala.value },
    ],
  }));

  return (
    <GestureDetector gesture={gestoPan}>
      <Animated.View style={[styles.tarjeta, estiloArrastre]}>
        <Text>Arrástrame</Text>
      </Animated.View>
    </GestureDetector>
  );
}

// app/_layout.js: la raíz debe estar envuelta con GestureHandlerRootView
<GestureHandlerRootView style={{ flex: 1 }}>
  <Stack>...</Stack>
</GestureHandlerRootView>`}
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
  escenarioAnimacion: {
    alignItems: 'center',
    paddingVertical: 16,
    gap: 16,
  },
  cajaAnimada: {
    width: 130,
    height: 130,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  cajaAnimadaTexto: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  escenarioGesto: {
    height: 190,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
    overflow: 'visible',
  },
  tarjetaArrastrable: {
    width: 230,
    paddingVertical: 22,
    paddingHorizontal: 18,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  tarjetaArrastrableTexto: {
    color: '#ffffff',
    fontSize: 17,
    fontWeight: 'bold',
  },
  tarjetaArrastrableSubtexto: {
    color: '#e2e8f0',
    fontSize: 11,
    lineHeight: 15,
    textAlign: 'center',
  },
});
