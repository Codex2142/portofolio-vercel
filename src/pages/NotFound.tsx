import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, ArrowLeft } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { SEO } from '@/components/common/SEO'
import { useLanguage } from '@/hooks/useLanguage'

export function NotFound() {
  const { t } = useLanguage()
  return (
    <>
      <SEO title={t('common.notFound.title')} />
      <Section className="flex min-h-[70vh] items-center py-20">
        <Container className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="mb-4 text-9xl font-bold text-gray-200 dark:text-gray-800">404</h1>
            <h2 className="mb-4 text-3xl font-bold">{t('common.notFound.title')}</h2>
            <p className="mx-auto mb-8 max-w-md text-gray-600 dark:text-gray-400">
              {t('common.notFound.desc')}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild>
                <Link to="/">
                  <Home className="mr-2 h-4 w-4" />
                  {t('common.buttons.goHome')}
                </Link>
              </Button>
              <Button variant="outline" onClick={() => window.history.back()}>
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t('common.buttons.goBack')}
              </Button>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
