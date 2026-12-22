import { useEffect, useState } from 'react'
import { CAT, MUESTRA, nombreDe } from './data/productos'
import { Lista, useLista } from './lista'
import { Aparece } from './components/Aparece'
import { Costura } from './components/Costura'
import { Cotizacion } from './components/Cotizacion'
import { Ficha } from './components/Ficha'
import { Portada } from './components/Portada'
import { Producto } from './components/Producto'
import { Vidrio } from './components/Vidrio'

export default function App() {
  const [e, setE] = useLista()
  const [ficha, setFicha] = useState(null)
  const [aviso, setAviso] = useState('')
  const [enLista, setEnLista] = useState(false)
  const [cat, setCat] = useState(CAT[0].id)
  const pon = (x) => setE((a) => ({ ...a, ...x }))
  const agrega = (id, op, n = 1) => {
    setE((a) => ({ ...a, items: a.items.some((i) => i.id === id && i.op === op) ? a.items.map((i) => (i.id === id && i.op === op ? { ...i, n: i.n + n } : i)) : [...a.items, { id, op, n }] }))
    setAviso(`${nombreDe(id)}, ${op}: agregado a tu lista`)
  }
  useEffect(() => {
    // La barra de abajo se quita al llegar a la cotización, para no tapar el teclado ni el botón de WhatsApp.
    const a = new IntersectionObserver(([x]) => setEnLista(x.isIntersecting), { rootMargin: '0px 0px -30% 0px' })
    a.observe(document.getElementById('cotiza'))
    const b = new IntersectionObserver((l) => l.forEach((x) => x.isIntersecting && setCat(x.target.id)), { rootMargin: '-30% 0px -65% 0px' })
    CAT.forEach((c) => b.observe(document.getElementById(c.id)))
    return () => { a.disconnect(); b.disconnect() }
  }, [])
  // Sobre las franjas oscuras la barra se vuelve más densa para que el texto se lea.
  const [oscuro, setOscuro] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(([x]) => setOscuro(x.isIntersecting), { rootMargin: `-20px 0px -${Math.max(0, innerHeight - 80)}px 0px` })
    o.observe(document.querySelector('section.noche'))
    return () => o.disconnect()
  }, [])
  const total = e.items.reduce((s, i) => s + i.n, 0)
  return (
    <Lista.Provider value={{ pon: agrega, abre: setFicha, cuenta: (id) => e.items.reduce((s, i) => s + (i.id === id ? i.n : 0), 0) }}>
      <header>
        <svg className="hilo" viewBox="0 0 2000 40" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 16C160 34 300 30 460 18S760 8 1000 22 1500 34 1660 18 1880 8 2000 22" fill="none" stroke="#f7941d" strokeWidth="4" strokeLinecap="round" strokeDasharray="20 13" /></svg>
        <Vidrio as="div" quieto tint={oscuro ? 0.82 : 0.5} blur={3} className="barra">
          <a href="#inicio" aria-label="Cicnos, inicio"><img src="/img/logo.webp" width={336} height={189} alt="Cicnos, impresión en telas" /></a>
          <nav aria-label="Principal">{CAT.map((c) => <a key={c.id} href={`#${c.id}`}>{c.nom}</a>)}<a href="#pedir">Cómo pedir</a></nav>
          <Vidrio tipo="color" className="btn chico" href="#cotiza">Cotizar{total > 0 && ` (${total})`}</Vidrio>
        </Vidrio>
      </header>
      <main>
        <Portada />
        <Costura />
        <section className="frase in"><Aparece><p>Nuestra mejor herramienta es tu creatividad.</p></Aparece></section>
        <div id="catalogo">
        <nav className="cats" aria-label="Categorías">{CAT.map((c) => <a key={c.id} href={`#${c.id}`} aria-current={cat === c.id ? 'true' : undefined}>{c.nom}</a>)}</nav>
        {CAT.map((c, k) => (
          <section key={c.id} id={c.id} className={`cat in ${k % 2 ? 'der' : ''}`}>
            <Aparece className="cab"><h2>{c.nom}</h2><p>{c.des}</p></Aparece>
            <ul role="list">{c.prods.map((p, j) => <Producto key={p.id} p={p} k={j} />)}</ul>
          </section>
        ))}
        </div>
        <section className="noche"><Costura v={1} /><dl className="in">
          <Aparece><dt>10 años</dt><dd>de experiencia en sublimación, y 30 en diseño gráfico.</dd></Aparece>
          <Aparece d={7}><dt>Alta definición</dt><dd>con tecnología japonesa, en impresos que resisten el lavado.</dd></Aparece>
          <Aparece d={14}><dt>100% mexicana</dt><dd>una empresa que cuida la calidad de imagen y el color de tu diseño.</dd></Aparece>
        </dl></section>
        <section className="pedir in" id="pedir">
          <Aparece className="cab"><h2>Cómo pedir</h2><p><strong>¿Es tu primera vez?</strong> Visítanos para ver y sentir el catálogo de telas antes de imprimir.</p></Aparece>
          <ol>
            <Aparece as="li"><h3>Elige producto y medida</h3><p>Agrega a tu lista todo lo que quieras cotizar.</p></Aparece>
            <Aparece as="li" d={7}><h3>Envía tu lista por WhatsApp</h3><p>El mensaje se escribe solo. En el mismo chat mandas tu foto o diseño.</p></Aparece>
            <Aparece as="li" d={14}><h3>Recibe tu cotización</h3><p>Cicnos te responde por ahí para acordar tela, precio y entrega.</p></Aparece>
          </ol>
        </section>
        <Cotizacion e={e} pon={pon} />
        <section className="dudas in" id="dudas">
          <Aparece><h2>Preguntas frecuentes</h2></Aparece>
          <Aparece>
            <details open><summary>¿Puedo ver las telas antes de pedir?</summary><p>Sí. Si es la primera vez que imprimes en tela, te recomendamos visitarnos para que veas y sientas el catálogo, y aprecies cómo queda la impresión.</p></details>
            <details><summary>¿La impresión resiste el lavado?</summary><p>Sí. Nuestros impresos son de alta definición y resistentes al lavado.</p></details>
            <details><summary>¿Y si necesito otra medida?</summary><p>Elige “Otra medida” en el producto y escríbela en el comentario para que te digamos si es posible.</p></details>
          </Aparece>
        </section>
      </main>
      <Vidrio as="nav" quieto tint={0.5} blur={3} className={`dock ${enLista ? 'fuera' : ''}`} aria-label="Accesos">
        <a href="#catalogo">Catálogo</a><a href="#pedir">Cómo pedir</a>
        <a className="lista" href="#cotiza">Mi lista<b key={total}>{total}</b></a>
      </Vidrio>
      <Ficha p={ficha} cierra={() => setFicha(null)} />
      <p className="oculto" role="status">{aviso}</p>
      <footer className="noche"><div className="in"><strong>Cicnos, impresión en telas</strong><span>Mérida, Yucatán</span>{MUESTRA && <span className="nota">Imágenes de muestra.</span>}</div></footer>
    </Lista.Provider>
  )
}
