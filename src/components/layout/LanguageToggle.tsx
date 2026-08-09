import { useLanguage } from '@/hooks/useLanguage'
import { languages, type Language } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export function LanguageToggle({ className }: { className?: string }) {
  const { language, setLanguage } = useLanguage()

  return (
    <div
      className={cn('relative inline-flex items-center gap-1 rounded-lg border border-border bg-card p-1', className)}
      role="group"
      aria-label="Language selector"
    >
      {languages.map((lang) => {
        const isActive = language === lang.value
        return (
          <button
            key={lang.value}
            onClick={() => setLanguage(lang.value as Language)}
            title={lang.label}
            aria-label={lang.label}
            aria-pressed={isActive}
            className={cn(
              'inline-flex h-9 w-9 items-center justify-center rounded-md transition-all duration-200',
              isActive
                ? 'bg-accent-soft ring-2 ring-accent/30'
                : 'opacity-60 hover:bg-card-hover hover:opacity-100'
            )}
          >
            <img src={lang.flag} alt={lang.label} className="h-5 w-5 rounded-sm object-cover" />
          </button>
        )
      })}
    </div>
  )
}
