import type { ReactNode } from 'react'
import { formatoKm, formatoMoneda } from '../../shared/formato'
import { TarjetaIndicador } from '../../shared/componentes/TarjetaIndicador'
import type { CostoPorKm } from './tipos'

export function CostoPorKmTarjeta({ datos }: { datos: CostoPorKm }) {
  let contenido: ReactNode

  if (datos.estado === 'ok' && datos.costo_por_km !== null && datos.km_recorridos !== null) {
    contenido = (
      <>
        <p className="wrap-break-word text-4xl font-semibold tabular-nums tracking-tight sm:text-5xl">
          {formatoMoneda(datos.costo_por_km, 2)}
          <span className="text-base font-normal text-white/75"> por km</span>
        </p>
        <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-white/20 pt-3 text-sm">
          <div>
            <dt className="text-xs text-white/75">Gasto acumulado</dt>
            <dd className="mt-1 font-medium tabular-nums text-white">{formatoMoneda(datos.total_gastado)}</dd>
          </div>
          <div>
            <dt className="text-xs text-white/75">Distancia recorrida</dt>
            <dd className="mt-1 font-medium tabular-nums text-white">{formatoKm(datos.km_recorridos)}</dd>
          </div>
        </dl>
      </>
    )
  } else if (datos.estado === 'sin_lecturas') {
    contenido = <p className="text-sm text-white/75">Cargá una lectura de kilometraje para calcular cuánto te cuesta cada kilómetro.</p>
  } else {
    contenido = <p className="text-sm text-white/75">Todavía no recorriste kilómetros desde el kilometraje inicial.</p>
  }

  return (
    <TarjetaIndicador titulo="Costo real por kilómetro" destacada>
      {contenido}
    </TarjetaIndicador>
  )
}
