import type { ProjectMeta } from '@/types'

export const telkomselWebsiteProject: ProjectMeta = {
  slug: 'telkomsel-hajj-quota-&-merchandise-management-system',
  title: 'Telkomsel Hajj Quota & Merchandise Management System',
  status: 'completed',
  featured: true,
  isNDA: true,
  role: 'Full-Stack Developer',
  thumbnail: '/images/projects/telkomsel-website/merchandise-index-site.png',
  images: [
    '/images/projects/telkomsel-website/login-page.png',
    '/images/projects/telkomsel-website/merchandise-index-site.png',
    '/images/projects/telkomsel-website/dashboard-site.png',
    '/images/projects/telkomsel-website/dispatch-sales-site.png',
    '/images/projects/telkomsel-website/inventory-logs-site.png',
    '/images/projects/telkomsel-website/product-index-tableStyle-site.png',
    '/images/projects/telkomsel-website/transaction-history-site.png',
  ],
  startDate: '2026-02',
  endDate: '2026-05',
  category: 'web-application',
  technologies: [
    { name: 'Php', category: 'language' },
    { name: 'Laravel', category: 'framework' },
    { name: 'Postgre', category: 'database' },
    { name: 'Node.js', category: 'platform' },
    { name: 'Tailwind', category: 'tool' },
  ],
  links: {
    github: '',
    demo: '',
  },
  contentKey: 'projects.content.telkomsel-website',
  sections: [
    'objectives',
    'features',
    'architecture',
    'database',
    'api',
    'challenges',
    'lessonsLearned',
    'futureImprovements',
  ],
  architectureTechnologies: [

  ],
  featureStatuses: ['implemented', 'implemented', 'implemented', 'implemented'],
  database: {
    type: 'PostgreSQL',
    tables: [
      {
        name: 'transactions',
        description: '',
        columns: [
          { name: 'id', type: 'VARCHAR(255)', constraints: 'PRIMARY KEY' },

          { name: 'location', type: 'JSONB', constraints: 'NOT NULL' },
          { name: 'product', type: 'JSONB', constraints: 'NOT NULL' },
          { name: 'merchandise', type: 'JSONB', constraints: 'NULL' },

          { name: 'customer_name', type: 'VARCHAR(255)', constraints: 'NOT NULL' },
          { name: 'customer_phone_number', type: 'VARCHAR(255)', constraints: 'NOT NULL' },
          { name: 'injection_phone_number', type: 'VARCHAR(255)', constraints: 'NULL' },
          { name: 'addon_perdana', type: 'BOOLEAN', constraints: 'NOT NULL DEFAULT FALSE' },
          { name: 'transaction_method', type: 'VARCHAR(255)', constraints: 'NOT NULL' },
          { name: 'final_price', type: 'INTEGER', constraints: 'NOT NULL' },

          {
            name: 'requested_activation_datetime',
            type: 'TIMESTAMP',
            constraints: 'NOT NULL INDEX'
          },

          {
            name: 'activation_evidence_url',
            type: 'VARCHAR(255)',
            constraints: 'NULL'
          },

          { name: 'created_by', type: 'BIGINT', constraints: 'NOT NULL REFERENCES users' },
          { name: 'edited_by', type: 'BIGINT', constraints: 'NULL REFERENCES users' },
          { name: 'approved_by', type: 'BIGINT', constraints: 'NULL REFERENCES users' },
          { name: 'activated_by', type: 'BIGINT', constraints: 'NULL REFERENCES users' },
          { name: 'deleted_by', type: 'BIGINT', constraints: 'NULL REFERENCES users' },

          { name: 'created_by_snapshot', type: 'JSONB', constraints: 'NOT NULL' },
          { name: 'edited_by_snapshot', type: 'JSONB', constraints: 'NULL' },
          { name: 'approved_by_snapshot', type: 'JSONB', constraints: 'NULL' },
          { name: 'activated_by_snapshot', type: 'JSONB', constraints: 'NULL' },
          { name: 'deleted_by_snapshot', type: 'JSONB', constraints: 'NULL' },

          { name: 'created_at', type: 'TIMESTAMP', constraints: 'NULL' },
          { name: 'edited_at', type: 'TIMESTAMP', constraints: 'NULL' },
          { name: 'approved_at', type: 'TIMESTAMP', constraints: 'NULL' },
          { name: 'activated_at', type: 'TIMESTAMP', constraints: 'NULL' },
          { name: 'deleted_at', type: 'TIMESTAMP', constraints: 'NULL' },
        ],
      },
    ],
  },
  api: {
    type: 'REST',
    endpoints: [
      { method: 'POST', path: '/login', description: '' },
      { method: 'GET', path: '/dashboard', description: '' },
      { method: 'GET', path: '/user', description: '' },
      { method: 'GET', path: '/produk', description: '' },
      { method: 'GET', path: '/merchandise', description: '' },
      { method: 'GET', path: '/location', description: '' },
      { method: 'GET', path: '/schedule', description: '' },
      { method: 'GET', path: '/transactions', description: '' },
      { method: 'POST', path: '/transaction', description: '' },
      { method: 'PATCH', path: '/transaction/{id}/approve', description: '' },
      { method: 'PATCH', path: '/transaction/{id}/activate', description: '' },
      { method: 'GET', path: '/transaction/export', description: '' },
      { method: 'POST', path: '/inventaris', description: '' },
    ],
  },

}

export default telkomselWebsiteProject
