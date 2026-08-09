import type { ProjectMeta } from '@/types'

export const reservasiRuanganRapatProject: ProjectMeta = {
  slug: 'meeting-room-booking-system',
  title: 'Meeting Room Booking System',
  status: 'completed',
  featured: true,
  thumbnail: '/images/projects/reservasi-ruangan-rapat/thumb.svg',
  images: [
    '/images/projects/reservasi-ruangan-rapat/calendar.svg',
    '/images/projects/reservasi-ruangan-rapat/booking.svg',
    '/images/projects/reservasi-ruangan-rapat/management.svg',
  ],
  startDate: '2025-02',
  endDate: '2025-07',
  category: 'web-application',
  technologies: [
    { name: 'Php', category: 'language' },
    { name: 'Laravel', category: 'framework' },
    { name: 'Node.js', category: 'platform' },
    { name: 'Tailwind', category: 'tool' },
    { name: 'Laragon', category: 'database' },
  ],
  links: {
    github: '',
    demo: '',
  },
  contentKey: 'projects.content.reservasi-ruangan-rapat',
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
  featureStatuses: ['implemented', 'implemented', 'implemented', 'implemented', 'implemented'],
  database: {
    type: 'MySQL',
    tables: [
      {
        name: 'trs_room_booking',
        description: '',
        columns: [
          { name: 'booking_id', type: 'CHAR(8)', constraints: 'PRIMARY KEY' },
          { name: 'user_id', type: 'BIGINT', constraints: 'NOT NULL, FOREIGN KEY REFERENCES users(id)' },
          { name: 'room_id', type: 'BIGINT', constraints: 'NOT NULL, FOREIGN KEY REFERENCES mst_room(id)' },
          { name: 'representation', type: 'VARCHAR(255)', constraints: 'NOT NULL' },
          { name: 'description', type: 'LONGTEXT', constraints: 'NULL' },
          { name: 'start_time', type: 'TIME', constraints: 'NULL' },
          { name: 'end_time', type: 'TIME', constraints: 'NULL' },
          { name: 'flexible_time', type: 'ENUM', constraints: '0, 1 (DEFAULT 0)' },
          {
            name: 'booking_status',
            type: 'ENUM',
            constraints: 'pending, approved, rejected, clash, canceled (DEFAULT pending)',
          },
          { name: 'dates', type: 'JSON', constraints: 'NOT NULL' },
          { name: 'isactive', type: 'ENUM', constraints: '0, 1 (DEFAULT 1)' },
          { name: 'created_at', type: 'TIMESTAMP', constraints: 'DEFAULT CURRENT_TIMESTAMP' },
          {
            name: 'updated_at',
            type: 'TIMESTAMP',
            constraints: 'DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP',
          },
          { name: 'user_create', type: 'VARCHAR(255)', constraints: 'NULL' },
          { name: 'user_update', type: 'VARCHAR(255)', constraints: 'NULL' },
        ]
      },
    ],
  },
  api: {
    type: 'REST',
    endpoints: [
      {
        method: 'GET',
        path: '/{module}',
        description: '',
      },
      {
        method: 'POST',
        path: '/{module}',
        description: '',
      },
      {
        method: 'GET',
        path: '/{module}/{action}',
        description: '',
      },
      {
        method: 'PUT',
        path: '/{module}/{action}',
        description: '',
      },
      {
        method: 'DELETE',
        path: '/{module}/{action}',
        description: '',
      },
    ]
  },
}

export default reservasiRuanganRapatProject
