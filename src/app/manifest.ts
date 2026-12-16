import type { MetadataRoute } from 'next'
import { MARKETING_STATS } from '../data/marketingCurriculum'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Prep by EVOLW',
    short_name: 'Prep',
    description: `${MARKETING_STATS.tracksCount} structured engineering tracks, judged coding problems, system design, AI mock interviews, and a job hunting tracker.`,
    start_url: '/',
    display: 'standalone',
    background_color: '#1b1a18',
    theme_color: '#19676b',
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/logo.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  }
}
