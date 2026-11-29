import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface Props {
  to: string
  variante?: 'primario' | 'secundario'
  className?: string
  children: ReactNode
}

/** Enlace con la misma apariencia que <Boton>. */
export function BotonEnlace({ to, variante = 'primario', className = '', children }: Props) {
  const estilos =
    variante === 'primario'
      ? 'bg-brand text-white hover:bg-brand/90'
      : 'border border-borde-fuerte bg-superficie text-texto-medio hover:bg-fondo'

  return (
    <Link
      to={to}
      className={`inline-flex min-h-12 items-center justify-center rounded-lg px-5 text-base font-medium transition motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] hover:shadow-md ${estilos} ${className}`}
    >
      {children}
    </Link>
  )
}
