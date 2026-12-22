import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { motor, oye } from '../vidrio/motor'

// Vidrio de mar. Mientras llega el motor WebGL, o si el teléfono es modesto, queda el vidrio de CSS.
const BASE = { bendMode: 'bezel', refraction: 2.6, bendDepth: 0.62, dispersion: 0.6, zoom: 1.08, rimShine: 0.9, saturation: 1.25, light: 0.55, shadow: 1 }
const TIPOS = {
  agua: { tint: 0.3, blur: 0.7, optics: { ...BASE, tintColor: '#cfe6da' } },
  ambar: { tint: 0.66, blur: 0.5, optics: { ...BASE, tintColor: '#f7941d' } },
  manta: { tint: 0.64, blur: 5, optics: { ...BASE, bendDepth: 0.3, saturation: 1.3, tintColor: '#f3eee0' } },
  color: { tint: 1, blur: 0, optics: { light: 0.7 } },
}

export function Vidrio({ as: T = 'a', tipo = 'agua', tint, blur, quieto = false, live, pulse, className = '', children, ...r }) {
  const Capa = useSyncExternalStore(oye, () => motor.capa, () => null)
  const ref = useRef(null)
  // Solo hay vidrio WebGL en lo que está en pantalla o por entrar.
  const [cerca, setCerca] = useState(false)
  useEffect(() => {
    if (!Capa) return
    const o = new IntersectionObserver(([e]) => setCerca(e.isIntersecting), { rootMargin: '160px 0px' })
    o.observe(ref.current)
    return () => o.disconnect()
  }, [Capa])
  const t = TIPOS[tipo]
  return (
    <T ref={ref} data-glass-host="" className={`vid ${tipo} ${className}`} {...r}>
      {Capa && cerca && <Capa key="capa" material={tipo === 'color' ? 'tinted' : 'clear'} tint={tint ?? t.tint} blur={blur ?? t.blur} optics={t.optics} swell={!quieto} pull={false} live={live} pulse={pulse} />}
      {children}
    </T>
  )
}
