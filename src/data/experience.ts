import type { ExperienceData } from '@/types'

export const experiences: ExperienceData[] = [
  {
    id: 'exp-1',
    company: 'Tech Company',
    position: 'Senior Backend Engineer',
    location: 'Jakarta, Indonesia',
    startDate: '2022-01',
    current: true,
    descriptionKey: 'experience.items.exp-1.description',
    achievementsKey: 'experience.items.exp-1.achievements',
    technologies: ['Go', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes', 'AWS'],
  },
  {
    id: 'exp-2',
    company: 'Startup XYZ',
    position: 'Full Stack Developer',
    location: 'Bandung, Indonesia',
    startDate: '2020-06',
    endDate: '2021-12',
    current: false,
    descriptionKey: 'experience.items.exp-2.description',
    achievementsKey: 'experience.items.exp-2.achievements',
    technologies: ['Node.js', 'React', 'MongoDB', 'Express', 'Jest'],
  },
]
