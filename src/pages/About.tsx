import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { SEO } from '@/components/common/SEO'
import { useLanguage } from '@/hooks/useLanguage'
import { useLocalizedData } from '@/hooks/useLocalizedData'

export function About() {
  const { t } = useLanguage()
  const { profile } = useLocalizedData()

  return (
    <>
      <SEO title={t('about.title')} description={profile.bio} />
      <Section className="py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl"
          >
            <h1 className="mb-8 text-center text-4xl font-bold">{t('about.title')}</h1>

            <div className="prose-doc">
              <p className="text-lg leading-relaxed">{profile.bio}</p>

              <h2>{t('about.background')}</h2>
              <p>{profile.summary}</p>

              <h2>{t('about.contactInfo')}</h2>
              <ul>
                <li><strong>{t('about.labels.email')}:</strong> {profile.email}</li>
                <li><strong>{t('about.labels.location')}:</strong> {profile.location}</li>
                {profile.social.github && <li><strong>GitHub:</strong> <a href={profile.social.github} target="_blank" rel="noopener noreferrer">{profile.social.github}</a></li>}
                {profile.social.linkedin && <li><strong>LinkedIn:</strong> <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer">{profile.social.linkedin}</a></li>}
              </ul>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
