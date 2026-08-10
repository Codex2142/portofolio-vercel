import type { SkillData } from '@/types'

export const skills: SkillData[] = [
  {
    categoryKey: 'common.skillCategory.backend',
    items: [
      { name: 'Go', icon: 'go' },
      { name: 'Laravel', icon: 'laravel' },
      { name: 'REST API', icon: 'rest' },
    ],
  },
  {
    categoryKey: 'common.skillCategory.frontend',
    items: [
      { name: 'React', icon: 'react' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Next.js', icon: 'next' },
      { name: 'Blade', icon: 'blade' },

    ],
  },
  {
    categoryKey: 'common.skillCategory.database',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'Redis', icon: 'redis' },
    ],
  },
  {
    categoryKey: 'common.skillCategory.devops',
    items: [
      { name: 'Docker', icon: 'docker' },
      { name: 'Git', icon: 'git' },
    ],
  },
]