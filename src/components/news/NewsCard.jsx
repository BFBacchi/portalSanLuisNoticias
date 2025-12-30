import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import es from 'date-fns/locale/es'

function NewsCard({ news, featured = false }) {
  const formattedDate = format(new Date(news.publishedAt), "d 'de' MMMM, yyyy", { locale: es })

  return (
    <article className={`news-card ${featured ? 'md:col-span-2' : ''}`}>
      <Link to={`/noticias/${news.category}/${news.slug}`}>
        <div className={featured ? 'md:flex' : ''}>
          <div className={featured ? 'md:w-1/2' : ''}>
            <img
              src={news.imageUrl}
              alt={news.title}
              className={`news-card-image ${featured ? 'md:h-full' : ''}`}
            />
          </div>
          <div className={`p-6 ${featured ? 'md:w-1/2 md:flex md:flex-col md:justify-center' : ''}`}>
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-xs font-semibold text-primary-600 uppercase">
                {news.categoryName}
              </span>
              <span className="text-xs text-news-gray">•</span>
              <time className="text-xs text-news-gray" dateTime={news.publishedAt}>
                {formattedDate}
              </time>
            </div>
            <h2 className={`font-headline font-bold mb-3 ${featured ? 'text-2xl md:text-3xl' : 'text-xl'} text-news-dark hover:text-primary-700 transition-colors`}>
              {news.title}
            </h2>
            <p className="text-news-gray mb-4 line-clamp-3">
              {news.excerpt}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-news-gray">
                Por {news.author}
              </span>
              <span className="text-sm text-primary-600 font-medium hover:text-primary-700">
                Leer más →
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  )
}

export default NewsCard
