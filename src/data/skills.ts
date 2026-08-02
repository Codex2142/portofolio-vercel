import type { SkillData } from '@/types'

export const skills: SkillData[] = [
  {
    categoryKey: 'common.skillCategory.languages',
    items: [
      { name: 'TypeScript', level: 'advanced', years: 4 },
      { name: 'Go', level: 'advanced', years: 3 },
      { name: 'Python', level: 'advanced', years: 5 },
      { name: 'JavaScript', level: 'expert', years: 6 },
      { name: 'Java', level: 'intermediate', years: 2 },
    ],
  },
  {
    categoryKey: 'common.skillCategory.backend',
    items: [
      { name: 'Node.js', level: 'expert', years: 5 },
      { name: 'Express', level: 'expert', years: 5 },
      { name: 'NestJS', level: 'advanced', years: 3 },
      { name: 'FastAPI', level: 'intermediate', years: 2 },
      { name: 'Gin', level: 'intermediate', years: 2 },
    ],
  },
  {
    categoryKey: 'common.skillCategory.database',
    items: [
      { name: 'PostgreSQL', level: 'advanced', years: 4 },
      { name: 'MongoDB', level: 'advanced', years: 4 },
      { name: 'Redis', level: 'advanced', years: 3 },
      { name: 'MySQL', level: 'intermediate', years: 5 },
    ],
  },
  {
    categoryKey: 'common.skillCategory.cloudDevops',
    items: [
      { name: 'AWS', level: 'intermediate', years: 3 },
      { name: 'Docker', level: 'advanced', years: 4 },
      { name: 'Kubernetes', level: 'intermediate', years: 2 },
      { name: 'CI/CD', level: 'advanced', years: 4 },
      { name: 'Linux', level: 'advanced', years: 6 },
    ],
  },
  {
    categoryKey: 'common.skillCategory.aiMl',
    items: [
      { name: 'TensorFlow', level: 'intermediate', years: 2 },
      { name: 'PyTorch', level: 'intermediate', years: 2 },
      { name: 'OpenAI API', level: 'advanced', years: 2 },
      { name: 'LangChain', level: 'intermediate', years: 1 },
    ],
  },
  {
    categoryKey: 'common.skillCategory.iot',
    items: [
      { name: 'Arduino', level: 'advanced', years: 4 },
      { name: 'Raspberry Pi', level: 'intermediate', years: 3 },
      { name: 'ESP32', level: 'advanced', years: 3 },
      { name: 'MQTT', level: 'advanced', years: 3 },
    ],
  },
]
