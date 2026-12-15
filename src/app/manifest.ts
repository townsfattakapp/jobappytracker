import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Prep by EVOLW',
    short_name: 'Prep',
    description: '157 structured engineering tracks, worked examples, system design, AI mock interviews, and job hunting tracker.',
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
