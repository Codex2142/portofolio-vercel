import { Menu, X, FileText } from 'lucide-react'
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
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-lg">
        <Container>
          <nav className="flex items-center justify-between h-16" aria-label="Main navigation">
            <Link to="/" className="flex items-center gap-2" aria-label={t('common.nav.home')}>
              <span className="flex items-center justify-center w-8 h-8 text-sm font-bold rounded-lg bg-accent text-accent-foreground">
                {profile.name.split(' ').map((n) => n[0]).join('').slice(0, 3)}
              </span>
              <span className="text-lg font-semibold font-heading">{profile.name.split(' ')[0]}</span>
            </Link>

            <div className="items-center hidden gap-1 md:flex">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-accent-soft text-accent'
                        : 'text-muted hover:text-foreground'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <div className="items-center hidden gap-2 md:flex">
              <LanguageToggle />
              <ThemeToggle />
              <Link
                to="/pdf"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <FileText className="w-4 h-4" />
                {t('common.nav.resumePdf')}
              </Link>
            </div>

            <button
              className="flex h-10 w-10 items-center justify-center rounded-lg md:hidden"
              onClick={() => setOpen(!open)}
              aria-label={open ? t('common.aria.closeMenu') : t('common.aria.openMenu')}
              aria-expanded={open}
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </nav>

          {open && (
            <div className="py-4 border-t border-border md:hidden">
              <div className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'rounded-lg px-3 py-2 text-sm font-medium',
                        isActive ? 'bg-accent-soft text-accent' : 'text-muted'
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <div className="flex items-center gap-2 pt-3 mt-2 border-t border-border">
                  <LanguageToggle />
                  <ThemeToggle />
                  <Link
                    to="/pdf"
                    className="inline-flex items-center justify-center flex-1 gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-accent text-foreground"
                  >
                    <FileText className="w-4 h-4" />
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
