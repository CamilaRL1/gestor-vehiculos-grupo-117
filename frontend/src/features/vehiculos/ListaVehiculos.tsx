import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { mensajeDeError } from '../../shared/api/errores'
import { Alerta } from '../../shared/componentes/Alerta'
import { BotonEnlace } from '../../shared/componentes/BotonEnlace'
import { IconoAuto } from '../../shared/componentes/Iconos'
import { formatoKm } from '../../shared/formato'
import { listarVehiculos } from './api'
import type { Vehiculo } from './tipos'

type Estado =
  | { tipo: 'cargando' }
  | { tipo: 'error'; mensaje: string }
  | { tipo: 'ok'; vehiculos: Vehiculo[] }

export function ListaVehiculos() {
  const [estado, setEstado] = useState<Estado>({ tipo: 'cargando' })

  useEffect(() => {
    let cancelado = false
    listarVehiculos()
      .then((vehiculos) => {
        if (!cancelado) setEstado({ tipo: 'ok', vehiculos })
      })
      .catch((e) => {
        if (!cancelado) setEstado({ tipo: 'error', mensaje: mensajeDeError(e) })
      })
    return () => {
      cancelado = true
    }
  }, [])

  if (estado.tipo === 'cargando') return <p className="text-sm text-texto-suave">Cargando vehículos…</p>
  if (estado.tipo === 'error') return <Alerta>{estado.mensaje}</Alerta>

  if (estado.vehiculos.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-dashed border-borde-fuerte bg-superficie px-6 py-12 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-suave text-marca">
          <IconoAuto className="h-8 w-8" />
        </span>
        <h2 className="mt-5 text-lg font-semibold text-texto">Todavía no tenés vehículos</h2>
        <p className="mt-1 max-w-sm text-sm text-texto-suave">
          Agregá el primero para registrar gastos y ver cuánto te cuesta cada kilómetro.
        </p>
        <BotonEnlace to="/vehiculos/nuevo" className="mt-6">
          Agregar mi primer vehículo
        </BotonEnlace>
      </div>
    )
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {estado.vehiculos.map((v) => (
        <li key={v.id} className="min-w-0">
          <Link
            to={`/vehiculos/${v.id}`}
            className="group flex h-full flex-col rounded-2xl border border-borde bg-superficie p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-borde-fuerte hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-suave text-marca">
              <IconoAuto className="h-7 w-7" />
            </span>
            <span className="mt-4 block truncate text-lg font-semibold text-texto">{v.alias}</span>
            <span className="mt-3 block text-xs text-texto-suave">Kilometraje inicial</span>
            <span className="block text-xl font-semibold tabular-nums text-texto">{formatoKm(v.kilometraje_inicial)}</span>
            <span
              aria-hidden="true"
              className="mt-5 flex items-center justify-between border-t border-borde-suave pt-3 text-sm font-medium text-marca"
            >
              Ver gastos y costo por km
              <span className="transition group-hover:translate-x-0.5">›</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
