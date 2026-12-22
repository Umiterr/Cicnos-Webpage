/** Aparece al entrar en pantalla y se desvanece al salir. Lo mueve el propio scroll, en CSS. */
export function Aparece({ as: T = 'div', d = 0, className = '', children, ...r }) {
  return <T className={`fw ${className}`} {...r}><div className="f" style={d ? { '--d': `${d}%` } : undefined}>{children}</div></T>
}
