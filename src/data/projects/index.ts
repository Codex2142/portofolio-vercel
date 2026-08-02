import bookingSystem from './booking-system'
import hydroponic from './hydroponic'
import type { ProjectMeta } from '@/types'

export const projects: ProjectMeta[] = [bookingSystem, hydroponic]

export function getProjectMetaBySlug(slug: string): ProjectMeta | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getFeaturedProjectMetas(): ProjectMeta[] {
  return projects.filter((p) => p.featured)
}
