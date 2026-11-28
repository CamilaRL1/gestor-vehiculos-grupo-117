import type { ReactNode } from 'react'

export type Tono = 'neutro' | 'ok' | 'alerta' | 'peligro'

// Los tonos con estado llevan además una barra lateral de color: el estado se ve de un vistazo
// y no depende solo del tinte de fondo.
const ESTILOS: Record<Tono, string> = {
  neutro: 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900',
  ok: 'border-emerald-200 border-l-4 border-l-emerald-500 bg-emerald-50 dark:border-emerald-700/70 dark:border-l-emerald-400 dark:bg-slate-900',
  alerta: 'border-amber-300 border-l-4 border-l-amber-500 bg-amber-50 dark:border-amber-600/70 dark:border-l-amber-400 dark:bg-slate-900',
  peligro: 'border-red-300 border-l-4 border-l-red-500 bg-red-50 dark:border-red-700/70 dark:border-l-red-400 dark:bg-slate-900',
}

// Tarjeta principal del dashboard: fondo de marca para que el dato más importante se lea primero.
const ESTILO_DESTACADA = 'border-brand bg-brand text-white shadow-md dark:border-slate-600'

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
      <h2 className={`mb-3 text-base font-semibold ${destacada ? 'text-slate-200' : 'text-slate-700 dark:text-slate-100'}`}>{titulo}</h2>
      {children}
    </section>
  )
}
