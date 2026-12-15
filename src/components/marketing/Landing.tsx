'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, Check, Moon, Sun } from 'lucide-react'
import BrandLogo from '../BrandLogo'
import { PLAN_FEATURES, PLANS } from '../../lib/billing/plan'
import { usePricing } from '../../lib/billing/usePricing'
import PlanCards from '../PlanCards'
import { FREE_INCLUDES } from '../billing/PassPricing'
import CompanyLogo from '../jobs/CompanyLogo'
import { fetchHiringCompanies, type HiringCompanyDto } from '../../lib/jobs/client'
import { MARKETING_STATS } from '../../data/marketingCurriculum'
import './landing.css'

const SIGNUP = '/app?mode=signup'
/** Straight into Mock Interviews after signing up: the free round is the first thing a visitor is promised. */
const TRY_ROUND = '/app?mode=signup&view=mock'

const STEPS = [
  {
    title: 'Pick the round you are least sure about',
    body: 'DSA, system design, low-level design, behavioural, or a language round such as Java, React, Node or SQL. Set the level and how long the clock runs.',
    image: '/screens/interview-setup.jpg',
    alt: 'Choosing a mock interview round: DSA coding, system design, low-level design, behavioural and language rounds, with level and length settings.',
    width: 1665,
    height: 1050,
  },
  {
    title: 'Talk it through like the real thing',
    body: 'The interviewer asks one question at a time, pushes on your trade-offs and reads the code in your editor. Speak your answers or type them. Java, Python, C++, Go, TypeScript and JavaScript all run.',
    image: '/screens/interview-room.jpg',
    alt: 'A coding round in progress: the interviewer’s questions and the candidate’s answers on the left, a Java solution in the code editor on the right.',
    width: 1836,
    height: 1101,
  },
  {
    title: 'Leave with a scorecard you can act on',
    body: 'A score for each part of the round, what went well, what to fix before the real interview, and a model answer. Retake the round whenever you want.',
    image: '/screens/interview-scorecard.jpg',
    alt: 'A scorecard after a DSA round: overall score 74 with a Hire verdict, scores for problem solving, code quality, complexity, edge cases and communication.',
    width: 1344,
    height: 1140,
  },
] as const

const MORE = [
  {
    title: 'A plan for every day',
    body: `Choose a goal such as Backend Engineer or SDE-2 and get a day-by-day plan from ${MARKETING_STATS.tracksCount} tracks: DSA, system design, Java, React, Node, SQL, DevOps and more. Notes, quizzes and revision are built in.`,
  },
  {
    title: 'Your resume against the job',
    body: 'Upload your resume once. Compare it with any opening and see which requirements it misses and which bullets need rewriting.',
  },
  {
    title: 'Openings and applications in one place',
    body: 'A feed of roles from company career pages, a board for every application, and a reminder when it is time to follow up.',
  },
] as const

const FAQ = [
  {
    q: 'What do I get for free?',
    a: 'One mock interview a day at Easy level, 20 minutes long, with the full scorecard. You also get the application tracker and a sample of live openings, and you can browse every learning track. No card needed.',
  },
  {
    q: 'Will I be charged again automatically?',
    a: 'No. A pass is one payment for 90 days, 180 days or a year. When it ends, your account goes back to the free plan and keeps everything you made. Buying another pass adds its days to the end of the one you have.',
  },
  {
    q: 'How do I pay?',
    a: 'Through Razorpay, with UPI, a debit or credit card, or net banking. International cards are charged in USD, AED, GBP or EUR. Access starts the moment the payment goes through, and the receipt comes by email.',
  },
  {
    q: 'What if something goes wrong with my payment?',
    a: 'If you are charged twice, or your pass does not switch on, we refund you in full. If you change your mind within 48 hours and have not used a mock interview, write to hello@evolw.in and we will look at it.',
  },
  {
    q: 'Is the AI interviewer like a real one?',
    a: 'It follows the shape of a real round: one question at a time, follow-ups when an answer is thin, a clock, and a scorecard at the end. It is still practice, not a person. Use it to get the repetitions in before the rounds that count.',
  },
  {
    q: 'Do I need my own AI key?',
    a: 'No. AI is included. If you would rather use your own key from Groq, Gemini, Mistral, OpenRouter or OpenAI, you can add it in Settings. It is stored encrypted and used only for your account.',
  },
]

interface LiveStats {
  openings: number | null
  companies: number | null
}

/** Live numbers from the job catalogue; renders nothing until there is something real to show. */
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
        {stats?.openings ? `${stats.openings.toLocaleString('en-IN')} open roles right now` : 'Roles from company career pages'}
        {stats?.companies ? ` at ${stats.companies.toLocaleString('en-IN')} companies` : ''}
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

/** Phone captures of the same screens (390 px wide at 2x), served to small screens where the desktop capture would be unreadable. */
const PHONE = { width: 780, height: 1560 }
const phoneSrc = (src: string) => src.replace(/\.jpg$/, '-m.jpg')

function Shot({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  return (
    <figure className="lp-shot">
      <picture>
        <source media="(max-width: 640px)" srcSet={phoneSrc(src)} width={PHONE.width} height={PHONE.height} />
        <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      </picture>
    </figure>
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
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className={`lp-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="lp-container lp-nav-inner">
          <a href="/?home=1" className="lp-nav-brand" aria-label="Prep by EVOLW home">
            <BrandLogo size={26} />
          </a>
          <nav className="lp-nav-links" aria-label="Site">
            <a href="#how">How it works</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">Questions</a>
            <a href="/referrer">For referrers</a>
          </nav>
          <div className="lp-nav-actions">
            <button
              type="button"
              className="lp-theme-toggle"
              aria-label="Switch between light and dark"
              title="Switch between light and dark"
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
            <a href={TRY_ROUND} className="btn btn-primary btn-sm lp-nav-cta">
              Try it free
            </a>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="lp-hero2">
          <div className="lp-container">
            <div className="lp-hero2-copy">
              <p className="lp-eyebrow">For software engineers with interviews coming up</p>
              <h1>Rehearse the interview before it counts.</h1>
              <p className="lp-lede">
                Take a timed mock round with an AI interviewer who asks follow-ups the way a real one does. Write and run your code in the same window, then get
                a scorecard that tells you exactly what to fix.
              </p>
              <div className="lp-cta-row">
                <a href={TRY_ROUND} className="btn btn-primary lp-cta">
                  Try a free mock interview <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a href="#pricing" className="lp-secondary-link">
                  Passes from {fromPrice}
                </a>
              </div>
              <p className="lp-hero-footnote">One free 20-minute round every day. No card needed.</p>
            </div>
            <div className="lp-hero2-visual">
              <div className="lp-window">
                <div className="lp-window-bar" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <em>DSA coding · Medium · 30 min</em>
                </div>
                <picture>
                  <source media="(max-width: 640px)" srcSet="/screens/interview-room-m.jpg" width={PHONE.width} height={PHONE.height} />
                  <img
                    src="/screens/interview-room.jpg"
                    alt="A coding round in progress: the interviewer asks for the indices of two numbers that add up to a target, the candidate explains a brute-force idea, and a Java HashMap solution sits in the editor."
                    width={1836}
                    height={1101}
                    fetchPriority="high"
                  />
                </picture>
              </div>
            </div>
          </div>
        </section>

        <section className="lp-proof">
          <div className="lp-container">
            <LiveHiringLine />
          </div>
        </section>

        <section id="how" className="lp-section">
          <div className="lp-container">
            <div className="lp-head">
              <h2>How a round works</h2>
              <p>Three steps, about as long as a real round. You can do one tonight.</p>
            </div>
            <ol className="lp-steps">
              {STEPS.map((step, i) => (
                <li key={step.title} className="lp-step">
                  <div className="lp-step-copy">
                    <span className="lp-step-num" aria-hidden="true">
                      {i + 1}
                    </span>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                    {i === STEPS.length - 1 && (
                      <a href={TRY_ROUND} className="lp-text-cta">
                        Try one free <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                  <Shot src={step.image} alt={step.alt} width={step.width} height={step.height} />
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="lp-section lp-section-alt">
          <div className="lp-container">
            <div className="lp-head">
              <h2>The rest of your prep, in the same tab</h2>
              <p>The interview is the last step. These cover the weeks before it.</p>
            </div>
            <div className="lp-more">
              {MORE.map((item) => (
                <article key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="lp-section">
          <div className="lp-container">
            <div className="lp-head">
              <h2>Start free. Pay once when you are ready.</h2>
              <p>Every pass unlocks everything. Pick the length that matches your job search. Nothing renews on its own.</p>
            </div>

            <PlanCards href={SIGNUP} ctaLabel={(plan, priced) => `Get ${plan.name} for ${priced.priceLabel}`} />

            <div className="lp-includes">
              <div>
                <h3>Free, every day</h3>
                <ul>
                  {FREE_INCLUDES.map((f) => (
                    <li key={f}>
                      <Check size={15} aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a href={SIGNUP} className="btn btn-ghost lp-includes-cta">
                  Start free
                </a>
              </div>
              <div>
                <h3>Every pass adds</h3>
                <ul>
                  {PLAN_FEATURES.map((f) => (
                    <li key={f}>
                      <Check size={15} aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="lp-section lp-section-alt">
          <div className="lp-container lp-faq2">
            <div className="lp-head">
              <h2>Questions people ask before paying</h2>
              <p>
                Anything else? Write to <a href="mailto:hello@evolw.in">hello@evolw.in</a>.
              </p>
            </div>
            <div className="lp-compact-faq">
              {FAQ.map((item, i) => (
                <div key={item.q} className={`lp-faq-item ${openFaq === i ? 'is-open' : ''}`}>
                  <button type="button" onClick={() => setOpenFaq(openFaq === i ? null : i)} aria-expanded={openFaq === i} aria-controls={`faq-${i}`}>
                    <span>{item.q}</span>
                    <span className="lp-faq-icon" aria-hidden="true">
                      {openFaq === i ? '−' : '+'}
                    </span>
                  </button>
                  <div className="lp-faq-body" id={`faq-${i}`}>
                    <p>{item.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-final">
          <div className="lp-container">
            <div className="lp-final-card">
              <div>
                <h2>Do one round tonight. See where you stand.</h2>
                <p>Twenty minutes, a real clock and an honest scorecard. Free, and no card needed.</p>
              </div>
              <div className="lp-final-actions">
                <a href={TRY_ROUND} className="btn btn-primary lp-cta">
                  Try a free mock interview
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
              Made by{' '}
              <a href="https://www.evolw.in" target="_blank" rel="noreferrer">
                Evolw
              </a>{' '}
              · <a href="mailto:hello@evolw.in">hello@evolw.in</a>
            </p>
          </div>
          <nav className="lp-footer-links" aria-label="Footer">
            <a href="#how">How it works</a>
            <a href="#pricing">Pricing</a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/refund">Refunds</a>
            <a href="/contact">Contact</a>
            <a href="/referrer">For referrers</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
