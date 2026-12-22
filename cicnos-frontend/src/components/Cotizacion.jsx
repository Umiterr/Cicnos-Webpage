import { useEffect, useRef, useState } from 'react'
import { TEL, juego, nombreDe } from '../data/productos'
import { Vidrio } from './Vidrio'

export function Cotizacion({ e, pon }) {
  const [aviso, setAviso] = useState('')
  const ver = useRef(null)
  useEffect(() => { if (matchMedia('(min-width:56.01em)').matches) ver.current.open = true }, [])
  const msj = ['Hola, Cicnos.' + (e.nombre.trim() ? ` Soy ${e.nombre.trim()}.` : ''),
    e.items.length ? 'Quiero cotizar:\n' + e.items.map((i) => `• ${i.n} × ${nombreDe(i.id)}: ${i.op}`).join('\n') : 'Quiero cotizar una impresión en tela.',
    e.coment.trim(), 'Les mando mi diseño por aquí.'].filter(Boolean).join('\n\n')
  const cant = (k, d) => pon({ items: e.items.map((i, j) => (j === k ? { ...i, n: i.n + d } : i)).filter((i) => i.n > 0) })
  return (
    <section className="cotiza" id="cotiza">
      <img className="fondo" {...juego('flor-g', 700, 1100)} sizes="100vw" width={1100} height={1100} alt="" loading="lazy" decoding="async" />
      <div className="in cot">
        <form className="hoja" aria-labelledby="cot-t" onSubmit={(x) => x.preventDefault()}>
          <h2 id="cot-t">Tu cotización</h2>
          <ul>{e.items.map((i, k) => (
            <li key={i.id + i.op}><span>{nombreDe(i.id)}<small>{i.op}</small></span>
              <span className="cant"><button type="button" aria-label={`Quitar uno de ${nombreDe(i.id)}`} onClick={() => cant(k, -1)}>−</button><b>{i.n}</b><button type="button" aria-label={`Agregar uno de ${nombreDe(i.id)}`} onClick={() => cant(k, 1)}>+</button></span></li>))}
            {!e.items.length && <li className="vacio">Aún no agregas productos. Elígelos en el catálogo o envía el mensaje así.</li>}</ul>
          <label htmlFor="nombre">Tu nombre</label>
          <input id="nombre" name="nombre" autoComplete="name" autoCapitalize="words" enterKeyHint="next" value={e.nombre} onChange={(x) => pon({ nombre: x.target.value })} />
          <label htmlFor="coment">Algo que debamos saber (opcional)</label>
          <textarea id="coment" name="coment" rows={3} placeholder="Fecha del evento, otra medida, tipo de tela…" value={e.coment} onChange={(x) => pon({ coment: x.target.value })} />
        </form>
        <div className="lado">
          <Vidrio as="div" tipo="manta" quieto className="msj">
            <details ref={ver}><summary>Ver el mensaje</summary><p>{msj}</p></details>
            <Vidrio tipo="color" className="btn wa" href={`https://wa.me/${TEL}?text=${encodeURIComponent(msj)}`}>Enviar por WhatsApp</Vidrio>
            <button type="button" className="copia" onClick={() => navigator.clipboard.writeText(msj).then(() => setAviso('Mensaje copiado.')).catch(() => setAviso('No se pudo copiar. Selecciona el texto y cópialo.'))}>Copiar mensaje</button>
            <small role="status">{aviso}</small>
          </Vidrio>
        </div>
      </div>
    </section>
  )
}
