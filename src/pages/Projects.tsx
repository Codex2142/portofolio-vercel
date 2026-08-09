import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { SEO } from '@/components/common/SEO'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card'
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
            <h1 className="mb-4 text-4xl font-bold text-center">{t('projects.list.title')}</h1>
            <p className="max-w-2xl mx-auto mb-12 text-center text-secondary ">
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
                className="h-full"
              >
                <Card hover className="flex flex-col h-full">
                  <CardHeader>
                    <img
                      src={project.thumbnail || 'https://via.placeholder.com/400x250'}
                      alt={project.title}
                      className="object-cover w-full h-48 mb-4 rounded-md"
                    />
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-xl">{project.title}</CardTitle>
                      <Badge variant={project.status === 'completed' ? 'success' : 'warning'}>
                        {statusLabel(project.status)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="mb-4 text-justify text-secondary ">{project.shortDescription}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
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
                  <CardFooter className="p-4 border-t border-border  mt-4">
                    <Button asChild className="w-full">
                      <Link to={`/project/${project.slug}`}>{t('common.buttons.viewCaseStudy')}</Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  )
}
