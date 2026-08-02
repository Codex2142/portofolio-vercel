import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { profile } from '@/data/profile'
import { useLanguage } from '@/hooks/useLanguage'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-border py-8 dark:border-gray-800">
      <Container className="flex flex-col items-center justify-between gap-4 md:flex-row">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          © {new Date().getFullYear()} {profile.name}. {t('common.footer.rights')}
        </div>

        <div className="flex items-center gap-2">
          {profile.social.github && (
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-gray-100"
              aria-label={t('common.aria.github')}
            >
              <Github className="h-5 w-5" />
            </a>
          )}
          {profile.social.linkedin && (
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-gray-100"
              aria-label="LinkedIn profile"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          )}
          <a
            href={`mailto:${profile.email}`}
            className="rounded-lg p-2 text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-gray-100"
            aria-label={t('common.aria.email')}
          >
            <Mail className="h-5 w-5" />
          </a>
          <a
            href="#top"
            className="rounded-lg p-2 text-gray-600 hover:text-primary dark:text-gray-400 dark:hover:text-gray-100"
            aria-label="Back to top"
          >
            <ArrowUp className="h-5 w-5" />
          </a>
        </div>
      </Container>
    </footer>
  )
}
