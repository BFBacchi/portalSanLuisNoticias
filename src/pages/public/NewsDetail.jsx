import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { format } from 'date-fns'
import es from 'date-fns/locale/es'
import SEOHead from '../../components/seo/SEOHead'
import Breadcrumbs from '../../components/layout/Breadcrumbs'
import { newsService } from '../../services/newsService'

function NewsDetail() {
  const { category, slug } = useParams()
  const [news, setNews] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadNews = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await newsService.getNewsBySlug(category, slug)
        setNews(response.data)
      } catch (err) {
        setError('Noticia no encontrada')
        console.error('Error cargando noticia:', err)
      } finally {
        setLoading(false)
      }
    }

    if (category && slug) {
      loadNews()
    }
  }, [category, slug])

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">Cargando...</div>
      </div>
    )
  }

  if (error || !news) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Noticia no encontrada</h1>
          <Link to="/" className="text-primary-600 hover:text-primary-700">
            Volver al inicio
          </Link>
        </div>
      </div>
    )
  }

  const formattedDate = format(new Date(news.publishedAt), "d 'de' MMMM 'de' yyyy, HH:mm", { locale: es })

  return (
    <>
      <SEOHead
        title={news.title}
        description={news.excerpt}
        keywords={news.tags?.join(', ') || ''}
        image={news.imageUrl}
        url={`/noticias/${news.category}/${news.slug}`}
      />

      <article className="container mx-auto px-4 py-8 max-w-4xl">
        <Breadcrumbs
          items={[
            { label: 'Noticias', to: '/noticias' },
            { label: news.categoryName, to: `/categoria/${news.category}` },
            { label: news.title },
          ]}
        />

        {/* Header de la noticia */}
        <header className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Link
              to={`/categoria/${news.category}`}
              className="text-sm font-semibold text-primary-600 hover:text-primary-700 uppercase"
            >
              {news.categoryName}
            </Link>
            <span className="text-news-gray">•</span>
            <time className="text-sm text-news-gray" dateTime={news.publishedAt}>
              {formattedDate}
            </time>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-headline font-bold text-news-dark mb-4">
            {news.title}
          </h1>

          <p className="text-xl text-news-gray mb-6 leading-relaxed">
            {news.excerpt}
          </p>

          <div className="flex items-center space-x-4 text-sm text-news-gray border-b pb-4">
            <span>
              Por <strong className="text-news-dark">{news.author}</strong>
            </span>
            {news.source && (
              <>
                <span>•</span>
                <span>Fuente: {news.source}</span>
              </>
            )}
            {news.views && (
              <>
                <span>•</span>
                <span>{news.views} vistas</span>
              </>
            )}
          </div>
        </header>

        {/* Imagen destacada */}
        {news.imageUrl && (
          <div className="mb-8">
            <img
              src={news.imageUrl}
              alt={news.title}
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        )}

        {/* Contenido */}
        <div
          className="prose prose-lg max-w-none mb-8"
          dangerouslySetInnerHTML={{ __html: news.content }}
          style={{
            fontFamily: 'Georgia, serif',
            lineHeight: '1.8',
            color: '#1a1a1a',
          }}
        />

        {/* Tags */}
        {news.tags && news.tags.length > 0 && (
          <div className="border-t pt-6">
            <h3 className="text-sm font-semibold text-news-gray mb-3">Etiquetas:</h3>
            <div className="flex flex-wrap gap-2">
              {news.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-gray-100 text-news-gray rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Navegación */}
        <div className="border-t pt-8 mt-8">
          <Link
            to="/noticias"
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            ← Volver a todas las noticias
          </Link>
        </div>
      </article>
    </>
  )
}

export default NewsDetail
