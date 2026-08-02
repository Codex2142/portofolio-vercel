import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, MapPin } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { SEO } from '@/components/common/SEO'
import { useLanguage } from '@/hooks/useLanguage'
import { useLocalizedData } from '@/hooks/useLocalizedData'

export function Contact() {
  const { t } = useLanguage()
  const { profile } = useLocalizedData()
  return (
    <>
      <SEO title={t('contact.title')} description={t('contact.description')} />
      <Section className="py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <h1 className="mb-8 text-4xl font-bold">{t('contact.title')}</h1>
            <p className="mb-8 text-lg text-gray-600 dark:text-gray-400">
              {t('contact.description')}
            </p>

            <div className="mb-8 space-y-4">
              <div className="flex items-center justify-center gap-2 text-gray-700 dark:text-gray-300">
                <Mail className="h-5 w-5" />
                <a href={`mailto:${profile.email}`} className="hover:text-accent">{profile.email}</a>
              </div>
              <div className="flex items-center justify-center gap-2 text-gray-700 dark:text-gray-300">
                <MapPin className="h-5 w-5" />
                <span>{profile.location}</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {profile.social.github && (
                <Button variant="outline" asChild>
                  <a href={profile.social.github} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-5 w-5" />
                    GitHub
                  </a>
                </Button>
              )}
              {profile.social.linkedin && (
                <Button variant="outline" asChild>
                  <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer">
                    <Linkedin className="mr-2 h-5 w-5" />
                    LinkedIn
                  </a>
                </Button>
              )}
              <Button asChild>
                <a href={`mailto:${profile.email}`}>
                  <Mail className="mr-2 h-5 w-5" />
                  {t('common.buttons.sendEmail')}
                </a>
              </Button>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
