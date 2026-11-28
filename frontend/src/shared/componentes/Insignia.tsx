import type { ReactNode } from 'react'
import type { Tono } from './TarjetaIndicador'

const ESTILOS: Record<Tono, string> = {
  neutro: 'bg-suave text-texto-medio',
  ok: 'bg-ok-chip text-ok-texto',
  alerta: 'bg-alerta-chip text-alerta-texto',
  peligro: 'bg-peligro-chip text-peligro-texto',
}

export function Insignia({ tono, children }: { tono: Tono; children: ReactNode }) {
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${ESTILOS[tono]}`}>{children}</span>
}
