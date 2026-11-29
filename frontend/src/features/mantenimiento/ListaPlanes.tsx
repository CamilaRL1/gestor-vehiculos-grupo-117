import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { mensajeDeError } from '../../shared/api/errores'
import { Alerta } from '../../shared/componentes/Alerta'
import { useAvisos } from '../../shared/mensajes/useAvisos'
import { useConfirmar } from '../../shared/mensajes/useConfirmar'
import { formatoKm } from '../../shared/formato'
import { eliminarPlan, listarPlanes } from './api'
import type { PlanMantenimiento } from './tipos'
import { IconoEliminar, IconoLapiz } from '../../shared/componentes/Iconos'

type Estado = { tipo: 'cargando' } | { tipo: 'error'; mensaje: string } | { tipo: 'ok'; planes: PlanMantenimiento[] }

interface Props {
  vehiculoId: string
  /** Se invoca después de eliminar un plan, para que el resto de la pantalla (indicadores) se actualice. */
  alCambiar: () => void
}

export function ListaPlanes({ vehiculoId, alCambiar }: Props) {
  const [estado, setEstado] = useState<Estado>({ tipo: 'cargando' })
  const [eliminando, setEliminando] = useState<string | null>(null)
  const avisos = useAvisos()
  const confirmar = useConfirmar()

  useEffect(() => {
    let cancelado = false
    listarPlanes(vehiculoId)
      .then((planes) => {
        if (!cancelado) setEstado({ tipo: 'ok', planes })
      })
      .catch((e) => {
        if (!cancelado) setEstado({ tipo: 'error', mensaje: mensajeDeError(e) })
      })
    return () => {
      cancelado = true
    }
  }, [vehiculoId])

  async function eliminar(plan: PlanMantenimiento) {
    const confirmado = await confirmar({
      titulo: `¿Eliminar el plan "${plan.nombre}"?`,
      mensaje: 'Los gastos asociados se conservan, pero dejan de estar vinculados a este plan.',
      textoConfirmar: 'Eliminar',
      peligro: true,
    })
    if (!confirmado) return

    setEliminando(plan.id)
    try {
      await eliminarPlan(plan.id)
      setEstado((anterior) =>
        anterior.tipo === 'ok' ? { ...anterior, planes: anterior.planes.filter((p) => p.id !== plan.id) } : anterior,
      )
      alCambiar()
      avisos.exito('Plan eliminado')
    } catch (e) {
      avisos.error(mensajeDeError(e))
    } finally {
      setEliminando(null)
    }
  }

  if (estado.tipo === 'cargando') return <p className="text-sm text-texto-suave">Cargando planes…</p>
  if (estado.tipo === 'error') return <Alerta>{estado.mensaje}</Alerta>

  if (estado.planes.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-borde-fuerte bg-superficie p-6 text-center text-sm text-texto-suave">
        Todavía no definiste planes de mantenimiento. Agregá uno (por ejemplo, cambio de aceite cada 10.000 km) para saber cuándo
        toca el próximo.
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <ul className="divide-y divide-borde-suave overflow-hidden rounded-2xl border border-borde bg-superficie shadow-sm">
        {estado.planes.map((plan) => (
          <li key={plan.id} className="p-4 transition-colors hover:bg-suave/50">
            <p className="font-medium text-texto">{plan.nombre}</p>
            <p className="text-sm text-texto-suave">Se repite cada {formatoKm(plan.intervalo_km)}</p>
            <div className="-ml-2.5 mt-2 flex gap-1 text-sm">
              <Link to={`/planes/${plan.id}/editar`} className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-2.5 font-medium text-marca transition-colors hover:bg-suave">
                <IconoLapiz />
                Editar
              </Link>
              <button
                type="button"
                onClick={() => void eliminar(plan)}
                disabled={eliminando === plan.id}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-md px-2.5 font-medium text-peligro-texto transition-colors hover:bg-peligro-fondo disabled:opacity-50"
              >
                <IconoEliminar />
                {eliminando === plan.id ? 'Eliminando…' : 'Eliminar'}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
