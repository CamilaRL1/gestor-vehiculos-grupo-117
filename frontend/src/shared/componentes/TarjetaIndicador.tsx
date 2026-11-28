import type { ReactNode } from 'react'

export type Tono = 'neutro' | 'ok' | 'alerta' | 'peligro'

// Los tonos con estado llevan además una barra lateral de color: el estado se ve de un vistazo
// y no depende solo del tinte de fondo.
const ESTILOS: Record<Tono, string> = {
  neutro: 'border-borde bg-superficie',
  ok: 'border-ok-borde border-l-4 border-l-ok-barra bg-ok-fondo',
  alerta: 'border-alerta-borde border-l-4 border-l-alerta-barra bg-alerta-fondo',
  peligro: 'border-peligro-borde border-l-4 border-l-peligro-barra bg-peligro-fondo',
}

// Tarjeta principal del dashboard: fondo de marca para que el dato más importante se lea primero.
const ESTILO_DESTACADA = 'border-hero-borde bg-hero text-white shadow-md'

interface Props {
  titulo: string
  tono?: Tono
  destacada?: boolean
  children: ReactNode
}

// Importante: el <h2> debe seguir siendo hijo directo de la tarjeta. Las pruebas E2E
// (e2e/ayudas.ts, función `tarjeta`) encuentran la tarjeta como el contenedor de su título.
export function TarjetaIndicador({ titulo, tono = 'neutro', destacada = false, children }: Props) {
  return (
    <section className={`rounded-2xl border p-4 ${destacada ? ESTILO_DESTACADA : `shadow-sm ${ESTILOS[tono]}`}`}>
      <h2 className={`mb-3 text-base font-semibold ${destacada ? 'text-white/85' : 'text-texto-medio'}`}>{titulo}</h2>
      {children}
    </section>
  )
}
