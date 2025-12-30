import { Link, useNavigate } from 'react-router-dom'
import { authService } from '../../services/authService'

function AdminHeader() {
  const navigate = useNavigate()
  const user = authService.getCurrentUser()

  const handleLogout = () => {
    authService.logout()
    navigate('/admin/login')
  }

  return (
    <header className="bg-white shadow-md border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/admin/dashboard" className="text-xl font-bold text-primary-700">
              Panel Administrativo
            </Link>
            <nav className="hidden md:flex items-center space-x-4">
              <Link
                to="/admin/dashboard"
                className="px-3 py-2 text-sm font-medium text-news-gray hover:text-primary-700 transition-colors"
              >
                Dashboard
              </Link>
              <Link
                to="/admin/editor"
                className="px-3 py-2 text-sm font-medium text-news-gray hover:text-primary-700 transition-colors"
              >
                Nueva Noticia
              </Link>
              <Link
                to="/admin/importar"
                className="px-3 py-2 text-sm font-medium text-news-gray hover:text-primary-700 transition-colors"
              >
                Importar
              </Link>
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            {user && (
              <span className="text-sm text-news-gray">
                {user.name}
              </span>
            )}
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-600 text-white rounded-md text-sm font-medium hover:bg-red-700 transition-colors"
            >
              Salir
            </button>
            <Link
              to="/"
              className="px-4 py-2 bg-gray-200 text-news-dark rounded-md text-sm font-medium hover:bg-gray-300 transition-colors"
            >
              Ver Sitio
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default AdminHeader
