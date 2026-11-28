import type { InputHTMLAttributes } from 'react'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  etiqueta: string
  /** Se usa como id y name del input (y para asociar la etiqueta). */
  nombre: string
  ayuda?: string
}

export function Campo({ etiqueta, nombre, ayuda, className = '', ...resto }: Props) {
  return (
    <div className="space-y-1">
      <label htmlFor={nombre} className="block text-sm font-medium text-texto-medio">
        {etiqueta}
      </label>
      {/* text-base (16 px) evita el zoom automático de iOS al enfocar el campo */}
      <input
        id={nombre}
        name={nombre}
        {...resto}
        className={`block min-h-11 w-full rounded-lg border border-borde-fuerte bg-superficie px-3 text-base text-texto placeholder:text-texto-tenue focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 ${className}`}
      />
      {ayuda && <p className="text-xs text-texto-suave">{ayuda}</p>}
    </div>
  )
}
