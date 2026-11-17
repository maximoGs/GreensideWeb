# 📋 CONTEXTO MAESTRO DEL PROYECTO — Greenside Energía Solar (Web 2.0)

> **Propósito de este archivo:** Mantener la memoria técnica, comercial y de producto de **Greenside Energía Solar** para que cualquier desarrollador o agente de IA tenga contexto completo sin perder decisiones previas, fórmulas pendientes ni lineamientos de marca.

---

## 1. Identidad del Proyecto y Negocio

- **Marca:** Greenside — Energía Solar
- **Fundador y Director:** Agustín Vaca Cornejo
- **Ubicación y Cobertura:** Mendoza, Argentina (Gran Mendoza, Luján de Cuyo, Maipú, Valle de Uco, Zona Este, Lavalle y Sur Mendocino / Región de Cuyo).
- **WhatsApp Comercial Directo:** `+54 9 2614 68-0772` (`https://wa.me/5492614680772`)
- **Repositorio GitHub:** `https://github.com/maximoGs/GreensideWeb.git`
- **Propuesta de Valor Central (Regla Comercial Clave):**
  > *"El costo del relevamiento técnico se descuenta al 100% del valor total al adquirir tu equipo."*
- **Marco Normativo:** Ley Nacional 27.424 de Generación Distribuida (adhesión en Mendoza vía EPRE / EDEMSA / Cooperativas Eléctricas para inyección de excedentes con medidor bidireccional).

---

## 2. Stack Tecnológico y Estructura de Archivos

- **Framework:** React 19 + TypeScript (`src/App.tsx`, `src/main.tsx`)
- **Bundler:** Vite 6 (`vite.config.ts` configurado con `base: './'` para compatibilidad con GitHub Pages y cualquier subruta).
- **Estilos:** Tailwind CSS v4 (`@tailwindcss/vite`, `src/index.css`) + tipografías `Plus Jakarta Sans` y `Space Grotesk`.
- **Iconografía:** `lucide-react`
- **CI/CD:** GitHub Actions (`.github/workflows/deploy.yml`) que compila `./dist` y despliega automáticamente en `github-pages` al hacer push a `main`.

### Mapa de Activos Estáticos (`public/`)
- `public/logo.png`: Logo oficial de Greenside Energía Solar.
- `public/agustin.jpg`: Fotografía retrato de Agustín Vaca Cornejo (sección `#historia`).
- `public/obras/obra-1-panoramica.jpg`: Fotografía real con dron (vista panorámica en piedemonte mendocino: sistema fotovoltaico + termotanque solar sobre techo de chapa con precordillera de fondo).
- `public/obras/obra-1-aerea.jpg`: Fotografía real con dron (vista aérea cenital: 4 paneles monocristalinos en estructura coplanar sobre cubierta metálica + colector solar térmico).

---

## 3. Auditoría Técnica de la Web (Hallazgos y Mejoras Aplicadas)

1. **Control de Visibilidad del Simulador (`SHOW_SIMULATOR = false`):**
   - **Problema detectado:** En la versión inicial, el simulador utilizaba una relación lineal simplificada (`~1 kWp cada $32.000 ARS`) sin distinguir escalones tarifarios reales del EPRE Mendoza ni comparar contra el costo por litro de gasoil/diésel en grupos electrógenos (fundamental para el agro y sistemas Off-Grid). Además, al ocultar la sección `#calculadora`, existían múltiples enlaces ancla (`href="#calculadora"`) en el Navbar, Hero, Tarjeta de Telemetría y Footer que habrían quedado rotos.
   - **Solución implementada:** Se encapsuló el simulador bajo la constante `SHOW_SIMULATOR = false` en `src/App.tsx` (preservando todo el código y estados listos para reactivar) y se vincularon dinámicamente todos los enlaces de navegación y CTAs hacia `#contacto` y `#obras` mientras el simulador permanezca oculto.
2. **Corrección del Generador de Mensajes de WhatsApp (`sendWhatsApp`):**
   - **Problema detectado:** Anteriormente, cuando un usuario enviaba el formulario general o tocaba el botón flotante de WhatsApp sin haber usado el simulador, el texto igualmente inyectaba los valores por defecto del estado del simulador (`~4.7 kWp / 9 paneles` y `$150.000`).
   - **Solución implementada:** Ahora `sendWhatsApp` envía un mensaje limpio, contextualizado según la categoría elegida (`Residencial`, `Comercio / Bodega`, `Agro / Bombeo Solar` o `Mantenimiento Preventivo O&M`), sin contaminar la consulta con datos no ingresados por el cliente.
3. **Integración de Planes de Mantenimiento Preventivo (O&M):**
   - Se amplió la sección `#soluciones` a una grilla de 4 pilares (sumando la tarjeta destacada de **Planes de Mantenimiento O&M** para sistemas ya instalados, propios o de terceros) y se creó el bloque específico `#mantenimiento` con 3 abonos periódicos (**Abono O&M Residencial**, **Abono O&M PyMEs & Bodegas**, **Abono O&M Agro & Off-Grid**), detallando:
     - Limpieza técnica de paneles anti-*soiling* (clave en Mendoza donde el polvo reduce entre 15% y 30% la generación).
     - Revisión eléctrica y termográfica de tableros, borneras, fusibles y descargadores de sobretensión (DPS AC/DC).
     - Inspección mecánica de anclajes y estructuras coplanares post-viento Zonda y granizo.
     - Control de rendimiento de inversores (curvas MPPT) y estado de salud de baterías (SOH).
4. **Nueva Sección 'Obras Realizadas' (`#obras`) con Galería Interactiva y Lightbox:**
   - Se creó la sección `#obras` presentando el primer caso real documentado (**Estancia en Piedemonte Mendocino — Generación Fotovoltaica + Energía Solar Térmica**).
   - Incluye selector interactivo de tomas (Panorámica de Dron vs. Cenital Aérea), visor **Lightbox a pantalla completa**, ficha técnica detallada y botón de cotización directa para proyectos similares.
5. **SEO y Metadatos (`index.html`):**
   - Se añadieron etiquetas OpenGraph (`og:title`, `og:description`, `og:image` apuntando a `./obras/obra-1-panoramica.jpg`, `og:locale`) y `theme-color` (`#070b09`) para mejorar la previsualización al compartir el enlace por WhatsApp o redes sociales.

---

## 4. Hoja de Ruta Pendiente — Simulador Solar 2.0 (Próxima Iteración)

Antes de cambiar `SHOW_SIMULATOR = true` en `src/App.tsx`, se deben completar los siguientes ajustes en el motor de cálculo:

1. **Cuadros Tarifarios Reales de Mendoza (EPRE / EDEMSA / Cooperativas):**
   - Incorporar categorías tarifarias reales:
     - **Residencial (T1-R1 / R2 / R3):** Cargo fijo + cargo variable escalonado por consumo bimestral/mensual (kWh) + impuestos/tasas municipales y provinciales.
     - **General / Comercial (T1-G1 / G2 / G3):** Tarifas comerciales para locales y PyMEs.
     - **Grandes Demandas / Bodegas / Riego Agrícola (T2 / T3 - Media y Baja Tensión):** Considerar cargos por potencia contratada (fuera de pico / en pico) y tarifa específica de Riego Agrícola en Mendoza.
   - Diferenciar en el cálculo de ahorro On-Grid:
     - **Autoconsumo directo diurno** (ahorro al valor del kWh de compra minorista).
     - **Inyección de excedentes a la red** (reconocido al precio mayorista / tarifa de inyección vigente según resolución EPRE).
2. **Módulo Comparativo contra Generadores a Combustible / Diésel (Agro & Off-Grid):**
   - Agregar un selector/modo en el simulador para usuarios **Sin Red (Off-Grid) o Riego con Grupo Electrógeno**.
   - Inputs específicos:
     - Horas de uso diario del generador o bomba (ej. 6 a 12 hs/día en temporada de riego).
     - Potencia del grupo electrógeno (kVA / HP) o consumo en **litros de gasoil por hora** (~0.25 a 0.35 L/kWh generado).
     - Precio actual del litro de gasoil/diésel en Mendoza + costo de cambios de aceite/filtros y logística de acarreo de combustible a la finca.
   - Outputs comparativos:
     - Gasto mensual/anual en combustible diésel vs. Costo operativo $0 de energía solar.
     - Plazo de amortización (Payback) acelerado (típicamente < 2.5 a 3 años frente al diésel).
     - Litros de gasoil ahorrados por año y toneladas de CO₂ evitadas.

---

## 5. Cómo Agregar Nuevas Obras Realizadas en el Futuro

1. Guardar las fotos nuevas en `public/obras/` (ej. `public/obras/obra-2-bodega.jpg`).
2. En `src/App.tsx`, dentro del arreglo `COMPLETED_PROJECTS`, agregar un nuevo objeto con `id`, `badge`, `category`, `title`, `location`, `description`, `specs`, `highlights` y `photos`.
3. Ejecutar `npm run build` para verificar que no existan errores de compilación TypeScript.
