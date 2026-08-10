import type { Skill } from '@/types'
import { SkillItem } from '@/components/common/SkillItem'

export function SkillsSection({ skills }: { skills: Skill[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {skills.map((category) => (
        <section
          key={category.category}
          aria-label={category.category}
          className="rounded-xl border border-border bg-card p-5"
        >
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted">
            {category.category}
          </h3>
          <ul role="list" className="flex flex-wrap gap-2.5">
            {category.items.map((item) => (
              <li key={item.name}>
                <SkillItem name={item.name} icon={item.icon} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}