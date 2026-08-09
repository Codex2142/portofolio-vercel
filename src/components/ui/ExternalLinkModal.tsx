import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Globe } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/hooks/useLanguage'
import { formatDisplayUrl } from '@/lib/urls'

interface ExternalLinkModalProps {
  href: string
  label: string
  displayUrl?: string
  className?: string
  external?: boolean
  children: ReactNode
}

export function ExternalLinkModal({
  href,
  label,
  displayUrl,
  className,
  external = true,
  children,
}: ExternalLinkModalProps) {
  const { t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [currentUrl, setCurrentUrl] = useState('')
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const dialogRef = useRef<HTMLDivElement | null>(null)

  const open = () => {
    if (!href) return
    setCurrentUrl(href)
    setIsOpen(true)
  }

  const close = useCallback(() => setIsOpen(false), [])

  const confirm = () => {
    if (!currentUrl) return
    if (/^mailto:|^tel:/i.test(currentUrl)) {
      window.location.href = currentUrl
    } else {
      window.open(currentUrl, '_blank', 'noopener,noreferrer')
    }
    close()
  }

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        close()
        return
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          )
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => dialogRef.current?.focus())

    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
      triggerRef.current?.focus()
    }
  }, [isOpen, close])

  if (!href || !external) {
    return <>{children}</>
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={open}
        className={cn(
          'inline-flex max-w-full items-center gap-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
          className
        )}
      >
        {children}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="external-link-title"
              tabIndex={-1}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-lg outline-none text-center"
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              <button
                type="button"
                onClick={close}
                aria-label={t('common.externalLink.close')}
                className="absolute right-4 top-4 rounded-full p-1.5 text-muted transition-colors hover:bg-card-hover hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
                <ExternalLink className="h-5 w-5" />
              </div>

              <h2 id="external-link-title" className="mb-1 text-lg font-semibold text-foreground">
                {t('common.externalLink.title')}
              </h2>
              <p className="mb-5 text-sm text-secondary">
                {t('common.externalLink.description')}
              </p>

              <div className="mb-6 flex items-center gap-3 rounded-lg border border-border bg-muted/5 p-3">
                <Globe className="h-5 w-5 shrink-0 text-muted" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted">
                    {t('common.externalLink.destination')}
                  </p>
                  <p className="truncate font-medium text-foreground">{label}</p>
                  <p className="truncate text-sm text-secondary">
                    {displayUrl ?? formatDisplayUrl(currentUrl)}
                  </p>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={close}
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {t('common.externalLink.cancel')}
                </button>
                <button
                  type="button"
                  onClick={confirm}
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-accent px-4 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {t('common.externalLink.continue')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}