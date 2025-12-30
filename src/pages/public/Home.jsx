import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from '../../components/seo/SEOHead'
import NewsCard from '../../components/news/NewsCard'
import { newsService } from '../../services/newsService'

function Home() {
  const [featuredNews, setFeaturedNews] = useState([])
  const [latestNews, setLatestNews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadNews = async () => {
      try {
        setLoading(true)
        
        // Cargar noticias destacadas
        const featuredResponse = await newsService.getAllNews({ featured: true })
        setFeaturedNews(featuredResponse.data.slice(0, 2))
        
        // Cargar últimas noticias
        const latestResponse = await newsService.getAllNews()
        setLatestNews(latestResponse.data.slice(0, 6))
      } catch (error) {
        console.error('Error cargando noticias:', error)
      } finally {
        setLoading(false)
      }
    }

    loadNews()
  }, [])

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">Cargando...</div>
      </div>
    )
  }

  return (
    <>
      <SEOHead
        title="Inicio"
        description="Portal de noticias de actualidad política. Información confiable y actualizada sobre política nacional e internacional."
        keywords="noticias, política, actualidad, información"
      />

      {/* Hero Section - Noticias Destacadas */}
      <section className="bg-news-light py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-headline font-bold text-news-dark mb-8">
            Noticias Destacadas
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredNews.map((news) => (
              <NewsCard key={news.id} news={news} featured={true} />
            ))}
          </div>
        </div>
      </section>

      {/* Últimas Noticias */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-headline font-bold text-news-dark">
            Últimas Noticias
          </h2>
          <Link
            to="/noticias"
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            Ver todas →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestNews.map((news) => (
            <NewsCard key={news.id} news={news} />
          ))}
        </div>
      </section>

      {/* Sección de Categorías */}
      <section className="bg-news-light py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-headline font-bold text-news-dark mb-8">
            Explora por Categorías
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link
              to="/categoria/politica-nacional"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
            >
              <h3 className="font-headline font-bold text-lg mb-2">Política Nacional</h3>
              <p className="text-sm text-news-gray">Noticias del país</p>
            </Link>
            <Link
              to="/categoria/politica-internacional"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
            >
              <h3 className="font-headline font-bold text-lg mb-2">Política Internacional</h3>
              <p className="text-sm text-news-gray">Noticias del mundo</p>
            </Link>
            <Link
              to="/categoria/opinion"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
            >
              <h3 className="font-headline font-bold text-lg mb-2">Opinión</h3>
              <p className="text-sm text-news-gray">Análisis y columnas</p>
            </Link>
            <Link
              to="/categoria/editorial"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
            >
              <h3 className="font-headline font-bold text-lg mb-2">Editorial</h3>
              <p className="text-sm text-news-gray">Editoriales del portal</p>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
