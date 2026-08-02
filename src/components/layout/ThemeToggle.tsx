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
    <div className={cn('relative inline-flex items-center gap-1 rounded-lg border border-border bg-background p-1 dark:border-gray-800 dark:bg-gray-900', className)} role="group" aria-label="Theme selector">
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
              'inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors',
              isActive
                ? 'bg-accent/10 text-accent'
                : 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800'
            )}
          >
            <Icon className="h-4 w-4" />
          </button>
        )
      })}
    </div>
  )
}
