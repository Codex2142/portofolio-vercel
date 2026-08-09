import airMinumWebsite from './manajemen-air-minum-website'
import meetingDosenWebsite from './meeting-dosen-website'
import reservasiRuanganRapat from './reservasi-ruangan-rapat'
import schoolTimetabling from './school-timetabling'
import telkomselWebsite from './telkomsel-website'
import type { ProjectMeta } from '@/types'

export const projects: ProjectMeta[] = [
  meetingDosenWebsite,
  schoolTimetabling,
  telkomselWebsite,
  airMinumWebsite,
  reservasiRuanganRapat,
]

export function getProjectMetaBySlug(slug: string): ProjectMeta | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getFeaturedProjectMetas(): ProjectMeta[] {
  return projects.filter((p) => p.featured)
}
