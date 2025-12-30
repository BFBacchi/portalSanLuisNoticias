import { useState, useEffect } from 'react'
import { newsService } from '../services/newsService'

export function useNews(filters = {}) {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadNews = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await newsService.getAllNews(filters)
        setNews(response.data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadNews()
  }, [JSON.stringify(filters)])

  return { news, loading, error }
}

export function useNewsBySlug(category, slug) {
  const [news, setNews] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const loadNews = async () => {
      if (!category || !slug) return

      try {
        setLoading(true)
        setError(null)
        const response = await newsService.getNewsBySlug(category, slug)
        setNews(response.data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadNews()
  }, [category, slug])

  return { news, loading, error }
}
