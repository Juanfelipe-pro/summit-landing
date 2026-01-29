# Summit Private Brokers - Landing Page

Landing page moderna para Summit Private Brokers, empresa especializada en importaciones desde China a Colombia.

## 🚀 Tecnologías

- **Astro** - Framework web estático
- **CSS Vanilla** - Estilos personalizados con variables CSS
- **SweetAlert2** - Alertas y notificaciones elegantes
- **Google Fonts** - Bebas Neue + Inter

## 📦 Instalación

```bash
# Clonar el repositorio
git clone <repo-url>
cd summit-brokers-astro

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Previsualizar build
npm run preview
```

## 🗂️ Estructura del Proyecto

```
summit-brokers-astro/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.astro
│   │   ├── Hero.astro
│   │   ├── Process.astro
│   │   ├── Services.astro
│   │   ├── CargoTypes.astro
│   │   ├── Benefits.astro
│   │   ├── CTA.astro
│   │   ├── Footer.astro
│   │   └── Modal.astro
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
├── tsconfig.json
└── .gitignore
```

## ✨ Características

- ✅ Diseño 100% responsive
- ✅ Modal de cotización con formulario completo
- ✅ SweetAlert2 para notificaciones
- ✅ Botón flotante de WhatsApp
- ✅ Animaciones al scroll
- ✅ Navbar con efecto al hacer scroll
- ✅ Grid simétrico en todas las secciones
- ✅ Variables CSS para fácil personalización
- ✅ Optimizado para SEO
- ✅ Carga rápida (sin dependencias pesadas)

## 🎨 Personalización

### Colores
Edita las variables en `src/styles/global.css`:

```css
:root {
  --primary-orange: #ff5a1f;
  --primary-orange-hover: #ff7a47;
  --dark-bg: #0a0a0a;
  --dark-section: #111111;
  --dark-card: #1a1a1a;
  --dark-border: #2a2a2a;
  --text-white: #ffffff;
  --text-gray: #a0a0a0;
}
```

### WhatsApp
Cambia el número en:
- `src/layouts/Layout.astro` (botón flotante)
- `src/components/CTA.astro` (botón CTA)
- `src/components/Footer.astro` (enlace del footer)

## 📧 Configurar Formulario

Para conectar el formulario a un backend real, edita el archivo `src/components/Modal.astro` y reemplaza el `setTimeout` simulado con una llamada fetch a tu API:

```javascript
// Reemplazar esto:
await new Promise(resolve => setTimeout(resolve, 2000));

// Por esto:
const response = await fetch('tu-api-endpoint', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
});
```

## 📄 Licencia

MIT © Summit Private Brokers
