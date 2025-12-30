import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import SEOHead from '../../components/seo/SEOHead'
import Breadcrumbs from '../../components/layout/Breadcrumbs'
import NewsCard from '../../components/news/NewsCard'
import { newsService } from '../../services/newsService'

function NewsList() {
  const [news, setNews] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        
        const [newsResponse, categoriesResponse] = await Promise.all([
          newsService.getAllNews({ category: selectedCategory || undefined }),
          newsService.getCategories(),
        ])
        
        setNews(newsResponse.data)
        setCategories(categoriesResponse.data)
      } catch (error) {
        console.error('Error cargando datos:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [selectedCategory])

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value)
  }

  return (
    <>
      <SEOHead
        title="Todas las Noticias"
        description="Explora todas las noticias de actualidad política. Filtra por categoría y mantente informado."
        keywords="noticias, política, actualidad, todas las noticias"
      />

      <div className="container mx-auto px-4 py-8">
        <Breadcrumbs items={[{ label: 'Todas las Noticias' }]} />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <h1 className="text-3xl md:text-4xl font-headline font-bold text-news-dark mb-4 md:mb-0">
            Todas las Noticias
          </h1>

          {/* Filtro por categoría */}
          <div className="flex items-center space-x-4">
            <label htmlFor="category-filter" className="text-sm font-medium text-news-gray">
              Filtrar por:
            </label>
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={handleCategoryChange}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="">Todas las categorías</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">Cargando noticias...</div>
        ) : news.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-news-gray text-lg">No se encontraron noticias.</p>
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

export default NewsList
