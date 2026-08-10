import { createElement, type ReactNode } from 'react'
import enCommon from '@/locales/en/common.json'
import enHome from '@/locales/en/home.json'
import enAbout from '@/locales/en/about.json'
import enExperience from '@/locales/en/experience.json'
import enProjects from '@/locales/en/projects.json'
import enPublication from '@/locales/en/publication.json'
import enCertification from '@/locales/en/certification.json'
import enContact from '@/locales/en/contact.json'
import enResume from '@/locales/en/resume.json'
import enPdf from '@/locales/en/pdf.json'
import enEducation from '@/locales/en/education.json'
import idCommon from '@/locales/id/common.json'
import idHome from '@/locales/id/home.json'
import idAbout from '@/locales/id/about.json'
import idExperience from '@/locales/id/experience.json'
import idProjects from '@/locales/id/projects.json'
import idPublication from '@/locales/id/publication.json'
import idCertification from '@/locales/id/certification.json'
import idContact from '@/locales/id/contact.json'
import idResume from '@/locales/id/resume.json'
import idPdf from '@/locales/id/pdf.json'
import idEducation from '@/locales/id/education.json'

export type Language = 'en' | 'id'

export const DEFAULT_LANGUAGE: Language = 'en'

export const languages: { value: Language; label: string; flag: string }[] = [
  { value: 'en', label: 'English', flag: '/images/united-kingdom.png' },
  { value: 'id', label: 'Indonesia', flag: '/images/indonesia.png' },
]

type Dict = Record<string, unknown>

const dictionaries: Record<Language, Dict> = {
  en: {
    common: enCommon,
    home: enHome,
    about: enAbout,
    experience: enExperience,
    projects: enProjects,
    publication: enPublication,
    certification: enCertification,
    contact: enContact,
    resume: enResume,
    pdf: enPdf,
    education: enEducation,
  },
  id: {
    common: idCommon,
    home: idHome,
    about: idAbout,
    experience: idExperience,
    projects: idProjects,
    publication: idPublication,
    certification: idCertification,
    contact: idContact,
    resume: idResume,
    pdf: idPdf,
    education: idEducation,
  },
}

function get(dict: Dict, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, part) => {
    if (acc == null || typeof acc !== 'object') return undefined
    return (acc as Record<string, unknown>)[part]
  }, dict)
}

function interpolate(str: string, params?: Record<string, string | number>): string {
  if (!params) return str
  return str.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in params ? String(params[key]) : match
  )
}

export function translate(
  lang: Language,
  key: string,
  params?: Record<string, string | number>
): string {
  let value = get(dictionaries[lang], key)
  if (typeof value !== 'string') value = get(dictionaries.en, key)
  if (typeof value !== 'string') return key
  return interpolate(value, params)
}

export function translateArray(
  lang: Language,
  key: string,
  params?: Record<string, string | number>
): string[] {
  let value = get(dictionaries[lang], key)
  if (!Array.isArray(value)) value = get(dictionaries.en, key)
  if (!Array.isArray(value)) return []
  return value.map((item) => interpolate(String(item), params))
}

export function arrayLength(lang: Language, key: string): number {
  const value = get(dictionaries[lang], key)
  if (Array.isArray(value)) return value.length
  const fallback = get(dictionaries.en, key)
  return Array.isArray(fallback) ? fallback.length : 0
}

export function hasKey(lang: Language, key: string): boolean {
  return get(dictionaries[lang], key) !== undefined || get(dictionaries.en, key) !== undefined
}

export function richText(text: string): ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? createElement('strong', { key: i }, part) : part
  )
}

export function detectBrowserLanguage(): Language {
  const browser = (typeof navigator !== 'undefined' ? navigator.language || '' : '')
    .toLowerCase()
  return browser.startsWith('id') ? 'id' : DEFAULT_LANGUAGE
}
