import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { mensajeDeError } from '../../shared/api/errores'
import { Alerta } from '../../shared/componentes/Alerta'
import { Insignia } from '../../shared/componentes/Insignia'
import { useAvisos } from '../../shared/mensajes/useAvisos'
import { useConfirmar } from '../../shared/mensajes/useConfirmar'
import { formatoFecha, formatoKm } from '../../shared/formato'
import { eliminarLectura, listarLecturas } from './api'
import type { Lectura } from './tipos'
import { IconoEliminar, IconoLapiz } from '../../shared/componentes/Iconos'

const CANTIDAD_INICIAL = 5

type Estado = { tipo: 'cargando' } | { tipo: 'error'; mensaje: string } | { tipo: 'ok'; lecturas: Lectura[] }

interface Props {
  vehiculoId: string
  /** Se invoca después de eliminar una lectura, para que el resto de la pantalla (indicadores) se actualice. */
  alCambiar: () => void
}

export function ListaLecturas({ vehiculoId, alCambiar }: Props) {
  const [estado, setEstado] = useState<Estado>({ tipo: 'cargando' })
  const [mostrarTodas, setMostrarTodas] = useState(false)
  const [eliminando, setEliminando] = useState<string | null>(null)
  const avisos = useAvisos()
  const confirmar = useConfirmar()

  useEffect(() => {
    let cancelado = false
    listarLecturas(vehiculoId)
      .then((lecturas) => {
        if (!cancelado) setEstado({ tipo: 'ok', lecturas })
      })
      .catch((e) => {
        if (!cancelado) setEstado({ tipo: 'error', mensaje: mensajeDeError(e) })
      })
    return () => {
      cancelado = true
    }
  }, [vehiculoId])

  async function eliminar(lectura: Lectura) {
    const confirmado = await confirmar({
      titulo: '¿Eliminar esta lectura?',
      mensaje: `Lectura de ${formatoKm(lectura.kilometraje)} del ${formatoFecha(lectura.fecha)}. Esta acción no se puede deshacer.`,
      textoConfirmar: 'Eliminar',
      peligro: true,
    })
    if (!confirmado) return

    setEliminando(lectura.id)
    try {
      await eliminarLectura(lectura.id)
      setEstado((anterior) =>
        anterior.tipo === 'ok' ? { ...anterior, lecturas: anterior.lecturas.filter((l) => l.id !== lectura.id) } : anterior,
      )
      alCambiar()
      avisos.exito('Lectura eliminada')
    } catch (e) {
      avisos.error(mensajeDeError(e))
    } finally {
      setEliminando(null)
    }
  }

  if (estado.tipo === 'cargando') return <p className="text-sm text-texto-suave">Cargando lecturas…</p>
  if (estado.tipo === 'error') return <Alerta>{estado.mensaje}</Alerta>

  if (estado.lecturas.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-borde-fuerte bg-superficie p-6 text-center text-sm text-texto-suave">
        Todavía no cargaste lecturas de kilometraje. Sin ellas no se puede calcular el costo por kilómetro.
      </div>
    )
  }

  const visibles = mostrarTodas ? estado.lecturas : estado.lecturas.slice(0, CANTIDAD_INICIAL)

  return (
    <div className="space-y-3">
      <ul className="divide-y divide-borde-suave overflow-hidden rounded-2xl border border-borde bg-superficie shadow-sm">
        {visibles.map((lectura, posicion) => (
          <li key={lectura.id} className="p-4 transition-colors hover:bg-suave/50">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-texto">{formatoKm(lectura.kilometraje)}</p>
                <p className="text-sm text-texto-suave">{formatoFecha(lectura.fecha)}</p>
              </div>
              {/* La lista viene de la más reciente a la más antigua: la primera es el kilometraje actual */}
              {posicion === 0 && <Insignia tono="ok">Actual</Insignia>}
            </div>
            <div className="-ml-2.5 mt-2 flex gap-1 text-sm">
              <Link to={`/kilometraje/${lectura.id}/editar`} className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-2.5 font-medium text-marca transition-colors hover:bg-suave">
                <IconoLapiz />
                Editar
              </Link>
              <button
                type="button"
                onClick={() => void eliminar(lectura)}
                disabled={eliminando === lectura.id}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-2.5 font-medium text-peligro-texto transition-colors hover:bg-peligro-fondo disabled:opacity-50"
              >
                <IconoEliminar />
                {eliminando === lectura.id ? 'Eliminando…' : 'Eliminar'}
              </button>
            </div>
          </li>
        ))}
      </ul>

      {!mostrarTodas && estado.lecturas.length > CANTIDAD_INICIAL && (
        <button type="button" onClick={() => setMostrarTodas(true)} className="text-sm font-medium text-marca hover:underline">
          Ver todas ({estado.lecturas.length})
        </button>
      )}
    </div>
  )
}
