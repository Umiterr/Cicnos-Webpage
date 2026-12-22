import { useEffect, useRef, useState } from 'react'
import { LAMINAS, juego } from '../data/productos'
import { Aparece } from './Aparece'
import { Vidrio } from './Vidrio'

export function Portada() {
  const [i, setI] = useState(0)
  const [pausa, setPausa] = useState(false)
  const [todas, setTodas] = useState(false)
  const caja = useRef(null)
  const seVe = useRef(true)
  const [cambia, setCambia] = useState(false)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) setPausa(true)
    const o = new IntersectionObserver(([e]) => { seVe.current = e.isIntersecting })
    o.observe(caja.current)
    // Las otras telas se piden cuando la primera ya está.
    const t = setTimeout(() => setTodas(true), 1800)
    return () => { o.disconnect(); clearTimeout(t) }
  }, [])
  useEffect(() => {
    if (pausa || !todas) return
    const t = setInterval(() => { if (!document.hidden && seVe.current) setI((x) => (x + 1) % LAMINAS.length) }, 5600)
    return () => clearInterval(t)
  }, [pausa, todas, i])
  // El vidrio solo se redibuja cuadro a cuadro mientras cambia la tela.
  const listo = useRef(false)
  useEffect(() => { if (!listo.current) { listo.current = true; return } setCambia(true); const t = setTimeout(() => setCambia(false), 2200); return () => clearTimeout(t) }, [i])
  const l = LAMINAS[i]
  return (
    <section className="hero in" id="inicio">
      <div className="txt">
        <Aparece><h1>Tu foto favorita, impresa en tela</h1></Aparece>
        <Aparece><p>Tu mascota, tu familia o tu marca, en cuadros, almohadas, mantas, playeras y más.</p></Aparece>
        <Aparece className="acts"><Vidrio tipo="ambar" className="btn" href="#decoracion">Ver el catálogo</Vidrio><Vidrio className="btn" href="#cotiza">Cotizar</Vidrio></Aparece>
      </div>
      <div className="tela" ref={caja}>
        {LAMINAS.map((x, k) => (k === 0 || todas) && <img key={x.img} {...juego(x.img, 620, 820)} sizes="(max-width:44em) 78vw, 600px" width={820} height={1000} alt={k === i ? x.alt : ''} className={k === i ? 'on' : ''} fetchPriority={k ? 'low' : 'high'} />)}
        <Vidrio as="div" quieto live={cambia} className="pie">
          <div key={i} className="cambio"><strong>{l.t}</strong><span>{l.d}</span></div>
          <div className="ptos">
            {LAMINAS.map((x, k) => <button key={x.t} aria-label={x.t} aria-current={k === i} onClick={() => { setTodas(true); setI(k) }}><i /></button>)}
            <button className="pau" onClick={() => setPausa(!pausa)}>{pausa ? 'Seguir' : 'Pausar'}</button>
          </div>
        </Vidrio>
      </div>
    </section>
  )
}
