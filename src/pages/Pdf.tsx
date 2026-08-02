import { useMemo, useState } from 'react'
import { pdf } from '@react-pdf/renderer'
import { motion } from 'framer-motion'
import { FileText, Download } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { SEO } from '@/components/common/SEO'
import { PortfolioPDF } from '@/pdf'
import { useLanguage } from '@/hooks/useLanguage'
import { useLocalizedData } from '@/hooks/useLocalizedData'

export function Pdf() {
  const [loading, setLoading] = useState(false)
  const { t, language, tArr } = useLanguage()
  const { profile, experiences, skills, projects } = useLocalizedData()
  const featuredProjects = projects.filter((p) => p.featured)

  const pdfDocument = useMemo(
    () => (
      <PortfolioPDF
        profile={profile}
        experiences={experiences}
        skills={skills}
        projects={featuredProjects}
        labels={{
          summary: t('pdf.sections.summary'),
          experience: t('pdf.sections.experience'),
          skills: t('pdf.sections.skills'),
          projects: t('pdf.sections.projects'),
          contact: t('pdf.sections.contact'),
          present: t('home.present'),
        }}
      />
    ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [language]
  )

  const handleDownload = async () => {
    setLoading(true)
    try {
      const blob = await pdf(pdfDocument).toBlob()
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${profile.name.replace(/\s+/g, '-')}-Resume-${language.toUpperCase()}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Failed to generate PDF:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <SEO title={t('pdf.title')} description={t('pdf.description')} />
      <Section className="py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl text-center"
          >
            <FileText className="mx-auto mb-6 h-16 w-16 text-accent" />
            <h1 className="mb-4 text-4xl font-bold">{t('pdf.title')}</h1>
            <p className="mb-8 text-lg text-gray-600 dark:text-gray-400">
              {t('pdf.description')}
            </p>

            <div className="mb-8">
              <Button size="lg" disabled={loading} onClick={handleDownload}>
                <Download className="mr-2 h-5 w-5" />
                {loading ? t('pdf.preparing') : t('pdf.download')}
              </Button>
            </div>

            <div className="rounded-lg border border-border bg-gray-50 p-6 text-left dark:border-gray-800 dark:bg-gray-900">
              <h2 className="mb-4 text-xl font-semibold">{t('resume.contents')}</h2>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                {tArr('resume.items').map((item) => (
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
