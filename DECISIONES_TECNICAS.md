# Decisiones Técnicas - Portal San Luis Noticias

## 🎯 Stack Tecnológico Seleccionado

### React + Vite
**Decisión**: Usar Vite en lugar de Create React App

**Justificación**:
- Build tool más rápido (ESBuild vs Webpack)
- HMR (Hot Module Replacement) instantáneo
- Configuración más simple y moderna
- Mejor soporte para ES modules nativos
- Preparado para migración futura a Next.js si se requiere SSR

### Tailwind CSS
**Decisión**: Usar Tailwind CSS en lugar de CSS Modules o Styled Components

**Justificación**:
- Desarrollo rápido sin escribir CSS personalizado
- Clases utilitarias que facilitan el responsive design
- Fácil de mantener y escalar
- Buen rendimiento (purge automático en producción)
- Consistencia visual mediante sistema de diseño
- Menor bundle size final comparado con CSS-in-JS

### React Router v6
**Decisión**: Usar React Router para enrutamiento

**Justificación**:
- Estándar de la industria para React
- Soporte completo para rutas anidadas
- Protección de rutas fácil de implementar
- Preparado para migración a Next.js (rutas similares)

### React Helmet Async
**Decisión**: Usar React Helmet Async para SEO

**Justificación**:
- Gestión dinámica de meta tags
- Soporte para SSR (preparado para Next.js)
- Mejor mantenido que React Helmet original
- Fácil de usar y configurar

### date-fns
**Decisión**: Usar date-fns en lugar de Moment.js o Day.js

**Justificación**:
- Más ligero que Moment.js
- Tree-shakeable (solo importa lo que usas)
- API más moderna y funcional
- Buen soporte de locales
- Inmutabilidad por defecto

## 🏗️ Arquitectura

### Separación de Responsabilidades

**Estructura de carpetas por funcionalidad**:
- `/components` - Componentes UI reutilizables
- `/pages` - Vistas/páginas completas
- `/services` - Lógica de negocio y comunicación con APIs
- `/hooks` - Lógica reutilizable encapsulada
- `/layouts` - Layouts que envuelven páginas
- `/utils` - Funciones helper puras

**Ventajas**:
- Fácil de navegar y encontrar código
- Escalable para proyectos grandes
- Separación clara entre lógica y presentación
- Fácil de testear

### Servicios Mock

**Decisión**: Usar servicios mock en lugar de llamadas directas a API

**Justificación**:
- Desarrollo frontend independiente del backend
- Fácil de reemplazar por API real después
- Simula delays de red para desarrollo realista
- Permite trabajar sin backend funcional

**Migración a API real**:
```javascript
// Antes (mock)
const response = await newsService.getAllNews()

// Después (API real)
// Solo cambiar la implementación interna del servicio
// Las páginas no necesitan cambios
```

### Custom Hooks

**Decisión**: Crear hooks personalizados para lógica reutilizable

**Justificación**:
- Encapsula lógica compleja
- Reutilizable en múltiples componentes
- Fácil de testear
- Sigue las mejores prácticas de React

**Ejemplo**:
```javascript
// En lugar de repetir lógica en cada componente
const { news, loading, error } = useNews({ category: 'politica-nacional' })
```

## 🎨 Diseño

### Enfoque Mobile-First

**Decisión**: Diseñar primero para móviles, luego escalar a desktop

**Justificación**:
- Mayoría de usuarios acceden desde móviles
- Más fácil escalar hacia arriba que hacia abajo
- Mejor rendimiento en dispositivos pequeños
- Tailwind facilita este enfoque

### Tipografías

**Decisión**: 
- Merriweather para títulos (serif, periodístico)
- Inter para body (sans-serif, legible)

**Justificación**:
- Merriweather transmite seriedad y profesionalismo
- Inter es altamente legible en pantallas
- Combinación clásica en medios digitales
- Carga rápida desde Google Fonts

### Sistema de Colores

**Decisión**: Usar azul como color primario

**Justificación**:
- Azul transmite confianza y profesionalismo
- Asociado con medios de comunicación serios
- Buen contraste para accesibilidad
- Paleta neutra que no distrae del contenido

## 🔐 Autenticación

### Mock Authentication

**Decisión**: Implementar autenticación mock con localStorage

**Justificación**:
- Permite desarrollo completo del frontend
- Fácil de reemplazar por JWT real después
- Simula comportamiento real (tokens, logout)
- No requiere backend para desarrollo

**Migración a autenticación real**:
- Reemplazar `authService.login()` con llamada a API
- Manejar refresh tokens si es necesario
- Agregar interceptores de Axios para tokens

## 📱 SEO

### Meta Tags Dinámicos

**Decisión**: Usar React Helmet para meta tags dinámicos

**Justificación**:
- Cada página tiene su propio título y descripción
- Open Graph y Twitter Cards para redes sociales
- URLs canónicas para evitar contenido duplicado
- Preparado para SSR (Next.js)

### URLs Amigables

**Decisión**: Usar slugs en lugar de IDs en URLs

**Justificación**:
- Mejor para SEO (`/noticias/politica-nacional/titulo-noticia`)
- Más legible para usuarios
- URLs descriptivas mejoran ranking
- Fácil de compartir

## 🚀 Performance

### Code Splitting

**Decisión**: Vite hace code splitting automático

**Justificación**:
- Carga solo el código necesario
- Mejor tiempo de carga inicial
- Preparado para lazy loading si se necesita

### Optimización de Imágenes

**Decisión**: Usar imágenes de Unsplash (placeholder)

**Justificación**:
- En producción, usar CDN optimizado
- Lazy loading de imágenes (implementar después)
- Formatos modernos (WebP) cuando sea posible

## 🔄 Estado de la Aplicación

### Estado Local vs Global

**Decisión**: Usar estado local con useState/useEffect

**Justificación**:
- No se necesita estado global complejo aún
- React Query podría agregarse después si se necesita cache
- Redux sería overkill para este proyecto
- Fácil de migrar a Context API o Zustand después

## 📦 Dependencias

### Mínimas Necesarias

**Decisión**: Usar solo dependencias esenciales

**Justificación**:
- Menor bundle size
- Menos vulnerabilidades
- Más fácil de mantener
- Mejor rendimiento

**Dependencias principales**:
- `react` + `react-dom` - Core
- `react-router-dom` - Enrutamiento
- `react-helmet-async` - SEO
- `tailwindcss` - Estilos
- `date-fns` - Fechas
- `axios` - HTTP (preparado para API)

## 🧪 Testing (Futuro)

**Preparado para**:
- Jest + React Testing Library
- Testing de componentes
- Testing de hooks
- Testing de servicios (con mocks)

## 🔮 Preparación para el Futuro

### SSR/Next.js

**Decisiones que facilitan migración**:
- Estructura de carpetas compatible
- React Helmet Async (soporta SSR)
- Separación clara de servicios
- Rutas pensadas para Next.js

### Backend Integration

**Preparado para**:
- API REST estándar
- Autenticación JWT
- Upload de archivos
- Paginación
- Filtros y búsqueda
