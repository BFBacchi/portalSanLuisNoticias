# Estructura del Proyecto - Explicación Detallada

## 📂 Organización de Carpetas

### `/src/components/`
Componentes reutilizables organizados por funcionalidad:

- **`admin/`**: Componentes específicos del panel administrativo
  - `AdminHeader.jsx` - Header del panel admin con navegación y logout

- **`auth/`**: Componentes de autenticación
  - `ProtectedRoute.jsx` - HOC para proteger rutas que requieren autenticación

- **`layout/`**: Componentes de layout general
  - `Header.jsx` - Header principal del sitio público con navegación
  - `Footer.jsx` - Footer con enlaces y información
  - `Breadcrumbs.jsx` - Navegación de migas de pan para SEO

- **`news/`**: Componentes relacionados con noticias
  - `NewsCard.jsx` - Card reutilizable para mostrar noticias en listados

- **`seo/`**: Componentes para optimización SEO
  - `SEOHead.jsx` - Componente que maneja meta tags dinámicos usando React Helmet

### `/src/pages/`
Páginas/vistas de la aplicación:

- **`public/`**: Páginas accesibles públicamente
  - `Home.jsx` - Página principal con noticias destacadas y últimas noticias
  - `NewsList.jsx` - Listado completo de noticias con filtros
  - `NewsDetail.jsx` - Página de detalle de una noticia individual
  - `CategoryPage.jsx` - Página que muestra noticias de una categoría específica

- **`admin/`**: Páginas del panel administrativo (requieren autenticación)
  - `AdminLogin.jsx` - Formulario de login
  - `AdminDashboard.jsx` - Dashboard principal con listado de noticias
  - `NewsEditor.jsx` - Editor para crear/editar noticias
  - `NewsImport.jsx` - Vista para importar y reescribir noticias externas

### `/src/layouts/`
Layouts que envuelven las páginas:

- `PublicLayout.jsx` - Layout para el sitio público (incluye Header y Footer)
- `AdminLayout.jsx` - Layout para el panel admin (incluye AdminHeader)

### `/src/services/`
Servicios que manejan la lógica de negocio y comunicación con APIs:

- `authService.js` - Servicio de autenticación (mock)
  - `login()` - Iniciar sesión
  - `logout()` - Cerrar sesión
  - `isAuthenticated()` - Verificar si hay sesión activa
  - `getCurrentUser()` - Obtener usuario actual

- `newsService.js` - Servicio de noticias (mock)
  - `getAllNews()` - Obtener todas las noticias con filtros
  - `getNewsBySlug()` - Obtener noticia por slug
  - `getNewsById()` - Obtener noticia por ID
  - `createNews()` - Crear nueva noticia
  - `updateNews()` - Actualizar noticia existente
  - `deleteNews()` - Eliminar noticia
  - `rewriteNews()` - Reescribir contenido (simulado)

- `mockData.js` - Datos de ejemplo para desarrollo
  - `mockNews` - Array de noticias de ejemplo
  - `mockCategories` - Categorías disponibles
  - `mockAuthors` - Autores del portal
  - `mockExternalNews` - Noticias externas simuladas

### `/src/hooks/`
Custom hooks para reutilizar lógica:

- `useNews.js` - Hooks para manejar noticias
  - `useNews(filters)` - Hook para obtener lista de noticias
  - `useNewsBySlug(category, slug)` - Hook para obtener noticia por slug

### `/src/utils/`
Utilidades y funciones helper:

- `slug.js` - Funciones para generar y validar slugs
  - `generateSlug(text)` - Convierte texto en slug amigable
  - `isValidSlug(slug)` - Valida si un slug es válido

### `/src/assets/`
Recursos estáticos (imágenes, fuentes, etc.)

## 🔄 Flujo de Datos

1. **Páginas** → Llaman a **Servicios** → Obtienen datos mock
2. **Servicios** → En producción se conectarán a API REST real
3. **Componentes** → Reciben props y renderizan UI
4. **Hooks** → Encapsulan lógica reutilizable

## 🎯 Convenciones de Nomenclatura

- **Componentes**: PascalCase (`NewsCard.jsx`)
- **Hooks**: camelCase con prefijo `use` (`useNews.js`)
- **Servicios**: camelCase (`newsService.js`)
- **Utilidades**: camelCase (`slug.js`)
- **Páginas**: PascalCase (`Home.jsx`)

## 🔌 Integración con Backend

Para conectar con un backend real:

1. **Actualizar servicios**:
   ```javascript
   // En newsService.js
   import axios from 'axios'
   
   const API_URL = import.meta.env.VITE_API_URL
   
   export const newsService = {
     async getAllNews(filters) {
       const response = await axios.get(`${API_URL}/news`, { params: filters })
       return response.data
     },
     // ... más métodos
   }
   ```

2. **Configurar variables de entorno**:
   - Crear `.env` con `VITE_API_URL=http://localhost:3001/api`

3. **Manejar autenticación**:
   - Interceptores de Axios para agregar tokens
   - Manejo de errores 401 (no autorizado)

## 📱 Responsive Design

El proyecto usa Tailwind CSS con enfoque mobile-first:
- Breakpoints: `sm:`, `md:`, `lg:`, `xl:`
- Grids adaptativos: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Navegación móvil: Menú hamburguesa (pendiente de implementar)

## 🎨 Sistema de Diseño

- **Colores**: Definidos en `tailwind.config.js`
- **Tipografías**: Merriweather para títulos, Inter para body
- **Espaciado**: Sistema consistente de Tailwind
- **Componentes**: Clases reutilizables en `index.css` (`.btn-primary`, `.news-card`, etc.)
