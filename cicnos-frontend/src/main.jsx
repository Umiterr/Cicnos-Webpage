import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { enciendeVidrio } from './vidrio/motor'
import './index.css'

const raiz = document.getElementById('root')
// En producción el HTML ya viene escrito (scripts/prerender.mjs); en desarrollo se dibuja aquí.
if (raiz.firstElementChild) hydrateRoot(raiz, <App />)
else createRoot(raiz).render(<App />)
enciendeVidrio()

// Navegadores sin animación por scroll: mismo efecto con un observador, sin pasar por React.
if (!CSS.supports('animation-timeline:view()') && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const o = new IntersectionObserver((l) => l.forEach((e) => {
    const c = e.target.classList, v = e.intersectionRatio > 0.18 || e.intersectionRect.height > innerHeight * 0.3
    c.toggle('ve', v); if (!v) c.toggle('sube', e.boundingClientRect.top < innerHeight * 0.3)
  }), { rootMargin: '-6% 0px -4% 0px', threshold: [0, 0.1, 0.19, 0.35, 0.6, 1] })
  requestAnimationFrame(() => setTimeout(() => {
    document.querySelectorAll('.fw,.cost').forEach((x) => o.observe(x))
    document.documentElement.classList.add('obs')
  }))
}
