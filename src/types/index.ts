export interface Profile {
  name: string
  title: string[]
  email: string
  phone?: string
  location: string
  bio: string
  avatar?: string
  social: SocialLinks
  summary: string
}

export interface ProfileData extends Omit<Profile, 'bio' | 'summary'> {
  bioKey: string
  summaryKey: string
}

export interface SocialLinks {
  github?: string
  linkedin?: string
  twitter?: string
  website?: string
  phone?: string
}

export interface EducationData {
  id: string
  institution: string
  field: string
  descriptionKey: string
}

export interface Education extends Omit<EducationData, 'descriptionKey'> {
  description: string
}

export interface Experience {
  id: string
  company: string
  logo?: string
  position: string
  location: string
  startDate: string
  endDate?: string
  current: boolean
  description: string
  achievements: string[]
  technologies: string[]
}

export interface ExperienceData extends Omit<Experience, 'description' | 'achievements'> {
  descriptionKey: string
  achievementsKey: string
}

export interface Skill {
  category: string
  items: SkillItem[]
}

export interface SkillData extends Omit<Skill, 'category'> {
  categoryKey: string
}

export interface SkillItem {
  name: string
  icon?: string
}

export interface Publication {
  id: string
  title: string
  platform: string
  date: string
  doi: string
  status: string
  url?: string
  description: string
  tags: string[]
}

export interface PublicationData extends Omit<Publication, 'description' | 'tags'> {
  descriptionKey: string
  tagsKey: string
}

export interface Project {
  slug: string
  title: string
  shortDescription: string
  description: string
  status: ProjectStatus
  featured: boolean
  isNDA?: boolean
  role?: string
  thumbnail?: string
  images?: string[]
  startDate: string
  endDate?: string
  category: ProjectCategory
  technologies: Technology[]
  links: ProjectLinks
  content: ProjectContent
  codeSnippet?: CodeSnippet
  sections: ProjectSection[]
}

export type ProjectStatus = 'completed' | 'in-progress' | 'archived'

export type ProjectSection =
  | 'objectives'
  | 'architecture'
  | 'features'
  | 'database'
  | 'api'
  | 'performance'
  | 'codeSnippet'
  | 'challenges'
  | 'lessonsLearned'
  | 'futureImprovements'
  | 'iotDetails'
  | 'result'

export interface CodeSnippet {
  code: string
  language: string
  caption?: string
}

export interface ProjectMeta {
  slug: string
  title: string
  status: ProjectStatus
  featured: boolean
  isNDA?: boolean
  role?: string
  thumbnail?: string
  images?: string[]
  startDate: string
  endDate?: string
  category: ProjectCategory
  technologies: Technology[]
  links: ProjectLinks
  contentKey: string
  sections: ProjectSection[]
  architectureDiagram?: string
  architectureTechnologies?: string[][]
  featureStatuses: FeatureStatus[]
  codeSnippet?: CodeSnippet
  database?: {
    type: string
    tables?: DatabaseTable[]
  }
  api?: {
    type: ApiType
    documentation?: string
    endpoints?: ApiEndpoint[]
  }
  performance?: PerformanceMetrics
  iotDetails?: {
    hardware?: HardwareComponent[]
    sensors?: Sensor[]
    pinMapping?: PinMapping[]
  }
}

export type ProjectCategory =
  | 'web-application'
  | 'mobile-app'
  | 'iot'
  | 'ai-ml'
  | 'api'
  | 'cli-tool'
  | 'library'
  | 'other'

export interface Technology {
  name: string
  category: TechCategory
  icon?: string
}

export type TechCategory =
  | 'language'
  | 'framework'
  | 'database'
  | 'cloud'
  | 'tool'
  | 'library'
  | 'platform'

export interface ProjectLinks {
  github?: string
  demo?: string
  documentation?: string
}

export interface ProjectContent {
  overview: string
  problem: string
  objectives: string[]
  architecture?: Architecture
  features: Feature[]
  database?: DatabaseDesign
  api?: ApiDesign
  performance?: PerformanceMetrics
  challenges: Challenge[]
  lessonsLearned: string[]
  futureImprovements: string[]
  result?: string
  iotDetails?: IoTDetails
}

export interface Architecture {
  description: string
  diagram?: string
  components: ArchitectureComponent[]
}

export interface ArchitectureComponent {
  name: string
  description: string
  technologies: string[]
}

export type FeatureStatus = 'implemented' | 'planned' | 'in-progress'

export interface Feature {
  title: string
  description: string
  status: FeatureStatus
}

export interface DatabaseDesign {
  type: string
  schema?: string
  tables?: DatabaseTable[]
  diagram?: string
}

export interface DatabaseTable {
  name: string
  description: string
  columns: DatabaseColumn[]
}

export interface DatabaseColumn {
  name: string
  type: string
  constraints?: string
}

export type ApiType = 'REST' | 'GraphQL' | 'gRPC' | 'WebSocket'

export interface ApiDesign {
  type: ApiType
  endpoints?: ApiEndpoint[]
  documentation?: string
}

export interface ApiEndpoint {
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
  path: string
  description: string
}

export interface PerformanceMetrics {
  responseTime?: string
  throughput?: string
  uptime?: string
  other?: Record<string, string>
}

export interface Challenge {
  title: string
  description: string
  solution: string
}

export interface IoTDetails {
  hardware: HardwareComponent[]
  sensors: Sensor[]
  pinMapping?: PinMapping[]
  flow?: string
  pcb?: string
  powerSupply?: string
  cloudIntegration?: string
}

export interface HardwareComponent {
  name: string
  description: string
  quantity: number
}

export interface Sensor {
  name: string
  type: string
  purpose: string
}

export interface PinMapping {
  component: string
  pin: string
  connection: string
}

export interface Certification {
  id: string
  name: string
  issuer: string
  date: string
  expiryDate?: string
  credentialId?: string
  credentialUrl?: string
  skills: string[]
}
