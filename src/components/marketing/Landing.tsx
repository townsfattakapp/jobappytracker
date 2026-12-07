'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import BrandLogo from '../BrandLogo'
import ProductShowcase from './ProductShowcase'
import {
  HeadlineSwoosh,
  SpotInterviewArt,
  SpotResumeArt,
  SpotRoadmapArt,
} from './EditorialArt'
import { PLANS } from '../../lib/billing/plan'
import { usePricing } from '../../lib/billing/usePricing'
import PlanCards from '../PlanCards'
import CompanyLogo from '../jobs/CompanyLogo'
import { fetchHiringCompanies, type HiringCompanyDto } from '../../lib/jobs/client'
import { MARKETING_STATS } from '../../data/marketingCurriculum'
import './landing.css'

const PILLARS = [
  {
    num: '01',
    tone: 'amber',
    area: 'ATS Resume Check',
    art: SpotResumeArt,
    title: 'Stop getting filtered silently',
    body: 'Compare your resume against live company roles and rewrite weak bullets with quantified scope.',
  },
  {
    num: '02',
    tone: 'cobalt',
    area: 'Daily Study Plan',
    art: SpotRoadmapArt,
    title: 'One roadmap across 157 tracks',
    body: 'Study DSA, System Design, Backend, and GenAI in daily blocks with runnable labs and built-in review.',
  },
  {
    num: '03',
    tone: 'emerald',
    area: 'Voice AI Mocks',
    art: SpotInterviewArt,
    title: 'Rehearse follow-ups out loud',
    body: 'Practice realistic coding and architecture rounds with follow-up probes and a clear scorecard.',
  },
] as const

const FAQ = [
  {
    q: 'Can I explore before paying?',
    a: 'Yes. Create a free account with no card required to browse live roles, read topic guides, test sample DSA & HLD labs, and try a 15-minute mock round.',
  },
  {
    q: 'Is there any auto-renewal?',
    a: 'Never. Passes are single one-time payments for 90 days, 180 days, or 1 year via Razorpay.',
  },
  {
    q: 'Do I need my own AI keys?',
    a: 'No. Voice mocks, resume checks, and hints work automatically, with optional encrypted BYOK in Settings.',
  },
]

interface LiveStats {
  openings: number | null
  companies: number | null
}

function LiveHiringLine() {
  const [stats, setStats] = useState<LiveStats | null>(null)
  const [companies, setCompanies] = useState<HiringCompanyDto[]>([])

  useEffect(() => {
    let cancelled = false
    fetch('/api/platform/stats', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: LiveStats | null) => {
        if (!cancelled && d) setStats(d)
      })
      .catch(() => undefined)
    fetchHiringCompanies({}, 10)
      .then((list) => {
        if (!cancelled) setCompanies(list)
      })
      .catch(() => undefined)
    return () => {
      cancelled = true
    }
  }, [])

  if (!stats?.openings && companies.length === 0) return null

  return (
    <div className="lp-hiring-line">
      <p className="lp-hiring-caption">
        {stats?.openings ? `${stats.openings.toLocaleString('en-IN')} active openings` : 'Direct company feeds'}
        {stats?.companies ? ` across ${stats.companies.toLocaleString('en-IN')} companies` : ''}
      </p>
      {companies.length > 0 && (
        <ul className="lp-logo-row" aria-label="Companies with open roles">
          {companies.map((c) => (
            <li key={c.id}>
              <CompanyLogo company={c} size={18} />
              <span>{c.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function Landing() {
  const { pricing } = usePricing()
  const fromPrice = pricing.plans[0]?.priceLabel ?? `₹${PLANS[0].priceInr}`
  const [scrolled, setScrolled] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="lp">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className={`lp-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="lp-container lp-nav-inner">
          <a href="/?home=1" className="lp-nav-brand" aria-label="Prep by EVOLW home">
            <BrandLogo size={26} />
          </a>
          <nav className="lp-nav-links" aria-label="Site">
            <a href="#product">Workspace</a>
            <a href="#why">How it works</a>
            <a href="#pricing">Passes</a>
            <a href="/referrer">Referrers</a>
          </nav>
          <div className="lp-nav-actions">
            <button
              type="button"
              className="lp-theme-toggle"
              aria-label="Toggle light and dark mode"
              title="Toggle light and dark mode"
              onClick={() => {
                const dark = document.documentElement.classList.toggle('dark')
                try {
                  localStorage.setItem('job-app-theme', dark ? 'dark' : 'light')
                } catch {
                  /* Storage unavailable. */
                }
              }}
            >
              <Sun size={15} className="lp-theme-sun" aria-hidden="true" />
              <Moon size={15} className="lp-theme-moon" aria-hidden="true" />
            </button>
            <a href="/app?mode=signin" className="lp-link">
              Sign in
            </a>
            <a href="/app?mode=signup" className="btn btn-primary btn-sm">
              Start free
            </a>
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* 1. Focused Hero */}
        <section className="lp-hero">
          <div className="lp-container lp-hero-grid">
            <div className="lp-hero-copy">
              <p className="lp-kicker">Engineering Interview Workspace</p>
              <h1>
                Prepare focused. Pass the rounds that{' '}
                <span className="lp-headline-emphasis">
                  matter.
                  <HeadlineSwoosh />
                </span>
              </h1>
              <p className="lp-lede">
                Fix resume gaps against live roles, study {MARKETING_STATS.tracksCount} structured tracks, and practice voice mock interviews in one tab.
              </p>
              <div className="lp-cta-row">
                <a href="/app?mode=signup" className="btn btn-primary lp-cta">
                  Open free workspace
                </a>
                <a href="#pricing" className="lp-secondary-link">
                  Passes from {fromPrice}
                </a>
              </div>
              <p className="lp-hero-footnote">
                No credit card required · Free sample studios &amp; live roles included
              </p>
            </div>
            <div className="lp-hero-visual">
              <div className="lp-visual-backdrop" aria-hidden="true" />
              <figure className="lp-hero-art-frame">
                <img
                  src="/art/hero-studio.jpg"
                  alt="Editorial illustration showing scattered interview preparation transformed into structured code blocks, system architecture, and steady career progress"
                  width={1280}
                  height={720}
                  className="lp-hero-art-img"
                />
              </figure>
            </div>
          </div>
        </section>

        {/* 2. Interactive Product Proof */}
        <section id="product" className="lp-section lp-section-alt">
          <div className="lp-container">
            <div className="lp-section-head-left">
              <h2>Inside the workspace</h2>
              <p>Everything needed from resume screening to final interview round.</p>
            </div>
            <ProductShowcase />
            <LiveHiringLine />
          </div>
        </section>

        {/* 3. Three Visual Pillars */}
        <section id="why" className="lp-section">
          <div className="lp-container">
            <div className="lp-section-head-left">
              <h2>Built around how candidates get hired</h2>
              <p>Clear feedback on the three steps that decide most engineering loops.</p>
            </div>
            <div className="lp-editorial-grid">
              {PILLARS.map((item) => {
                const Art = item.art
                return (
                  <article key={item.num} className={`lp-editorial-col is-${item.tone}`}>
                    <div className={`lp-spot-stage is-${item.tone}`}>
                      <Art />
                    </div>
                    <div className="lp-editorial-meta">
                      <span className="lp-editorial-num">{item.num}</span>
                      <span>{item.area}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                )
              })}
            </div>
            <div className="lp-explore-bar">
              <span>{MARKETING_STATS.tracksCount} engineering tracks · {MARKETING_STATS.careerPathsCount} role blueprints · 6-language runner</span>
              <a href="/app?mode=signup" className="lp-text-cta" style={{ marginTop: 0 }}>
                Explore tracks free →
              </a>
            </div>
          </div>
        </section>

        {/* 4. Simple One-Time Pricing & Quick FAQ */}
        <section id="pricing" className="lp-section lp-section-alt">
          <div className="lp-container">
            <div className="lp-section-head-left">
              <h2>Try free. Upgrade once when ready.</h2>
              <p>
                Every pass unlocks all {MARKETING_STATS.tracksCount} labs, full ATS rewrites, and unlimited voice mocks—no auto-renewal.
              </p>
            </div>

            <PlanCards
              href="/app?mode=signup"
              ctaLabel={(plan, priced) => `Start ${plan.name} · ${priced.priceLabel}`}
            />

            <div className="lp-compact-faq">
              {FAQ.map((item, i) => (
                <div key={item.q} className={`lp-faq-item ${openFaq === i ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    aria-expanded={openFaq === i}
                  >
                    <span>{item.q}</span>
                    <span className="lp-faq-icon" aria-hidden="true">
                      {openFaq === i ? '−' : '+'}
                    </span>
                  </button>
                  <div className="lp-faq-body">
                    <p>{item.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quiet Closing Callout */}
        <section className="lp-final">
          <div className="lp-container">
            <div className="lp-final-card">
              <div>
                <h2>Start preparing in 30 seconds.</h2>
                <p>Open a free account, match your resume to live openings, and try a sample studio.</p>
              </div>
              <div className="lp-final-actions">
                <a href="/app?mode=signup" className="btn btn-primary lp-cta">
                  Create free account
                </a>
                <a href="/app?mode=signin" className="lp-secondary-link">
                  Sign in
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-container lp-footer-inner">
          <div className="lp-footer-brand">
            <BrandLogo size={24} />
            <p>
              Built by{' '}
              <a href="https://www.evolw.in" target="_blank" rel="noreferrer">
                Evolw
              </a>{' '}
              · <a href="mailto:hello@evolw.in">hello@evolw.in</a>
            </p>
          </div>
          <nav className="lp-footer-links" aria-label="Footer">
            <a href="#product">Workspace</a>
            <a href="#why">How it works</a>
            <a href="#pricing">Passes</a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/refund">Refunds</a>
            <a href="/referrer">Referrers</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
