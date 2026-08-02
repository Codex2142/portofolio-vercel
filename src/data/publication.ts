import type { PublicationData } from '@/types'

export const publications: PublicationData[] = [
  {
    id: 'pub-1',
    title: 'Building Scalable Microservices with Go',
    platform: 'Medium',
    date: '2024-01',
    url: 'https://medium.com/@akbarsadat/microservices-go',
    descriptionKey: 'publication.items.pub-1.description',
    tagsKey: 'publication.items.pub-1.tags',
  },
  {
    id: 'pub-2',
    title: 'IoT Data Pipeline: From Sensor to Cloud',
    platform: 'Dev.to',
    date: '2023-11',
    url: 'https://dev.to/akbarsadat/iot-pipeline',
    descriptionKey: 'publication.items.pub-2.description',
    tagsKey: 'publication.items.pub-2.tags',
  },
]
