import { Helmet } from 'react-helmet-async'

function SEOHead({
  title,
  description,
  keywords = '',
  image = '',
  url = '',
  type = 'article',
}) {
  const siteName = 'Portal San Luis Noticias'
  const siteUrl = 'https://portalsanluis.com'
  const fullTitle = title ? `${title} | ${siteName}` : siteName
  const fullUrl = url ? `${siteUrl}${url}` : siteUrl
  const fullImage = image || `${siteUrl}/og-image.jpg`

  return (
    <Helmet>
      {/* Meta básicas */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteName} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImage} />
    </Helmet>
  )
}

export default SEOHead
