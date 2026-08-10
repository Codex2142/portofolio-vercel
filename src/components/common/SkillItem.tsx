import { type ComponentType } from 'react'
import { IconContext } from 'react-icons'
import * as SiIcons from 'react-icons/si'
import { TbApi } from 'react-icons/tb'

interface SkillItemProps {
  name: string
  icon?: string
}

const iconComponents: Record<string, ComponentType<any>> = {
  go: SiIcons.SiGo,
  laravel: SiIcons.SiLaravel,
  rest: TbApi,
  react: SiIcons.SiReact,
  tailwind: SiIcons.SiTailwindcss,
  next: SiIcons.SiNextdotjs,
  postgresql: SiIcons.SiPostgresql,
  mysql: SiIcons.SiMysql,
  redis: SiIcons.SiRedis,
  docker: SiIcons.SiDocker,
  git: SiIcons.SiGit,
  blade: SiIcons.SiLaravel,
}

export function SkillItem({ name, icon }: SkillItemProps) {
  const IconComponent = icon ? iconComponents[icon.toLowerCase()] : undefined

  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 text-sm font-medium transition-colors rounded-md bg-muted/5 text-foreground hover:bg-muted/10">
      {IconComponent && (
        <IconContext.Provider value={{ className: 'h-4 w-4 text-muted' }}>
          <IconComponent />
        </IconContext.Provider>
      )}
      <span>{name}</span>
    </div>
  )
}