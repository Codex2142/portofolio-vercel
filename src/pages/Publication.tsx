import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ExternalLinkModal } from '@/components/ui/ExternalLinkModal'
import { formatDisplayUrl } from '@/lib/urls'
import { SEO } from '@/components/common/SEO'
import { useLanguage } from '@/hooks/useLanguage'
import { useLocalizedData } from '@/hooks/useLocalizedData'

export function Publication() {
  const { t } = useLanguage()
  const { publications } = useLocalizedData()
  return (
    <>
      <SEO title={t('publication.title')} />
      <Section className="py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="mb-8 text-4xl font-bold text-center">{t('publication.title')}</h1>

            <div className="space-y-6">
              {publications.map((pub, index) => (
                <motion.div
                  key={pub.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card hover>
                    <CardHeader>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <CardTitle className="text-xl">{pub.title}</CardTitle>
                        <Badge variant="primary">{pub.date}</Badge>
                      </div>
                      <p className="text-accent">{pub.platform}</p>
                    </CardHeader>
                    <CardContent>
                      <p className="mb-4 text-justify text-secondary ">{pub.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {pub.tags.map((tag) => (
                          <Badge key={tag} variant="default">{tag}</Badge>
                        ))}
                      </div>
                      {pub.url && (
                        <Button variant="outline" asChild>
                          <ExternalLinkModal
                            href={pub.url}
                            label={pub.title}
                            displayUrl={formatDisplayUrl(pub.url)}
                          >
                            {t('publication.readArticle')}
                          </ExternalLinkModal>
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
