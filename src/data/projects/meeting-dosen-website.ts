import type { ProjectMeta } from '@/types'

export const meetingDosenWebsiteProject: ProjectMeta = {
    slug: 'informatics-lecturer-appointment-system',
    title: 'Informatics Lecturer Appointment System',
    status: 'in-progress',
    featured: true,
    thumbnail: '/images/projects/meeting-dosen-website/thumb.svg',
    images: [
        '/images/projects/meeting-dosen-website/schedule.svg',
        '/images/projects/meeting-dosen-website/booking.svg',
        '/images/projects/meeting-dosen-website/notif.svg',
    ],
    startDate: '2026-07',
    endDate: '',
    category: 'web-application',
    technologies: [
        { name: 'Go', category: 'language' },
        { name: 'Typescript', category: 'language' },
        { name: 'Next.js', category: 'framework' },
        { name: 'Redis', category: 'database' },
        { name: 'Postgre', category: 'database' },
        { name: 'Tailwind', category: 'tool' },
        { name: 'Docker', category: 'tool' },


    ],
    links: {
        github: '',
        demo: '',
    },
    contentKey: 'projects.content.meeting-dosen-website',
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
        ['Typescript', 'next.js'],
        ['Go'],
        ['postgre', 'Redis'],
        // [''],
    ],
    featureStatuses: ['implemented', 'implemented', 'planned', 'implemented', 'in-progress', 'implemented'],
    database: {
        type: 'Postgre',
        tables: [
            {
                name: 'bookings',
                description: '',
                columns: [
                    { name: 'id', type: 'BIGINT', constraints: 'PRIMARY KEY AUTO_INCREMENT' },
                    { name: 'student_id', type: 'BIGINT', constraints: 'NOT NULL, FOREIGN KEY REFERENCES users(id)' },
                    { name: 'lecturer_id', type: 'BIGINT', constraints: 'NOT NULL, FOREIGN KEY REFERENCES lecturers(id)' },
                    { name: 'schedule_id', type: 'BIGINT', constraints: 'NULL, FOREIGN KEY REFERENCES schedules(id)' },
                    { name: 'booking_date', type: 'DATE', constraints: 'NOT NULL' },
                    { name: 'start_time', type: 'DATETIME', constraints: 'NOT NULL' },
                    { name: 'end_time', type: 'DATETIME', constraints: 'NOT NULL' },
                    { name: 'status', type: 'ENUM', constraints: "pending, approved, rejected, cancelled, completed" },
                    { name: 'notes', type: 'TEXT', constraints: 'NULL' },
                    { name: 'cancel_reason', type: 'TEXT', constraints: 'NULL' },
                    { name: 'idempotency_key', type: 'VARCHAR(255)', constraints: 'UNIQUE' },
                    { name: 'created_at', type: 'DATETIME', constraints: 'NOT NULL' },
                    { name: 'updated_at', type: 'DATETIME', constraints: 'NOT NULL' },
                    { name: 'deleted_at', type: 'DATETIME', constraints: 'NULL' },
                ]
            },
        ],
    },
    api: {
        type: 'REST',
        endpoints: [
            // Authentication
            { method: 'POST', path: '/api/auth/login', description: '' },
            { method: 'POST', path: '/api/auth/register', description: '' },
            { method: 'POST', path: '/api/auth/refresh', description: '' },
            { method: 'GET', path: '/api/auth/profile', description: '' },

            // Schedule
            { method: 'GET', path: '/api/schedules/lecturer/:lecturer_id', description: '' },

            // Booking
            { method: 'POST', path: '/api/bookings', description: '' },
            { method: 'GET', path: '/api/bookings', description: '' },
            { method: 'GET', path: '/api/bookings/student/:student_id', description: '' },
            { method: 'GET', path: '/api/bookings/lecturer/:lecturer_id', description: '' },
            { method: 'POST', path: '/api/bookings/:id/confirm', description: '' },
            { method: 'POST', path: '/api/bookings/:id/reject', description: '' },
            { method: 'POST', path: '/api/bookings/:id/cancel', description: '' },

            // Notification
            { method: 'GET', path: '/api/notifications', description: '' },
            { method: 'PUT', path: '/api/notifications/read-all', description: '' },

            // Real-time
            { method: 'GET', path: '/ws', description: '' },

            // Monitoring
            { method: 'GET', path: '/metrics', description: '' },

            // Background Worker
            { method: 'GET', path: '/worker/status', description: '' },
            { method: 'POST', path: '/worker/dlq/retry', description: '' },
        ]
    },
}

export default meetingDosenWebsiteProject
