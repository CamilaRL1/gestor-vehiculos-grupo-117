import type { SelectHTMLAttributes } from 'react'

interface Props extends SelectHTMLAttributes<HTMLSelectElement> {
  etiqueta: string
  /** Se usa como id y name del select (y para asociar la etiqueta). */
  nombre: string
  ayuda?: string
}

export function Selector({ etiqueta, nombre, ayuda, className = '', children, ...resto }: Props) {
  return (
    <div className="space-y-1">
      <label htmlFor={nombre} className="block text-sm font-medium text-texto-medio">
        {etiqueta}
      </label>
      {/* appearance-none quita la flecha nativa (cada navegador dibuja una distinta); la flecha propia no recibe clics.
          La lista desplegable la sigue dibujando el navegador y respeta el modo oscuro (color-scheme en index.css). */}
      <div className="relative">
        <select
          id={nombre}
          name={nombre}
          {...resto}
          className={`block min-h-11 w-full appearance-none rounded-lg border border-borde-fuerte bg-superficie py-2 pl-3 pr-10 text-base text-texto transition-colors hover:border-texto-tenue focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 ${className}`}
        >
          {children}
        </select>
        <svg
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-texto-suave"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </div>
      {ayuda && <p className="text-xs text-texto-suave">{ayuda}</p>}
    </div>
  )
}
