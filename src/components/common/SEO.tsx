import { Helmet } from 'react-helmet-async'
import { useLanguage } from '@/hooks/useLanguage'
import { useLocalizedData } from '@/hooks/useLocalizedData'

interface SEOProps {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: 'website' | 'article'
}

export function SEO({
  title,
  description,
  image = '/favicon.svg',
  url,
  type = 'website',
}: SEOProps) {
  const { t, language } = useLanguage()
  const { profile } = useLocalizedData()
  const siteTitle = title ? `${title} | ${profile.name}` : t('common.meta.title')
  const siteDescription = description ?? t('common.meta.description')
  const siteUrl = url || (typeof window !== 'undefined' ? window.location.href : '')

  return (
    <Helmet>
      <html lang={language} />
      <title>{siteTitle}</title>
      <meta name="description" content={siteDescription} />
      <meta name="author" content={profile.name} />

      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={siteDescription} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={siteUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={profile.name} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={siteDescription} />
      <meta name="twitter:image" content={image} />

      <link rel="canonical" href={siteUrl} />
    </Helmet>
  )
}
