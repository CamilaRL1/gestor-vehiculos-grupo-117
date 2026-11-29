import type { ReactNode } from 'react'

export function Alerta({ children }: { children: ReactNode }) {
  return (
    <div role="alert" className="rounded-lg border border-peligro-borde bg-peligro-fondo px-3 py-2 text-sm text-peligro-texto">
      {children}
    </div>
  )
}
