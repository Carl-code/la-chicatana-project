# 🚀 INICIO RÁPIDO - Restaurante La Chicatana

## Pasos para ejecutar el sitio web:

### 1️⃣ Instalar Node.js
Si no tienes Node.js instalado:
- Descarga desde: https://nodejs.org/
- Instala la versión LTS (recomendada)
- Verifica con: `node --version`

### 2️⃣ Abrir Terminal
- **Windows**: Busca "cmd" o "PowerShell"
- **Mac**: Busca "Terminal"
- **Linux**: Ctrl + Alt + T

### 3️⃣ Navegar a la carpeta del proyecto
```bash
cd ruta/a/la-chicatana-web
```

### 4️⃣ Instalar dependencias (solo la primera vez)
```bash
npm install
```
Espera 1-2 minutos mientras se descargan las dependencias.

### 5️⃣ Iniciar el servidor de desarrollo
```bash
npm run dev
```

### 6️⃣ Abrir en el navegador
Abre: http://localhost:5173

¡Listo! Tu sitio web está corriendo. 🎉

---

## 📝 Comandos Útiles

- **Iniciar desarrollo**: `npm run dev`
- **Crear versión final**: `npm run build`
- **Detener servidor**: Ctrl + C en la terminal

---

## ⚙️ Personalización Rápida

### Cambiar número de teléfono:
1. Abre `src/App.jsx`
2. Busca: `529581164820`
3. Reemplaza con tu número (incluye código de país)

### Cambiar menú:
1. Abre `src/App.jsx`
2. Busca: `const dishes = [`
3. Edita los platillos

### Cambiar imágenes:
1. Abre `src/App.jsx`
2. Busca: `const images = [`
3. Cambia las URLs por tus imágenes

---

## 🌐 Publicar en Internet

### Opción más fácil - Netlify:
1. Ejecuta: `npm run build`
2. Ve a: https://app.netlify.com/drop
3. Arrastra la carpeta `dist` que se creó
4. ¡Tu sitio estará en línea!

---

## ❓ Problemas Comunes

**Error: "npm no reconocido"**
→ Instala Node.js primero

**Error: "EACCES permission denied"**
→ En Mac/Linux usa: `sudo npm install`

**Puerto 5173 en uso**
→ Cierra otros servidores o cambia el puerto en vite.config.js

---

## 📞 Contacto

Para ayuda o soporte, contacta a tu desarrollador web.

---

**¡Disfruta tu nuevo sitio web! 🍽️**
