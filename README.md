# Greenside - Energía Solar & Futuro Sostenible ☀️🌱

> **Greenside** es una empresa de ingeniería y soluciones energéticas renovables nacida en Mendoza, Argentina. Fundada por **Agustín Vaca Cornejo**, acerca tecnología solar fotovoltaica, termosolar y mantenimiento preventivo con estándares Tier-1 en todo Cuyo y alta montaña.

📌 **Documentación de Contexto y Auditoría:** Ver [CONTEXTO_PROYECTO.md](./CONTEXTO_PROYECTO.md) para consultar la arquitectura completa, reglas comerciales, ficha de obras y hoja de ruta del Simulador 2.0.

---

## 🚀 Características Principales de la Web

- 🏔️ **Caso Real Destacado — Uspallata, Mendoza**: Presentación integral del último trabajo entregado en el **Valle de Uspallata (~1.950 m s.n.m.)** con galería aérea en formato nativo `4:3` (sin recortes de marca), visor Lightbox con navegación por teclado y ficha de ingeniería.
- ⚡ **Soluciones Llave en Mano (4 Pilares)**: Cobertura para **Hogares / Montaña**, **Comercios / Bodegas / PyMEs**, **Agro / Bombeo Solar** y **Planes de Mantenimiento Preventivo (O&M)**.
- 🧰 **Planes de Mantenimiento Preventivo (O&M)**: Bloque dedicado de abonos periódicos multimarca (limpieza técnica anti-*soiling*, revisión eléctrica y termográfica de tableros/protecciones, control post-Zonda y auditoría de curvas MPPT/baterías).
- 🔌 **Comparador de Arquitecturas Solares**: Guía clara entre **On-Grid (Ley 27.424)**, **Híbrido con Litio LiFePO4** y **Off-Grid / Bombeo Solar**.
- 🗺️ **Atlas Solar de Mendoza (5 Zonas)**: Incluye **Uspallata & Alta Montaña**, Gran Mendoza, Valle de Uco, Zona Este y Sur Mendocino.
- 💬 **Conversión Directa**: Formulario accesible y botón flotante conectados a WhatsApp (`+54 9 2614 68-0772`).
- 🛠️ **Stack**: React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide Icons.

---

## ☁️ Despliegue en Cloudflare (Pages / Workers) desde GitHub

Este proyecto es una aplicación **Vite + React + TypeScript**, por lo que **Cloudflare debe compilar el proyecto (`npm run build`) y publicar la carpeta `dist`** (nunca la raíz `/` sin compilar, ya que los navegadores no ejecutan archivos fuente `.tsx`).

### Configuración en Cloudflare Pages (`Workers & Pages` → tu proyecto → `Settings` → `Build`)
- **Framework preset:** `Vite`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory:** `/` *(dejar vacío / por defecto)*
- **Node.js version:** detectada automáticamente desde `.node-version` (`20`).

*(Si creaste el proyecto como **Cloudflare Workers** con Static Assets en vez de Pages, configurá **Build command:** `npm run build` y **Deploy command:** `npx wrangler deploy --assets=./dist --compatibility-date=2026-11-25`).*

---

## 🛠️ Desarrollo Local

```bash
npm install
npm run dev      # Servidor local Vite
npm run build    # Verificación TypeScript (tsc --noEmit) + Build de producción en ./dist
npm run preview  # Previsualizar ./dist compilado
```
