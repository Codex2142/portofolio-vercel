import { motion } from 'framer-motion'
import { FileText, Download } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { SEO } from '@/components/common/SEO'
import { useLanguage } from '@/hooks/useLanguage'

export function Resume() {
  const { t, tArr } = useLanguage()
  const items = tArr('resume.items')

  return (
    <>
      <SEO title={t('resume.title')} description={t('resume.description')} />
      <Section className="py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <FileText className="mx-auto mb-6 h-16 w-16 text-accent" />
            <h1 className="mb-4 text-4xl font-bold">{t('resume.title')}</h1>
            <p className="mb-8 text-lg text-gray-600 dark:text-gray-400">
              {t('resume.description')}
            </p>

            <div className="space-y-4">
              <Button size="lg" asChild>
                <a href="/pdf">
                  <Download className="mr-2 h-5 w-5" />
                  {t('common.buttons.downloadResume')}
                </a>
              </Button>
            </div>

            <div className="mt-12 rounded-lg border border-border bg-gray-50 p-6 text-left dark:border-gray-800 dark:bg-gray-900">
              <h2 className="mb-4 text-xl font-semibold">{t('resume.contents')}</h2>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                {items.map((item) => (
                  <li key={item}>✓ {item}</li>
                ))}
              </ul>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
