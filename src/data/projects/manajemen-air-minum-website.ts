import type { ProjectMeta } from '@/types'

export const airMinumWebsiteProject: ProjectMeta = {
  slug: 'drinking-water-sales-management-system',
  title: 'Drinking Water Sales Management System',
  status: 'completed',
  featured: true,
  role: 'Full Stack Developer',
  thumbnail: '/images/projects/manajemen-air-minum-website/dashboard-site.png',
  images: [
    '/images/projects/manajemen-air-minum-website/dashboard-site.png',
    '/images/projects/manajemen-air-minum-website/add-shipment-site.png',
    '/images/projects/manajemen-air-minum-website/all-shipments-site.png',
    '/images/projects/manajemen-air-minum-website/landing-page.png',
    '/images/projects/manajemen-air-minum-website/login-page.png',
    '/images/projects/manajemen-air-minum-website/logs-site.png',
    '/images/projects/manajemen-air-minum-website/product-site.png',
    '/images/projects/manajemen-air-minum-website/transaction-site.png',
  ],
  startDate: '2025-05',
  endDate: '2025-07',
  category: 'web-application',
  technologies: [
    { name: 'Laravel', category: 'framework' },
    { name: 'Php', category: 'language' },
    { name: 'Tailwind', category: 'tool' },
    { name: 'Laragon', category: 'database' },


  ],
  links: {
    github: '',
    demo: '',
  },
  contentKey: 'projects.content.manajemen-air-minum-website',
  sections: [
    'objectives',
    'architecture',
    'features',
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
    type: 'Laragon',
    tables: [
      {
        name: 'transactions',
        description: '',
        columns: [
          { name: 'id', type: 'INT', constraints: 'PRIMARY KEY AUTO_INCREMENT' },
          { name: 'user_id', type: 'INT', constraints: 'NOT NULL, FOREIGN KEY REFERENCES users(id)' },
          { name: 'tanggal', type: 'DATE', constraints: 'NOT NULL' },
          { name: 'description', type: 'STRING', constraints: 'NOT NULL' },
          { name: 'product', type: 'json', constraints: 'NOT NULL' },
          { name: 'total', type: 'INT', constraints: 'NOT NULL' },
          { name: 'status', type: 'ENUM', constraints: 'success, pending, failed' },
          { name: 'timestamps', type: 'DATE', constraints: 'NOT NULL' },
        ],
      },
    ],
  },
  api: {
    type: 'REST',
    endpoints: [
      // Authentication
      {
        method: 'POST',
        path: '/login',
        description: ' user credentials and create a new session.',
      },
      {
        method: 'POST',
        path: '/logout',
        description: ' the current authenticated user session.',
      },

      // User Management
      {
        method: 'GET',
        path: '/users',
        description: ' a list of registered users.',
      },
      {
        method: 'POST',
        path: '/users',
        description: ' a new user account.',
      },
      {
        method: 'PUT',
        path: '/users/:id',
        description: ' user profile and account information.',
      },
      {
        method: 'DELETE',
        path: '/users/:id',
        description: ' a user account.',
      },

      // Product Management
      {
        method: 'GET',
        path: '/products',
        description: '',
      },
      {
        method: 'POST',
        path: '/products',
        description: '',
      },
      {
        method: 'PUT',
        path: '/products/:id',
        description: '',
      },
      {
        method: 'DELETE',
        path: '/products/:id',
        description: '',
      },

      // Purchase Management
      {
        method: 'GET',
        path: '/invoices',
        description: '',
      },
      {
        method: 'POST',
        path: '/invoices',
        description: '',
      },
      {
        method: 'PUT',
        path: '/invoices/:id',
        description: '',
      },
      {
        method: 'DELETE',
        path: '/invoices/:id',
        description: '',
      },

      // Shipment Management
      {
        method: 'GET',
        path: '/shipments',
        description: '',
      },
      {
        method: 'POST',
        path: '/shipments',
        description: ' ',
      },
      {
        method: 'PUT',
        path: '/shipments/:id',
        description: '',
      },
      {
        method: 'DELETE',
        path: '/shipments/:id',
        description: '',
      },

      // Activity Log
      {
        method: 'GET',
        path: '/activity-logs',
        description: '',
      },

      // Profile
      {
        method: 'GET',
        path: '/profile',
        description: '',
      },
    ]
  },
}

export default airMinumWebsiteProject