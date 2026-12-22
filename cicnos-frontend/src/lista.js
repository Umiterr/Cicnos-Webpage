import { createContext, useEffect, useState } from 'react'
import { PRODS } from './data/productos'

/** { pon(id, opcion, n), abre(producto), cuenta(id) } */
export const Lista = createContext(null)

const VACIA = { items: [], nombre: '', coment: '' }
const LLAVE = 'cicnos-lista'

/** La lista dura mientras la pestaña siga abierta: al volver de WhatsApp no se pierde. */
export function useLista() {
  const [e, setE] = useState(VACIA)
  const [leida, setLeida] = useState(false)
  useEffect(() => {
    try {
      const d = JSON.parse(sessionStorage.getItem(LLAVE))
      if (d) setE({ ...VACIA, ...d, items: d.items.filter((i) => PRODS.some((p) => p.id === i.id)) })
    } catch { /* sin almacenamiento, empieza vacía */ }
    setLeida(true)
  }, [])
  useEffect(() => {
    if (!leida) return
    try { sessionStorage.setItem(LLAVE, JSON.stringify(e)) } catch { /* sin almacenamiento */ }
  }, [e, leida])
  return [e, setE]
}
