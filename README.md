# Greenside - Energía Solar & Futuro Sostenible ☀️🌱

> **Greenside** es una plataforma y empresa de soluciones energéticas renovables nacida en Mendoza, Argentina. Fundada por **Agustín Vaca Cornejo**, un joven emprendedor cuyano enfocado en revolucionar el acceso a la energía limpia a través de la tecnología y la ingeniería de vanguardia.

📌 **Documentación de Contexto y Auditoría:** Ver [CONTEXTO_PROYECTO.md](./CONTEXTO_PROYECTO.md) para consultar la arquitectura completa, reglas de negocio, estado de las secciones y hoja de ruta del Simulador 2.0.

---

## 🚀 Características de la Landing Page

- 🌟 **Identidad de Marca**: Integración del logo oficial de Greenside y estética moderna dark mode con acentos esmeralda y solares.
- ⚡ **Soluciones Llave en Mano (4 Pilares)**: Cobertura para **Residencial**, **Comercial / Bodegas / PyMEs**, **Agro / Bombeo Solar** y **Planes de Mantenimiento Preventivo (O&M)**.
- 🧰 **Planes de Mantenimiento Preventivo (O&M)**: Bloque dedicado de abonos periódicos (Semestral, Trimestral y Agro) para sistemas solares ya instalados (limpieza técnica anti-*soiling*, revisión eléctrica y termográfica de tableros/protecciones, control de anclajes post-Zonda y auditoría de rendimiento).
- 📸 **Sección 'Obras Realizadas' (Portfolio Real)**: Galería interactiva con visor Lightbox a pantalla completa y ficha técnica de instalaciones reales en Mendoza.
- 🗺️ **Atlas de Potencial Solar en Mendoza**: Datos de irradiación (HSP) y rendimiento por oasis productivo (Gran Mendoza, Valle de Uco, Zona Este y Sur Mendocino).
- 📖 **Sección Storytelling / Misión**: La historia y visión de Agustín Vaca Cornejo.
- 🧮 **Simulador Solar (En calibración EPRE + Comparativa Diésel)**: Encapsulado bajo el flag `SHOW_SIMULATOR` en `src/App.tsx` mientras se calibran los cuadros tarifarios reales de Mendoza y la comparativa contra generadores a gasoil.
- 💬 **Conversión Directa**: Formulario inteligente y botón flotante integrados directamente con WhatsApp (`+54 9 2614 68-0772`).
- ⚡ **Tecnologías**: React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide Icons.

---

## 🛠️ Instalación y Desarrollo Local

1. Clona el repositorio:
   ```bash
   git clone https://github.com/maximoGs/GreensideWeb.git
   cd GreensideWeb
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

4. Compila para producción:
   ```bash
   npm run build
   ```

---

Desarrollado para potenciar el despegue de **Greenside** 🇦🇷.
