# 🍽️ Restaurante La Chicatana - Sitio Web

Sitio web moderno y elegante para Restaurante La Chicatana, ubicado en Bahías de Huatulco, Oaxaca.

## ✨ Características

- **Diseño Moderno**: Interfaz elegante con identidad visual oaxaqueña contemporánea
- **Arquitectura en Componentes**: Código organizado y reutilizable siguiendo mejores prácticas
- **Totalmente Responsive**: Optimizado para móviles, tablets y desktop
- **Animaciones Fluidas**: Transiciones suaves usando Framer Motion
- **Iconos Contextuales**: Cada categoría de menú tiene su icono distintivo
- **Tipografía Distintiva**: Bebas Neue para títulos, Lora para cuerpo, Poppins para UI
- **Optimizado para Conversiones**: CTAs estratégicos para reservas y contacto
- **Rendimiento Óptimo**: Construido con React + Vite para carga rápida

## 🛠️ Tecnologías

- React 18
- Tailwind CSS 3
- Framer Motion (animaciones)
- Vite (build tool)
- Lucide React (iconos)

## 📦 Instalación

1. **Extraer el archivo ZIP** en tu computadora

2. **Abrir la terminal** en la carpeta del proyecto

3. **Instalar dependencias**:
   ```bash
   npm install
   ```

## 🚀 Uso

### Modo Desarrollo

Para ejecutar el proyecto en modo desarrollo:

```bash
npm run dev
```

Abre tu navegador en `http://localhost:5173`

### Build para Producción

Para crear la versión optimizada para producción:

```bash
npm run build
```

Los archivos optimizados estarán en la carpeta `dist/`

### Vista Previa de Producción

Para previsualizar el build de producción:

```bash
npm run preview
```

## 📁 Estructura del Proyecto

```
la-chicatana-web/
├── src/
│   ├── components/          # Componentes React
│   │   ├── Header.jsx
│   │   ├── HeroSection.jsx
│   │   ├── AboutSection.jsx
│   │   ├── MenuSection.jsx
│   │   ├── GallerySection.jsx
│   │   ├── TestimonialsSection.jsx
│   │   ├── LocationSection.jsx
│   │   ├── Footer.jsx
│   │   └── WhatsAppButton.jsx
│   ├── App.jsx              # Componente principal
│   ├── main.jsx             # Punto de entrada
│   └── index.css            # Estilos globales
├── public/                  # Archivos estáticos
├── index.html               # HTML principal
├── package.json             # Dependencias
├── vite.config.js           # Configuración de Vite
├── tailwind.config.js       # Configuración de Tailwind
└── postcss.config.js        # Configuración de PostCSS
```

## 🎨 Personalización

### Colores

Los colores principales están definidos en `tailwind.config.js`:

- `oaxaca-terracotta`: #C15A3A (principal)
- `oaxaca-clay`: #D4734A
- `oaxaca-sand`: #E8C9A1
- `oaxaca-sage`: #8B9A7E
- `oaxaca-forest`: #3D5A3E
- `oaxaca-gold`: #D4A574
- `oaxaca-black`: #1A1614

### Contenido

Para actualizar el contenido:

- **Platillos**: Edita `src/components/MenuSection.jsx` → array `dishes`
- **Testimonios**: Edita `src/components/TestimonialsSection.jsx` → array `testimonials`
- **Imágenes de Galería**: Edita `src/components/GallerySection.jsx` → array `images`
- **Información de Contacto**: Cada componente tiene los datos de contacto integrados

### Tipografía

Las fuentes están definidas en `tailwind.config.js`:

- **Display (Títulos)**: Bebas Neue - impactante y moderna
- **Body (Textos)**: Lora - elegante serif para lectura
- **Sans (UI)**: Poppins - limpia para elementos de interfaz

### Información de Contacto

Para actualizar teléfono y WhatsApp, busca en estos archivos:

- `src/components/Header.jsx` - Botón de reservar
- `src/components/HeroSection.jsx` - CTA principal
- `src/components/LocationSection.jsx` - Sección de contacto
- `src/components/WhatsAppButton.jsx` - Botón flotante

Reemplaza `529581164820` con tu número (incluye código de país)

## 🌐 Despliegue

### Opción 1: Netlify (Recomendado)

1. Crea una cuenta en [Netlify](https://www.netlify.com/)
2. Arrastra la carpeta `dist/` después de hacer `npm run build`
3. Tu sitio estará en línea en minutos

### Opción 2: Vercel

1. Crea una cuenta en [Vercel](https://vercel.com/)
2. Importa el proyecto desde GitHub o sube la carpeta
3. Vercel detectará automáticamente Vite y lo desplegará

### Opción 3: GitHub Pages

1. Instala gh-pages: `npm install --save-dev gh-pages`
2. Agrega a `package.json`:
   ```json
   "homepage": "https://tu-usuario.github.io/la-chicatana",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Ejecuta: `npm run deploy`

## 📱 Características Destacadas

### Hero Section
- Imagen de fondo con overlay elegante
- CTAs prominentes para reservar y ver menú
- Animaciones de entrada fluidas

### Menú Destacado
- Grid responsive de platillos
- Categorías y precios visibles
- Enlace a menú completo en Google Drive

### Galería
- Grid de imágenes con efecto hover
- Diseño masonry responsive
- Transiciones suaves

### Testimonios
- Reseñas de clientes reales
- Sistema de calificación con estrellas
- Cards con animación de entrada

### Ubicación
- Mapa interactivo de Google Maps
- Información de contacto completa
- Botones de acción directos

### Botón de WhatsApp
- Botón flotante en todas las páginas
- Animación de entrada
- Enlace directo a conversación

## 🔧 Requisitos del Sistema

- Node.js 16 o superior
- npm 7 o superior
- Navegador moderno (Chrome, Firefox, Safari, Edge)

## 📞 Soporte

Para soporte técnico o consultas sobre personalización, contacta al desarrollador.

## 📄 Licencia

Este proyecto fue creado específicamente para Restaurante La Chicatana.

---

**Desarrollado con ❤️ para Restaurante La Chicatana**
*Cocina Oaxaqueña Contemporánea en Bahías de Huatulco*
