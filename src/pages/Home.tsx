import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { SEO } from '@/components/common/SEO'
import { Github, Linkedin, FileText } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { useLanguage } from '@/hooks/useLanguage'
import { useLocalizedData } from '@/hooks/useLocalizedData'

export function Home() {
  const { t } = useLanguage()
  const { profile, experiences, skills, publications, projects } = useLocalizedData()
  const featuredProjects = projects.filter((p) => p.featured)
  const levelKey = (level: string) => `common.skillLevel.${level}`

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
            className="mb-8 text-xl text-gray-600 dark:text-gray-400 md:text-2xl"
          >
            {profile.title.join(' • ')}
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mx-auto mb-10 max-w-3xl text-lg leading-relaxed text-gray-700 dark:text-gray-300"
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
                <FileText className="mr-2 h-5 w-5" />
                {t('common.buttons.downloadPortfolio')}
              </Link>
            </Button>
            {profile.social.github && (
              <Button variant="ghost" size="lg" asChild>
                <a href={profile.social.github} target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-5 w-5" />
                  GitHub
                </a>
              </Button>
            )}
            {profile.social.linkedin && (
              <Button variant="ghost" size="lg" asChild>
                <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="mr-2 h-5 w-5" />
                  LinkedIn
                </a>
              </Button>
            )}
          </motion.div>
        </Container>
      </Section>

      {/* Featured Projects Section */}
      {featuredProjects.length > 0 && (
        <Section id="projects" className="bg-gray-50 dark:bg-gray-900">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">{t('home.featuredProjects')}</h2>
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {featuredProjects.map((project) => (
                  <Card key={project.slug} hover>
                    <CardHeader>
                      <img
                        src={project.thumbnail || 'https://via.placeholder.com/400x250'}
                        alt={project.title}
                        className="mb-4 h-48 w-full rounded-md object-cover"
                      />
                      <CardTitle>{project.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="mb-4 text-gray-600 dark:text-gray-400">{project.shortDescription}</p>
                      <div className="mb-4 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <Badge key={tech.name} variant="primary">
                            {tech.name}
                          </Badge>
                        ))}
                      </div>
                      <Button asChild>
                        <Link to={`/project/${project.slug}`}>{t('common.buttons.readCaseStudy')}</Link>
                      </Button>
                    </CardContent>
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
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">{t('home.experience')}</h2>
              <div className="space-y-8">
                {experiences.map((exp) => (
                  <Card key={exp.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle>{exp.position} at {exp.company}</CardTitle>
                        <span className="text-sm text-gray-500 dark:text-gray-400">
                          {exp.startDate} - {exp.current ? t('home.present') : exp.endDate}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="mb-4 text-gray-700 dark:text-gray-300">{exp.description}</p>
                      {exp.achievements.length > 0 && (
                        <ul className="mb-4 list-disc space-y-2 pl-5 text-gray-700 dark:text-gray-300">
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
        <Section id="publications" className="bg-gray-50 dark:bg-gray-900">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">{t('home.publications')}</h2>
              <div className="space-y-8">
                {publications.map((pub) => (
                  <Card key={pub.id} hover>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle>{pub.title}</CardTitle>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{pub.date}</span>
                      </div>
                      <p className="text-accent">{pub.platform}</p>
                    </CardHeader>
                    <CardContent>
                      <p className="mb-4 text-gray-700 dark:text-gray-300">{pub.description}</p>
                      {pub.tags.length > 0 && (
                        <div className="mb-4 flex flex-wrap gap-2">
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
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">{t('home.skills')}</h2>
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
