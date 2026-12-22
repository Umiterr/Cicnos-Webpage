import { useContext, useEffect, useState } from 'react'
import { OTRA, juego } from '../data/productos'
import { Lista } from '../lista'
import { Aparece } from './Aparece'
import { Vidrio } from './Vidrio'

export function Producto({ p, k }) {
  const { pon, abre, cuenta } = useContext(Lista)
  const n = cuenta(p.id)
  const [op, setOp] = useState(p.ops[0])
  const [ya, setYa] = useState(0)
  useEffect(() => { if (!ya) return; const t = setTimeout(() => setYa(0), 1500); return () => clearTimeout(t) }, [ya])
  return (
    <Aparece as="li" className="prod" d={(k % 3) * 7}>
      <div className="foto"><img {...juego(p.id, 440, 640)} sizes="(max-width:40em) 46vw, (max-width:56em) 30vw, 380px" width={640} height={469} alt={`${p.nom} con un estampado de muestra`} loading="lazy" decoding="async" /><span className="mas" aria-hidden="true">{n || '+'}</span></div>
      <Vidrio as="div" className="pick" pulse={ya}>
        <select id={`op-${p.id}`} aria-label={`Opción de ${p.nom}`} value={op} onChange={(e) => setOp(e.target.value)}>{[...p.ops, OTRA].map((o) => <option key={o}>{o}</option>)}</select>
        <button aria-label={`Agregar ${p.nom} a la cotización`} onClick={() => { pon(p.id, op); setYa(ya + 1) }}>{ya ? 'Agregado' : 'Agregar'}</button>
      </Vidrio>
      <h3>{p.nom}</h3>
      <p className="des">{p.des}</p>
      <p className="ops">{p.ops.length > 1 ? `${p.ops.length} opciones` : p.ops[0]}</p>
      <button type="button" className="abrir" aria-haspopup="dialog" onClick={() => abre(p)}><span>Elegir {p.nom}{n > 0 && `, ${n} en tu lista`}</span></button>
    </Aparece>
  )
}
