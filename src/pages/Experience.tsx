import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { SEO } from '@/components/common/SEO'
import { useLanguage } from '@/hooks/useLanguage'
import { useLocalizedData } from '@/hooks/useLocalizedData'

export function Experience() {
  const { t } = useLanguage()
  const { experiences } = useLocalizedData()
  return (
    <>
      <SEO title={t('experience.title')} />
      <Section className="py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="mb-8 text-center text-4xl font-bold">{t('experience.title')}</h1>

            <div className="space-y-8">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card>
                    <CardHeader>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <CardTitle className="text-xl">{exp.position}</CardTitle>
                          <p className="text-accent">{exp.company}</p>
                        </div>
                        <Badge variant="primary">
                          {exp.startDate} - {exp.current ? t('home.present') : exp.endDate}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{exp.location}</p>
                    </CardHeader>
                    <CardContent>
                      <p className="mb-4 text-gray-700 dark:text-gray-300">{exp.description}</p>

                      {exp.achievements.length > 0 && (
                        <div className="mb-4">
                          <h4 className="mb-2 font-semibold">{t('experience.achievements')}</h4>
                          <ul className="list-disc space-y-1 pl-5 text-gray-700 dark:text-gray-300">
                            {exp.achievements.map((achievement, i) => (
                              <li key={i}>{achievement}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {exp.technologies.length > 0 && (
                        <div>
                          <h4 className="mb-2 font-semibold">{t('experience.technologies')}</h4>
                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.map((tech) => (
                              <Badge key={tech} variant="default">{tech}</Badge>
                            ))}
                          </div>
                        </div>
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
