import { Link } from 'react-router-dom'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-news-dark text-white mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Información */}
          <div>
            <h3 className="text-lg font-bold mb-4">Portal San Luis Noticias</h3>
            <p className="text-gray-400 text-sm">
              Tu fuente confiable de información política y actualidad.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/noticias" className="hover:text-white transition-colors">
                  Todas las Noticias
                </Link>
              </li>
              <li>
                <Link to="/categoria/politica-nacional" className="hover:text-white transition-colors">
                  Política Nacional
                </Link>
              </li>
              <li>
                <Link to="/categoria/politica-internacional" className="hover:text-white transition-colors">
                  Política Internacional
                </Link>
              </li>
            </ul>
          </div>

          {/* Categorías */}
          <div>
            <h4 className="font-semibold mb-4">Categorías</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/categoria/opinion" className="hover:text-white transition-colors">
                  Opinión
                </Link>
              </li>
              <li>
                <Link to="/categoria/editorial" className="hover:text-white transition-colors">
                  Editorial
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="font-semibold mb-4">Contacto</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>contacto@portalsanluis.com</li>
              <li>Tel: +54 11 1234-5678</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {currentYear} Portal San Luis Noticias. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
