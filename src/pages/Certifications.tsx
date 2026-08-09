import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ExternalLinkModal } from '@/components/ui/ExternalLinkModal'
import { formatDisplayUrl } from '@/lib/urls'
import { SEO } from '@/components/common/SEO'
import { certificates } from '@/data/certificates'
import { useLanguage } from '@/hooks/useLanguage'

export function Certifications() {
  const { t } = useLanguage()
  return (
    <>
      <SEO title={t('certification.title')} />
      <Section className="py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="mb-8 text-center text-4xl font-bold">{t('certification.title')}</h1>
          
          <div className="grid gap-6 md:grid-cols-2">
            {certificates.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card hover>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg">{cert.name}</CardTitle>
                      <Badge variant="success">{cert.date}</Badge>
                    </div>
                    <p className="text-accent">{cert.issuer}</p>
                  </CardHeader>
                  <CardContent>
                    {cert.credentialId && (
                      <p className="mb-2 text-sm text-secondary ">
                        <strong>{t('certification.credentialId')}:</strong> {cert.credentialId}
                      </p>
                    )}
                    <div className="mb-4 flex flex-wrap gap-2">
                      {cert.skills.map((skill) => (
                        <Badge key={skill} variant="default">{skill}</Badge>
                      ))}
                    </div>
                    {cert.credentialUrl && (
                      <Button variant="outline" asChild>
                        <ExternalLinkModal
                          href={cert.credentialUrl}
                          label={cert.name}
                          displayUrl={formatDisplayUrl(cert.credentialUrl)}
                        >
                          {t('certification.verify')}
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
