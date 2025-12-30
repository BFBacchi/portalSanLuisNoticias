// Servicio mock para manejar noticias
// En producción, esto se conectaría a una API REST real

import { mockNews, mockCategories } from './mockData'

// Simular delay de red
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms))

export const newsService = {
  // Obtener todas las noticias
  async getAllNews(filters = {}) {
    await delay()
    
    let filteredNews = [...mockNews]
    
    // Filtrar por categoría
    if (filters.category) {
      filteredNews = filteredNews.filter(news => news.category === filters.category)
    }
    
    // Filtrar por estado (para admin)
    if (filters.status) {
      filteredNews = filteredNews.filter(news => news.status === filters.status)
    }
    
    // Filtrar destacadas
    if (filters.featured) {
      filteredNews = filteredNews.filter(news => news.featured === true)
    }
    
    // Ordenar por fecha (más recientes primero)
    filteredNews.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
    
    return {
      data: filteredNews,
      total: filteredNews.length,
    }
  },

  // Obtener noticia por slug
  async getNewsBySlug(category, slug) {
    await delay()
    
    const news = mockNews.find(
      n => n.slug === slug && n.category === category
    )
    
    if (!news) {
      throw new Error('Noticia no encontrada')
    }
    
    return { data: news }
  },

  // Obtener noticia por ID
  async getNewsById(id) {
    await delay()
    
    const news = mockNews.find(n => n.id === parseInt(id))
    
    if (!news) {
      throw new Error('Noticia no encontrada')
    }
    
    return { data: news }
  },

  // Obtener categorías
  async getCategories() {
    await delay()
    return { data: mockCategories }
  },

  // Crear nueva noticia (mock)
  async createNews(newsData) {
    await delay(800)
    
    const newNews = {
      id: mockNews.length + 1,
      ...newsData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      views: 0,
    }
    
    mockNews.unshift(newNews)
    
    return { data: newNews }
  },

  // Actualizar noticia (mock)
  async updateNews(id, newsData) {
    await delay(800)
    
    const index = mockNews.findIndex(n => n.id === parseInt(id))
    
    if (index === -1) {
      throw new Error('Noticia no encontrada')
    }
    
    mockNews[index] = {
      ...mockNews[index],
      ...newsData,
      updatedAt: new Date().toISOString(),
    }
    
    return { data: mockNews[index] }
  },

  // Eliminar noticia (mock)
  async deleteNews(id) {
    await delay(500)
    
    const index = mockNews.findIndex(n => n.id === parseInt(id))
    
    if (index === -1) {
      throw new Error('Noticia no encontrada')
    }
    
    mockNews.splice(index, 1)
    
    return { success: true }
  },

  // Reescribir noticia (simulación)
  async rewriteNews(originalContent) {
    await delay(1500) // Simular proceso de reescritura más largo
    
    // Simulación de reescritura - en producción esto llamaría a una API
    const rewrittenContent = `
      <p>Esta es una versión reescrita y adaptada de la noticia original, manteniendo la información esencial pero con un estilo propio del portal.</p>
      <p>${originalContent}</p>
      <p>La información ha sido verificada y adaptada según nuestros estándares editoriales.</p>
    `
    
    return { data: { content: rewrittenContent } }
  },
}
