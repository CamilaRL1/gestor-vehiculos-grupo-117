import type { InputHTMLAttributes } from 'react'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  etiqueta: string
  /** Se usa como id y name del input (y para asociar la etiqueta). */
  nombre: string
  ayuda?: string
  /** Texto fijo dentro del campo, antes del valor (por ejemplo "$"). */
  prefijo?: string
  /** Texto fijo dentro del campo, después del valor (por ejemplo "km"). */
  sufijo?: string
}

export function Campo({ etiqueta, nombre, ayuda, prefijo, sufijo, className = '', ...resto }: Props) {
  return (
    <div className="space-y-1">
      <label htmlFor={nombre} className="block text-sm font-medium text-texto-medio">
        {etiqueta}
      </label>
      <div className="relative">
        {prefijo && (
          <span aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-base text-texto-suave">
            {prefijo}
          </span>
        )}
        {/* text-base (16 px) evita el zoom automático de iOS al enfocar el campo */}
        <input
          id={nombre}
          name={nombre}
          {...resto}
          className={`block min-h-11 w-full rounded-lg border border-borde-fuerte bg-superficie text-base text-texto transition-colors placeholder:text-texto-tenue hover:border-texto-tenue focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 ${prefijo ? 'pl-8' : 'pl-3'} ${sufijo ? 'pr-12 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none' : 'pr-3'} ${className}`}
        />
        {sufijo && (
          <span aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-texto-suave">
            {sufijo}
          </span>
        )}
      </div>
      {ayuda && <p className="text-xs text-texto-suave">{ayuda}</p>}
    </div>
  )
}
