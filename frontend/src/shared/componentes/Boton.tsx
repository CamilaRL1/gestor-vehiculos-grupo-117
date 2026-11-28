import type { ButtonHTMLAttributes } from 'react'

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  cargando?: boolean
  variante?: 'primario' | 'secundario'
}

export function Boton({ cargando = false, variante = 'primario', disabled, className = '', children, ...resto }: Props) {
  // En modo oscuro el azul de marca casi no se distingue del fondo: el botón primario usa un azul más claro.
  const estilos =
    variante === 'primario'
      ? 'bg-brand text-white hover:bg-brand/90 dark:bg-blue-600 dark:hover:bg-blue-500'
      : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'

  return (
    <button
      {...resto}
      disabled={disabled || cargando}
      className={`inline-flex min-h-12 items-center justify-center rounded-lg px-5 text-base font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60 dark:focus-visible:outline-blue-300 ${estilos} ${className}`}
    >
      {cargando ? 'Un momento…' : children}
    </button>
  )
}
