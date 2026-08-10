import { useLanguage } from '@/hooks/useLanguage'
import {
  localizeProfile,
  localizeExperience,
  localizeSkill,
  localizePublication,
  localizeEducation,
  buildProject,
  type I18nApi,
} from '@/lib/localize'
import { profile } from '@/data/profile'
import { experiences } from '@/data/experience'
import { skills } from '@/data/skills'
import { publications } from '@/data/publication'
import { education } from '@/data/education'
import { projects, getProjectMetaBySlug } from '@/data/projects'

function useI18nApi(): I18nApi {
  const { language, t, tArr, has, len } = useLanguage()
  return { language, t, tArr, has, len }
}

export function useLocalizedData() {
  const api = useI18nApi()
  return {
    profile: localizeProfile(profile, api),
    experiences: experiences.map((exp) => localizeExperience(exp, api)),
    skills: skills.map((skill) => localizeSkill(skill, api)),
    publications: publications.map((pub) => localizePublication(pub, api)),
    education: education.map((edu) => localizeEducation(edu, api)),
    projects: projects.map((project) => buildProject(project, api)),
  }
}

export function useProject(slug: string) {
  const api = useI18nApi()
  const meta = getProjectMetaBySlug(slug)
  return meta ? buildProject(meta, api) : undefined
}

export function useFeaturedProjects() {
  const api = useI18nApi()
  return projects.filter((p) => p.featured).map((project) => buildProject(project, api))
}
