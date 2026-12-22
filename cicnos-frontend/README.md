# Cicnos, catálogo web

Página de Cicnos (impresión en telas): catálogo con lista de cotización que se envía por WhatsApp. Está pensada primero para teléfono. React 19, Vite 5 y Tailwind CSS 4.

```bash
npm install
npm run dev      # desarrollo
npm run build    # dist/, con el HTML ya escrito
npm run preview  # revisar dist/
```

## Cambiar productos, fotos y WhatsApp

Todo está en `src/data/productos.js`:

- **Agregar un producto:** copia un renglón, dale un `id` propio y pon sus fotos en `public/img/` como `<id>-440.webp` (440 × 322) y `<id>-640.webp` (640 × 469).
- **Quitar un producto:** borra su renglón.
- **WhatsApp:** escribe el número con lada en `TEL`, solo dígitos. Vacío, WhatsApp pide elegir el contacto.
- **Fotos reales:** cuando estén, cambia `MUESTRA` a `false` para quitar el aviso del pie de página.

## Dónde está cada cosa

- `src/App.jsx`: la página completa. `src/components/`: sus partes.
- `src/lista.js`: la lista de cotización; dura mientras la pestaña siga abierta.
- `src/vidrio/motor.js`: carga el vidrio líquido al final y lo apaga en teléfonos modestos o lentos.
- `src/components/liquid-glass/`: motor de [Liquid Glass](https://github.com/bilalgursen/liquid-glass) (MIT, ver `LICENSE`).
- `scripts/prerender.mjs`: escribe el catálogo dentro de `dist/index.html`.
