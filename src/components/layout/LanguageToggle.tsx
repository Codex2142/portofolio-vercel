import { useLanguage } from '@/hooks/useLanguage'
import { languages, type Language } from '@/lib/i18n'
import { cn } from '@/lib/utils'

export function LanguageToggle({ className }: { className?: string }) {
  const { language, setLanguage } = useLanguage()

  return (
    <div
      className={cn('relative inline-flex items-center gap-1 rounded-lg border border-border bg-background p-1 dark:border-gray-800 dark:bg-gray-900', className)}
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
              'inline-flex h-8 w-8 items-center justify-center rounded-md transition-all duration-200',
              isActive
                ? 'bg-accent/10 ring-2 ring-accent/30'
                : 'opacity-60 hover:bg-gray-100 hover:opacity-100 dark:hover:bg-gray-800'
            )}
          >
            <img src={lang.flag} alt={lang.label} className="h-5 w-5 rounded-sm object-cover" />
          </button>
        )
      })}
    </div>
  )
}
