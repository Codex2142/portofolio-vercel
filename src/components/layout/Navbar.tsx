import { Menu, X, Github, FileText } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Container } from '@/components/ui/Container'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { LanguageToggle } from '@/components/layout/LanguageToggle'
import { ScrollProgress } from '@/components/common/ScrollProgress'
import { cn } from '@/lib/utils'
import { profile } from '@/data/profile'
import { useLanguage } from '@/hooks/useLanguage'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { t } = useLanguage()

  const navItems = [
    { to: '/', label: t('common.nav.home') },
    { to: '/about', label: t('common.nav.about') },
    { to: '/projects', label: t('common.nav.projects') },
    { to: '/publication', label: t('common.nav.publication') },
    { to: '/resume', label: t('common.nav.resume') },
    { to: '/contact', label: t('common.nav.contact') },
  ]

  return (
    <>
      <ScrollProgress />
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-lg dark:border-gray-800 dark:bg-dark/80">
      <Container>
        <nav className="flex h-16 items-center justify-between" aria-label="Main navigation">
          <Link to="/" className="flex items-center gap-2" aria-label={t('common.nav.home')}>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent font-bold text-white">
              {profile.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
            </span>
            <span className="font-heading text-lg font-semibold">{profile.name.split(' ')[0]}</span>
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'text-accent'
                      : 'text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-gray-100'
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden items-center gap-2 md:flex">
            {profile.social.github && (
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg p-2 text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-gray-100"
                aria-label={t('common.aria.github')}
              >
                <Github className="h-5 w-5" />
              </a>
            )}
            <LanguageToggle />
            <ThemeToggle />
            <Link
              to="/pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent/90"
            >
              <FileText className="h-4 w-4" />
                  {t('common.nav.resumePdf')}
            </Link>
          </div>

          <button
            className="rounded-lg p-2 md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? t('common.aria.closeMenu') : t('common.aria.openMenu')}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {open && (
          <div className="border-t border-border py-4 md:hidden dark:border-gray-800">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-lg px-3 py-2 text-sm font-medium',
                      isActive ? 'text-accent' : 'text-gray-600 dark:text-gray-300'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-2 flex items-center gap-2 border-t border-border pt-3 dark:border-gray-800">
                <LanguageToggle />
                <ThemeToggle />
                <Link
                  to="/pdf"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white"
                >
                  <FileText className="h-4 w-4" />
              {t('common.nav.resumePdf')}
                </Link>
              </div>
            </div>
          </div>
        )}
      </Container>
    </header>
    </>
  )
}
