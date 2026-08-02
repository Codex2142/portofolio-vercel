import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { SEO } from '@/components/common/SEO'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { useLanguage } from '@/hooks/useLanguage'
import { useLocalizedData } from '@/hooks/useLocalizedData'
import type { ProjectStatus } from '@/types'

export function Projects() {
  const { t } = useLanguage()
  const { projects } = useLocalizedData()

  const statusLabel = (status: ProjectStatus) =>
    status === 'completed'
      ? t('common.status.completed')
      : status === 'in-progress'
        ? t('common.status.inProgress')
        : t('common.status.archived')

  return (
    <>
      <SEO title={t('projects.list.title')} description={t('projects.list.description')} />
      <Section className="py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="mb-4 text-center text-4xl font-bold">{t('projects.list.title')}</h1>
            <p className="mx-auto mb-12 max-w-2xl text-center text-gray-600 dark:text-gray-400">
              {t('projects.list.description')}
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card hover className="h-full">
                  <CardHeader>
                    <img
                      src={project.thumbnail || 'https://via.placeholder.com/400x250'}
                      alt={project.title}
                      className="mb-4 h-48 w-full rounded-md object-cover"
                    />
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-xl">{project.title}</CardTitle>
                      <Badge variant={project.status === 'completed' ? 'success' : 'warning'}>
                        {statusLabel(project.status)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="mb-4 text-gray-600 dark:text-gray-400">{project.shortDescription}</p>
                    <div className="mb-4 flex flex-wrap gap-2">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <Badge key={tech.name} variant="primary">
                          {tech.name}
                        </Badge>
                      ))}
                      {project.technologies.length > 4 && (
                        <Badge variant="default">+{project.technologies.length - 4}</Badge>
                      )}
                    </div>
                  </CardContent>
                  <div className="border-t border-border p-4 dark:border-gray-800">
                    <Button asChild className="w-full">
                      <Link to={`/project/${project.slug}`}>{t('common.buttons.viewCaseStudy')}</Link>
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  )
}
