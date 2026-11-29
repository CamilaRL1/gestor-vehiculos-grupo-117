import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { mensajeDeError } from '../../shared/api/errores'
import { Alerta } from '../../shared/componentes/Alerta'
import { useAvisos } from '../../shared/mensajes/useAvisos'
import { useConfirmar } from '../../shared/mensajes/useConfirmar'
import { formatoFecha, formatoMoneda } from '../../shared/formato'
import { listarCategorias } from '../categorias/api'
import type { Categoria } from '../categorias/tipos'
import { eliminarGasto, listarGastos } from './api'
import type { Gasto } from './tipos'
import { IconoEliminar, IconoLapiz } from '../../shared/componentes/Iconos'

const CANTIDAD_INICIAL = 10

type Estado =
  | { tipo: 'cargando' }
  | { tipo: 'error'; mensaje: string }
  | { tipo: 'ok'; gastos: Gasto[]; categorias: Categoria[] }

interface Props {
  vehiculoId: string
  /** Se invoca después de eliminar un gasto, para que el resto de la pantalla (indicadores) se actualice. */
  alCambiar: () => void
}

export function ListaGastos({ vehiculoId, alCambiar }: Props) {
  const [estado, setEstado] = useState<Estado>({ tipo: 'cargando' })
  const [mostrarTodos, setMostrarTodos] = useState(false)
  const [eliminando, setEliminando] = useState<string | null>(null)
  const avisos = useAvisos()
  const confirmar = useConfirmar()

  useEffect(() => {
    let cancelado = false
    Promise.all([listarGastos(vehiculoId), listarCategorias()])
      .then(([gastos, categorias]) => {
        if (!cancelado) setEstado({ tipo: 'ok', gastos, categorias })
      })
      .catch((e) => {
        if (!cancelado) setEstado({ tipo: 'error', mensaje: mensajeDeError(e) })
      })
    return () => {
      cancelado = true
    }
  }, [vehiculoId])

  async function eliminar(gasto: Gasto) {
    const confirmado = await confirmar({
      titulo: '¿Eliminar este gasto?',
      mensaje: `Gasto del ${formatoFecha(gasto.fecha)} por ${formatoMoneda(gasto.monto)}. Esta acción no se puede deshacer.`,
      textoConfirmar: 'Eliminar',
      peligro: true,
    })
    if (!confirmado) return

    setEliminando(gasto.id)
    try {
      await eliminarGasto(gasto.id)
      setEstado((anterior) =>
        anterior.tipo === 'ok' ? { ...anterior, gastos: anterior.gastos.filter((g) => g.id !== gasto.id) } : anterior,
      )
      alCambiar()
      avisos.exito('Gasto eliminado')
    } catch (e) {
      avisos.error(mensajeDeError(e))
    } finally {
      setEliminando(null)
    }
  }

  if (estado.tipo === 'cargando') return <p className="text-sm text-texto-suave">Cargando gastos…</p>
  if (estado.tipo === 'error') return <Alerta>{estado.mensaje}</Alerta>

  if (estado.gastos.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-borde-fuerte bg-superficie p-6 text-center text-sm text-texto-suave">
        Todavía no cargaste gastos para este vehículo.
      </div>
    )
  }

  const nombres = new Map(estado.categorias.map((c) => [c.id, c.nombre]))
  const visibles = mostrarTodos ? estado.gastos : estado.gastos.slice(0, CANTIDAD_INICIAL)

  return (
    <div className="space-y-3">
      <ul className="divide-y divide-borde-suave overflow-hidden rounded-2xl border border-borde bg-superficie shadow-sm">
        {visibles.map((gasto) => (
          <li key={gasto.id} className="p-4 transition-colors hover:bg-suave/50">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="inline-flex rounded-full bg-suave px-2.5 py-0.5 text-sm font-medium text-texto-medio">
                    {nombres.get(gasto.categoria_id) ?? 'Sin categoría'}
                  </span>
                  <span className="text-sm text-texto-suave">{formatoFecha(gasto.fecha)}</span>
                </div>
                {gasto.descripcion && <p className="mt-2 wrap-break-word text-sm text-texto-medio">{gasto.descripcion}</p>}
              </div>
              <p className="shrink-0 text-lg font-semibold tabular-nums text-texto">{formatoMoneda(gasto.monto)}</p>
            </div>
            <div className="-ml-2.5 mt-2 flex gap-1 text-sm">
              <Link to={`/gastos/${gasto.id}/editar`} className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-2.5 font-medium text-marca transition-colors hover:bg-suave">
                <IconoLapiz />
                Editar
              </Link>
              <button
                type="button"
                onClick={() => void eliminar(gasto)}
                disabled={eliminando === gasto.id}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-2.5 font-medium text-peligro-texto transition-colors hover:bg-peligro-fondo disabled:opacity-50"
              >
                <IconoEliminar />
                {eliminando === gasto.id ? 'Eliminando…' : 'Eliminar'}
              </button>
            </div>
          </li>
        ))}
      </ul>

      {!mostrarTodos && estado.gastos.length > CANTIDAD_INICIAL && (
        <button
          type="button"
          onClick={() => setMostrarTodos(true)}
          className="text-sm font-medium text-marca hover:underline"
        >
          Ver todos ({estado.gastos.length})
        </button>
      )}
    </div>
  )
}
