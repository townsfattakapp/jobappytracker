'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, BadgeCheck, Check, ClipboardList, MessagesSquare, Mic, Moon, Search, Sun } from 'lucide-react'
import BrandLogo from '../BrandLogo'
import { PLAN_FEATURES, PLANS } from '../../lib/billing/plan'
import { usePricing } from '../../lib/billing/usePricing'
import PlanCards from '../PlanCards'
import { FREE_INCLUDES } from '../billing/PassPricing'
import CompanyLogo from '../jobs/CompanyLogo'
import { fetchSpotlight, openingPlace, type SpotlightResponse } from '../../lib/jobs/client'
import { MARKETING_STATS } from '../../data/marketingCurriculum'
import { COMMUNITY_HIRES, communityHiresFigure, communityHiresNote } from '../../lib/communityProof'
import './landing.css'

const SIGNUP = '/app?mode=signup'
/** Straight into Mock Interviews after signing up: the free round is the first thing a visitor is promised. */
const TRY_ROUND = '/app?mode=signup&view=mock'

const STEPS = [
  {
    title: 'Pick the round you are least sure about',
    body: 'DSA, system design, SQL with a business case, statistics and ML, data pipelines, behavioural, or a language round such as Java, React or Python. Set the level and how long the clock runs.',
    image: '/screens/interview-setup.jpg',
    alt: 'Choosing a mock interview round: DSA coding, system design, low-level design, behavioural and language rounds, with level and length settings.',
    width: 1665,
    height: 1050,
  },
  {
    title: 'Talk it through like the real thing',
    body: 'The interviewer asks one question at a time, pushes on your trade-offs and reads the code in your editor. Speak your answers or type them. Java, Python, C++, Go, TypeScript, JavaScript and SQL all run.',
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
    body: `Choose a goal such as Data Analyst, Backend Engineer or ML Engineer and get a day-by-day plan from ${MARKETING_STATS.tracksCount} tracks: DSA, system design, SQL, Excel, Power BI, Python, statistics, machine learning, cloud and more. Lessons, worked examples, quizzes and revision are built in.`,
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

/** The careers Prep covers: what to learn, which interview to rehearse, and where a free round starts. */
const ROLES = [
  {
    title: 'Software engineering',
    who: 'SDE, backend, frontend, full stack',
    learn: 'DSA, system design (HLD and LLD), Java, Python, JavaScript, React, Node and SQL',
    rehearse: 'DSA coding, system design, low-level design, machine coding and language rounds',
    round: 'dsa',
  },
  {
    title: 'Data analytics',
    who: 'Data analyst, business analyst, BI analyst',
    learn: 'Excel, SQL for analytics, Power BI, Tableau, statistics and business metrics',
    rehearse: 'SQL with a business case, and analytics case studies on metrics and A/B tests',
    round: 'data-analyst',
  },
  {
    title: 'Data science and AI',
    who: 'Data scientist, ML engineer, AI engineer',
    learn: 'Python, pandas, statistics, machine learning, deep learning, LLMs and RAG',
    rehearse: 'Statistics and ML, and ML and GenAI engineering rounds',
    round: 'data-science',
  },
  {
    title: 'Data engineering',
    who: 'Data engineer, analytics engineer',
    learn: 'Advanced SQL, data modelling, warehousing, Spark, Kafka, Airflow and dbt',
    rehearse: 'SQL, pipeline design and data modelling rounds',
    round: 'data-engineering',
  },
  {
    title: 'Cloud and DevOps',
    who: 'DevOps, SRE, cloud engineer',
    learn: 'Linux, Docker, Kubernetes, AWS, Azure, CI/CD and observability',
    rehearse: 'DevOps and cloud rounds with a live incident to talk through',
    round: 'devops',
  },
  {
    title: 'Mobile and security',
    who: 'Android, iOS, Flutter, security engineer',
    learn: 'Android, iOS, Flutter, React Native, security foundations and threat modelling',
    rehearse: 'A mock interview on any of these tracks',
    round: null,
  },
] as const

function Roles() {
  return (
    <section id="roles" className="lp-section">
      <div className="lp-container">
        <div className="lp-head">
          <h2>Prep for the job you want, in tech or data</h2>
          <p>
            Pick your role when you sign up. Prep builds your study plan from it, starts your first mock interview on the round that role faces, and ranks live
            openings for it.
          </p>
        </div>
        <ul className="lp-roles">
          {ROLES.map((r) => (
            <li key={r.title} className="lp-role">
              <h3>{r.title}</h3>
              <p className="lp-role-who">{r.who}</p>
              <dl>
                <div>
                  <dt>Learn</dt>
                  <dd>{r.learn}</dd>
                </div>
                <div>
                  <dt>Rehearse</dt>
                  <dd>{r.rehearse}</dd>
                </div>
              </dl>
              <a href={r.round ? `${TRY_ROUND}&round=${r.round}` : SIGNUP} className="lp-text-cta">
                {r.round ? 'Try this round free' : 'Start free'} <ArrowRight size={14} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const FAQ = [
  {
    q: 'Is Prep only for software engineers?',
    a: `No. It covers software engineering, data analytics, data science and AI, data engineering, cloud and DevOps, mobile and security: ${MARKETING_STATS.tracksCount} learning tracks, mock interview rounds for each kind of role, and live openings across these roles. Pick your role when you sign up and the study plan, your first interview round and the job list follow it.`,
  },
  {
    q: 'What do I get for free?',
    a: 'One mock interview a day at Easy level, 20 minutes long, with the full scorecard. You also get the application tracker and a sample of live openings, and you can browse every learning track. No card needed.',
  },
  {
    q: 'How do referrals work?',
    a: 'Open a job and run the free readiness check: it shows what your resume is missing for that role. With a pass you can then send a request. A verified employee at that company reviews your profile, can message you with questions and tips on what to strengthen, and if they agree you are a fit, refers you through their company’s own system. A referral is not an offer: the company still runs its own interviews.',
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
  learners: number | null
  mockRounds: number | null
  offersRecorded: number | null
  referralsSubmitted: number | null
}

/**
 * A live figure is shown only once it is large enough to mean something; it is never rounded up or padded.
 * Every number comes from /api/platform/stats, which counts real rows.
 */
const PROOF_MIN = { learners: 500, mockRounds: 100, offersRecorded: 25, referralsSubmitted: 25 } as const

const fmt = (n: number) => n.toLocaleString('en-IN')

/** Stats and the company spotlight, fetched once for the whole page. */
function useLiveData() {
  const [stats, setStats] = useState<LiveStats | null>(null)
  const [spotlight, setSpotlight] = useState<SpotlightResponse | null>(null)
  useEffect(() => {
    let cancelled = false
    fetch('/api/platform/stats', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: LiveStats | null) => {
        if (!cancelled && d) setStats(d)
      })
      .catch(() => undefined)
    fetchSpotlight()
      .then((d) => {
        if (!cancelled) setSpotlight(d)
      })
      .catch(() => undefined)
    return () => {
      cancelled = true
    }
  }, [])
  return { stats, spotlight }
}

/** The community's hires: credited to the community, with where the count comes from and the disclaimer at the same size. */
function CommunityProof() {
  const channel = COMMUNITY_HIRES.url ? (
    <a href={COMMUNITY_HIRES.url} target="_blank" rel="noopener noreferrer">
      our community
    </a>
  ) : (
    'our community'
  )
  return (
    <div className="lp-community">
      <p className="lp-community-figure">{communityHiresFigure()}</p>
      <div className="lp-community-text">
        <p className="lp-community-claim">people from {channel} have shared that they got hired.</p>
        <p className="lp-community-note">{communityHiresNote()}</p>
      </div>
    </div>
  )
}

/** Live proof under the hero: real counts only, each shown once it passes its minimum. Renders nothing until there is something real. */
function ProofLine({ stats, spotlight }: { stats: LiveStats | null; spotlight: SpotlightResponse | null }) {
  const figures: { value: number; label: string }[] = []
  const openings = stats?.openings || spotlight?.openings || 0
  const companies = stats?.companies || spotlight?.hiringCompanies || 0
  if (openings > 0) figures.push({ value: openings, label: companies > 0 ? `open roles at ${fmt(companies)} companies` : 'open roles right now' })
  if ((stats?.mockRounds ?? 0) >= PROOF_MIN.mockRounds) figures.push({ value: stats!.mockRounds!, label: 'mock interviews practised' })
  if ((stats?.offersRecorded ?? 0) >= PROOF_MIN.offersRecorded) figures.push({ value: stats!.offersRecorded!, label: 'offers recorded by learners' })
  if ((stats?.referralsSubmitted ?? 0) >= PROOF_MIN.referralsSubmitted) figures.push({ value: stats!.referralsSubmitted!, label: 'referrals sent by verified employees' })
  if ((stats?.learners ?? 0) >= PROOF_MIN.learners) figures.push({ value: stats!.learners!, label: 'people preparing on Prep' })
  const logos = spotlight?.companies ?? []
  if (!figures.length && !logos.length) return null
  return (
    <div className="lp-hiring-line">
      {figures.length > 0 && (
        <div className="lp-proof-row">
          <dl className="lp-proof-figures">
            {figures.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{fmt(f.value)}</dd>
              </div>
            ))}
          </dl>
          <p className="lp-proof-live">
            <span aria-hidden="true" /> Live, and counting
          </p>
        </div>
      )}
      {logos.length > 0 && (
        <ul className="lp-logo-row" aria-label="Companies with open roles right now">
          {logos.map((c) => (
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

/** Live openings at well-known companies. Every card links to sign-up and then straight to that job. */
function DreamJobs({ spotlight }: { spotlight: SpotlightResponse | null }) {
  const list = (spotlight?.companies ?? []).filter((c) => c.openings.length > 0)
  if (!list.length) return null
  return (
    <section id="openings" className="lp-section">
      <div className="lp-container">
        <div className="lp-head">
          <h2>Your next job could be at one of these</h2>
          <p>
            Live openings at companies people aim for, read from each company’s own careers page
            {spotlight!.openings > 0 ? `: ${fmt(spotlight!.openings)} roles right now` : ''}. Pick the one you want, and Prep gets you ready for exactly that role.
          </p>
        </div>
        <ul className="lp-dream-grid">
          {list.map((c) => (
            <li key={c.id} className="lp-dream-card">
              <div className="lp-dream-head">
                <CompanyLogo company={c} size={36} />
                <div>
                  <h3>{c.name}</h3>
                  <p>
                    {c.jobCount} open {c.jobCount === 1 ? 'role' : 'roles'}
                  </p>
                </div>
              </div>
              <ul className="lp-dream-roles">
                {c.openings.map((o) => (
                  <li key={o.id}>
                    <a href={`/app?mode=signup&job=${encodeURIComponent(o.id)}`}>
                      <span className="lp-dream-title">{o.title}</span>
                      {openingPlace(o) && <span className="lp-dream-place">{openingPlace(o)}</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className="lp-dream-foot">
          <a href="/app?mode=signup&view=jobs" className="btn btn-primary">
            See every opening <ArrowRight size={16} aria-hidden="true" />
          </a>
          <p>Each role links to the company’s own posting, and the list changes daily. Prep is not affiliated with these companies.</p>
        </div>
      </div>
    </section>
  )
}

const PATH = [
  { icon: Search, title: 'Pick the job you want', body: 'Every opening comes from the company’s own careers page, with the skills it asks for spelled out.' },
  { icon: ClipboardList, title: 'Get a plan for that job', body: 'Prep compares the role with your resume and what you have studied, then lays out what to work on, day by day.' },
  { icon: Mic, title: 'Rehearse that interview', body: 'A mock interview built from the job description: your projects, the fundamentals and the technical round it is likely to have.' },
  { icon: MessagesSquare, title: 'Get referred by someone inside', body: 'A verified employee at the company reviews your profile, can tell you what to strengthen, and refers you through their company’s own system.' },
] as const

/** From a job you want to a referral, and what the referrer actually does. */
function ReferralPath() {
  return (
    <section id="referrals" className="lp-section">
      <div className="lp-container">
        <div className="lp-head">
          <h2>From the job you want to a referral from inside</h2>
          <p>A referral puts your resume in front of a person instead of a pile. Prep gets you ready for the role first, so the person who refers you can stand behind it.</p>
        </div>
        <ol className="lp-path">
          {PATH.map(({ icon: Icon, title, body }, i) => (
            <li key={title}>
              <span className="lp-path-icon" aria-hidden="true">
                <Icon size={18} />
              </span>
              <span className="lp-path-step">Step {i + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
        <div className="lp-referrer">
          <div>
            <h3>A referrer who guides you, not just a link</h3>
            <p>Your referrer works at the company you are applying to. They decide on every request themselves and talk to you before they put your name forward.</p>
          </div>
          <ul>
            <li>
              <BadgeCheck size={16} aria-hidden="true" />
              <span>
                <strong>Checked before you ask.</strong> A free readiness check shows what your resume is missing for that role and what to fix first.
              </span>
            </li>
            <li>
              <BadgeCheck size={16} aria-hidden="true" />
              <span>
                <strong>Verified employees only.</strong> Every referrer’s employment is confirmed before they can take a request.
              </span>
            </li>
            <li>
              <BadgeCheck size={16} aria-hidden="true" />
              <span>
                <strong>Guidance by message.</strong> They can ask about your work and tell you what their team looks for, inside Prep.
              </span>
            </li>
            <li>
              <BadgeCheck size={16} aria-hidden="true" />
              <span>
                <strong>Fair on credits.</strong> If no referrer can take your request, the credit comes back to you.
              </span>
            </li>
          </ul>
          <p className="lp-referrer-note">Referral requests come with a pass. A referral is not a job offer: the company still runs its own interviews.</p>
        </div>
      </div>
    </section>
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
  const { stats, spotlight } = useLiveData()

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
            {(spotlight?.companies ?? []).some((c) => c.openings.length > 0) && <a href="#openings">Openings</a>}
            <a href="#how">How it works</a>
            <a href="#referrals">Referrals</a>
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
              <p className="lp-eyebrow">For software, data and AI jobs, with interviews coming up</p>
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
            <CommunityProof />
            <ProofLine stats={stats} spotlight={spotlight} />
          </div>
        </section>

        <Roles />

        <DreamJobs spotlight={spotlight} />

        <section id="how" className="lp-section lp-section-alt">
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

        <ReferralPath />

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
