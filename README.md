# Portal San Luis Noticias - Frontend

Portal de noticias de actualidad política desarrollado con React, optimizado para SEO y con panel administrativo completo.

## 🚀 Características

- **Sitio Público**
  - Home con noticias destacadas y últimas noticias
  - Listado de noticias con filtros por categoría
  - Páginas de detalle de noticias con URLs amigables
  - Páginas de categorías (Política Nacional, Internacional, Opinión, Editorial)
  - Diseño responsive y moderno
  - Optimización SEO completa (meta tags, Open Graph, Twitter Cards)

- **Panel Administrativo**
  - Sistema de autenticación (mock)
  - Dashboard con gestión de noticias
  - Editor de noticias (crear/editar)
  - Importación y reescritura de noticias externas (simulado)
  - Filtros por estado (publicadas/borradores)

## 🛠️ Stack Tecnológico

- **React 18** - Biblioteca UI
- **React Router v6** - Enrutamiento
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework de estilos
- **React Helmet Async** - Gestión de SEO
- **Axios** - Cliente HTTP (preparado para API real)
- **date-fns** - Manejo de fechas

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── admin/          # Componentes del panel admin
│   ├── auth/           # Componentes de autenticación
│   ├── layout/         # Header, Footer, Breadcrumbs
│   ├── news/           # Componentes de noticias
│   └── seo/            # Componentes SEO
├── hooks/              # Custom hooks
│   └── useNews.js      # Hook para manejar noticias
├── layouts/            # Layouts principales
│   ├── PublicLayout.jsx
│   └── AdminLayout.jsx
├── pages/              # Páginas/views
│   ├── public/         # Páginas públicas
│   └── admin/          # Páginas administrativas
├── services/           # Servicios y lógica de negocio
│   ├── authService.js  # Autenticación (mock)
│   ├── mockData.js     # Datos de ejemplo
│   └── newsService.js  # Servicio de noticias (mock)
├── utils/              # Utilidades
│   └── slug.js         # Generación de slugs
├── App.jsx             # Componente principal con rutas
├── main.jsx            # Punto de entrada
└── index.css           # Estilos globales con Tailwind
```

## 🎨 Diseño

- **Estilo**: Periodístico, serio y profesional
- **Tipografías**: 
  - Headlines: Merriweather (serif)
  - Body: Inter (sans-serif)
- **Colores**: 
  - Primario: Azul (#0ea5e9)
  - Texto: Gris oscuro (#1a1a1a)
  - Fondos: Blanco y gris claro
- **Responsive**: Mobile-first approach

## 🔐 Credenciales de Prueba

Para acceder al panel administrativo:
- **Email**: `admin@portal.com`
- **Contraseña**: `admin123`

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 🌐 Rutas Principales

### Públicas
- `/` - Home
- `/noticias` - Listado de todas las noticias
- `/noticias/:category/:slug` - Detalle de noticia
- `/categoria/:category` - Página de categoría

### Administrativas
- `/admin/login` - Login
- `/admin/dashboard` - Dashboard
- `/admin/editor` - Crear noticia
- `/admin/editor/:id` - Editar noticia
- `/admin/importar` - Importar noticias externas

## 🔄 Integración con Backend

El proyecto está preparado para conectarse a una API REST. Para integrar:

1. **Actualizar `src/services/newsService.js`**:
   - Reemplazar las funciones mock con llamadas reales a la API usando Axios
   - Configurar la URL base de la API
   - Manejar autenticación con tokens JWT

2. **Actualizar `src/services/authService.js`**:
   - Conectar con endpoint de login real
   - Manejar refresh tokens si es necesario

3. **Variables de entorno**:
   - Crear `.env` con `VITE_API_URL=...`
   - Usar `import.meta.env.VITE_API_URL` en los servicios

## 📝 Decisiones Técnicas

### ¿Por qué Vite?
- Build tool más rápido que Create React App
- HMR (Hot Module Replacement) instantáneo
- Configuración más simple y moderna
- Mejor soporte para ES modules

### ¿Por qué Tailwind CSS?
- Desarrollo rápido sin escribir CSS personalizado
- Clases utilitarias que facilitan el responsive
- Fácil de mantener y escalar
- Buen rendimiento (purge automático en producción)

### ¿Por qué React Helmet Async?
- Gestión dinámica de meta tags para SEO
- Soporte para SSR (preparado para Next.js futuro)
- Mejor que React Helmet (mantenido activamente)

### Arquitectura
- Separación clara entre lógica y presentación
- Servicios desacoplados (fácil cambiar mock por API real)
- Componentes reutilizables
- Custom hooks para lógica compartida
- Estructura escalable pensada para crecimiento

## 🚀 Próximos Pasos (Backend)

1. Crear API REST con endpoints:
   - `GET /api/news` - Listar noticias
   - `GET /api/news/:id` - Obtener noticia
   - `POST /api/news` - Crear noticia
   - `PUT /api/news/:id` - Actualizar noticia
   - `DELETE /api/news/:id` - Eliminar noticia
   - `POST /api/auth/login` - Autenticación

2. Implementar:
   - Base de datos (PostgreSQL/MongoDB)
   - Autenticación JWT
   - Upload de imágenes
   - Sistema de reescritura con IA (opcional)

## 📄 Licencia

ISC
