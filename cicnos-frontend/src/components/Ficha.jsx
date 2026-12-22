import { useContext, useEffect, useRef, useState } from 'react'
import { OTRA, juego } from '../data/productos'
import { Lista } from '../lista'

/** En teléfono, cada producto se elige en una hoja que sube desde abajo, al alcance del pulgar. */
export function Ficha({ p, cierra }) {
  const { pon } = useContext(Lista)
  const ref = useRef(null)
  const [ult, setUlt] = useState(null)
  const [op, setOp] = useState('')
  const [n, setN] = useState(1)
  useEffect(() => { if (p) { setUlt(p); setOp(p.ops[0]); setN(1); ref.current.showModal() } }, [p])
  const x = p ?? ult
  return (
    <dialog ref={ref} className="ficha" aria-labelledby="ficha-t" onClose={cierra} onClick={(e) => { if (e.target === ref.current) ref.current.close() }}>
      {x && <form method="dialog" onSubmit={() => pon(x.id, op, n)}>
        <img {...juego(x.id, 440, 640)} sizes="(max-width:35em) 92vw, 520px" width={640} height={469} alt="" />
        <h2 id="ficha-t">{x.nom}</h2>
        <p>{x.des}</p>
        <fieldset><legend>Elige una opción</legend>
          <div>{[...x.ops, OTRA].map((o) => <label key={x.id + o}><input type="radio" name="opcion" value={o} checked={op === o} onChange={() => setOp(o)} /><span>{o}</span></label>)}</div></fieldset>
        <div className="pie-ficha">
          <span className="cant"><button type="button" aria-label="Quitar uno" onClick={() => setN(Math.max(1, n - 1))}>−</button><b aria-live="polite">{n}</b><button type="button" aria-label="Agregar uno" onClick={() => setN(n + 1)}>+</button></span>
          <button type="submit" className="btn vid ambar">Agregar a mi lista</button>
        </div>
        <button type="button" className="cerrar" onClick={() => ref.current.close()}>Cerrar</button>
      </form>}
    </dialog>
  )
}
