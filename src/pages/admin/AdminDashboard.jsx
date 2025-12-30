import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import es from 'date-fns/locale/es'
import SEOHead from '../../components/seo/SEOHead'
import { newsService } from '../../services/newsService'

function AdminDashboard() {
  const navigate = useNavigate()
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all') // all, published, draft

  useEffect(() => {
    loadNews()
  }, [filter])

  const loadNews = async () => {
    try {
      setLoading(true)
      const filters = filter === 'all' ? {} : { status: filter }
      const response = await newsService.getAllNews(filters)
      setNews(response.data)
    } catch (error) {
      console.error('Error cargando noticias:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar esta noticia?')) {
      return
    }

    try {
      await newsService.deleteNews(id)
      loadNews()
    } catch (error) {
      alert('Error al eliminar la noticia')
      console.error(error)
    }
  }

  const getStatusBadge = (status) => {
    const styles = {
      published: 'bg-green-100 text-green-800',
      draft: 'bg-yellow-100 text-yellow-800',
    }
    return (
      <span
        className={`px-2 py-1 text-xs font-semibold rounded-full ${
          styles[status] || 'bg-gray-100 text-gray-800'
        }`}
      >
        {status === 'published' ? 'Publicada' : 'Borrador'}
      </span>
    )
  }

  return (
    <>
      <SEOHead title="Dashboard Administrativo" />

      <div>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <h1 className="text-3xl font-headline font-bold text-news-dark mb-4 md:mb-0">
            Panel de Administración
          </h1>
          <Link
            to="/admin/editor"
            className="btn-primary inline-block text-center"
          >
            + Nueva Noticia
          </Link>
        </div>

        {/* Filtros */}
        <div className="bg-white p-4 rounded-lg shadow-md mb-6">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-news-gray">Filtrar por estado:</span>
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-news-dark hover:bg-gray-300'
              }`}
            >
              Todas
            </button>
            <button
              onClick={() => setFilter('published')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                filter === 'published'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-news-dark hover:bg-gray-300'
              }`}
            >
              Publicadas
            </button>
            <button
              onClick={() => setFilter('draft')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                filter === 'draft'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-news-dark hover:bg-gray-300'
              }`}
            >
              Borradores
            </button>
          </div>
        </div>

        {/* Lista de noticias */}
        {loading ? (
          <div className="text-center py-12">Cargando...</div>
        ) : news.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <p className="text-news-gray mb-4">No hay noticias disponibles.</p>
            <Link to="/admin/editor" className="btn-primary inline-block">
              Crear primera noticia
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-news-gray uppercase tracking-wider">
                    Título
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-news-gray uppercase tracking-wider">
                    Categoría
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-news-gray uppercase tracking-wider">
                    Estado
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-news-gray uppercase tracking-wider">
                    Fecha
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-news-gray uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {news.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-news-dark">
                        {item.title}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-news-gray">
                        {item.categoryName}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(item.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-news-gray">
                      {format(new Date(item.publishedAt || item.createdAt), 'dd/MM/yyyy', {
                        locale: es,
                      })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => navigate(`/admin/editor/${item.id}`)}
                          className="text-primary-600 hover:text-primary-700"
                        >
                          Editar
                        </button>
                        <span className="text-gray-300">|</span>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  )
}

export default AdminDashboard
