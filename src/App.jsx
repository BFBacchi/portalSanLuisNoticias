import { Routes, Route, Navigate } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import AdminLayout from './layouts/AdminLayout'
import ProtectedRoute from './components/auth/ProtectedRoute'

// Páginas públicas
import Home from './pages/public/Home'
import NewsList from './pages/public/NewsList'
import NewsDetail from './pages/public/NewsDetail'
import CategoryPage from './pages/public/CategoryPage'

// Páginas de administración
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import NewsEditor from './pages/admin/NewsEditor'
import NewsImport from './pages/admin/NewsImport'

function App() {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="noticias" element={<NewsList />} />
        <Route path="noticias/:category/:slug" element={<NewsDetail />} />
        <Route path="categoria/:category" element={<CategoryPage />} />
      </Route>

      {/* Rutas de administración */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="login" element={<AdminLogin />} />
        <Route
          path="dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="editor"
          element={
            <ProtectedRoute>
              <NewsEditor />
            </ProtectedRoute>
          }
        />
        <Route
          path="editor/:id"
          element={
            <ProtectedRoute>
              <NewsEditor />
            </ProtectedRoute>
          }
        />
        <Route
          path="importar"
          element={
            <ProtectedRoute>
              <NewsImport />
            </ProtectedRoute>
          }
        />
        <Route index element={<Navigate to="/admin/login" replace />} />
      </Route>

      {/* Ruta 404 */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
