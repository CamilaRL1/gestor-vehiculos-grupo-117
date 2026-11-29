import { BotonEnlace } from '../shared/componentes/BotonEnlace'
import { ListaVehiculos } from '../features/vehiculos/ListaVehiculos'

export function PaginaInicio() {
  return (
    <section>
      <div className="mb-6 flex items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">Mis vehículos</h1>
          <p className="mt-1 text-sm text-texto-suave">Elegí un vehículo para ver sus gastos y su costo por kilómetro.</p>
        </div>
        <BotonEnlace to="/vehiculos/nuevo" className="shrink-0">
          + Agregar
        </BotonEnlace>
      </div>
      <ListaVehiculos />
    </section>
  )
}
