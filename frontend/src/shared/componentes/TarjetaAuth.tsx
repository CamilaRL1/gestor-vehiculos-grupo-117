import type { ReactNode } from 'react'
import { IconoAuto } from './Iconos'

const BENEFICIOS = [
  'Todos tus gastos en un solo lugar: combustible, seguro, mantenimiento y neumáticos.',
  'Avisos cuando tu gasto sube respecto de tu promedio.',
  'Próximos mantenimientos según el kilometraje.',
]

/**
 * Pantalla de login y registro. El bloque de marca (azul) va a la izquierda en pantallas anchas y arriba en el
 * celular, donde el formulario se superpone un poco sobre él; la lista de beneficios solo se muestra en pantallas anchas.
 * El bloque es decorativo: no agrega encabezados ni etiquetas que puedan confundirse con las del formulario.
 */
export function TarjetaAuth({ titulo, subtitulo, children }: { titulo: string; subtitulo: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-fondo lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <aside className="rounded-b-3xl bg-hero px-6 pb-16 pt-8 text-white lg:flex lg:flex-col lg:justify-between lg:rounded-none lg:p-12">
        <div className="flex items-center gap-3 text-lg font-semibold">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10">
            <IconoAuto />
          </span>
          Gestor de Vehículos
        </div>
        <div className="mt-8 lg:mt-0">
          <p className="max-w-md text-2xl font-semibold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
            Conocé el costo real de cada kilómetro que recorrés.
          </p>
          <ul className="mt-10 hidden max-w-md divide-y divide-white/15 border-y border-white/15 text-base text-white/85 lg:block">
            {BENEFICIOS.map((texto) => (
              <li key={texto} className="py-3">
                {texto}
              </li>
            ))}
          </ul>
        </div>
        <p className="hidden text-sm text-white/70 lg:block">Trabajo Final de la UTN TUPaD, grupo 117.</p>
      </aside>
      <main className="px-4 pb-8 lg:flex lg:items-center lg:justify-center lg:py-8">
        <div className="relative z-10 mx-auto -mt-10 w-full max-w-sm lg:mt-0">
          <div className="rounded-2xl border border-borde bg-superficie p-6 shadow-lg">
            <h1 className="text-xl font-semibold text-texto">{titulo}</h1>
            <p className="mb-5 mt-1 text-sm text-texto-suave">{subtitulo}</p>
            {children}
          </div>
        </div>
      </main>
    </div>
  )
}