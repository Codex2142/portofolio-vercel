import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { SEO } from '@/components/common/SEO'
import { ExternalLinkModal } from '@/components/ui/ExternalLinkModal'
import { formatDisplayUrl } from '@/lib/urls'
import { Github, Linkedin, FileText } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { useLanguage } from '@/hooks/useLanguage'
import { useLocalizedData } from '@/hooks/useLocalizedData'
import type { ProjectStatus } from '@/types'

export function Home() {
  const { t } = useLanguage()
  const { profile, experiences, skills, publications, projects } = useLocalizedData()
  const featuredProjects = projects.filter((p) => p.featured)
  const levelKey = (level: string) => `common.skillLevel.${level}`

  const statusLabel = (status: ProjectStatus) =>
    status === 'completed'
      ? t('common.status.completed')
      : status === 'in-progress'
        ? t('common.status.inProgress')
        : t('common.status.archived')

  return (
    <>
      <SEO />
      {/* Hero Section */}
      <Section className="py-20 md:py-32">
        <Container className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 text-4xl font-bold tracking-tight md:text-6xl"
          >
            {profile.name}
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-8 text-xl text-secondary  md:text-2xl"
          >
            {profile.title.join(' • ')}
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="max-w-3xl mx-auto mb-10 text-lg leading-relaxed text-justify text-secondary "
          >
            {profile.bio}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Button size="lg" asChild>
              <Link to="/projects">{t('common.buttons.viewProjects')}</Link>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <Link to="/pdf">
                <FileText className="w-5 h-5 mr-2" />
                {t('common.buttons.downloadPortfolio')}
              </Link>
            </Button>
            {profile.social.github && (
              <Button variant="ghost" size="lg" asChild>
                <ExternalLinkModal href={profile.social.github} label="GitHub" displayUrl={formatDisplayUrl(profile.social.github)}>
                  <Github className="mr-2 h-5 w-5" />
                  GitHub
                </ExternalLinkModal>
              </Button>
            )}
            {profile.social.linkedin && (
              <Button variant="ghost" size="lg" asChild>
                <ExternalLinkModal href={profile.social.linkedin} label="LinkedIn" displayUrl={formatDisplayUrl(profile.social.linkedin)}>
                  <Linkedin className="mr-2 h-5 w-5" />
                  LinkedIn
                </ExternalLinkModal>
              </Button>
            )}
          </motion.div>
        </Container>
      </Section>

      {/* Featured Projects Section */}
      {featuredProjects.length > 0 && (
        <Section id="projects" className="bg-muted/5 ">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="mb-12 text-3xl font-bold text-center md:text-4xl">{t('home.featuredProjects')}</h2>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {featuredProjects.map((project) => (
                  <Card key={project.slug} hover className="flex flex-col h-full">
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
                        {project.technologies.map((tech) => (
                          <Badge key={tech.name} variant="primary">
                            {tech.name}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button asChild className="w-full mt-4">
                        <Link to={`/project/${project.slug}`}>{t('common.buttons.readCaseStudy')}</Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </motion.div>
          </Container>
        </Section>
      )}

      {/* Experience Section */}
      {experiences.length > 0 && (
        <Section id="experience">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="mb-12 text-3xl font-bold text-center md:text-4xl">{t('home.experience')}</h2>
              <div className="space-y-8">
                {experiences.map((exp) => (
                  <Card key={exp.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle>{exp.position} at {exp.company}</CardTitle>
                        <span className="text-sm text-muted ">
                          {exp.startDate} - {exp.current ? t('home.present') : exp.endDate}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="mb-4 text-secondary ">{exp.description}</p>
                      {exp.achievements.length > 0 && (
                        <ul className="pl-5 mb-4 space-y-2 text-secondary list-disc ">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i}>{achievement}</li>
                          ))}
                        </ul>
                      )}
                      {exp.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <Badge key={tech} variant="default">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </Container>
        </Section>
      )}

      {/* Publications Section */}
      {publications.length > 0 && (
        <Section id="publications" className="bg-muted/5 ">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="mb-12 text-3xl font-bold text-center md:text-4xl">{t('home.publications')}</h2>
              <div className="space-y-8">
                {publications.map((pub) => (
                  <Card key={pub.id} hover>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle>{pub.title}</CardTitle>
                        <span className="text-sm text-muted ">{pub.date}</span>
                      </div>
                      <p className="text-accent">{pub.platform}</p>
                    </CardHeader>
                    <CardContent>
                      <p className="mb-4 text-secondary ">{pub.description}</p>
                      {pub.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-4">
                          {pub.tags.map((tag) => (
                            <Badge key={tag} variant="default">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                      {pub.url && (
                        <Button variant="outline" asChild>
                          <a href={pub.url} target="_blank" rel="noopener noreferrer">
                            {t('common.buttons.readMore')}
                          </a>
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </Container>
        </Section>
      )}

      {/* Skills Section */}
      {skills.length > 0 && (
        <Section id="skills">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="mb-12 text-3xl font-bold text-center md:text-4xl">{t('home.skills')}</h2>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {skills.map((skillCategory) => (
                  <Card key={skillCategory.category}>
                    <CardHeader>
                      <CardTitle>{skillCategory.category}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {skillCategory.items.map((item) => (
                          <li key={item.name} className="flex items-center justify-between">
                            <span className="font-medium">{item.name}</span>
                            <Badge variant="default">{t(levelKey(item.level))}</Badge>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </Container>
        </Section>
      )}
    </>
  )
}
