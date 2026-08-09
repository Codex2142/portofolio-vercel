import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, MapPin, Phone, MessageCircle } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { ExternalLinkModal } from '@/components/ui/ExternalLinkModal'
import { SEO } from '@/components/common/SEO'
import { useLanguage } from '@/hooks/useLanguage'
import { useLocalizedData } from '@/hooks/useLocalizedData'
import { formatWhatsAppNumber, formatDisplayUrl } from '@/lib/urls'

export function Contact() {
  const { t } = useLanguage()
  const { profile } = useLocalizedData()
  const whatsappHref = profile.phone
    ? `https://wa.me/${formatWhatsAppNumber(profile.phone)}`
    : ''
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
            <p className="mb-8 text-lg text-secondary">
              {t('contact.description')}
            </p>

            <div className="mb-8 space-y-4">
              <div className="flex items-center justify-center gap-2 text-secondary">
                <Mail className="h-5 w-5" />
                <a href={`mailto:${profile.email}`} className="hover:text-accent">{profile.email}</a>
              </div>
              {profile.phone && (
                <div className="flex items-center justify-center gap-2 text-secondary">
                  <Phone className="h-5 w-5" />
                  <a href={whatsappHref} className="hover:text-accent">{profile.phone}</a>
                </div>
              )}
              <div className="flex items-center justify-center gap-2 text-secondary">
                <MapPin className="h-5 w-5" />
                <span>{profile.location}</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              {whatsappHref && (
                <Button variant="outline" asChild>
                  <ExternalLinkModal href={whatsappHref} label="WhatsApp" displayUrl={formatDisplayUrl(whatsappHref)}>
                    <MessageCircle className="mr-2 h-5 w-5" />
                    WhatsApp
                  </ExternalLinkModal>
                </Button>
              )}
              {profile.social.github && (
                <Button variant="outline" asChild>
                  <ExternalLinkModal href={profile.social.github} label="GitHub" displayUrl={formatDisplayUrl(profile.social.github)}>
                    <Github className="mr-2 h-5 w-5" />
                    GitHub
                  </ExternalLinkModal>
                </Button>
              )}
              {profile.social.linkedin && (
                <Button variant="outline" asChild>
                  <ExternalLinkModal href={profile.social.linkedin} label="LinkedIn" displayUrl={formatDisplayUrl(profile.social.linkedin)}>
                    <Linkedin className="mr-2 h-5 w-5" />
                    LinkedIn
                  </ExternalLinkModal>
                </Button>
              )}
              <Button asChild>
                <ExternalLinkModal href={`mailto:${profile.email}`} label="Email" displayUrl={profile.email}>
                  <Mail className="mr-2 h-5 w-5" />
                  {t('common.buttons.sendEmail')}
                </ExternalLinkModal>
              </Button>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
