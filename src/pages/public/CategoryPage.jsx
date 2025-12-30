import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import SEOHead from '../../components/seo/SEOHead'
import Breadcrumbs from '../../components/layout/Breadcrumbs'
import NewsCard from '../../components/news/NewsCard'
import { newsService } from '../../services/newsService'

function CategoryPage() {
  const { category } = useParams()
  const [news, setNews] = useState([])
  const [categoryName, setCategoryName] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadNews = async () => {
      try {
        setLoading(true)
        const response = await newsService.getAllNews({ category })
        setNews(response.data)
        
        // Obtener nombre de la categoría
        if (response.data.length > 0) {
          setCategoryName(response.data[0].categoryName)
        } else {
          const categoriesResponse = await newsService.getCategories()
          const cat = categoriesResponse.data.find(c => c.slug === category)
          setCategoryName(cat?.name || category)
        }
      } catch (error) {
        console.error('Error cargando noticias:', error)
      } finally {
        setLoading(false)
      }
    }

    if (category) {
      loadNews()
    }
  }, [category])

  return (
    <>
      <SEOHead
        title={categoryName || 'Categoría'}
        description={`Noticias de ${categoryName || category}. Mantente informado sobre las últimas novedades.`}
        keywords={`${categoryName}, noticias, política`}
      />

      <div className="container mx-auto px-4 py-8">
        <Breadcrumbs
          items={[
            { label: 'Noticias', to: '/noticias' },
            { label: categoryName || category },
          ]}
        />

        <h1 className="text-3xl md:text-4xl font-headline font-bold text-news-dark mb-8">
          {categoryName || category}
        </h1>

        {loading ? (
          <div className="text-center py-12">Cargando noticias...</div>
        ) : news.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-news-gray text-lg mb-4">
              No se encontraron noticias en esta categoría.
            </p>
            <Link
              to="/noticias"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              Ver todas las noticias
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((item) => (
              <NewsCard key={item.id} news={item} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default CategoryPage
