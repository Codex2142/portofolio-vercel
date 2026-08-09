import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { ExternalLinkModal } from '@/components/ui/ExternalLinkModal'
import { profile } from '@/data/profile'
import { useLanguage } from '@/hooks/useLanguage'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="text-sm text-muted">
          {t('common.footer.rights')} ({profile.name} {new Date().getFullYear()}).
        </div>

        <div className="flex items-center gap-2">
          {profile.social.github && (
            <ExternalLinkModal
              href={profile.social.github}
              label="GitHub"
              className="rounded-lg p-2 text-muted hover:text-foreground"
            >
              <Github className="h-5 w-5" aria-label={t('common.aria.github')} />
            </ExternalLinkModal>
          )}
          {profile.social.linkedin && (
            <ExternalLinkModal
              href={profile.social.linkedin}
              label="LinkedIn"
              className="rounded-lg p-2 text-muted hover:text-foreground"
            >
              <Linkedin className="h-5 w-5" aria-label="LinkedIn profile" />
            </ExternalLinkModal>
          )}
          <ExternalLinkModal
            href={`mailto:${profile.email}`}
            label="Email"
            className="rounded-lg p-2 text-muted hover:text-foreground"
          >
            <Mail className="h-5 w-5" aria-label={t('common.aria.email')} />
          </ExternalLinkModal>
          <a
            href="#top"
            className="rounded-lg p-2 text-muted hover:text-foreground"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5" />
          </a>
        </div>
      </Container>
    </footer>
  )
}
