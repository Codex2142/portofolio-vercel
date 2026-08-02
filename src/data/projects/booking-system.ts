import type { ProjectMeta } from '@/types'

export const bookingSystemProject: ProjectMeta = {
  slug: 'booking-system',
  title: 'Smart Booking System',
  status: 'completed',
  featured: true,
  thumbnail: '/images/projects/booking-system/thumb.svg',
  images: [
    '/images/projects/booking-system/dashboard.svg',
    '/images/projects/booking-system/booking-flow.svg',
    '/images/projects/booking-system/admin-panel.svg',
  ],
  startDate: '2023-01',
  endDate: '2023-06',
  category: 'web-application',
  technologies: [
    { name: 'TypeScript', category: 'language' },
    { name: 'Node.js', category: 'framework' },
    { name: 'React', category: 'framework' },
    { name: 'PostgreSQL', category: 'database' },
    { name: 'Redis', category: 'database' },
    { name: 'AWS', category: 'cloud' },
    { name: 'Docker', category: 'tool' },
  ],
  links: {
    github: 'https://github.com/akbarsadat/booking-system',
    demo: 'https://booking-demo.example.com',
    documentation: 'https://api.booking-demo.example.com/docs',
  },
  contentKey: 'projects.content.booking-system',
  sections: [
    'objectives',
    'architecture',
    'features',
    'database',
    'api',
    'performance',
    'challenges',
    'lessonsLearned',
    'futureImprovements',
  ],
  architectureDiagram: '/images/projects/booking-system/booking-flow.svg',
  architectureTechnologies: [
    ['Node.js', 'Express'],
    ['TypeScript', 'PostgreSQL'],
    ['Node.js', 'Redis', 'Bull'],
    ['TypeScript', 'Stripe API'],
  ],
  featureStatuses: ['implemented', 'implemented', 'implemented', 'implemented', 'implemented'],
  database: {
    type: 'PostgreSQL',
    tables: [
      {
        name: 'bookings',
        description: '',
        columns: [
          { name: 'id', type: 'UUID', constraints: 'PRIMARY KEY' },
          { name: 'customer_id', type: 'UUID', constraints: 'REFERENCES customers' },
          { name: 'service_id', type: 'UUID', constraints: 'REFERENCES services' },
          { name: 'staff_id', type: 'UUID', constraints: 'REFERENCES staff' },
          { name: 'start_time', type: 'TIMESTAMP', constraints: 'NOT NULL' },
          { name: 'end_time', type: 'TIMESTAMP', constraints: 'NOT NULL' },
          { name: 'status', type: 'ENUM', constraints: 'pending, confirmed, completed, cancelled' },
        ],
      },
    ],
  },
  api: {
    type: 'REST',
    documentation: 'https://api.booking-demo.example.com/docs',
    endpoints: [
      { method: 'GET', path: '/api/v1/availability', description: '' },
      { method: 'POST', path: '/api/v1/bookings', description: '' },
      { method: 'PUT', path: '/api/v1/bookings/:id', description: '' },
      { method: 'DELETE', path: '/api/v1/bookings/:id', description: '' },
    ],
  },
  performance: {
    responseTime: '< 200ms average',
    throughput: '1000 requests/second',
    uptime: '99.9%',
  },
  codeSnippet: {
    language: 'typescript',
    caption: 'Booking service — distributed lock to prevent double-booking',
    code: `// Prevent double-booking with a Redis distributed lock
import { v4 as uuid } from 'uuid'

const LOCK_TTL_MS = 10_000

export async function createBooking(input: {
  staffId: string
  start: Date
  end: Date
}, redis: Redis, db: Db) {
  const lockKey = \`booking:lock:\${input.staffId}:\${input.start.toISOString()}\`
  const token = uuid()
  const acquired = await redis.set(lockKey, token, 'PX', LOCK_TTL_MS, 'NX')

  if (!acquired) {
    throw new ConflictError('Slot just taken, please pick another time')
  }

  try {
    return await db.transaction(async (tx) => {
      const overlap = await tx\`select 1 from bookings where staff_id = \${input.staffId}
          and start_time < \${input.end} and end_time > \${input.start} for update\`
      if (overlap.length > 0) throw new ConflictError('Overlapping booking')
      return tx\`insert into bookings (id, staff_id, start_time, end_time, status)
          values (\${uuid()}, \${input.staffId}, \${input.start}, \${input.end}, 'pending')
          returning *\`
    })
  } finally {
    if (await redis.get(lockKey) === token) {
      await redis.del(lockKey)
    }
  }
}`,
  },
}

export default bookingSystemProject
