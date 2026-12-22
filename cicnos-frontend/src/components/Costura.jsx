export function Costura({ v = 0 }) {
  const d = ['M-10 34C140 12 260 44 420 26S700 14 860 32 1110 40 1260 18', 'M-10 18C160 40 300 10 470 28S760 42 900 20 1130 14 1260 34'][v]
  return <div className="cost" aria-hidden="true"><svg viewBox="0 0 1240 52" fill="none" strokeWidth="3" strokeLinecap="round" strokeDasharray="16 11" preserveAspectRatio="xMidYMid slice"><path d={d} transform="translate(0 2.5)" stroke="#000" strokeOpacity=".16" /><path d={d} stroke="#f7941d" /></svg></div>
}
