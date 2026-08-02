import type { Certification } from '@/types'

export const certificates: Certification[] = [
  {
    id: 'cert-1',
    name: 'AWS Solutions Architect Associate',
    issuer: 'Amazon Web Services',
    date: '2023-06',
    expiryDate: '2026-06',
    credentialId: 'AWS-SAA-C123456',
    credentialUrl: 'https://aws.amazon.com/verification',
    skills: ['AWS', 'Cloud Architecture', 'Security', 'Scalability'],
  },
  {
    id: 'cert-2',
    name: 'Professional Cloud Developer',
    issuer: 'Google Cloud',
    date: '2022-09',
    credentialId: 'GCP-PCD-789012',
    credentialUrl: 'https://cloud.google.com/certification',
    skills: ['GCP', 'Cloud Development', 'CI/CD', 'Kubernetes'],
  },
]
