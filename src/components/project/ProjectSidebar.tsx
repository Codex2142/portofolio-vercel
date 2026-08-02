import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

export interface SidebarSection {
  id: string
  label: string
}

interface ProjectSidebarProps {
  sections: SidebarSection[]
  onSectionClick?: (id: string) => void
}

export function ProjectSidebar({ sections, onSectionClick }: ProjectSidebarProps) {
  const [active, setActive] = useState<string>(sections[0]?.id ?? '')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        }
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
    )

    for (const section of sections) {
      const el = document.getElementById(section.id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [sections])

  return (
    <nav aria-label="Project sections" className="space-y-1">
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          onClick={(e) => {
            e.preventDefault()
            document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            onSectionClick?.(section.id)
          }}
          className={cn(
            'block rounded-lg px-3 py-1.5 text-sm transition-colors',
            active === section.id
              ? 'bg-accent/10 font-medium text-accent'
              : 'text-gray-600 hover:bg-gray-100 hover:text-primary dark:text-gray-400 dark:hover:bg-gray-900 dark:hover:text-gray-100'
          )}
          aria-current={active === section.id ? 'true' : undefined}
        >
          {section.label}
        </a>
      ))}
    </nav>
  )
}
