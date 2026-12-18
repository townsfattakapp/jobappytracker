import '../style.css'
import '../careerOs.css'
import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google'
import { Providers } from './providers'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://prep.evolw.in'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Prep by EVOLW: mock interviews for software, data and AI jobs',
    template: '%s · Prep by EVOLW',
  },
  description:
    'Timed mock interviews for software, data and AI roles with an AI interviewer that asks follow-ups, an editor that runs Java, Python, SQL and more, and a scorecard after every round. One free round a day; passes from ₹299, paid once.',
  applicationName: 'Prep by EVOLW',
  keywords: [
    'software engineering interview prep',
    'data analyst interview prep',
    'sql interview questions',
    'data science interview prep',
    'system design interview',
    'dsa coding practice',
    'mock interview ai',
    'career roadmaps for developers',
    'full stack developer roadmap',
    'generative ai engineer roadmap',
    'tech interview preparation India',
    'job application tracker',
    'coding interview questions',
    'leetcode alternative',
    'faang interview prep',
    'backend developer roadmap',
    'cloud and devops roadmap',
  ],
  authors: [{ name: 'EVOLW', url: 'https://www.evolw.in' }],
  creator: 'Evolw',
  publisher: 'Evolw',
  category: 'education',
  alternates: {
    canonical: './',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Prep by EVOLW',
    title: 'Prep by EVOLW: mock interviews for software, data and AI jobs',
    description:
      'Timed mock interviews for software, data and AI roles with an AI interviewer that asks follow-ups, an editor that runs Java, Python, SQL and more, and a scorecard after every round. One free round a day; passes from ₹299, paid once.',
    images: [
      {
        url: '/screens/og-interview.jpg',
        width: 1800,
        height: 945,
        alt: 'A mock coding interview in Prep: the interviewer’s question beside a Java solution in the editor',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prep by EVOLW: mock interviews for software, data and AI jobs',
    description:
      'Timed mock interviews for software, data and AI roles with an AI interviewer that asks follow-ups, an editor that runs Java, Python, SQL and more, and a scorecard after every round. One free round a day; passes from ₹299, paid once.',
    images: ['/screens/og-interview.jpg'],
    creator: '@evolw',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f9f8f6' },
    { media: '(prefers-color-scheme: dark)', color: '#1b1a18' },
  ],
}

// One family everywhere (Inter, close to Instagram's system stack) plus a matching mono for code.
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const display = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
})

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
})

// Applies the saved theme (or, until one is chosen, the device's) before hydration, so there is no flash.
const themeScript = `(function(){var d=false;try{var t=localStorage.getItem('job-app-theme');d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;}catch(e){}document.documentElement.classList.toggle('dark',d);})();`

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable} ${mono.variable} dark`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
