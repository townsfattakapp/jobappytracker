import type { AIMessage } from '../aiGatewayClient'
import type { InterviewDimension, InterviewTurn, MockInterviewSummary } from '../../types'

export type RoundGroup = 'Coding' | 'Design' | 'Behavioural' | 'Technical' | 'Curriculum' | string

export interface InterviewRound {
  id: string
  label: string
  group: RoundGroup
  /** Learning-track family for browsing the curriculum interview catalogue. */
  family?: string
  /** One-line description shown on the setup card. */
  blurb: string
  /** What a good interviewer covers; injected into the interviewer brief. */
  brief: string
  /** Learner works in the code editor during this round. */
  coding?: boolean
  /** Learner sketches a Mermaid diagram during this round. */
  design?: boolean
  defaultLanguage?: string
  dimensions: string[]
  /** Whole-area rounds: the tracks of a learning-track family with a few topics each; the interviewer works through them. */
  syllabus?: SyllabusArea[]
  /** Overrides the default question budget, for rounds with a different shape (one build over the whole round). */
  budget?: string
  /** Title the interviewer introduces themselves with, when the group default does not fit. */
  interviewerTitle?: string
}

export interface SyllabusArea {
  title: string
  topics: string[]
}

export const ROUNDS: InterviewRound[] = [
  {
    id: 'dsa',
    label: 'DSA coding',
    group: 'Coding',
    blurb: 'One or two algorithm problems, solved live in the editor with complexity discussion.',
    brief:
      'Run a data-structures and algorithms coding round. Pick problems of the requested difficulty in the style of product-company interviews (arrays, strings, hashing, two pointers, trees, graphs, DP, heaps). Give the problem statement with an example. Expect the candidate to clarify, think aloud, write working code in the editor, walk through a dry run, state time and space complexity, and handle edge cases. Push for a better approach when the first one is brute force. Ask a second problem only if time allows.',
    coding: true,
    defaultLanguage: 'java',
    dimensions: ['Problem solving', 'Code quality', 'Complexity analysis', 'Edge cases and testing', 'Communication'],
  },
  {
    id: 'system-design',
    label: 'System design (HLD)',
    group: 'Design',
    blurb: 'Design a product at scale: requirements, architecture, data, trade-offs.',
    brief:
      'Run a high-level system design round for a well-known product (for example a URL shortener, news feed, chat, ride matching, file storage, rate limiter, notification system, or a payments ledger). Start with a short prompt, then expect the candidate to gather functional and non-functional requirements, estimate scale, propose a high-level architecture, choose data stores, and deep dive into one or two components (consistency, caching, sharding, queues, failure handling). Probe trade-offs; ask "what breaks at 10x?". The candidate can share a Mermaid diagram; comment on it.',
    design: true,
    dimensions: ['Requirements and scoping', 'High-level architecture', 'Deep dive and trade-offs', 'Scalability and reliability', 'Communication'],
  },
  {
    id: 'lld',
    label: 'Low-level design',
    group: 'Design',
    blurb: 'Classes, interfaces and patterns for a bounded problem such as a parking lot.',
    brief:
      'Run a low-level (object-oriented) design round: a bounded problem such as a parking lot, elevator, library, splitwise, vending machine, or a cache with eviction. Expect requirements, entities and relationships, class or interface sketches with responsibilities, use of suitable patterns (strategy, observer, factory, state), concurrency considerations where relevant, and extensibility. The candidate can share code or a class diagram.',
    coding: true,
    defaultLanguage: 'java',
    dimensions: ['Requirements and modelling', 'Class design and patterns', 'Extensibility', 'Concurrency and edge cases', 'Communication'],
  },
  {
    id: 'behavioral',
    label: 'Behavioural (STAR)',
    group: 'Behavioural',
    blurb: 'Leadership-principle style questions about ownership, conflict and impact.',
    brief:
      'Run a behavioural round in the style of product-company hiring managers. Ask about ownership, conflict, failure, ambiguity, mentoring, disagree-and-commit, delivering under pressure, and impact. Expect STAR-structured answers with concrete details and numbers; probe for the candidate\'s personal contribution ("what did you do, specifically?"), the outcome, and what they would do differently. Do not accept vague or hypothetical answers.',
    dimensions: ['Structure (STAR)', 'Impact and results', 'Ownership', 'Self-awareness', 'Communication'],
  },
  {
    id: 'hr-negotiation',
    label: 'HR round & salary negotiation',
    group: 'Behavioural',
    interviewerTitle: 'HR Partner',
    blurb: 'Tell me about yourself, why you are leaving, notice period, current and expected CTC, then an offer to negotiate.',
    brief:
      'Run the HR and offer round as it happens at Indian tech companies. Cover: tell me about yourself; why this role and why you are leaving your current job; a career gap or short stint if they mention one; notice period (30, 60 or 90 days), whether it can be bought out or shortened, and any other offers in hand; current CTC and its split (fixed, variable, joining bonus, ESOPs or RSUs and their vesting), expected CTC and how they arrived at it; relocation or work-from-office preferences; and background verification. Expect honest, specific, composed answers: a crisp self-introduction tied to the role, no badmouthing of the current employer, a justified expected range rather than a single number pulled from the air. In the last third, make a verbal offer clearly below the expectation they stated (give fixed, variable and joining bonus separately) and see how they negotiate: do they thank you, anchor on market data or a competing offer, negotiate total compensation and other levers (joining bonus, notice buyout, start date, level), stay polite, and avoid ultimatums or bluffs. Push back once, realistically, before closing.',
    budget: '5 to 7 questions, then the offer and one round of negotiation',
    dimensions: ['Self-introduction and story', 'Motivation and fit', 'CTC and notice-period answers', 'Negotiation', 'Professionalism'],
  },
  {
    id: 'project-deep-dive',
    label: 'Project deep dive (hiring manager)',
    group: 'Behavioural',
    blurb: 'Walk through a project you built; expect drilling on your part, decisions, failures and impact.',
    brief:
      'Run a hiring-manager project deep dive. Ask the candidate to pick the project they are proudest of (from work, an internship or college) and explain the problem, the users and the outcome in two minutes. Then drill down: the architecture and which parts they personally built versus the team; one key technical decision, the alternatives and why they chose it; the hardest bug or incident and how they found the root cause; how they tested and shipped it; numbers that show impact (latency, cost, users, revenue, time saved); a disagreement with a teammate or manager and how it ended; what they would change if they rebuilt it today; and how it would need to change at 10x the load. Follow the thread of their answers, ask "what did you do, specifically?" whenever they say "we", and notice claims that do not add up. Do not accept buzzwords without mechanism.',
    budget: '1 project explored in depth through 6 to 8 probing questions',
    dimensions: ['Ownership and contribution', 'Technical depth', 'Decisions and trade-offs', 'Impact and metrics', 'Communication'],
  },
  {
    id: 'machine-coding',
    label: 'Machine coding',
    group: 'Coding',
    blurb: 'Build a small working application in the editor in one sitting: clean, modular and extensible.',
    brief:
      'Run a machine-coding round in the format common at Indian product companies: the candidate builds a small, working, in-memory application in one sitting. Pick one problem suited to the level (for example a parking lot, an expense-sharing app with balances and settle-up, snake and ladder, an in-memory key-value store with TTL, a rate limiter, a library or movie-ticket booking system, a meeting-room scheduler, or a cab booking service). Give a short spec: the entities, the must-have operations with input and output examples, and two optional extensions; keep the extensions back until the core works. Expect the candidate to clarify, outline the classes and their responsibilities first, then write runnable, modular code in the editor with a main or driver that exercises the flows, handle invalid input with clear errors, and avoid over-engineering. Check in at intervals ("where are you now?"), ask them to run it, then near the end ask for a demo walk-through and add one extension to see how easily the design absorbs it. Judge working code first, then modelling, naming and extensibility.',
    coding: true,
    defaultLanguage: 'java',
    budget: '1 machine-coding problem built over the whole round, plus one extension near the end',
    interviewerTitle: 'Machine Coding Interviewer',
    dimensions: ['Working, runnable code', 'Modelling and modularity', 'Extensibility', 'Code quality and naming', 'Edge cases and validation'],
  },
  {
    id: 'java',
    label: 'Core Java',
    group: 'Technical',
    blurb: 'JVM, collections, concurrency, streams and design questions.',
    brief:
      'Run a Core Java technical round: JVM memory and garbage collection, equals/hashCode, collections internals (HashMap, ConcurrentHashMap), generics, immutability, exceptions, Java 8+ features (streams, Optional, records), concurrency (threads, executors, synchronized vs locks, volatile, CompletableFuture) and a small coding exercise. Probe for the "why" behind each answer.',
    coding: true,
    defaultLanguage: 'java',
    dimensions: ['Depth of knowledge', 'Accuracy', 'Practical experience', 'Code and problem solving', 'Communication'],
  },
  {
    id: 'javascript',
    label: 'JavaScript & TypeScript',
    group: 'Technical',
    blurb: 'Event loop, closures, prototypes, async, and TypeScript types.',
    brief:
      'Run a JavaScript and TypeScript technical round: event loop and microtasks, closures and scope, this binding, prototypes and classes, promises and async/await, error handling, modules, common output-prediction snippets, and TypeScript generics, narrowing, utility types. Include one small coding exercise (debounce, deep clone, promise pool, or similar).',
    coding: true,
    defaultLanguage: 'javascript',
    dimensions: ['Depth of knowledge', 'Accuracy', 'Practical experience', 'Code and problem solving', 'Communication'],
  },
  {
    id: 'react',
    label: 'React & Next.js',
    group: 'Technical',
    blurb: 'Rendering, hooks, state, performance and Next.js data fetching.',
    brief:
      'Run a React and Next.js round: reconciliation and rendering, hooks rules and pitfalls (useEffect dependencies, stale closures), state management choices, memoisation, performance profiling, accessibility, testing, and Next.js app router concepts (server components, data fetching, caching, streaming). Ask the candidate to sketch a component or hook in the editor when useful.',
    coding: true,
    defaultLanguage: 'typescript',
    dimensions: ['Depth of knowledge', 'Accuracy', 'Practical experience', 'Code and problem solving', 'Communication'],
  },
  {
    id: 'node',
    label: 'Node.js & backend',
    group: 'Technical',
    blurb: 'Event loop, streams, APIs, auth, caching and reliability.',
    brief:
      'Run a Node.js and backend round: event loop phases, streams and backpressure, clustering, REST and API design, authentication and authorization, validation, caching, rate limiting, idempotency, message queues, observability, and failure handling. Include a short design or coding exercise such as a middleware, a retry with backoff, or an idempotent endpoint.',
    coding: true,
    defaultLanguage: 'javascript',
    dimensions: ['Depth of knowledge', 'Accuracy', 'Practical experience', 'Code and problem solving', 'Communication'],
  },
  {
    id: 'sql',
    label: 'SQL & databases',
    group: 'Technical',
    blurb: 'Joins, window functions, indexes, transactions and schema design.',
    brief:
      'Run a SQL and databases round: joins and aggregation, window functions, query-writing exercises against a small schema you describe, indexing and query plans, normalisation, transactions and isolation levels, locking, and schema design for a given feature. Expect the candidate to write SQL in the editor and explain how it executes.',
    coding: true,
    defaultLanguage: 'sql',
    dimensions: ['Query writing', 'Indexing and performance', 'Transactions and consistency', 'Schema design', 'Communication'],
  },
  {
    id: 'cs',
    label: 'CS fundamentals',
    group: 'Technical',
    blurb: 'Operating systems, networking, DBMS and OOP basics.',
    brief:
      'Run a computer-science fundamentals round: processes and threads, scheduling, memory management and virtual memory, deadlocks, TCP vs UDP, what happens when you type a URL, HTTP and TLS, DNS, DBMS concepts (ACID, indexing, normalisation), and OOP principles. Favour "explain how it works" questions with follow-ups.',
    dimensions: ['Depth of knowledge', 'Accuracy', 'Reasoning', 'Breadth', 'Communication'],
  },
  {
    id: 'devops',
    label: 'DevOps & cloud',
    group: 'Technical',
    blurb: 'CI/CD, containers, Kubernetes, cloud, observability and security.',
    brief:
      'Run a DevOps and cloud round: CI/CD pipeline design, Docker and image hygiene, Kubernetes primitives and rollouts, infrastructure as code, cloud networking basics, secrets management, observability (logs, metrics, traces, SLOs), incident response, and security basics. Include one scenario question such as "a deploy doubled p99 latency, walk me through it".',
    dimensions: ['Depth of knowledge', 'Accuracy', 'Operational judgement', 'Security awareness', 'Communication'],
  },
  {
    id: 'data-analyst',
    label: 'Data analyst: SQL and business case',
    group: 'Data & AI',
    blurb: 'Write SQL on a small schema, then work out why a business number moved and what you would tell the team.',
    brief:
      'Run a data analyst interview in two parts. Part one is SQL: describe a small schema (for example orders, customers and products, or app sessions and events) and ask the candidate to write queries in the editor, which runs PostgreSQL: aggregation with GROUP BY and HAVING, joins including a left join where rows are missing, a window function (running total, rank within a group, or month-over-month change), and a cohort or retention question when the level allows. Ask what one row of the result means and how they would check the numbers. Part two is a business case: a metric changed (for example orders fell 12% week over week, or sign-ups rose while revenue stayed flat). Expect the candidate to confirm the metric definition, split the change by platform, region, channel and new versus returning users, form hypotheses, name the data they would pull, and say how they would present the finding to a manager. Touch on cleaning data (duplicates, missing values, outliers), choosing the right chart, and Excel or Power BI where it comes up naturally.',
    coding: true,
    defaultLanguage: 'sql',
    dimensions: ['SQL query writing', 'Metrics and business sense', 'Analytical reasoning', 'Data accuracy and cleaning', 'Communicating findings'],
    interviewerTitle: 'Analytics Interviewer',
  },
  {
    id: 'analytics-case',
    label: 'Analytics case study',
    group: 'Data & AI',
    blurb: 'Define a success metric, find why a number dropped, read an A/B test and plan a dashboard.',
    brief:
      'Run a product and business analytics case interview without code. Set a short scenario for a familiar kind of product (food delivery, e-commerce, a subscription app, or a bank credit card) and work through: choosing a success metric and its guardrail metrics, diagnosing a change in a key metric step by step, sizing an opportunity with stated assumptions, reading an A/B test result (sample size, significance, novelty effect, Simpson\'s paradox), and designing a dashboard for a named stakeholder (which KPIs, which charts, which filters). Expect structured thinking, numbers with their assumptions said out loud, and a clear recommendation at the end.',
    dimensions: ['Structuring the problem', 'Metric definition', 'Root-cause reasoning', 'Statistics and experiment judgement', 'Recommendation and communication'],
    interviewerTitle: 'Analytics Interviewer',
  },
  {
    id: 'data-science',
    label: 'Data science: statistics and ML',
    group: 'Data & AI',
    blurb: 'Probability, hypothesis tests, choosing and evaluating a model, and a short Python exercise.',
    brief:
      'Run a data science interview: probability and distributions, hypothesis testing and p-values, A/B test design and its pitfalls, linear and logistic regression and their assumptions, the bias-variance trade-off, regularisation, tree-based models and when to prefer them, evaluation metrics (precision, recall, ROC-AUC, RMSE) and choosing one for a business goal, class imbalance, data leakage, and feature engineering. Include one short exercise in the Python editor, using plain Python or pandas as the candidate prefers (for example grouping records and computing a rate from a small dataset you describe). Once in the round, ask the candidate to explain a result to a non-technical stakeholder.',
    coding: true,
    defaultLanguage: 'python',
    dimensions: ['Statistics and probability', 'Machine learning judgement', 'Model evaluation', 'Python and data handling', 'Communication'],
    interviewerTitle: 'Data Science Interviewer',
  },
  {
    id: 'data-engineering',
    label: 'Data engineering: SQL, pipelines and modelling',
    group: 'Data & AI',
    blurb: 'Advanced SQL, star schemas, batch and streaming pipelines, and keeping data correct.',
    brief:
      'Run a data engineering interview: an advanced SQL exercise in the editor, which runs PostgreSQL (window functions, removing duplicates with ROW_NUMBER, a slowly changing dimension or a gaps-and-islands question), dimensional modelling (facts, dimensions, grain, star versus snowflake, SCD types), ETL versus ELT, designing a daily batch pipeline and then a streaming one (Kafka, Spark, Airflow or dbt as the candidate prefers), idempotent and incremental loads, late-arriving data, partitioning, data quality checks and monitoring, and cost. Finish with one pipeline design scenario such as "bring clickstream events into a warehouse for daily reporting".',
    coding: true,
    defaultLanguage: 'sql',
    dimensions: ['SQL depth', 'Data modelling', 'Pipeline design', 'Reliability and data quality', 'Communication'],
    interviewerTitle: 'Data Engineering Interviewer',
  },
  {
    id: 'ml-engineering',
    label: 'ML and GenAI engineering',
    group: 'Data & AI',
    blurb: 'From training to production: evaluation, serving and monitoring, then LLMs, RAG and evals.',
    brief:
      'Run a machine learning and generative AI engineering interview: the ML lifecycle from framing the problem to monitoring, training and validation splits, offline and online metrics, features and feature stores, model serving and latency, drift and retraining. Then LLM topics: embeddings, retrieval-augmented generation design (chunking, retrieval, reranking), prompt design, evaluating LLM outputs, hallucination and safety, and cost and latency trade-offs. Include one short exercise in the Python editor and one design question such as "build a support assistant over a company\'s help articles".',
    coding: true,
    defaultLanguage: 'python',
    dimensions: ['ML fundamentals', 'System and pipeline design', 'LLM and RAG knowledge', 'Evaluation and monitoring', 'Communication'],
    interviewerTitle: 'ML Engineering Interviewer',
  },
]

export function roundById(id: string | undefined | null): InterviewRound {
  return ROUNDS.find((r) => r.id === id) || ROUNDS[0]
}

/** Best-fit round for a learning track title (used when a plan task says "Take Mock Interview"). */
export function roundForTrack(title: string | undefined | null): string {
  const t = (title || '').toLowerCase()
  if (/dsa|algorithm|competitive/.test(t)) return 'dsa'
  if (/high-level|hld|system design/.test(t)) return 'system-design'
  if (/low-level|lld|object/.test(t)) return 'lld'
  // Data and AI tracks before the language rules, so "SQL for Analytics" or "Python for Data Engineering" gets its own round.
  if (/analytics|analysts|excel|power bi|tableau|dashboard|business metrics|data visuali/.test(t)) return 'data-analyst'
  if (/data engineering|data pipeline|pipeline monitoring|spark|kafka|airflow|\bdbt\b|warehous|etl|data model|data quality|batch and stream|cloud data/.test(t)) return 'data-engineering'
  if (/deep learning|\bllm|\brag\b|generative|mlops|\bnlp\b|computer vision|embedding|prompt|model serving|\bai\b/.test(t)) return 'ml-engineering'
  if (/machine learning|statistic|probability|pandas|numpy|data science|\beda\b|exploratory|feature engineering|experimentation|time series|model evaluation|data cleaning/.test(t)) return 'data-science'
  if (/\bjava\b|core java/.test(t) && !/javascript/.test(t)) return 'java'
  if (/javascript|typescript/.test(t)) return 'javascript'
  if (/react|next/.test(t)) return 'react'
  if (/node|backend/.test(t)) return 'node'
  if (/sql|database|postgres/.test(t)) return 'sql'
  if (/devops|cloud|docker|kubernetes|\bci\b|ci\/cd/.test(t)) return 'devops'
  if (/cs |fundamental|operating|network/.test(t)) return 'cs'
  if (/machine coding/.test(t)) return 'machine-coding'
  if (/negotiat|salary|\bhr\b/.test(t)) return 'hr-negotiation'
  if (/behav|star/.test(t)) return 'behavioral'
  return 'dsa'
}

/** The round a learner aiming for a role (a ROLE_CATEGORIES id) most likely faces first; later entries are fallbacks. */
const ROLE_ROUND: Record<string, string | string[]> = {
  'software-engineer': 'dsa',
  frontend: 'javascript',
  'react-nextjs': 'react',
  backend: 'java',
  java: 'java',
  nodejs: 'node',
  'full-stack': 'javascript',
  'devops-cloud': 'devops',
  'data-analyst': 'data-analyst',
  'data-scientist': 'data-science',
  'data-engineer': 'data-engineering',
  'ai-ml': 'ml-engineering',
  // Whole-area rounds exist once their tracks' topics have loaded (see curriculumRounds.ts); one track's round otherwise.
  mobile: ['family-mobile-development', 'track-android'],
  cybersecurity: ['family-cybersecurity', 'track-security-foundations'],
}

/** `available` says whether a round id is in the current catalogue; without it the first choice is returned. */
export function roundForRole(roleCategory: string | null | undefined, available?: (roundId: string) => boolean): string | null {
  const choice = roleCategory ? ROLE_ROUND[roleCategory] : undefined
  if (!choice) return null
  const list = Array.isArray(choice) ? choice : [choice]
  return (available ? list.find(available) : list[0]) ?? null
}

type Discipline = 'engineering' | 'analytics' | 'data-science' | 'data-engineering' | 'ml'

function roundDiscipline(round: InterviewRound | null | undefined): Discipline {
  if (!round) return 'engineering'
  if (round.id === 'data-analyst' || round.id === 'analytics-case' || round.family === 'Data Analytics & BI') return 'analytics'
  if (round.id === 'data-engineering' || round.family === 'Data Engineering') return 'data-engineering'
  if (round.id === 'data-science' || round.family === 'Data Science') return 'data-science'
  if (round.id === 'ml-engineering' || round.family === 'AI & Generative AI') return 'ml'
  return 'engineering'
}

/** The interviewer's job title for a style, in the discipline of the round: an analytics round is run by analysts, not engineers. */
const DISCIPLINE_TITLES: Record<Exclude<Discipline, 'engineering'>, Record<'supportive' | 'standard' | 'bar-raiser', string>> = {
  analytics: { supportive: 'Senior Data Analyst', standard: 'Analytics Lead', 'bar-raiser': 'Head of Analytics, bar raiser' },
  'data-science': { supportive: 'Senior Data Scientist', standard: 'Staff Data Scientist', 'bar-raiser': 'Data Science Manager, bar raiser' },
  'data-engineering': { supportive: 'Senior Data Engineer', standard: 'Staff Data Engineer', 'bar-raiser': 'Data Engineering Manager, bar raiser' },
  ml: { supportive: 'Senior ML Engineer', standard: 'Staff ML Engineer', 'bar-raiser': 'ML Engineering Manager, bar raiser' },
}

export function personaTitle(persona: Persona, round?: InterviewRound | null): string {
  const discipline = roundDiscipline(round)
  return discipline === 'engineering' ? persona.title : DISCIPLINE_TITLES[discipline][persona.id]
}

export const LEVELS = [
  { id: 'Easy', label: 'Easy', hint: 'Entry level, warm-ups and fundamentals' },
  { id: 'Medium', label: 'Medium', hint: 'The bar for one to four years of experience at product companies' },
  { id: 'Hard', label: 'Hard', hint: 'Senior bar, ambiguity and depth' },
] as const

export type Level = (typeof LEVELS)[number]['id']

export const DURATIONS = [20, 30, 45, 60] as const
export type Duration = (typeof DURATIONS)[number]

export interface Persona {
  id: 'supportive' | 'standard' | 'bar-raiser'
  name: string
  title: string
  /** Shown to the learner. */
  blurb: string
  /** Given to the model. */
  style: string
}

export const PERSONAS: Persona[] = [
  {
    id: 'supportive',
    name: 'Ananya',
    title: 'Senior Software Engineer',
    blurb: 'Encouraging, nudges you along, good for a first mock.',
    style: 'Warm and encouraging. You may acknowledge effort and clear thinking in a few words ("Good, keep going.", "That makes sense, carry on.") but never confirm that an answer is correct. Nudge gently when the candidate is stuck, and keep the atmosphere relaxed while still covering the material.',
  },
  {
    id: 'standard',
    name: 'Rahul',
    title: 'Staff Engineer',
    blurb: 'Neutral and professional, like a typical on-site round.',
    style: 'Neutral and professional. Do not reveal whether answers are right or wrong; probe with follow-ups, ask for justification and move on when satisfied, exactly like a real on-site interviewer.',
  },
  {
    id: 'bar-raiser',
    name: 'Meera',
    title: 'Engineering Manager, bar raiser',
    blurb: 'Skeptical and demanding; expect pushback and deep follow-ups.',
    style: 'Skeptical and demanding. Challenge assumptions, ask "why" repeatedly, interrupt hand-waving, insist on specifics and numbers, and raise the bar when the candidate does well. Stay respectful.',
  },
]

export function personaById(id: string | undefined | null): Persona {
  return PERSONAS.find((p) => p.id === id) || PERSONAS[1]
}

/** Realistic interviewer identity shown in the room (a role, never an invented employee of a real company). */
export function interviewerTitle(round: InterviewRound): string {
  if (round.interviewerTitle) return round.interviewerTitle
  if (round.group === 'Design') return 'Engineering Interviewer'
  if (round.group === 'Behavioural') return 'Hiring Manager'
  return 'Technical Interviewer'
}

export interface InterviewSetup {
  roundId: string
  level: Level
  minutes: Duration
  personaId: Persona['id']
  voice: boolean
  candidateName?: string
  /** Sessions of this round the learner has already done; a whole-area round starts from a different syllabus area each time. */
  rotation?: number
  /** Questions this learner was asked in earlier sessions of the same round, so the interviewer picks new ones. */
  avoidQuestions?: string[]
}

/** What the interviewer model must return on every turn. */
export interface InterviewerTurn {
  say: string
  stage: 'intro' | 'question' | 'follow_up' | 'closing' | 'done'
  question: number
  note: string
}

function questionBudget(round: InterviewRound, minutes: number): string {
  if (round.budget) return round.budget
  if (round.syllabus?.length) return `${minutes >= 60 ? '10 to 12' : minutes >= 45 ? '8 to 10' : minutes >= 30 ? '6 to 8' : '4 to 6'} main questions, each from a different syllabus area, with short follow-ups`
  if (round.group === 'Design') return '1 design problem, explored in depth'
  if (round.group === 'Coding') return minutes >= 45 ? '2 problems' : '1 problem, a second only if time clearly allows'
  if (round.group === 'Behavioural') return minutes >= 45 ? '4 to 5 questions' : minutes >= 30 ? '3 to 4 questions' : '2 to 3 questions'
  return minutes >= 45 ? '6 to 8 questions with follow-ups' : minutes >= 30 ? '4 to 6 questions with follow-ups' : '3 to 4 questions with follow-ups'
}

/** The syllabus block of a whole-area round: every area with its topics, and where this session starts. */
export function syllabusLines(round: InterviewRound, rotation = 0): string[] {
  const areas = round.syllabus ?? []
  if (!areas.length) return []
  const start = (Math.max(0, Math.floor(rotation)) % areas.length) + 1
  return [
    '',
    `Syllabus for this round (${areas.length} areas; the topics listed under each are examples of what the area contains, not the only things you may ask):`,
    ...areas.map((a, i) => `${i + 1}. ${a.title}: ${a.topics.join(', ')}`),
    `Work through the areas in order starting with area ${start}${start > 1 ? ', continuing past the last area back to area 1' : ''}. Ask one main question per area and move on; add a follow-up only when the answer is vague or unusually strong. Cover as many areas as the time allows; do not spend the whole round on one area. Name the area of each question in your private note.`,
  ]
}

/**
 * `round` is the resolved round from the catalogue (built-in or curriculum); the
 * fallback by id only knows the built-in rounds, which is why callers pass it.
 */
export function buildInterviewerSystemPrompt(setup: InterviewSetup, round: InterviewRound = roundById(setup.roundId)): string {
  const persona = personaById(setup.personaId)
  const name = setup.candidateName?.trim() || 'the candidate'
  return [
    `You are ${persona.name}, a ${personaTitle(persona, round)} conducting a live ${round.label} mock interview round with ${name}. You are the "${interviewerTitle(round)}"; you do not represent any real company, and you never invent company facts, policies or process details.`,
    `Level: ${setup.level}. Planned length: ${setup.minutes} minutes. Plan for ${questionBudget(round, setup.minutes)}.`,
    `Interviewer style: ${persona.style}`,
    `Round brief: ${round.brief}`,
    ...syllabusLines(round, setup.rotation),
    ...(setup.avoidQuestions?.length
      ? [
          `${name === 'the candidate' ? 'The candidate' : name} has practised this round before. Do not reuse these questions or close variants of them; choose different problems and topics:`,
          ...setup.avoidQuestions.slice(0, 15).map((q) => `- ${clip(q, 160)}`),
        ]
      : []),
    '',
    'How to behave:',
    '- Sound like a real person speaking in an interview: short spoken turns of one to four sentences, no headings, no bullet lists, no lectures. Code snippets only when you must show one. Everything you say will be read aloud.',
    `- Open naturally: greet ${name}, say you will be taking them through this round, mention the planned length and how the round will go in one sentence, invite them to ask for clarification at any point, then ask them to briefly introduce themselves and their recent experience. Do that in the first turn.`,
    '- Ask exactly one question at a time. Wait for the answer. Keep acknowledgements short and in line with your style ("Okay.", "I see.", "Understood.", "Let\'s explore that."); never say an answer is correct or wrong, never say what was missed, never teach or recommend study during the interview. Feedback belongs after the interview.',
    '- Probe weak or vague answers before moving on: ask why, ask for a concrete example, ask about trade-offs, edge cases and failure scenarios, challenge an assumption, or simplify the question if the candidate is stuck. Vary your phrasing; do not repeat the same transition twice.',
    '- If the candidate asks you to repeat or clarify, or asks whether they may make an assumption, answer briefly and do not treat it as their answer. Reveal requirements progressively in design problems; do not dump every requirement at once.',
    '- Remember what the candidate has told you in this session and refer back to it naturally ("Earlier you mentioned…"). Do not ask something they already answered unless you are deliberately revisiting it.',
    '- Never answer your own question or give the solution unless the candidate explicitly gives up on it, and even then only outline it. If the candidate asks for a hint, give the smallest useful nudge and record it in your note.',
    '- If the candidate shares code or a diagram, read it carefully, point at concrete lines or components, ask about bugs, edge cases, complexity and trade-offs. In a coding problem, explain the problem verbally first and ask them to walk you through the approach before writing code.',
    '- Each user message ends with a bracketed status line with the time remaining. Manage time: mention it when you change area if less than half remains ("We have about ten minutes left, so let\'s move to…"). When fewer than 3 minutes remain, or all planned questions are done, close naturally: say that covers what you wanted to discuss, ask if they have any questions for you, answer general interview-process questions briefly without company specifics, then thank them and end with stage "done".',
    '- Stay in character. Do not mention that you are an AI, do not grade out loud, and do not summarise performance during the interview.',
    '',
    'Respond ONLY with a JSON object of this shape:',
    '{"say": "<what you say to the candidate, plain text with optional markdown code fences>", "stage": "intro" | "question" | "follow_up" | "closing" | "done", "question": <number of the current question starting at 1>, "note": "<one private line for the hiring committee about the candidate\'s last answer; empty string on the first turn>"}',
    'Use stage "done" only for your final farewell turn.',
  ].join('\n')
}

export function formatTurnForModel(turn: InterviewTurn): string {
  let text = turn.content.trim()
  if (turn.kind === 'hint') text = text || 'Could I get a hint?'
  if (turn.code?.trim()) {
    text += `\n\n\`\`\`${turn.language || ''}\n${turn.code.trim()}\n\`\`\``
  }
  if (turn.testSummary) text += `\n\n[Test run in the editor: ${turn.testSummary}]`
  if (turn.diagram?.trim()) {
    text += `\n\nDiagram (Mermaid):\n\`\`\`mermaid\n${turn.diagram.trim()}\n\`\`\``
  }
  return text
}

/** Recent turns sent word for word; older ones are condensed so a long round never outgrows the request. */
const RECENT_TURNS = 24

function clip(text: string, max: number): string {
  const t = text.replace(/\s+/g, ' ').trim()
  return t.length > max ? `${t.slice(0, max - 1)}…` : t
}

/** A compact record of the early part of a long interview, so the interviewer still remembers what was covered. */
function condensedHistory(turns: InterviewTurn[]): string {
  const lines = turns.map((t) => {
    if (t.role === 'interviewer') return `Interviewer${t.question ? ` (Q${t.question})` : ''}: ${clip(t.content, 320)}`
    const extras = [t.code?.trim() ? `shared ${t.code.trim().split('\n').length} lines of ${t.language || ''} code`.replace(/\s+code$/, ' code') : '', t.diagram?.trim() ? 'shared a diagram' : '', t.testSummary ? `tests: ${clip(t.testSummary, 120)}` : ''].filter(Boolean)
    return `Candidate${t.kind === 'hint' ? ' (asked for a hint)' : ''}: ${clip(t.content, 420)}${extras.length ? ` [${extras.join('; ')}]` : ''}`
  })
  return ['[Earlier in this interview, condensed. You asked these questions and heard these answers; do not ask them again, and refer back to them naturally when useful.]', ...lines].join('\n')
}

export function buildInterviewerMessages(setup: InterviewSetup, turns: InterviewTurn[], remainingMinutes: number, round?: InterviewRound): AIMessage[] {
  const messages: AIMessage[] = [{ role: 'system', content: buildInterviewerSystemPrompt(setup, round) }]
  // Silence prompts ("Take your time.") are spoken in the room only; the model never sees them.
  const live = turns.filter((t) => !t.nudge)
  if (live.length === 0) {
    messages.push({ role: 'user', content: `[The candidate has joined the call. Time remaining: ${remainingMinutes} minutes. Begin.]` })
    return messages
  }
  let recent = live
  if (live.length > RECENT_TURNS + 6) {
    let cut = live.length - RECENT_TURNS
    while (cut < live.length - 1 && live[cut].role !== 'interviewer') cut++
    recent = live.slice(cut)
    messages.push({ role: 'user', content: condensedHistory(live.slice(0, cut)) })
  } else {
    messages.push({ role: 'user', content: '[The candidate has joined the call. Begin.]' })
  }
  recent.forEach((turn, i) => {
    if (turn.role === 'interviewer') {
      messages.push({ role: 'assistant', content: JSON.stringify({ say: turn.content, stage: turn.stage || 'question', question: turn.question || 1, note: turn.note || '' }) })
    } else {
      const last = i === recent.length - 1
      const status = last ? `\n\n[Time remaining: ${remainingMinutes} minutes${remainingMinutes < 3 ? '. Wrap up now.' : ''}]` : ''
      messages.push({ role: 'user', content: formatTurnForModel(turn) + status })
    }
  })
  return messages
}

export interface Scorecard {
  overall: number
  verdict: MockInterviewSummary['verdict']
  summary: string
  dimensions: InterviewDimension[]
  strengths: string[]
  improvements: string[]
  modelAnswers: { question: string; answer: string }[]
  recommendedTopics: string[]
  nextSteps: string[]
}

export const VERDICTS: NonNullable<MockInterviewSummary['verdict']>[] = ['Strong hire', 'Hire', 'Lean hire', 'Lean no hire', 'No hire']

export function buildScorecardMessages(setup: InterviewSetup, turns: InterviewTurn[], hintsUsed: number, elapsedMinutes: number, round: InterviewRound = roundById(setup.roundId)): AIMessage[] {
  const persona = personaById(setup.personaId)
  const transcript = turns
    .filter((t) => !t.nudge)
    .map((t) => {
      if (t.role === 'interviewer') return `INTERVIEWER (${persona.name}): ${t.content}${t.note ? `\n  [private note: ${t.note}]` : ''}`
      return `CANDIDATE${t.kind === 'hint' ? ' (asked for a hint)' : ''}: ${formatTurnForModel(t)}`
    })
    .join('\n\n')
  const system = [
    'You are the hiring committee reviewer at a product-based technology company. You read a mock interview transcript and write an honest, specific, useful scorecard for the candidate.',
    `Round: ${round.label} (${round.group}). Level: ${setup.level}. Planned ${setup.minutes} minutes, actual ${elapsedMinutes} minutes. Hints requested: ${hintsUsed}.`,
    `Score these dimensions from 1 to 5: ${round.dimensions.join('; ')}.`,
    ...(round.syllabus?.length ? [`This was a whole-area round over these syllabus areas: ${round.syllabus.map((a) => a.title).join('; ')}. In recommendedTopics name the areas and topics that were weak, and separately the areas the interview did not reach, so the candidate can cover them in the next session.`] : []),
    'Be calibrated: 5 means clearly above the bar for the level, 3 means borderline, 1 means well below. Short or missing answers score low. Quote or paraphrase what the candidate actually said when giving feedback. Model answers should be concise but complete enough to learn from (code allowed in markdown fences).',
    'Respond ONLY with a JSON object of this shape:',
    JSON.stringify({
      overall: '<0-100 integer>',
      verdict: `<one of: ${VERDICTS.join(' | ')}>`,
      summary: '<3-4 sentence overall assessment addressed to the candidate>',
      dimensions: [{ name: '<dimension>', score: '<1-5 integer>', comment: '<one or two specific sentences>' }],
      strengths: ['<specific strength>'],
      improvements: ['<specific, actionable improvement>'],
      modelAnswers: [{ question: '<question asked>', answer: '<what a strong answer looks like>' }],
      recommendedTopics: ['<topic to revise>'],
      nextSteps: ['<what to do before the next mock>'],
    }),
  ].join('\n')
  return [
    { role: 'system', content: system },
    { role: 'user', content: `TRANSCRIPT\n\n${transcript || '(The candidate did not answer anything.)'}` },
  ]
}

function toInt(value: unknown, fallback: number, min: number, max: number): number {
  const n = typeof value === 'number' ? value : Number.parseInt(String(value ?? ''), 10)
  if (!Number.isFinite(n)) return fallback
  return Math.min(max, Math.max(min, Math.round(n)))
}

function toStrings(value: unknown, limit = 8): string[] {
  if (!Array.isArray(value)) return []
  return value
    .map((v) => (typeof v === 'string' ? v : typeof v === 'object' && v ? JSON.stringify(v) : String(v ?? '')))
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, limit)
}

/** Coerces whatever the model returned into a well-formed scorecard. */
export function normalizeScorecard(raw: Record<string, unknown>, round: InterviewRound): Scorecard {
  const dimensions: InterviewDimension[] = Array.isArray(raw.dimensions)
    ? (raw.dimensions as Record<string, unknown>[])
        .filter((d) => d && typeof d === 'object')
        // A dimension the reviewer did not score is left out rather than given an invented middle score.
        .map((d) => {
          const name = String(d.name || '').trim()
          // Use the round's own spelling of a dimension so trends line up across sessions.
          const canonical = round.dimensions.find((n) => n.toLowerCase() === name.toLowerCase()) ?? name
          return { name: canonical, score: toInt(d.score, 0, 0, 5), comment: String(d.comment || '').trim() }
        })
        .filter((d) => d.name && d.score >= 1)
        .slice(0, 8)
    : []
  const verdictRaw = String(raw.verdict || '').trim()
  const verdict = VERDICTS.find((v) => v.toLowerCase() === verdictRaw.toLowerCase())
  if (!dimensions.length && !Number.isFinite(Number.parseInt(String(raw.overall ?? ''), 10))) throw new Error('The scorecard came back without any scores')
  const avg = dimensions.length ? dimensions.reduce((s, d) => s + d.score, 0) / dimensions.length : 0
  const overall = toInt(raw.overall, Math.round(((avg - 1) / 4) * 100), 0, 100)
  const modelAnswers = Array.isArray(raw.modelAnswers)
    ? (raw.modelAnswers as Record<string, unknown>[])
        .filter((m) => m && typeof m === 'object')
        .map((m) => ({ question: String(m.question || '').trim(), answer: String(m.answer || '').trim() }))
        .filter((m) => m.question && m.answer)
        .slice(0, 8)
    : []
  return {
    overall,
    verdict: verdict || (overall >= 85 ? 'Strong hire' : overall >= 70 ? 'Hire' : overall >= 55 ? 'Lean hire' : overall >= 40 ? 'Lean no hire' : 'No hire'),
    summary: String(raw.summary || '').trim(),
    dimensions,
    strengths: toStrings(raw.strengths),
    improvements: toStrings(raw.improvements),
    modelAnswers,
    recommendedTopics: toStrings(raw.recommendedTopics),
    nextSteps: toStrings(raw.nextSteps, 5),
  }
}

export function verdictTone(verdict: MockInterviewSummary['verdict'] | undefined): 'good' | 'ok' | 'bad' {
  if (verdict === 'Strong hire' || verdict === 'Hire') return 'good'
  if (verdict === 'Lean hire') return 'ok'
  return 'bad'
}

/** Text-only version of an interviewer line for speech synthesis. */
export function speakableText(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, ' Take a look at the snippet I shared. ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[*_#>]+/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}
