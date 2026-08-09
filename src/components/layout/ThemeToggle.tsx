import { Moon, Sun, Laptop } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'

const themes = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Laptop },
] as const

type ThemeValue = 'light' | 'dark' | 'system'

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme()

  return (
    <div className={cn('relative inline-flex items-center gap-1 rounded-lg border border-border bg-card p-1', className)} role="group" aria-label="Theme selector">
      {themes.map((t) => {
        const Icon = t.icon
        const isActive = theme === t.value
        return (
          <button
            key={t.value}
            onClick={() => setTheme(t.value as ThemeValue)}
            title={t.label}
            aria-label={t.label}
            aria-pressed={isActive}
            className={cn(
              'inline-flex h-9 w-9 items-center justify-center rounded-md transition-colors',
              isActive
                ? 'bg-accent-soft text-accent'
                : 'text-muted hover:bg-card-hover hover:text-foreground'
            )}
          >
            <Icon className="h-4 w-4" />
          </button>
        )
      })}
    </div>
  )
}
