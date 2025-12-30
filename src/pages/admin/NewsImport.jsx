import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { format } from 'date-fns'
import es from 'date-fns/locale/es'
import SEOHead from '../../components/seo/SEOHead'
import { mockExternalNews } from '../../services/mockData'
import { newsService } from '../../services/newsService'

function NewsImport() {
  const navigate = useNavigate()
  const [externalNews, setExternalNews] = useState([])
  const [rewriting, setRewriting] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simular carga de noticias externas
    const loadExternalNews = async () => {
      setLoading(true)
      // Simular delay de API
      await new Promise(resolve => setTimeout(resolve, 800))
      setExternalNews(mockExternalNews)
      setLoading(false)
    }

    loadExternalNews()
  }, [])

  const handleRewrite = async (news) => {
    setRewriting(news.id)
    try {
      const response = await newsService.rewriteNews(news.content)
      
      // Navegar al editor con los datos prellenados
      const newNewsData = {
        title: news.title,
        slug: news.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        excerpt: news.content.substring(0, 200) + '...',
        content: response.data.content,
        category: news.category,
        source: news.source,
        status: 'draft',
      }

      // Guardar temporalmente en localStorage para prellenar el formulario
      localStorage.setItem('imported_news', JSON.stringify(newNewsData))
      navigate('/admin/editor')
    } catch (error) {
      alert('Error al reescribir la noticia')
      console.error(error)
    } finally {
      setRewriting(null)
    }
  }

  const handleSaveAsDraft = async (news) => {
    try {
      await newsService.createNews({
        title: news.title,
        slug: news.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        excerpt: news.content.substring(0, 200) + '...',
        content: `<p>${news.content}</p>`,
        category: news.category,
        source: news.source,
        author: 'Sistema',
        status: 'draft',
        featured: false,
      })
      alert('Noticia guardada como borrador')
      navigate('/admin/dashboard')
    } catch (error) {
      alert('Error al guardar la noticia')
      console.error(error)
    }
  }

  const getCategoryName = (categoryId) => {
    const categories = {
      'politica-nacional': 'Política Nacional',
      'politica-internacional': 'Política Internacional',
      'opinion': 'Opinión',
      'editorial': 'Editorial',
    }
    return categories[categoryId] || categoryId
  }

  return (
    <>
      <SEOHead title="Importar Noticias" />

      <div>
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-headline font-bold text-news-dark">
            Importar Noticias Externas
          </h1>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-blue-800">
            <strong>Nota:</strong> Esta sección simula la importación de noticias desde fuentes externas.
            Puedes reescribir el contenido usando IA o guardar directamente como borrador para editar manualmente.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">Cargando noticias externas...</div>
        ) : externalNews.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <p className="text-news-gray">No hay noticias externas disponibles.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {externalNews.map((news) => (
              <div key={news.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-xs font-semibold text-primary-600 uppercase">
                        {getCategoryName(news.category)}
                      </span>
                      <span className="text-xs text-news-gray">•</span>
                      <span className="text-xs text-news-gray">{news.source}</span>
                      <span className="text-xs text-news-gray">•</span>
                      <time className="text-xs text-news-gray">
                        {format(new Date(news.publishedAt), 'dd/MM/yyyy', { locale: es })}
                      </time>
                    </div>
                    <h3 className="text-xl font-headline font-bold text-news-dark mb-2">
                      {news.title}
                    </h3>
                    <p className="text-news-gray text-sm mb-4 line-clamp-3">
                      {news.content}
                    </p>
                    <a
                      href={news.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary-600 hover:text-primary-700"
                    >
                      Ver fuente original →
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4 pt-4 border-t">
                  <button
                    onClick={() => handleRewrite(news)}
                    disabled={rewriting === news.id}
                    className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {rewriting === news.id ? 'Reescribiendo...' : 'Reescribir con IA'}
                  </button>
                  <button
                    onClick={() => handleSaveAsDraft(news)}
                    className="btn-secondary"
                  >
                    Guardar como Borrador
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default NewsImport
