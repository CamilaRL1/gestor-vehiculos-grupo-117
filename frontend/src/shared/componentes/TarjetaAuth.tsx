import type { ReactNode } from 'react'
import { IconoAuto } from './Iconos'

const BENEFICIOS = [
  'Todos tus gastos en un solo lugar: combustible, seguro, mantenimiento y neumáticos.',
  'Avisos cuando tu gasto sube respecto de tu promedio.',
  'Próximos mantenimientos según el kilometraje.',
]

/**
 * Pantalla de login y registro. En pantallas anchas muestra un panel de marca a la izquierda;
 * en el celular queda solo el formulario, con el nombre de la aplicación arriba.
 * El panel es decorativo: no agrega encabezados ni etiquetas que puedan confundirse con las del formulario.
 */
export function TarjetaAuth({ titulo, subtitulo, children }: { titulo: string; subtitulo: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-fondo lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <aside className="hidden bg-hero p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="flex items-center gap-3 text-lg font-semibold">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10">
            <IconoAuto />
          </span>
          Gestor de Vehículos
        </div>
        <div>
          <p className="max-w-md text-4xl font-semibold leading-tight tracking-tight">Conocé el costo real de cada kilómetro que recorrés.</p>
          <ul className="mt-10 max-w-md divide-y divide-white/15 border-y border-white/15 text-base text-white/85">
            {BENEFICIOS.map((texto) => (
              <li key={texto} className="py-3">
                {texto}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-white/70">Trabajo Final de la UTN TUPaD, grupo 117.</p>
      </aside>

      <main className="flex min-h-screen items-center justify-center px-4 py-8 lg:min-h-0">
        <div className="w-full max-w-sm">
          <div className="mb-6 flex items-center justify-center gap-2 text-lg font-semibold text-marca lg:hidden">
            <IconoAuto />
            Gestor de Vehículos
          </div>
          <div className="rounded-2xl border border-borde bg-superficie p-6 shadow-sm">
            <h1 className="text-xl font-semibold text-texto">{titulo}</h1>
            <p className="mb-5 mt-1 text-sm text-texto-suave">{subtitulo}</p>
            {children}
          </div>
        </div>
      </main>
    </div>
  )
}
