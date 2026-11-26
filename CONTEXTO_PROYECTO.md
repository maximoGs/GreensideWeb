# 📋 CONTEXTO MAESTRO DEL PROYECTO — Greenside Energía Solar (Web 2.0)

> **Propósito de este archivo:** Mantener la memoria técnica, comercial y de producto de **Greenside Energía Solar** para que cualquier desarrollador o agente de IA tenga contexto completo sin perder decisiones previas, fórmulas pendientes ni lineamientos de marca.

---

## 1. Identidad del Proyecto y Negocio

- **Marca:** Greenside — Energía Solar
- **Fundador y Director:** Agustín Vaca Cornejo
- **Ubicación y Cobertura:** Mendoza, Argentina (Gran Mendoza, **Uspallata y Alta Montaña**, Luján de Cuyo, Maipú, Potrerillos, Valle de Uco, Zona Este, Lavalle y Sur Mendocino / Región de Cuyo).
- **WhatsApp Comercial Directo:** `+54 9 2614 68-0772` (`https://wa.me/5492614680772`)
- **Repositorio GitHub:** `https://github.com/maximoGs/GreensideWeb.git`
- **Propuesta de Valor Central (Regla Comercial Clave):**
  > *"El costo del relevamiento técnico se descuenta al 100% del valor total al adquirir tu equipo."*
- **Marco Normativo:** Ley Nacional 27.424 de Generación Distribuida (adhesión en Mendoza vía EPRE / EDEMSA / Cooperativas Eléctricas para inyección de excedentes con medidor bidireccional) + Reglamentación AEA 90364-7-712.

---

## 2. Stack Tecnológico y Estructura Modular

- **Framework:** React 19 + TypeScript (`src/App.tsx`, `src/data/siteData.ts`, `src/main.tsx`)
- **Bundler:** Vite 6 (`vite.config.ts` con `base: '/'` en Cloudflare / dominios propios y `base: './'` automático en GitHub Actions).
- **Estilos:** Tailwind CSS v4 (`@tailwindcss/vite`, `src/index.css` con `@theme` tipográfico `Plus Jakarta Sans` + `Space Grotesk`).
- **Archivos nativos de Cloudflare (`public/` → copiados a `dist/`):**
  - `public/_headers`: Garantiza `Content-Type: text/javascript; charset=utf-8` para módulos `.js`/`.mjs`, caché inmutable en `/assets/*` y cabeceras de seguridad (`X-Content-Type-Options: nosniff`).
  - `public/_redirects`: Regla SPA `/* /index.html 200`.
  - `.node-version`: Fija Node.js `20` en el entorno de compilación de Cloudflare.

### Mapa de Activos Estáticos (`public/`)
- `public/logo.png`: Logo oficial de Greenside Energía Solar.
- `public/agustin.jpg`: Fotografía retrato de Agustín Vaca Cornejo (sección `#historia`).
- `public/obras/obra-1-panoramica.jpg`: Fotografía real con dron del **último trabajo realizado en el Valle de Uspallata, Mendoza** (vista panorámica 4:3: sistema fotovoltaico + termotanque solar con colector plano sobre techo trapezoidal y cordillera de fondo).
- `public/obras/obra-1-aerea.jpg`: Fotografía real con dron en **Uspallata, Mendoza** (vista aérea cenital 4:3: 4 paneles monocristalinos N-Type en estructura coplanar de aluminio anodizado + colector solar térmico).

---

## 3. Solución al Error `application/octet-stream` en `main.tsx:1` (Cloudflare)

### Causa raíz diagnosticada
Cuando se conecta el repositorio en Cloudflare sin especificar el comando de compilación ni el directorio `dist` (dejando `Framework preset: None` y `Build output directory: /`), Cloudflare sirve directamente el `index.html` de desarrollo de la raíz (que apunta a `/src/main.tsx`). Como los navegadores no ejecutan TypeScript sin compilar y el servidor devuelve `.tsx` como `application/octet-stream`, la pantalla queda en blanco con `Strict MIME type checking is enforced for module scripts`.

### Solución aplicada
1. **En el repositorio:** Se agregaron `.node-version` (`20`), `public/_headers`, `public/_redirects`, verificación `tsc --noEmit && vite build` y configuración de `base` en `vite.config.ts`.
2. **En el panel de Cloudflare (`Workers & Pages` → proyecto → `Settings` → `Builds & deployments` / `Build`):**
   - Si es **Cloudflare Pages**: `Build command` = `npm run build` y `Build output directory` = `dist` (Preset: `Vite`).
   - Si es **Cloudflare Workers (Static Assets)**: `Build command` = `npm run build` y `Deploy command` = `npx wrangler deploy --assets=./dist --compatibility-date=2026-11-25`.

---

## 4. Hoja de Ruta Pendiente — Simulador Solar 2.0

Antes de cambiar `SHOW_SIMULATOR = true` en `src/App.tsx`:
1. **Cuadros Tarifarios Reales de Mendoza (EPRE / EDEMSA / Cooperativas):** Categorías T1-R, T1-G y T2/T3 Riego Agrícola, diferenciando autoconsumo minorista vs. inyección mayorista.
2. **Módulo Comparativo contra Generadores Diésel (Agro & Off-Grid):** Horas de uso, litros/hora de gasoil y retorno acelerado (< 3 años).

---

## 5. Cómo Agregar Nuevas Obras Realizadas en el Futuro

1. Guardar las fotos nuevas en `public/obras/` (ej. `public/obras/obra-2-bodega.jpg`).
2. En `src/data/siteData.ts`, dentro del arreglo `COMPLETED_PROJECTS`, agregar el nuevo objeto al inicio (para que figure como última obra destacada) o a continuación.
3. Ejecutar `npm run build` para validar compilación TypeScript y empaquetado Vite.
