import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import SEOHead from '../../components/seo/SEOHead'
import { newsService } from '../../services/newsService'

function NewsEditor() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = !!id

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    category: 'politica-nacional',
    author: 'María González',
    source: 'Redacción propia',
    status: 'draft',
    featured: false,
  })

  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const loadData = async () => {
      try {
        const categoriesResponse = await newsService.getCategories()
        setCategories(categoriesResponse.data)

        // Verificar si hay datos importados
        const importedData = localStorage.getItem('imported_news')
        if (importedData && !isEditing) {
          const imported = JSON.parse(importedData)
          setFormData({
            ...formData,
            ...imported,
          })
          localStorage.removeItem('imported_news') // Limpiar después de usar
          return
        }

        if (isEditing) {
          setLoading(true)
          const newsResponse = await newsService.getNewsById(id)
          const news = newsResponse.data
          setFormData({
            title: news.title || '',
            slug: news.slug || '',
            excerpt: news.excerpt || '',
            content: news.content || '',
            category: news.category || 'politica-nacional',
            author: news.author || '',
            source: news.source || 'Redacción propia',
            status: news.status || 'draft',
            featured: news.featured || false,
          })
        }
      } catch (error) {
        console.error('Error cargando datos:', error)
        alert('Error al cargar los datos')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [id, isEditing])

  // Generar slug automáticamente desde el título
  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  const handleTitleChange = (e) => {
    const title = e.target.value
    setFormData({
      ...formData,
      title,
      slug: formData.slug || generateSlug(title),
    })
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)

    try {
      if (isEditing) {
        await newsService.updateNews(id, formData)
      } else {
        await newsService.createNews({
          ...formData,
          slug: formData.slug || generateSlug(formData.title),
          publishedAt: formData.status === 'published' ? new Date().toISOString() : null,
        })
      }
      navigate('/admin/dashboard')
    } catch (error) {
      alert('Error al guardar la noticia')
      console.error(error)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div>Cargando...</div>
      </div>
    )
  }

  return (
    <>
      <SEOHead title={isEditing ? 'Editar Noticia' : 'Nueva Noticia'} />

      <div>
        <h1 className="text-3xl font-headline font-bold text-news-dark mb-8">
          {isEditing ? 'Editar Noticia' : 'Nueva Noticia'}
        </h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 space-y-6">
          {/* Título */}
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-news-dark mb-2">
              Título *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              required
              value={formData.title}
              onChange={handleTitleChange}
              className="input-field"
              placeholder="Ingresa el título de la noticia"
            />
          </div>

          {/* Slug */}
          <div>
            <label htmlFor="slug" className="block text-sm font-medium text-news-dark mb-2">
              Slug (URL amigable) *
            </label>
            <input
              type="text"
              id="slug"
              name="slug"
              required
              value={formData.slug}
              onChange={handleChange}
              className="input-field"
              placeholder="titulo-de-la-noticia"
            />
            <p className="mt-1 text-xs text-news-gray">
              Se genera automáticamente desde el título. Puedes editarlo manualmente.
            </p>
          </div>

          {/* Bajada/Excerpt */}
          <div>
            <label htmlFor="excerpt" className="block text-sm font-medium text-news-dark mb-2">
              Bajada / Resumen *
            </label>
            <textarea
              id="excerpt"
              name="excerpt"
              required
              value={formData.excerpt}
              onChange={handleChange}
              className="textarea-field"
              rows="3"
              placeholder="Breve resumen de la noticia (aparece en listados y meta description)"
            />
          </div>

          {/* Contenido */}
          <div>
            <label htmlFor="content" className="block text-sm font-medium text-news-dark mb-2">
              Contenido *
            </label>
            <textarea
              id="content"
              name="content"
              required
              value={formData.content}
              onChange={handleChange}
              className="textarea-field"
              rows="15"
              placeholder="Contenido completo de la noticia (puedes usar HTML básico)"
            />
            <p className="mt-1 text-xs text-news-gray">
              Puedes usar etiquetas HTML básicas como &lt;p&gt;, &lt;h2&gt;, &lt;ul&gt;, &lt;li&gt;, etc.
            </p>
          </div>

          {/* Categoría y Autor */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-news-dark mb-2">
                Categoría *
              </label>
              <select
                id="category"
                name="category"
                required
                value={formData.category}
                onChange={handleChange}
                className="input-field"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="author" className="block text-sm font-medium text-news-dark mb-2">
                Autor *
              </label>
              <input
                type="text"
                id="author"
                name="author"
                required
                value={formData.author}
                onChange={handleChange}
                className="input-field"
                placeholder="Nombre del autor"
              />
            </div>
          </div>

          {/* Fuente y Estado */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="source" className="block text-sm font-medium text-news-dark mb-2">
                Fuente
              </label>
              <input
                type="text"
                id="source"
                name="source"
                value={formData.source}
                onChange={handleChange}
                className="input-field"
                placeholder="Redacción propia"
              />
            </div>

            <div>
              <label htmlFor="status" className="block text-sm font-medium text-news-dark mb-2">
                Estado *
              </label>
              <select
                id="status"
                name="status"
                required
                value={formData.status}
                onChange={handleChange}
                className="input-field"
              >
                <option value="draft">Borrador</option>
                <option value="published">Publicada</option>
              </select>
            </div>
          </div>

          {/* Destacada */}
          <div className="flex items-center">
            <input
              type="checkbox"
              id="featured"
              name="featured"
              checked={formData.featured}
              onChange={handleChange}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <label htmlFor="featured" className="ml-2 block text-sm text-news-dark">
              Marcar como noticia destacada
            </label>
          </div>

          {/* Botones */}
          <div className="flex items-center justify-end space-x-4 pt-4 border-t">
            <button
              type="button"
              onClick={() => navigate('/admin/dashboard')}
              className="btn-secondary"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? 'Guardando...' : isEditing ? 'Actualizar Noticia' : 'Crear Noticia'}
            </button>
          </div>
        </form>
      </div>
    </>
  )
}

export default NewsEditor
