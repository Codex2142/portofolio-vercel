import type { Language } from './i18n'
import type {
  Profile,
  ProfileData,
  Experience,
  ExperienceData,
  Skill,
  SkillData,
  Publication,
  PublicationData,
  Education,
  EducationData,
  Project,
  ProjectMeta,
  ProjectContent,
  ProjectSection,
  DatabaseDesign,
  ApiDesign,
  IoTDetails,
} from '@/types'

export interface I18nApi {
  language: Language
  t: (key: string, params?: Record<string, string | number>) => string
  tArr: (key: string, params?: Record<string, string | number>) => string[]
  has: (key: string) => boolean
  len: (key: string) => number
}

export function pick(en: string, id?: string, lang?: Language): string {
  return lang === 'id' && id ? id : en
}

export function pickArr(en: string[], id?: string[], lang?: Language): string[] {
  return lang === 'id' && id && id.length === en.length ? id : en
}

export function localizeProfile(data: ProfileData, api: I18nApi): Profile {
  return {
    ...data,
    bio: api.t(data.bioKey),
    summary: api.t(data.summaryKey),
  }
}

export function localizeExperience(data: ExperienceData, api: I18nApi): Experience {
  return {
    ...data,
    description: api.t(data.descriptionKey),
    achievements: api.tArr(data.achievementsKey),
  }
}

export function localizeSkill(data: SkillData, api: I18nApi): Skill {
  return {
    ...data,
    category: api.t(data.categoryKey),
  }
}

export function localizePublication(data: PublicationData, api: I18nApi): Publication {
  return {
    ...data,
    description: api.t(data.descriptionKey),
    tags: api.tArr(data.tagsKey),
  }
}

export function localizeEducation(data: EducationData, api: I18nApi): Education {
  return {
    ...data,
    description: api.t(data.descriptionKey),
  }
}

export function buildProject(meta: ProjectMeta, api: I18nApi): Project {
  const prefix = meta.contentKey
  const hasSection = (s: ProjectSection) => meta.sections && meta.sections.includes(s)

  const content: ProjectContent = {
    overview: api.t(`${prefix}.overview`),
    problem: api.t(`${prefix}.problem`),
    objectives: api.tArr(`${prefix}.objectives`),
    features: Array.from({ length: api.len(`${prefix}.features`) }, (_, i) => ({
      title: api.t(`${prefix}.features.${i}.title`),
      description: api.t(`${prefix}.features.${i}.description`),
      status: meta.featureStatuses?.[i] || 'planned',
    })),
    challenges: Array.from({ length: api.len(`${prefix}.challenges`) }, (_, i) => ({
      title: api.t(`${prefix}.challenges.${i}.title`),
      description: api.t(`${prefix}.challenges.${i}.description`),
      solution: api.t(`${prefix}.challenges.${i}.solution`),
    })),
    lessonsLearned: api.tArr(`${prefix}.lessonsLearned`),
    futureImprovements: api.tArr(`${prefix}.futureImprovements`),
  }

  if (hasSection('result')) {
    content.result = api.t(`${prefix}.result`)
  }

  if (hasSection('architecture')) {
    content.architecture = {
      description: api.t(`${prefix}.architecture.description`),
      diagram: meta.architectureDiagram,
      components: Array.from({ length: api.len(`${prefix}.architecture.components`) }, (_, i) => ({
        name: api.t(`${prefix}.architecture.components.${i}.name`),
        description: api.t(`${prefix}.architecture.components.${i}.description`),
        technologies: meta.architectureTechnologies?.[i] ?? [],
      })),
    }
  }

  if (hasSection('database') && meta.database) {
    const database: DatabaseDesign = {
      type: meta.database.type,
      schema: api.t(`${prefix}.database.schema`),
    }
    if (meta.database.tables) {
      database.tables = meta.database.tables.map((table, i) => ({
        ...table,
        description: api.has(`${prefix}.database.tables.${i}`)
          ? api.t(`${prefix}.database.tables.${i}`)
          : table.description,
      }))
    }
    content.database = database
  }

  if (hasSection('api') && meta.api) {
    const apiDesign: ApiDesign = {
      type: meta.api.type,
      documentation: meta.api.documentation,
    }
    if (meta.api.endpoints) {
      apiDesign.endpoints = meta.api.endpoints.map((endpoint, i) => ({
        ...endpoint,
        description: api.t(`${prefix}.api.endpoints.${i}`),
      }))
    }
    content.api = apiDesign
  }

  if (hasSection('performance') && meta.performance) {
    content.performance = meta.performance
  }

  if (hasSection('iotDetails') && meta.iotDetails) {
    const iotDetails: IoTDetails = {
      hardware:
        meta.iotDetails.hardware?.map((hardware, i) => ({
          ...hardware,
          description: api.has(`${prefix}.iotDetails.hardware.${i}.description`)
            ? api.t(`${prefix}.iotDetails.hardware.${i}.description`)
            : hardware.description,
        })) ?? [],
      sensors:
        meta.iotDetails.sensors?.map((sensor, i) => ({
          ...sensor,
          purpose: api.has(`${prefix}.iotDetails.sensors.${i}.purpose`)
            ? api.t(`${prefix}.iotDetails.sensors.${i}.purpose`)
            : sensor.purpose,
        })) ?? [],
      pinMapping: meta.iotDetails.pinMapping,
      powerSupply: api.t(`${prefix}.iotDetails.powerSupply`),
      cloudIntegration: api.t(`${prefix}.iotDetails.cloudIntegration`),
    }
    content.iotDetails = iotDetails
  }

  return {
    slug: meta.slug,
    title: meta.title,
    shortDescription: api.t(`${prefix}.shortDescription`),
    description: api.t(`${prefix}.description`),
    status: meta.status,
    featured: meta.featured,
    isNDA: meta.isNDA,
    role: meta.role,
    thumbnail: meta.thumbnail,
    images: meta.images,
    startDate: meta.startDate,
    endDate: meta.endDate,
    category: meta.category,
    technologies: meta.technologies,
    links: meta.links,
    content,
    sections: meta.sections,
    codeSnippet: meta.codeSnippet
      ? {
          ...meta.codeSnippet,
          caption: api.has(`${prefix}.codeCaption`)
            ? api.t(`${prefix}.codeCaption`)
            : meta.codeSnippet.caption,
        }
      : undefined,
  }
}