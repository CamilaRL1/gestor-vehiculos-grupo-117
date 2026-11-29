import type { ButtonHTMLAttributes } from 'react'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  cargando?: boolean
  variante?: 'primario' | 'secundario'
}

export function Boton({ cargando = false, variante = 'primario', disabled, className = '', children, ...resto }: Props) {
  // `bg-brand` cambia solo con el tema: los colores se definen una vez en index.css.
  const estilos =
    variante === 'primario'
      ? 'bg-brand text-white hover:bg-brand/90'
      : 'border border-borde-fuerte bg-superficie text-texto-medio hover:bg-fondo'

  return (
    <button
      {...resto}
      disabled={disabled || cargando}
      className={`inline-flex min-h-12 items-center justify-center rounded-lg px-5 text-base font-medium transition motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marca disabled:cursor-not-allowed disabled:opacity-60 ${estilos} ${className}`}
    >
      {cargando ? 'Un momento…' : children}
    </button>
  )
}
