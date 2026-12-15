/**
 * @fileoverview Laboratorio interactivo del Tema 5 (`/tema5/sample`).
 *
 * Demuestra TanStack Query (React Query) en vivo:
 * 1. `useQuery` con una API simulada: muestra isPending, datos en caché,
 *    dataUpdatedAt y el botón refetch().
 * 2. Explicación con código de `useMutation` + invalidateQueries para crear o
 *    modificar datos.
 * 3. Código de referencia del QueryClientProvider y de useQuery.
 */

import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import PantallaEjemplo from '../../src/components/PantallaEjemplo';
import CajaCodigo from '../../src/components/CajaCodigo';
import BotonAccion from '../../src/components/BotonAccion';
import { useProgreso } from '../../src/context/ProgresoContext';
import { TEMARIO } from '../../src/data/temario';

/**
 * API falsa para la demostración de `useQuery`.
 *
 * Espera 900 ms (como si fuese una petición de red) y devuelve un resumen del
 * temario. En una app real esta función sería `() => fetch(url).then(r => r.json())`.
 *
 * @returns {Promise<Array<{ id: string, titulo: string }>>} Lista de temas descargada.
 */
function simularApiTemario() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(TEMARIO.map((tema) => ({ id: tema.id, titulo: tema.titulo })));
    }, 900);
  });
}

/**
 * Ruta `/tema5/sample`: laboratorio de TanStack Query.
 *
 * @returns {JSX.Element} Pantalla interactiva del Tema 5.
 */
export default function Tema5Sample() {
  // Paso 1: Paleta global para respetar el modo claro/oscuro.
  const { colores } = useProgreso();

  // Paso 2: Consulta de datos con TanStack Query.
  // - queryKey: nombre de la entrada en caché. Dos pantallas con la misma clave
  //   comparten los datos sin volver a descargarlos.
  // - queryFn: función que obtiene los datos (aquí una API simulada).
  // - El resultado trae el estado de la petición ya resuelto: isPending (cargando
  //   por primera vez), isFetching (descargando, aunque ya haya datos en caché),
  //   isError, data, refetch (forzar recarga) y dataUpdatedAt (marca de tiempo).
  const {
    data: temasDescargados,
    isPending: descargandoTemario,
    isError: errorTemario,
    isFetching: actualizandoTemario,
    refetch: recargarTemario,
    dataUpdatedAt,
  } = useQuery({
    queryKey: ['temario-simulado'],
    queryFn: simularApiTemario,
    // Durante 1 minuto los datos se consideran frescos: si el alumno sale y vuelve
    // a esta pantalla, useQuery muestra la caché al instante sin pedir de nuevo.
    staleTime: 60 * 1000,
  });

  return (
    <PantallaEjemplo
      titulo="TanStack Query en vivo"
      descripcion="Observa cómo useQuery descarga los datos, los guarda en caché y te da isPending, data, error y refetch() sin escribir useEffect ni useState."
    >
      {/* ─────────────────────────────────────────────────────────────
          TARJETA 1: useQuery en vivo
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          1. useQuery: datos con caché
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          useQuery ejecuta la petición, guarda el resultado en caché y te da el
          estado (cargando, error, datos) sin escribir useEffect + useState. Si
          vuelves a esta pantalla en menos de 1 minuto, verás los datos al
          instante desde la caché en vez de descargarlos otra vez.
        </Text>

        {/* Mientras no hay datos se muestra el estado de carga que trae useQuery. */}
        {descargandoTemario && (
          <View style={styles.filaEstado}>
            <ActivityIndicator size="small" color={colores.primario} />
            <Text
              style={[
                styles.texto,
                { color: colores.textoSecundario, marginBottom: 0 },
              ]}
            >
              isPending: descargando datos...
            </Text>
          </View>
        )}

        {/* Si la petición falla, useQuery trae el error y la función refetch para reintentar. */}
        {errorTemario && (
          <Text style={[styles.estado, { color: colores.peligro }]}>
            isError: no se pudieron descargar los datos.
          </Text>
        )}

        {/* Con datos en caché se listan y se muestra cuándo se actualizaron. */}
        {temasDescargados && (
          <>
            <Text
              style={[styles.contadorGlobal, { color: colores.textoPrincipal }]}
            >
              {temasDescargados.length} temas en caché
            </Text>

            {temasDescargados.map((tema) => (
              <Text
                key={tema.id}
                style={[styles.estado, { color: colores.textoSecundario }]}
              >
                • {tema.titulo}
              </Text>
            ))}

            <Text
              style={[styles.estado, { color: colores.exito, marginTop: 8 }]}
            >
              Datos actualizados a las{' '}
              {new Date(dataUpdatedAt).toLocaleTimeString()}
              {actualizandoTemario ? ' (actualizando...)' : ''}
            </Text>
          </>
        )}

        <View style={styles.acciones}>
          <BotonAccion
            titulo="refetch(): volver a pedir"
            tipo="secundario"
            deshabilitado={descargandoTemario || actualizandoTemario}
            onPress={() => recargarTemario()}
          />
        </View>
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 2: useMutation (crear / modificar / borrar)
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          2. useMutation: crear o modificar datos
        </Text>

        <Text style={[styles.texto, { color: colores.textoSecundario }]}>
          Para peticiones POST, PUT, PATCH o DELETE se usa useMutation. Cuando
          la mutación termina con éxito, invalidateQueries marca la caché de
          useQuery como obsoleta y las pantallas que usan esa queryKey se
          refrescan automáticamente. mutate() dispara la operación y expone
          isPending e isError para mostrar el progreso.
        </Text>

        <CajaCodigo
          codigo={`import { useMutation, useQueryClient } from '@tanstack/react-query';

function FormularioTema() {
  const queryClient = useQueryClient();

  const crearTema = useMutation({
    mutationFn: (nuevoTema) =>
      fetch('/api/temario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoTema),
      }).then((respuesta) => respuesta.json()),
    onSuccess: () => {
      // Refresca todas las consultas cuya queryKey empiece por ['temario']
      queryClient.invalidateQueries({ queryKey: ['temario'] });
    },
  });

  return (
    <Pressable
      disabled={crearTema.isPending}
      onPress={() => crearTema.mutate({ titulo: 'Nuevo tema' })}
    >
      <Text>{crearTema.isPending ? 'Guardando...' : 'Crear tema'}</Text>
    </Pressable>
  );
}`}
        />
      </View>

      {/* ─────────────────────────────────────────────────────────────
          TARJETA 3: Código de referencia (proveedor + useQuery)
          ───────────────────────────────────────────────────────────── */}
      <View
        style={[
          styles.tarjeta,
          { backgroundColor: colores.superficie, borderColor: colores.borde },
        ]}
      >
        <Text style={[styles.tarjetaTitulo, { color: colores.textoPrincipal }]}>
          3. Código de referencia
        </Text>

        <CajaCodigo
          codigo={`// app/_layout.js: el QueryClient se crea UNA vez, fuera del componente
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const clienteConsultas = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,                    // reintenta 1 vez si falla la red
      staleTime: 60 * 1000,        // 1 minuto con datos frescos
      refetchOnWindowFocus: false, // no recarga al cambiar de pestaña (web)
    },
  },
});

<QueryClientProvider client={clienteConsultas}>
  <Stack>...</Stack>
</QueryClientProvider>

// Pantalla: leer datos con useQuery
import { useQuery } from '@tanstack/react-query';

const { data, isPending, isError, refetch } = useQuery({
  queryKey: ['temario-simulado'],   // nombre de la entrada en caché
  queryFn: simularApiTemario,       // función que descarga los datos
  staleTime: 60 * 1000,             // 1 minuto sin volver a pedir
});

if (isPending) return <ActivityIndicator />;
if (isError) return <Button title="Reintentar" onPress={refetch} />;
return <FlatList data={data} renderItem={({ item }) => <Text>{item.titulo}</Text>} />;`}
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
  estado: {
    fontSize: 13,
    lineHeight: 19,
  },
  filaEstado: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  contadorGlobal: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 10,
  },
  acciones: {
    gap: 10,
    marginTop: 14,
  },
});
