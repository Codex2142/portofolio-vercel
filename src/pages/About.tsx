import { useState } from 'react'
import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { SEO } from '@/components/common/SEO'
import { Lightbox, type LightboxImage } from '@/components/common/Lightbox'
import { ExternalLinkModal } from '@/components/ui/ExternalLinkModal'
import { formatDisplayUrl } from '@/lib/urls'
import { useLanguage } from '@/hooks/useLanguage'
import { useLocalizedData } from '@/hooks/useLocalizedData'

export function About() {
  const { t } = useLanguage()
  const { profile } = useLocalizedData()
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null)

  const openLightbox = () => {
    if (profile.avatar) {
      setLightboxImage({ src: profile.avatar, caption: profile.name })
      setLightboxOpen(true)
    }
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    setLightboxImage(null)
  }

  return (
    <>
      <SEO title={t('about.title')} description={profile.bio} />
      <Section className="py-20">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto"
          >
            <h1 className="mb-8 text-4xl font-bold text-center">{t('about.title')}</h1>

            {profile.avatar && (
              <div className="flex justify-center mb-8">
                <button onClick={openLightbox} aria-label={`View full-size photo of ${profile.name}`} className="block">
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="object-cover w-40 h-40 transition-shadow border-4 rounded-full shadow-md border-accent hover:shadow-lg "
                  />
                </button>
              </div>
            )}

            <div className="prose-doc">
              <p className="text-lg leading-relaxed text-justify">{profile.bio}</p>

              <h2>{t('about.background')}</h2>
              <p className="text-justify">{profile.summary}</p>

              <h2>{t('about.contactInfo')}</h2>
              <ul>
                <li><strong>{t('about.labels.email')}:</strong> {profile.email}</li>
                {profile.phone && <li><strong>{t('about.labels.phone')}:</strong> {profile.phone}</li>}
                <li><strong>{t('about.labels.location')}:</strong> {profile.location}</li>
                {profile.social.github && (
                  <li>
                    <strong>GitHub:</strong>{" "}
                    <ExternalLinkModal
                      href={profile.social.github}
                      label="GitHub"
                      displayUrl={formatDisplayUrl(profile.social.github)}
                      className="text-accent underline-offset-4 hover:underline"
                    >
                      {profile.social.github
                        .replace("https://github.com/", "")
                        .replace("http://github.com/", "")
                        .replace(/\/$/, "")}
                    </ExternalLinkModal>
                  </li>
                )}

                {profile.social.linkedin && (
                  <li>
                    <strong>LinkedIn:</strong>{" "}
                    <ExternalLinkModal
                      href={profile.social.linkedin}
                      label="LinkedIn"
                      displayUrl={formatDisplayUrl(profile.social.linkedin)}
                      className="text-accent underline-offset-4 hover:underline"
                    >
                      {profile.social.linkedin
                        .replace("https://www.linkedin.com/in/", "")
                        .replace("https://linkedin.com/in/", "")
                        .replace("http://www.linkedin.com/in/", "")
                        .replace(/\/$/, "")}
                    </ExternalLinkModal>
                  </li>
                )}
              </ul>
            </div>
          </motion.div>
        </Container>
      </Section>

      <Lightbox open={lightboxOpen} image={lightboxImage} onClose={closeLightbox} />
    </>
  )
}
