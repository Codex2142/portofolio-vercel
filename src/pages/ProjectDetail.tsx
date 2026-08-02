import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Github, ExternalLink, Cpu, LayoutGrid, GitBranch, Server, Database, ShieldCheck, Zap } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { SEO } from '@/components/common/SEO'
import { ImageGallery } from '@/components/common/ImageGallery'
import { CodeBlock } from '@/components/common/CodeBlock'
import { ProjectSidebar, type SidebarSection } from '@/components/project/ProjectSidebar'
import { useLanguage } from '@/hooks/useLanguage'
import { useProject } from '@/hooks/useLocalizedData'
import type { FeatureStatus, Project } from '@/types'

function getSections(project: Project, t: (key: string) => string): SidebarSection[] {
  const c = project.content
  const sections: SidebarSection[] = [
    { id: 'overview', label: t('projects.detail.sections.overview') },
    { id: 'problem', label: t('projects.detail.sections.problem') },
  ]
  if (c.objectives.length > 0) sections.push({ id: 'objectives', label: t('projects.detail.sections.objectives') })
  if (c.architecture) sections.push({ id: 'architecture', label: t('projects.detail.sections.architecture') })
  if (c.features.length > 0) sections.push({ id: 'features', label: t('projects.detail.sections.features') })
  if (c.database) sections.push({ id: 'database', label: t('projects.detail.sections.database') })
  if (c.api) sections.push({ id: 'api', label: t('projects.detail.sections.api') })
  if (c.performance) sections.push({ id: 'performance', label: t('projects.detail.sections.performance') })
  if (c.challenges.length > 0) sections.push({ id: 'challenges', label: t('projects.detail.sections.challenges') })
  if (c.lessonsLearned.length > 0) sections.push({ id: 'lessons', label: t('projects.detail.sections.lessons') })
  if (c.iotDetails) sections.push({ id: 'iot', label: t('projects.detail.sections.iot') })
  if (c.futureImprovements.length > 0) sections.push({ id: 'future', label: t('projects.detail.sections.future') })
  if (project.codeSnippet) sections.push({ id: 'code', label: t('projects.detail.sections.code') })
  if (project.images && project.images.length > 0) sections.push({ id: 'gallery', label: t('projects.detail.sections.gallery') })
  return sections
}

const featureStatusLabel = (status: FeatureStatus, t: (key: string) => string) =>
  status === 'implemented'
    ? t('common.status.implemented')
    : status === 'planned'
      ? t('common.status.planned')
      : t('common.status.inProgress')

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const { t } = useLanguage()
  const project = slug ? useProject(slug) : undefined

  if (!project) {
    return (
      <>
        <SEO title={t('projects.detail.notFound')} />
        <Section className="py-20">
          <Container className="text-center">
            <h1 className="mb-4 text-4xl font-bold">{t('projects.detail.notFound')}</h1>
            <p className="mb-8 text-gray-600 dark:text-gray-400">
              {t('projects.detail.notFoundDesc')}
            </p>
            <Button asChild>
              <Link to="/projects">
                <ArrowLeft className="mr-2 h-4 w-4" />
                {t('projects.detail.backToProjects')}
              </Link>
            </Button>
          </Container>
        </Section>
      </>
    )
  }

  const { content } = project
  const sections = getSections(project, t)
  const galleryImages = project.images
    ? project.images.map((src) => ({
        src,
        caption: `${project.title} — ${src.split('/').pop()?.replace(/\.(png|jpe?g|svg)$/i, '').replace(/-/g, ' ')}`,
      }))
    : []

  return (
    <>
      <SEO title={project.title} description={project.shortDescription} type="article" />
      <Section className="py-16">
        <Container>
          <Button variant="ghost" asChild className="mb-6">
            <Link to="/projects">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t('projects.detail.backToProjects')}
            </Link>
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="mb-2 text-4xl font-bold">{project.title}</h1>
                <p className="text-xl text-gray-600 dark:text-gray-400">{project.shortDescription}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.links.github && (
                  <Button variant="outline" asChild>
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      GitHub
                    </a>
                  </Button>
                )}
                {project.links.demo && (
                  <Button variant="outline" asChild>
                    <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      {t('common.buttons.liveDemo')}
                    </a>
                  </Button>
                )}
              </div>
            </div>

            <div className="mb-8 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech.name} variant="primary">
                  {tech.name}
                </Badge>
              ))}
            </div>

            {project.thumbnail && (
              <img
                src={project.thumbnail}
                alt={project.title}
                className="mb-12 aspect-[16/8] w-full rounded-lg object-cover"
              />
            )}

            <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
              <aside className="hidden lg:block">
                <div className="sticky top-24">
                  <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {t('projects.detail.onThisPage')}
                  </p>
                  <ProjectSidebar sections={sections} />
                </div>
              </aside>

              <article className="prose-doc min-w-0">
                <section id="overview" className="mb-12 scroll-mt-24">
                  <h2 className="flex items-center gap-2">
                    <LayoutGrid className="h-5 w-5 text-accent" />
                    {t('projects.detail.sections.overview')}
                  </h2>
                  <p>{content.overview}</p>
                </section>

                <section id="problem" className="mb-12 scroll-mt-24">
                  <h2>{t('projects.detail.sections.problem')}</h2>
                  <p>{content.problem}</p>
                </section>

                {content.objectives.length > 0 && (
                  <section id="objectives" className="mb-12 scroll-mt-24">
                    <h2>{t('projects.detail.sections.objectives')}</h2>
                    <ul>
                      {content.objectives.map((obj, i) => (
                        <li key={i}>{obj}</li>
                      ))}
                    </ul>
                  </section>
                )}

                {content.architecture && (
                  <section id="architecture" className="mb-12 scroll-mt-24">
                    <h2 className="flex items-center gap-2">
                      <Server className="h-5 w-5 text-accent" />
                      {t('projects.detail.sections.architecture')}
                    </h2>
                    <p>{content.architecture.description}</p>
                    {content.architecture.diagram && (
                      <img
                        src={content.architecture.diagram}
                        alt={`${project.title} architecture`}
                        className="my-4 rounded-lg border border-border dark:border-gray-800"
                        loading="lazy"
                      />
                    )}
                    <div className="my-4 space-y-3">
                      {content.architecture.components.map((component) => (
                        <div key={component.name} className="rounded-lg border border-border p-4 dark:border-gray-800">
                          <h3 className="mb-1 text-base font-semibold">{component.name}</h3>
                          <p className="mb-2 text-sm text-gray-600 dark:text-gray-400">{component.description}</p>
                          <div className="flex flex-wrap gap-2">
                            {component.technologies.map((tech) => (
                              <Badge key={tech} variant="default">{tech}</Badge>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {content.features.length > 0 && (
                  <section id="features" className="mb-12 scroll-mt-24">
                    <h2>{t('projects.detail.sections.features')}</h2>
                    <div className="grid gap-4 md:grid-cols-2">
                      {content.features.map((feature) => (
                        <div key={feature.title} className="rounded-lg border border-border p-4 dark:border-gray-800">
                          <div className="mb-2 flex items-center justify-between gap-2">
                            <h3 className="font-semibold">{feature.title}</h3>
                            <Badge variant={feature.status === 'implemented' ? 'success' : 'warning'}>
                              {featureStatusLabel(feature.status, t)}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {content.database && (
                  <section id="database" className="mb-12 scroll-mt-24">
                    <h2 className="flex items-center gap-2">
                      <Database className="h-5 w-5 text-accent" />
                      {t('projects.detail.sections.database')}
                    </h2>
                    <p>
                      <strong>{t('projects.detail.type')}:</strong> {content.database.type}
                    </p>
                    {content.database.schema && <p>{content.database.schema}</p>}
                    {content.database.tables && content.database.tables.length > 0 && (
                      <div className="my-4 space-y-4">
                        {content.database.tables.map((table) => (
                          <div key={table.name} className="overflow-hidden rounded-lg border border-border dark:border-gray-800">
                            <div className="border-b border-border bg-gray-50 px-4 py-2 font-mono text-sm font-semibold dark:border-gray-800 dark:bg-gray-900">
                              {table.name}
                              <span className="ml-2 font-body text-xs font-normal text-gray-500">{table.description}</span>
                            </div>
                            <table className="w-full text-sm">
                              <thead>
                                <tr className="border-b border-border text-left dark:border-gray-800">
                                  <th className="px-4 py-2 font-medium text-gray-500">{t('projects.detail.table.column')}</th>
                                  <th className="px-4 py-2 font-medium text-gray-500">{t('projects.detail.table.type')}</th>
                                  <th className="px-4 py-2 font-medium text-gray-500">{t('projects.detail.table.constraints')}</th>
                                </tr>
                              </thead>
                              <tbody>
                                {table.columns.map((col) => (
                                  <tr key={col.name} className="border-b border-border last:border-0 dark:border-gray-800">
                                    <td className="px-4 py-2 font-mono">{col.name}</td>
                                    <td className="px-4 py-2 font-mono">{col.type}</td>
                                    <td className="px-4 py-2 text-gray-600 dark:text-gray-400">{col.constraints}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        ))}
                      </div>
                    )}
                  </section>
                )}

                {content.api && (
                  <section id="api" className="mb-12 scroll-mt-24">
                    <h2 className="flex items-center gap-2">
                      <GitBranch className="h-5 w-5 text-accent" />
                      {t('projects.detail.sections.api')}
                    </h2>
                    <p>
                      <strong>{t('projects.detail.type')}:</strong> {content.api.type}
                    </p>
                    {content.api.endpoints && content.api.endpoints.length > 0 && (
                      <div className="my-4 overflow-hidden rounded-lg border border-border dark:border-gray-800">
                        {content.api.endpoints.map((ep) => (
                          <div key={`${ep.method}-${ep.path}`} className="flex items-center gap-3 border-b border-border px-4 py-2.5 last:border-0 dark:border-gray-800">
                            <span
                              className={`w-16 shrink-0 rounded px-2 py-0.5 text-center font-mono text-xs font-bold ${
                                ep.method === 'GET'
                                  ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400'
                                  : ep.method === 'POST'
                                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400'
                                    : ep.method === 'PUT'
                                      ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-400'
                                      : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400'
                              }`}
                            >
                              {ep.method}
                            </span>
                            <code className="font-mono text-sm">{ep.path}</code>
                            <span className="ml-auto hidden text-sm text-gray-500 sm:block">{ep.description}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    {content.api.documentation && (
                      <p>
                        {t('projects.detail.docs')}: <a href={content.api.documentation} target="_blank" rel="noopener noreferrer">{content.api.documentation}</a>
                      </p>
                    )}
                  </section>
                )}

                {content.performance && (
                  <section id="performance" className="mb-12 scroll-mt-24">
                    <h2 className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-accent" />
                      {t('projects.detail.sections.performance')}
                    </h2>
                    <div className="grid gap-4 md:grid-cols-3">
                      {content.performance.responseTime && (
                        <div className="rounded-lg border border-border p-4 text-center dark:border-gray-800">
                          <div className="text-2xl font-bold text-accent">{content.performance.responseTime}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{t('projects.detail.performance.responseTime')}</div>
                        </div>
                      )}
                      {content.performance.throughput && (
                        <div className="rounded-lg border border-border p-4 text-center dark:border-gray-800">
                          <div className="text-2xl font-bold text-accent">{content.performance.throughput}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{t('projects.detail.performance.throughput')}</div>
                        </div>
                      )}
                      {content.performance.uptime && (
                        <div className="rounded-lg border border-border p-4 text-center dark:border-gray-800">
                          <div className="text-2xl font-bold text-accent">{content.performance.uptime}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">{t('projects.detail.performance.uptime')}</div>
                        </div>
                      )}
                    </div>
                  </section>
                )}

                {content.challenges.length > 0 && (
                  <section id="challenges" className="mb-12 scroll-mt-24">
                    <h2>{t('projects.detail.sections.challenges')}</h2>
                    {content.challenges.map((challenge) => (
                      <div key={challenge.title} className="mb-6 rounded-lg border border-border p-4 dark:border-gray-800">
                        <h3 className="mb-2 font-semibold">{challenge.title}</h3>
                        <p className="mb-2 text-gray-600 dark:text-gray-400">
                          <strong className="text-primary dark:text-gray-100">{t('projects.detail.challenge')}:</strong> {challenge.description}
                        </p>
                        <p className="text-green-600 dark:text-green-400">
                          <strong>{t('projects.detail.solution')}:</strong> {challenge.solution}
                        </p>
                      </div>
                    ))}
                  </section>
                )}

                {content.lessonsLearned.length > 0 && (
                  <section id="lessons" className="mb-12 scroll-mt-24">
                    <h2>{t('projects.detail.sections.lessons')}</h2>
                    <ul>
                      {content.lessonsLearned.map((lesson, i) => (
                        <li key={i}>{lesson}</li>
                      ))}
                    </ul>
                  </section>
                )}

                {content.iotDetails && (
                  <section id="iot" className="mb-12 scroll-mt-24">
                    <h2 className="flex items-center gap-2">
                      <Cpu className="h-5 w-5 text-accent" />
                      {t('projects.detail.sections.iot')}
                    </h2>

                    {content.iotDetails.hardware.length > 0 && (
                      <>
                        <h3>{t('projects.detail.iot.hardware')}</h3>
                        <div className="my-3 overflow-hidden rounded-lg border border-border dark:border-gray-800">
                          {content.iotDetails.hardware.map((hw) => (
                            <div key={hw.name} className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5 last:border-0 dark:border-gray-800">
                              <div>
                                <p className="font-medium">{hw.name}</p>
                                <p className="text-sm text-gray-500">{hw.description}</p>
                              </div>
                              <Badge variant="default">×{hw.quantity}</Badge>
                            </div>
                          ))}
                        </div>
                      </>
                    )}

                    {content.iotDetails.sensors.length > 0 && (
                      <>
                        <h3>{t('projects.detail.iot.sensors')}</h3>
                        <div className="my-3 space-y-2">
                          {content.iotDetails.sensors.map((sensor) => (
                            <div key={sensor.name} className="rounded-lg border border-border px-4 py-3 dark:border-gray-800">
                              <div className="flex items-center justify-between">
                                <p className="font-medium">{sensor.name}</p>
                                <Badge variant="primary">{sensor.type}</Badge>
                              </div>
                              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{sensor.purpose}</p>
                            </div>
                          ))}
                        </div>
                      </>
                    )}

                    {content.iotDetails.pinMapping && content.iotDetails.pinMapping.length > 0 && (
                      <>
                        <h3>{t('projects.detail.iot.pinMapping')}</h3>
                        <div className="my-3 overflow-hidden rounded-lg border border-border dark:border-gray-800">
                          <table className="w-full text-sm">
                            <thead>
                              <tr className="border-b border-border text-left dark:border-gray-800">
                                <th className="px-4 py-2 font-medium text-gray-500">{t('projects.detail.table.column')}</th>
                                <th className="px-4 py-2 font-medium text-gray-500">{t('projects.detail.table.type')}</th>
                                <th className="px-4 py-2 font-medium text-gray-500">{t('projects.detail.table.constraints')}</th>
                              </tr>
                            </thead>
                            <tbody>
                              {content.iotDetails.pinMapping.map((pin) => (
                                <tr key={pin.component} className="border-b border-border last:border-0 dark:border-gray-800">
                                  <td className="px-4 py-2 font-medium">{pin.component}</td>
                                  <td className="px-4 py-2 font-mono">{pin.pin}</td>
                                  <td className="px-4 py-2 text-gray-600 dark:text-gray-400">{pin.connection}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </>
                    )}

                    {content.iotDetails.powerSupply && (
                      <p>
                        <strong>{t('projects.detail.iot.powerSupply')}:</strong> {content.iotDetails.powerSupply}
                      </p>
                    )}
                    {content.iotDetails.cloudIntegration && (
                      <p>
                        <strong>{t('projects.detail.iot.cloudIntegration')}:</strong> {content.iotDetails.cloudIntegration}
                      </p>
                    )}
                  </section>
                )}

                {project.codeSnippet && (
                  <section id="code" className="mb-12 scroll-mt-24">
                    <h2 className="flex items-center gap-2">
                      <ShieldCheck className="h-5 w-5 text-accent" />
                      {t('projects.detail.sections.code')}
                    </h2>
                    <CodeBlock
                      code={project.codeSnippet.code}
                      language={project.codeSnippet.language}
                      caption={project.codeSnippet.caption}
                    />
                  </section>
                )}

                {content.futureImprovements.length > 0 && (
                  <section id="future" className="mb-12 scroll-mt-24">
                    <h2>{t('projects.detail.sections.future')}</h2>
                    <ul>
                      {content.futureImprovements.map((improvement, i) => (
                        <li key={i}>{improvement}</li>
                      ))}
                    </ul>
                  </section>
                )}

                {galleryImages.length > 0 && (
                  <section id="gallery" className="scroll-mt-24">
                    <h2>{t('projects.detail.sections.gallery')}</h2>
                    <ImageGallery images={galleryImages} altPrefix={project.title} />
                  </section>
                )}
              </article>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
