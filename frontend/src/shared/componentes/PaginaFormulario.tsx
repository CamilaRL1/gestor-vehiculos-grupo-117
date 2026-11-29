import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface Props {
  volverA: string
  textoVolver: string
  titulo: string
  subtitulo?: string
  /** Ícono que acompaña al título (opcional). */
  icono?: ReactNode
  /** Tarjeta más ancha, para formularios con campos en dos columnas. */
  ancho?: boolean
  children: ReactNode
}

/** Estructura común de las pantallas con un formulario: enlace para volver, título y tarjeta. */
export function PaginaFormulario({ volverA, textoVolver, titulo, subtitulo, icono, ancho = false, children }: Props) {
  return (
    <section className={`mx-auto ${ancho ? 'max-w-2xl' : 'max-w-lg'}`}>
      <Link to={volverA} className="inline-flex min-h-12 items-center rounded-lg px-3 text-base font-medium text-marca hover:underline">
        ← {textoVolver}
      </Link>
      <div className="mt-3 flex items-center gap-4">
        {icono && (
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-suave text-marca">{icono}</span>
        )}
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold">{titulo}</h1>
          {subtitulo && <p className="text-sm text-texto-suave">{subtitulo}</p>}
        </div>
      </div>
      <div className="mt-5 rounded-2xl border border-borde bg-superficie p-5 shadow-sm sm:p-8">{children}</div>
    </section>
  )
}
