import type { Metadata } from 'next'
import Landing from '../components/marketing/Landing'
import { HomepageJsonLd } from '../components/seo/JsonLd'

export const metadata: Metadata = {
  title: 'Prep by EVOLW: mock interviews for software, data and AI jobs',
  description:
    'Timed mock interviews for software, data and AI roles with an AI interviewer that asks follow-ups, an editor that runs Java, Python, SQL and more, and a scorecard after every round. One free round a day; passes from ₹299, paid once.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Prep by EVOLW: mock interviews for software, data and AI jobs',
    description:
      'Timed mock interviews for software, data and AI roles with an AI interviewer that asks follow-ups, an editor that runs Java, Python, SQL and more, and a scorecard after every round. One free round a day; passes from ₹299, paid once.',
    type: 'website',
    url: '/',
    images: [{ url: '/screens/og-interview.jpg', width: 1800, height: 945, alt: 'A mock coding interview in Prep: the interviewer’s question beside a Java solution in the editor' }],
  },
}

export default function HomePage() {
  return (
    <>
      <HomepageJsonLd />
      <Landing />
    </>
  )
}
