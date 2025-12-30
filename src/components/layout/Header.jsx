import { Link, NavLink } from 'react-router-dom'
import { newsService } from '../../services/newsService'
import { useState, useEffect } from 'react'

function Header() {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const response = await newsService.getCategories()
        setCategories(response.data)
      } catch (error) {
        console.error('Error cargando categorías:', error)
      }
    }
    loadCategories()
  }, [])

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-headline font-bold text-primary-700">
              Portal San Luis
            </div>
            <span className="text-sm text-news-gray">Noticias</span>
          </Link>

          {/* Navegación Desktop */}
          <nav className="hidden md:flex items-center space-x-6">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-primary-700 bg-primary-50'
                    : 'text-news-gray hover:text-primary-700'
                }`
              }
            >
              Inicio
            </NavLink>
            <NavLink
              to="/noticias"
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-primary-700 bg-primary-50'
                    : 'text-news-gray hover:text-primary-700'
                }`
              }
            >
              Todas las Noticias
            </NavLink>
            
            {/* Dropdown de categorías */}
            <div className="relative group">
              <button className="px-3 py-2 rounded-md text-sm font-medium text-news-gray hover:text-primary-700 transition-colors">
                Categorías
              </button>
              <div className="absolute left-0 mt-2 w-56 bg-white rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="py-2">
                  {categories.map((category) => (
                    <Link
                      key={category.id}
                      to={`/categoria/${category.slug}`}
                      className="block px-4 py-2 text-sm text-news-gray hover:bg-primary-50 hover:text-primary-700 transition-colors"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              to="/admin/login"
              className="px-4 py-2 bg-primary-600 text-white rounded-md text-sm font-medium hover:bg-primary-700 transition-colors"
            >
              Admin
            </Link>
          </nav>

          {/* Menú Mobile */}
          <div className="md:hidden">
            <button className="text-news-gray hover:text-primary-700">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
