const oyen = new Set()
export const motor = { capa: null, pon(c) { motor.capa = c; oyen.forEach((f) => f()) } }
export const oye = (f) => { oyen.add(f); return () => { oyen.delete(f) } }

/** Carga el motor cuando la página ya está quieta, y lo apaga si el teléfono no puede con él. */
export function enciendeVidrio() {
  const n = navigator
  const modesto = n.connection?.saveData || (n.deviceMemory && (n.deviceMemory < 4 || n.hardwareConcurrency <= 4)) || matchMedia('(prefers-reduced-transparency:reduce)').matches
  if (modesto) return
  const carga = () => import('../components/liquid-glass/glass-layer').then(({ GLASS_CSS, GlassLayer }) => {
    const s = document.createElement('style')
    s.textContent = GLASS_CSS
    document.head.append(s)
    motor.pon(GlassLayer)
    vigila()
  }).catch(() => {}) // Sin motor, se queda el vidrio de CSS.
  const luego = () => (window.requestIdleCallback ?? ((f) => setTimeout(f, 600)))(carga, { timeout: 3000 })
  if (document.readyState === 'complete') luego()
  else addEventListener('load', luego, { once: true })
}
function vigila() {
  let previo = 0, lentos = 0, vistos = 0, corre = false, fin = 0
  const cuadro = (t) => {
    if (previo) { vistos++; if (t - previo > 34) lentos++ }
    previo = t
    if (vistos >= 90) {
      removeEventListener('scroll', mueve)
      if (lentos > 36) motor.pon(null)
      return
    }
    if (t < fin) requestAnimationFrame(cuadro); else { corre = false; previo = 0 }
  }
  const mueve = () => { fin = performance.now() + 120; if (!corre) { corre = true; requestAnimationFrame(cuadro) } }
  addEventListener('scroll', mueve, { passive: true })
}
