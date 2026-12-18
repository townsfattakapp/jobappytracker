import { ChartNoAxesCombined, Mail, MessagesSquare, Trophy, TriangleAlert, X } from 'lucide-react'
const LearningDayWorkspace = dynamic(() => import('./LearningDayWorkspace'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading Learning Day Workspace...</div> })
import LearningTaskPicker, { type PickerContext } from './components/LearningTaskPicker'
import { dateKey, dayDate, makeDay, allTopics } from './lib/learningPlan'
import { scheduleRevision } from './lib/revision'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
const JobForm = dynamic(() => import('./JobForm'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading Job Form...</div> })
const KanbanBoard = dynamic(() => import('./KanbanBoard'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading your applications…</div> })
const TableView = dynamic(() => import('./TableView'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading Table View...</div> })
const Dashboard = dynamic(() => import('./Dashboard'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading Dashboard...</div> })
const SearchFilter = dynamic(() => import('./SearchFilter'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading Search Filter...</div> })
const EmailImport = dynamic(() => import('./EmailImport'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading Email Import...</div> })
import BookmarkletModal from './BookmarkletModal.tsx'
import dynamic from 'next/dynamic'
import AppFooter from './components/AppFooter'
import { BrandMark } from './components/BrandLogo'
import PrepKit from './PrepKit.tsx'
import AuthPanel from './AuthPanel.tsx'
const GmailSyncPanel = dynamic(() => import('./GmailSyncPanel'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading Gmail Sync Panel...</div> })
const GoalManager = dynamic(() => import('./GoalManager'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading Goal Manager...</div> })
const DsaWorkspace = dynamic(() => import('./DsaWorkspace'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading Dsa Workspace...</div> })
const ProblemDetail = dynamic(() => import('./ProblemDetail'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading Problem Detail...</div> })
const LabWorkspace = dynamic(() => import('./LabWorkspace'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading Lab Workspace...</div> })
const LabTicketDetail = dynamic(() => import('./LabTicketDetail'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading Lab Ticket Detail...</div> })
const MockInterviewWorkspace = dynamic(() => import('./MockInterviewWorkspace'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading Mock Interview Workspace...</div> })
const InterviewSession = dynamic(() => import('./InterviewSession'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading Interview Session...</div> })
const readActiveMock = () => (typeof window === 'undefined' ? null : import('./InterviewSession').then((m) => m.readActiveMock()))
import { roundForTrack, type InterviewSetup } from './lib/interview/config'
const LearningTracksWorkspace = dynamic(() => import('./LearningTracksWorkspace'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading Learning Tracks Workspace...</div> })
const SystemDesignWorkspace = dynamic(() => import('./SystemDesignWorkspace'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading System Design Workspace...</div> })
const SystemDesignExerciseDetail = dynamic(() => import('./SystemDesignExerciseDetail'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading System Design Exercise Detail...</div> })
const KnowledgeWorkspaceDetail = dynamic(() => import('./KnowledgeWorkspaceDetail'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading Knowledge Workspace Detail...</div> })
const InterviewQuestionWorkspace = dynamic(() => import('./InterviewQuestionWorkspace'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading Interview Question Workspace...</div> })
const SettingsWorkspace = dynamic(() => import('./SettingsWorkspace'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading Settings Workspace...</div> })
const JobsWorkspace = dynamic(() => import('./JobsWorkspace'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading Jobs...</div> })
const EnterprisePortalsWorkspace = dynamic(() => import('./EnterprisePortalsWorkspace'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading company career pages…</div> })
const ReferralsWorkspace = dynamic(() => import('./ReferralsWorkspace'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading…</div> })
const JobDetail = dynamic(() => import('./JobDetail'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading job...</div> })
const CommandCenter = dynamic(() => import('./CommandCenter'), { ssr: false, loading: () => <div className="cc-grid" aria-busy="true">{Array.from({ length: 6 }, (_, i) => <div key={i} className="cc-card cc-skeleton" />)}</div> })
const OnboardingFlow = dynamic(() => import('./components/onboarding/OnboardingFlow'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading setup...</div> })
const ResumeWorkspace = dynamic(() => import('./ResumeWorkspace'), { ssr: false, loading: () => <div className="p-8 flex justify-center text-muted-foreground">Loading resume...</div> })
import { fetchAllInterviews } from './lib/jobs/interviewClient'
import type { HistoryItem } from './lib/server/interviews'
import { fetchPlatformConfig, type LearnerJob, type PlatformConfigResponse } from './lib/jobs/client'
import Sidebar, { type ViewMode } from './Sidebar.tsx'
import MobileNav from './MobileNav.tsx'
import MobileHeader from './components/MobileHeader'
import {
  emptyGmailSyncState,
  emptyLeetCodeConfig,
  emptyStorage,
  clearStorage,
  mergeSeed,
  type GmailSyncState,
  type JobApplication,
  type NewJobApplication,
  type Goal,
  type RoadmapDay,
  type Status,
  type Storage,
  STATUS_ORDER,
  isOverdue,
  loadStorage,
  saveStorage,
  type DsaProblem,
  type DsaAttemptSummary,
  type RevisionItem,
  type MockInterviewSummary,
  type CurriculumTrack,
  type EngineeringLab,
  type LabAttemptSummary,
  type LeetCodeConfig,
  type SystemDesignExercise,
  type SystemDesignAttemptSummary,
  type KnowledgeWorkspace,
  type UserPreferences,
} from './types'
import { exportLocalHistory, importLocalHistory } from './db'
import { javaDsaSeed } from './data/javaDsaSeed'
import { engineeringLabsSeed } from './data/engineeringLabsSeed'
import { systemDesignSeed } from './data/systemDesignSeed'
import { CLOUD_MERGED_EVENT, getCurrentUser, loadCloudState, saveCloudState, signOut, syncErrorMessage, type AppUser } from './lib/cloudSync'
import Paywall, { type PaywallReason } from './components/Paywall'
import type { OnboardingNext } from './components/onboarding/OnboardingFlow'
import { greetingName } from './lib/displayName'
import AuthGateScreen from './components/AuthGateScreen'
import GoalCurriculumEditor from './components/GoalCurriculumEditor'
import { BILLING_CHANGED_EVENT, fetchBillingState, type BillingState } from './lib/billing/client'
import { BILLING_REQUIRED_EVENT, invalidateAiStatus } from './lib/aiGatewayClient'
import { CODE_LANGUAGES, CODE_LANGUAGE_EVENT, getCodeLanguage, setCodeLanguage } from './lib/preferences'
import { setPersonalTracks } from './lib/curriculum/registry'
import { fillRoadmap, scheduleTrackIntoRoadmap } from './lib/roadmapGenerator'
import { initGlobalHorizontalScroll } from './lib/useHorizontalScroll'

const STORAGE_OWNER_KEY = 'jobappy-storage-owner'
const pendingKey = (id: string) => `jobappy-cloud-pending:${id}`

function readLocal(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeLocal(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
  } catch {
    // storage unavailable
  }
}

function sortApplications(
  apps: JobApplication[],
  sortBy: 'date' | 'company' | 'status',
  sortDir: 'asc' | 'desc',
) {
  const sorted = [...apps].sort((a, b) => {
    if (a.pinned !== b.pinned) return Number(b.pinned) - Number(a.pinned)

    let comparison = 0
    switch (sortBy) {
      case 'date': {
        const aDate = a.appliedDate ? new Date(a.appliedDate).getTime() : 0
        const bDate = b.appliedDate ? new Date(b.appliedDate).getTime() : 0
        comparison = aDate - bDate
        break
      }
      case 'company':
        comparison = a.company.localeCompare(b.company)
        break
      case 'status':
        comparison =
          STATUS_ORDER.indexOf(a.status) - STATUS_ORDER.indexOf(b.status) ||
          a.company.localeCompare(b.company)
        break
    }
    return sortDir === 'asc' ? comparison : -comparison
  })
  return sorted
}

/** Signed-in free users can explore all modules with smart taste limits; Pro features inside each workspace open the upgrade modal. */
/** Views a link may open directly with ?view= (the home page's "Try a free mock interview" uses mock, "See every opening" uses jobs). */
const DEEP_LINK_VIEWS: ViewMode[] = ['referrals', 'mock', 'jobs']
function deepLinkView(): ViewMode | null {
  if (typeof window === 'undefined') return null
  const v = new URLSearchParams(window.location.search).get('view') as ViewMode | null
  return v && DEEP_LINK_VIEWS.includes(v) ? v : null
}
/** ?job=<id>: a role picked on the home page opens straight on that job after sign-up. */
function deepLinkJob(): string | null {
  if (typeof window === 'undefined') return null
  const id = new URLSearchParams(window.location.search).get('job')
  return id && /^[\w-]{1,100}$/.test(id) ? id : null
}

const FREE_VIEWS: ViewMode[] = ['home', 'today', 'roadmap', 'tracks', 'topicWorkspace', 'dsa', 'systemDesign', 'labs', 'mock', 'prepKit', 'jobs', 'jobDetail', 'resume', 'dashboard', 'board', 'list', 'referrals', 'settings']

/**
 * Page titles match the menu labels exactly, so the learner always knows where
 * they are; each subtitle says what the page is for in one sentence. Home has
 * no header: its greeting and "Getting started" list do that job.
 */
const HEADER_COPY: Partial<Record<ViewMode, { title: string; subtitle: string }>> = {
  board: { title: 'My applications', subtitle: 'Every job you’ve applied to, by stage. Add one, then drag it along as you hear back.' },
  list: { title: 'My applications', subtitle: 'The same applications as a table you can search, filter and sort.' },
  dashboard: { title: 'My applications', subtitle: 'How your search is going: replies, interviews, offers and anything overdue.' },
  today: { title: "Today's plan", subtitle: 'What to study today and what is due for revision. Tick tasks off as you finish them.' },
  roadmap: { title: 'My study plan', subtitle: 'Your goal, broken into days. Change the pace or the topics at any time.' },
  prepKit: { title: 'Notes', subtitle: 'Company research, STAR stories for behavioural rounds and cheat sheets, in one place.' },
  resume: { title: 'Resume check', subtitle: 'Upload your resume, pick a job, and see what it is missing, with suggested rewrites.' },
  referrals: { title: 'Referrals', subtitle: 'Pick a job, check you are ready, then ask a verified employee at that company to refer you.' },
}

export default function App() {
  const [stored] = useState<Storage>(() => loadStorage())
  const [applications, setApplications] = useState<JobApplication[]>(() => stored.applications)
  const [prepNotes, setPrepNotes] = useState(() => stored.prepNotes || [])
  const [gmailSync, setGmailSync] = useState<GmailSyncState>(() => stored.gmailSync || emptyGmailSyncState())
  const [goals, setGoals] = useState<Goal[]>(() => stored.goals || [])
  const [picker, setPicker] = useState<PickerContext | null>(null)
  const [planGoalId, setPlanGoalId] = useState('')
  const [planDate, setPlanDate] = useState(dateKey())
  const [syncEpoch, setSyncEpoch] = useState(0)
  const [creatingGoal, setCreatingGoal] = useState(false)
  const [creatingFromPath, setCreatingFromPath] = useState<string | undefined>(undefined)
  const [editingCurriculumGoalId, setEditingCurriculumGoalId] = useState<string | null>(null)
  const [learningActivity, setLearningActivity] = useState('')
  const [activityTab, setActivityTab] = useState<'Concepts' | 'Examples' | 'Diagrams' | 'Practice' | 'Mistakes' | 'Revision'>('Concepts')
  const [learningReturn, setLearningReturn] = useState<ViewMode>('today')
  const [roadmap, setRoadmap] = useState<RoadmapDay[]>(() => stored.roadmap || [])
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null)
  const [dsaProblems, setDsaProblems] = useState<DsaProblem[]>(() => mergeSeed(stored.dsaProblems || [], javaDsaSeed))
  const [dsaAttemptSummaries, setDsaAttemptSummaries] = useState<DsaAttemptSummary[]>(() => stored.dsaAttemptSummaries || [])
  const [revisionItems, setRevisionItems] = useState<RevisionItem[]>(() => stored.revisionItems || [])
  const [engineeringLabs, setEngineeringLabs] = useState<EngineeringLab[]>(() => mergeSeed(stored.engineeringLabs || [], engineeringLabsSeed))
  const [labAttemptSummaries, setLabAttemptSummaries] = useState<LabAttemptSummary[]>(() => stored.labAttemptSummaries || [])
  const [mockInterviewSummaries, setMockInterviewSummaries] = useState<MockInterviewSummary[]>(() => stored.mockInterviewSummaries || [])
  const [leetCodeConfig, setLeetCodeConfig] = useState<LeetCodeConfig>(() => stored.leetCodeConfig || emptyLeetCodeConfig())
  const [systemDesignExercises, setSystemDesignExercises] = useState<SystemDesignExercise[]>(() =>
    mergeSeed(stored.systemDesignExercises || [], systemDesignSeed),
  )
  const [systemDesignAttemptSummaries, setSystemDesignAttemptSummaries] = useState<SystemDesignAttemptSummary[]>(() => stored.systemDesignAttemptSummaries || [])
  const [knowledgeWorkspaces, setKnowledgeWorkspaces] = useState<KnowledgeWorkspace[]>(() => stored.knowledgeWorkspaces || [])
  const [customTracks, setCustomTracks] = useState<CurriculumTrack[]>(() => stored.customTracks || [])
  useEffect(() => {
    setPersonalTracks(customTracks)
  }, [customTracks])
  const [preferences, setPreferences] = useState<UserPreferences>(() => ({ codeLanguage: getCodeLanguage(), ...(stored.preferences || {}) }))

  const [user, setUser] = useState<AppUser | null>(null)
  // Continue to a same-origin page (e.g. the referrer portal) once the sign-in that was asked for has happened.
  useEffect(() => {
    if (!user) return
    let next: string | null
    try {
      next = sessionStorage.getItem('prep-next')
      if (next) sessionStorage.removeItem('prep-next')
    } catch {
      next = null
    }
    if (next && next.startsWith('/') && !next.startsWith('//')) window.location.assign(next)
  }, [user])
  const [billing, setBilling] = useState<BillingState | null>(null)
  const [authReady, setAuthReady] = useState(false)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin')
  const [authRole, setAuthRole] = useState<'candidate' | 'referrer'>('candidate')
  const [syncError, setSyncError] = useState('')
  const [syncing, setSyncing] = useState(false)
  const [cloudHydrated, setCloudHydrated] = useState(false)
  const skipNextCloudSave = useRef(false)
  const [view, setViewState] = useState<ViewMode>('home')
  const homeLanded = useRef(false)
  const [onboardingOpen, setOnboardingOpen] = useState(false)
  const [onboardingDismissed, setOnboardingDismissed] = useState(false)
  const [sortBy, setSortBy] = useState<'date' | 'company' | 'status'>('date')
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc')
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState<Status | ''>('')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<JobApplication | null>(null)
  const [prefill, setPrefill] = useState<Partial<NewJobApplication> | null>(null)
  const [emailOpen, setEmailOpen] = useState(false)
  const [gmailOpen, setGmailOpen] = useState(false)
  const [bookmarkletOpen, setBookmarkletOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [selectedProblemId, setSelectedProblemId] = useState<string | null>(null)
  const [selectedLabId, setSelectedLabId] = useState<string | null>(null)
  const [activeInterview, setActiveInterview] = useState<InterviewSetup | null>(null)
  /** A general mock interview restored after a refresh (transcript in the local store). */
  const [resumeInterview, setResumeInterview] = useState<{ id: string; startedAt: string } | null>(null)
  const [openReportId, setOpenReportId] = useState<string | null>(null)
  const [selectedSystemDesignId, setSelectedSystemDesignId] = useState<string | null>(null)
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null)
  const [jobInterviews, setJobInterviews] = useState<HistoryItem[]>([])
  useEffect(() => {
    if (view !== 'mock' || !user) return
    let cancelled = false
    fetchAllInterviews()
      .then((r) => {
        if (!cancelled) setJobInterviews(r.history)
      })
      .catch(() => { })
    return () => {
      cancelled = true
    }
  }, [view, user])
  const [paywallForced, setPaywallForced] = useState(false)
  /** What opened the pass picker, so its headline can say why (null: the general headline). */
  const [paywallReason, setPaywallReason] = useState<PaywallReason | null>(null)
  /** A round picked on another page (a track's "Practise this interview", or ?round= from a home page link); Mock interviews opens on it once. */
  const [mockPreset, setMockPreset] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null
    const r = new URLSearchParams(window.location.search).get('round')
    return r && /^[\w-]{1,80}$/.test(r) ? r : null
  })
  const openPaywall = useCallback((reason: PaywallReason | null = null) => {
    setPaywallReason(reason)
    setPaywallForced(true)
  }, [])
  const [freeStripHidden, setFreeStripHidden] = useState(() => {
    try {
      return sessionStorage.getItem('prep-free-strip-hidden') === '1'
    } catch {
      return false
    }
  })
  const [intendedPlan, setIntendedPlan] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null
    try {
      const p = new URLSearchParams(window.location.search).get('plan')
      if (p === 'quarter' || p === 'half' || p === 'year') {
        sessionStorage.setItem('prep-intended-plan', p)
        return p
      }
      return sessionStorage.getItem('prep-intended-plan')
    } catch {
      return null
    }
  })
  // The chosen pass now lives in this tab's session; drop it from the address bar so a reload after "Not now" does not offer it again.
  // A chosen round is read once in the same way.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (!params.has('plan') && !params.has('round')) return
    params.delete('plan')
    params.delete('round')
    const rest = params.toString()
    window.history.replaceState(window.history.state, document.title, window.location.pathname + (rest ? `?${rest}` : ''))
  }, [])
  const [platformConfig, setPlatformConfig] = useState<PlatformConfigResponse | null>(null)
  const toastTimer = useRef<number | null>(null)
  const storageWarned = useRef(false)

  // Until the learner picks a theme, follow the device (light by day, dark at night for most people).
  const [theme, setThemeState] = useState<'light' | 'dark'>(() => {
    const saved = readLocal('job-app-theme')
    if (saved === 'light' || saved === 'dark') return saved
    return typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  const setTheme = useCallback((next: 'light' | 'dark') => {
    writeLocal('job-app-theme', next)
    setThemeState(next)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    const query = window.matchMedia?.('(prefers-color-scheme: dark)')
    if (!query) return
    const follow = (e: MediaQueryListEvent) => {
      if (!readLocal('job-app-theme')) setThemeState(e.matches ? 'dark' : 'light')
    }
    query.addEventListener('change', follow)
    return () => query.removeEventListener('change', follow)
  }, [])

  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    return localStorage.getItem('prep-sidebar-collapsed') === 'true'
  })

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((prev) => {
      const next = !prev
      try {
        localStorage.setItem('prep-sidebar-collapsed', String(next))
      } catch { }
      return next
    })
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        const active = document.activeElement
        if (
          active &&
          (active.tagName === 'INPUT' ||
            active.tagName === 'TEXTAREA' ||
            (active as HTMLElement).isContentEditable)
        ) {
          return
        }
        e.preventDefault()
        toggleSidebar()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [toggleSidebar])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      const modeParam = params.get('mode')
      if (modeParam === 'signup' || modeParam === 'signin') {
        setAuthMode(modeParam)
      }
      const roleParam = params.get('role')
      if (roleParam === 'referrer') {
        setAuthRole('referrer')
        try {
          sessionStorage.setItem('prep-next', '/referrer')
        } catch { }
      }
      const nextParam = params.get('next')
      if (nextParam && /^\/[a-z0-9/?=&%._-]*$/i.test(nextParam) && !nextParam.startsWith('//')) {
        if (nextParam.includes('/referrer')) {
          setAuthRole('referrer')
        }
        try {
          sessionStorage.setItem('prep-next', nextParam)
        } catch {
          // ignore
        }
      }
    }
  }, [])

  const setView = useCallback((next: ViewMode, preserveScroll?: boolean) => {
    setViewState(next)
    if (!preserveScroll && typeof window !== 'undefined') window.scrollTo({ top: 0 })
  }, [])

  useEffect(() => {
    const handlePopState = (e: PopStateEvent) => {
      if (e.state && e.state.view) {
        if (e.state.view === 'topicWorkspace' && e.state.topicId) {
          setSelectedTopicId(e.state.topicId)
          setViewState('topicWorkspace')
        } else {
          setViewState(e.state.view)
        }
      } else if (view === 'topicWorkspace') {
        setViewState(learningReturn || 'tracks')
      }
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [view, learningReturn])

  const showToast = useCallback((message: string) => {
    setToast(message)
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 2800)
  }, [])

  useEffect(() => {
    const retry = () => setSyncEpoch((n) => n + 1)
    window.addEventListener('online', retry)
    return () => window.removeEventListener('online', retry)
  }, [])

  useEffect(() => {
    const cleanup = initGlobalHorizontalScroll()
    return cleanup
  }, [])

  useEffect(() => {
    import('./lib/curriculum/shared').then(m => m.loadSharedTracks())
  }, [])

  const snapshot = useMemo<Storage>(
    () => ({
      applications,
      version: 1,
      prepNotes,
      gmailSync,
      goals,
      roadmap,
      dsaProblems,
      dsaAttemptSummaries,
      revisionItems,
      engineeringLabs,
      labAttemptSummaries,
      mockInterviewSummaries,
      leetCodeConfig,
      systemDesignExercises,
      systemDesignAttemptSummaries,
      knowledgeWorkspaces,
      customTracks,
      preferences,
    }),
    [
      applications,
      prepNotes,
      gmailSync,
      goals,
      roadmap,
      dsaProblems,
      dsaAttemptSummaries,
      revisionItems,
      engineeringLabs,
      labAttemptSummaries,
      mockInterviewSummaries,
      leetCodeConfig,
      systemDesignExercises,
      systemDesignAttemptSummaries,
      knowledgeWorkspaces,
      customTracks,
      preferences,
    ],
  )
  const snapshotRef = useRef(snapshot)
  snapshotRef.current = snapshot

  const persistCareer = useCallback(
    (next: Storage) => {
      const result = saveStorage(next)
      if (!result.ok && !storageWarned.current) {
        storageWarned.current = true
        showToast(
          result.reason === 'quota'
            ? 'This browser’s storage is full. Export a backup and clear old data.'
            : 'Browser storage is unavailable; changes will not persist after reload.',
        )
      }
      if (user) writeLocal(pendingKey(user.$id), JSON.stringify(next))
    },
    [user, showToast],
  )

  // Local persistence, debounced so typing in notes does not serialize the whole app per keystroke.
  const unsavedRef = useRef(false)
  useEffect(() => {
    unsavedRef.current = true
    const timer = window.setTimeout(() => {
      persistCareer(snapshot)
      unsavedRef.current = false
    }, 250)
    return () => window.clearTimeout(timer)
  }, [snapshot, persistCareer])

  // Flush only when a debounced save is still pending, so a tab closing with stale state
  // never overwrites data written by another tab or by the user.
  useEffect(() => {
    const flush = () => {
      if (!unsavedRef.current) return
      saveStorage(snapshotRef.current)
      unsavedRef.current = false
    }
    window.addEventListener('pagehide', flush)
    window.addEventListener('beforeunload', flush)
    return () => {
      window.removeEventListener('pagehide', flush)
      window.removeEventListener('beforeunload', flush)
    }
  }, [])

  useEffect(() => {
    let cancelled = false
      ; (async () => {
        const current = await getCurrentUser()
        if (cancelled) return
        setUser(current)
        setAuthReady(true)
      })()
    return () => {
      cancelled = true
    }
  }, [])

  const applyCloud = useCallback((cloud: Storage) => {
    skipNextCloudSave.current = true
    setApplications(cloud.applications || [])
    setPrepNotes(cloud.prepNotes || [])
    setGmailSync(cloud.gmailSync || emptyGmailSyncState())
    setGoals(cloud.goals || [])
    setRoadmap(cloud.roadmap || [])
    setDsaProblems(mergeSeed(cloud.dsaProblems || [], javaDsaSeed))
    setDsaAttemptSummaries(cloud.dsaAttemptSummaries || [])
    setRevisionItems(cloud.revisionItems || [])
    setEngineeringLabs(mergeSeed(cloud.engineeringLabs || [], engineeringLabsSeed))
    setLabAttemptSummaries(cloud.labAttemptSummaries || [])
    setMockInterviewSummaries(cloud.mockInterviewSummaries || [])
    setLeetCodeConfig(cloud.leetCodeConfig || emptyLeetCodeConfig())
    setSystemDesignExercises(mergeSeed(cloud.systemDesignExercises || [], systemDesignSeed))
    setSystemDesignAttemptSummaries(cloud.systemDesignAttemptSummaries || [])
    setKnowledgeWorkspaces(cloud.knowledgeWorkspaces || [])
    setCustomTracks(cloud.customTracks || [])
    const cloudLanguage = cloud.preferences?.codeLanguage
    if (cloudLanguage && (CODE_LANGUAGES as readonly string[]).includes(cloudLanguage)) {
      setPreferences({ ...(cloud.preferences || {}), codeLanguage: cloudLanguage })
      if (getCodeLanguage() !== cloudLanguage) setCodeLanguage(cloudLanguage as (typeof CODE_LANGUAGES)[number])
    }
  }, [])

  // Returning visitors skip the marketing page next time (see src/proxy.ts).
  useEffect(() => {
    try {
      document.cookie = 'prep-returning=1; path=/; max-age=31536000; SameSite=Lax'
    } catch {
      // cookies blocked
    }
  }, [])

  useEffect(() => {
    if (!authReady) return
    if (!user) {
      setBilling(null)
      return
    }
    let cancelled = false
    const load = () => {
      fetchBillingState().then((state) => {
        if (!cancelled && state) setBilling(state)
      })
    }
    load()
    const onBillingRequired = () => {
      load()
      openPaywall('ai-limit')
    }
    window.addEventListener(BILLING_CHANGED_EVENT, load)
    window.addEventListener(BILLING_REQUIRED_EVENT, onBillingRequired)
    return () => {
      cancelled = true
      window.removeEventListener(BILLING_CHANGED_EVENT, load)
      window.removeEventListener(BILLING_REQUIRED_EVENT, onBillingRequired)
    }
  }, [authReady, user?.$id, user, openPaywall])

  // Someone who picked a pass on the home page or /pricing goes straight to paying for it after sign-up,
  // and someone whose pass has ended is offered a new one once per browser session. Both can say "Not now".
  const autoPaywallDone = useRef(false)
  useEffect(() => {
    const entitlement = billing?.entitlement
    if (!user || !entitlement || entitlement.access || autoPaywallDone.current) return
    autoPaywallDone.current = true
    if (intendedPlan) {
      openPaywall('checkout')
      return
    }
    if (!entitlement.endsAt) return
    let seen = false
    try {
      seen = sessionStorage.getItem('prep-lapsed-offer') === '1'
      sessionStorage.setItem('prep-lapsed-offer', '1')
    } catch {
      // Storage unavailable: offer it this once.
    }
    if (!seen) openPaywall()
  }, [user, billing, intendedPlan, openPaywall])

  // Feature flags, tier features and whether this account may open the admin panel.
  useEffect(() => {
    if (!authReady) return
    let cancelled = false
    const load = () =>
      fetchPlatformConfig()
        .then((config) => {
          if (!cancelled) setPlatformConfig(config)
        })
        .catch(() => {
          // Defaults apply when the config endpoint is unreachable.
        })
    load()
    window.addEventListener(BILLING_CHANGED_EVENT, load)
    return () => {
      cancelled = true
      window.removeEventListener(BILLING_CHANGED_EVENT, load)
    }
  }, [authReady, user?.$id])

  // A save that collided with another device was merged automatically: show the merged result.
  useEffect(() => {
    const onMerged = (e: Event) => {
      const merged = (e as CustomEvent<Storage>).detail
      if (!merged) return
      applyCloud(merged)
      showToast('Merged changes from another device')
    }
    window.addEventListener(CLOUD_MERGED_EVENT, onMerged)
    return () => window.removeEventListener(CLOUD_MERGED_EVENT, onMerged)
  }, [applyCloud, showToast])

  // Keep the synced preferences in step with the per-device setting (and vice versa on load).
  useEffect(() => {
    const onChange = (e: Event) => {
      const language = (e as CustomEvent<string>).detail
      setPreferences((p) => (p.codeLanguage === language ? p : { ...p, codeLanguage: language }))
    }
    window.addEventListener(CODE_LANGUAGE_EVENT, onChange)
    return () => window.removeEventListener(CODE_LANGUAGE_EVENT, onChange)
  }, [])
  useEffect(() => {
    const saved = stored.preferences?.codeLanguage
    if (saved && (CODE_LANGUAGES as readonly string[]).includes(saved) && getCodeLanguage() !== saved) setCodeLanguage(saved as (typeof CODE_LANGUAGES)[number])
  }, [stored.preferences?.codeLanguage])

  useEffect(() => {
    if (!authReady || !user) {
      setCloudHydrated(false)
      return
    }

    let cancelled = false
      ; (async () => {
        setSyncing(true)
        try {
          const owner = readLocal(STORAGE_OWNER_KEY)
          const local = loadStorage()
          const localHasData = Boolean(
            local.applications.length || (local.prepNotes || []).length || local.goals.length || local.knowledgeWorkspaces.length,
          )

          if (owner && owner !== user.$id && localHasData) {
            // Data on this device belongs to another account. Keep a copy, never upload it under this user.
            writeLocal(`jobappy-previous-user-backup:${owner}`, JSON.stringify(local))
            writeLocal(pendingKey(user.$id), null)
          }

          const cloud = await loadCloudState(user.$id)
          if (cancelled) return

          if (cloud) {
            if (localHasData && (!owner || owner === user.$id)) writeLocal('jobappy-before-cloud-recovery', JSON.stringify(local))
            applyCloud(cloud as Storage)
            showToast('Loaded from cloud')
          } else if (owner && owner !== user.$id && localHasData) {
            // Another account's data lives on this device: start this account fresh.
            const fresh = { ...emptyStorage(), systemDesignExercises: systemDesignSeed, engineeringLabs: engineeringLabsSeed, dsaProblems: javaDsaSeed }
            applyCloud(fresh)
            await saveCloudState(user.$id, fresh)
          } else {
            // First sign-in: upload whatever is in memory right now (the user may have kept working while we checked).
            await saveCloudState(user.$id, snapshotRef.current)
            if (!cancelled && localHasData) showToast('Uploaded local data to cloud')
          }
          writeLocal(STORAGE_OWNER_KEY, user.$id)
          if (!cancelled) {
            setCloudHydrated(true)
            setSyncError('')
          }
        } catch (err) {
          const message = syncErrorMessage(err, 'Cloud sync failed')
          if (!cancelled) {
            showToast(message)
            setSyncError(message)
          }
        } finally {
          if (!cancelled) setSyncing(false)
        }
      })()

    return () => {
      cancelled = true
    }
  }, [authReady, user?.$id, syncEpoch])

  useEffect(() => {
    if (!user || !cloudHydrated) return
    if (skipNextCloudSave.current) {
      skipNextCloudSave.current = false
      return
    }

    writeLocal(pendingKey(user.$id), JSON.stringify(snapshot))
    const timer = window.setTimeout(() => {
      setSyncing(true)
      saveCloudState(user.$id, snapshot)
        .then(() => setSyncError(''))
        .catch((err) => {
          setSyncError(syncErrorMessage(err, 'Cloud save failed'))
        })
        .finally(() => setSyncing(false))
    }, 800)

    return () => window.clearTimeout(timer)
  }, [snapshot, user, cloudHydrated])

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current)
    }
  }, [])

  const handleSignedIn = (next: AppUser) => {
    setCloudHydrated(false)
    setUser(next)
    // Anything that asked for AI status while signed out (a deep-linked workspace under the sign-in screen) asks again.
    invalidateAiStatus()
    setAuthModalOpen(false)
    try {
      const nextPath = sessionStorage.getItem('prep-next')
      if (nextPath && nextPath.startsWith('/') && !nextPath.startsWith('//')) {
        sessionStorage.removeItem('prep-next')
        window.location.assign(nextPath)
      }
    } catch { }
  }

  useEffect(() => {
    if (!user || homeLanded.current) return
    homeLanded.current = true
    // A deep link (email → /app?view=referrals, home page → /app?view=mock or ?job=<id>) wins over the once-per-session landing on Home.
    const linkedJob = deepLinkJob()
    if (linkedJob) setSelectedJobId(linkedJob)
    setViewState(linkedJob ? 'jobDetail' : deepLinkView() ?? 'home')
    // A mock interview in progress survives a refresh: restore the room instead of landing on Home.
    void readActiveMock()?.then((saved) => {
      if (!saved) return
      setResumeInterview({ id: saved.id, startedAt: saved.startedAt })
      setActiveInterview(saved.setup)
      setViewState('mock')
    })
  }, [user])

  const handleSignOut = async () => {
    await signOut()
    setUser(null)
    setCloudHydrated(false)
    showToast('Signed out.')
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const modeParam = params.get('mode')
    if (modeParam === 'signup' || modeParam === 'signin') {
      setAuthMode(modeParam)
    }
    const linkedJob = deepLinkJob()
    const linked = deepLinkView()
    if (linkedJob) {
      setSelectedJobId(linkedJob)
      setView('jobDetail')
    } else if (linked) setView(linked)
    // Same-origin continuation after sign-in (the referrer portal sends people here with ?next=/referrer).
    const next = params.get('next')
    if (next && /^\/[a-z0-9/?=&%._-]*$/i.test(next) && !next.startsWith('//')) {
      try {
        sessionStorage.setItem('prep-next', next)
      } catch {
        // ignore
      }
    }
    const verified = params.get('verified')
    const authError = params.get('error')
    if (verified || authError) {
      if (verified === '1') showToast('Email confirmed. Sign in to get started.')
      else if (verified === 'expired') showToast('That confirmation link has expired. Sign in to request a new one.')
      else if (verified) showToast('That confirmation link is not valid any more.')
      else if (authError === 'OAuthAccountNotLinked') showToast('This email already has a password account. Sign in with your password first.')
      else if (authError) showToast('Google sign-in did not complete. Try again.')
      const email = params.get('email')
      if (email) {
        try {
          localStorage.setItem('jobappy-last-email', email.toLowerCase())
        } catch {
          // ignore
        }
      }
      setAuthModalOpen(true)
      params.delete('verified')
      params.delete('error')
      params.delete('email')
      const rest = params.toString()
      window.history.replaceState({}, document.title, window.location.pathname + (rest ? `?${rest}` : ''))
    }
    if (params.get('import') === 'true') {
      setPrefill({
        company: params.get('company') || '',
        role: params.get('role') || '',
        jobUrl: params.get('url') || '',
        source: params.get('source') || '',
      })
      setEditing(null)
      setFormOpen(true)
      setViewState('list')
      window.history.replaceState({}, document.title, window.location.pathname)
    }
  }, [])

  const filteredApplications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return applications.filter((app) => {
      const matchesSearch =
        !q ||
        app.company.toLowerCase().includes(q) ||
        app.role.toLowerCase().includes(q) ||
        app.notes.toLowerCase().includes(q) ||
        (app.source ?? '').toLowerCase().includes(q) ||
        app.location.toLowerCase().includes(q)
      const matchesStatus = filterStatus ? app.status === filterStatus : true
      return matchesSearch && matchesStatus
    })
  }, [applications, searchQuery, filterStatus])

  const sortedApplications = useMemo(
    () => sortApplications(filteredApplications, sortBy, sortDir),
    [filteredApplications, sortBy, sortDir],
  )

  const stats = useMemo(() => {
    const open = applications.filter((a) => !['Rejected', 'Withdrawn'].includes(a.status))
    return {
      total: applications.length,
      open: open.length,
      interviews: applications.filter((a) => a.status === 'Interview' || a.status === 'HR Round').length,
      offers: applications.filter((a) => a.status === 'Offer').length,
      overdue: applications.filter((a) => isOverdue(a.followUpDate) && !['Rejected', 'Withdrawn'].includes(a.status)).length,
    }
  }, [applications])

  const persistSave = (data: NewJobApplication, id?: string) => {
    if (id) {
      setApplications((prev) =>
        prev.map((app) => (app.id === id ? { ...app, ...data, updatedAt: new Date().toISOString() } : app)),
      )
      showToast('Application updated')
    } else {
      const newApp: JobApplication = {
        ...data,
        id: uuidv4(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        interviewRounds: data.interviewRounds || [],
        contacts: data.contacts || [],
      }
      setApplications((prev) => [newApp, ...prev])
      showToast(`Added ${data.company}`)
    }
    setFormOpen(false)
    setEditing(null)
    setPrefill(null)
  }

  const createFromEmail = (data: NewJobApplication) => {
    persistSave(data)
  }

  /** Reuses the existing tracker: one application per canonical apply URL, starting in Wishlist. */
  const addJobToTracker = (job: LearnerJob, resumeAnalysisId?: string | null, opts?: { source?: string; status?: 'Applied' }): string | null => {
    const existing = applications.find((a) => a.jobUrl === job.applyUrl || a.jobRef?.jobId === job.id)
    if (existing) {
      if (opts?.source && existing.source !== opts.source) {
        // A referral was submitted for an opening already tracked: record the source and move it to Applied without duplicating it.
        setApplications((prev) => prev.map((a) => (a.id === existing.id ? { ...a, source: opts.source ?? a.source, status: existing.status === 'Wishlist' ? (opts.status ?? a.status) : a.status, appliedDate: a.appliedDate ?? new Date().toISOString().slice(0, 10), notes: `${a.notes}\nReferral submitted by a verified referrer through Prep.`, updatedAt: new Date().toISOString() } : a)))
        showToast(`${job.company.name} updated in your tracker (source: ${opts.source})`)
        return existing.id
      }
      showToast(`${job.company.name} is already in your tracker (${existing.status})`)
      return existing.id
    }
    const location = [job.locationCity, job.locationCountry].filter(Boolean).join(', ') || (job.workMode === 'remote' ? 'Remote' : '')
    const salary = job.salaryMin != null || job.salaryMax != null ? [job.salaryCurrency, [job.salaryMin, job.salaryMax].filter((n) => n != null).join('–'), job.salaryPeriod ? `/ ${job.salaryPeriod}` : ''].filter(Boolean).join(' ') : ''
    const newApp: JobApplication = {
      id: uuidv4(),
      company: job.company.name,
      role: job.title,
      jobUrl: job.applyUrl,
      location,
      salary: salary || null,
      appliedDate: opts?.status === 'Applied' ? new Date().toISOString().slice(0, 10) : null,
      source: opts?.source ?? (job.source ? job.source.name : 'Prep job search'),
      notes: opts?.source === 'Referral' ? `Referral submitted by a verified referrer through Prep.\nOriginal listing: ${job.sourceUrl || job.applyUrl}` : `Added from Prep job search.\nOriginal listing: ${job.sourceUrl || job.applyUrl}`,
      status: opts?.status ?? 'Wishlist',
      followUpDate: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      pinned: false,
      interviewRounds: [],
      contacts: [],
      jobRef: { jobId: job.id, companyId: job.companyId, resumeAnalysisId: resumeAnalysisId ?? null },
    }
    setApplications((prev) => [newApp, ...prev])
    showToast(`Added ${job.company.name} to your tracker`)
    return newApp.id
  }

  /**
   * Adds curriculum tracks a job needs to the active goal and schedules them
   * into free time from today. Reuses the goal/roadmap systems: existing
   * tracks, tasks and topic selections are never touched.
   */
  const addGapsToPlan = async (trackIds: string[]): Promise<{ ok: boolean; message: string }> => {
    const goal = goals.find((g) => g.status === 'Active') || goals[0]
    if (!goal) return { ok: false, message: 'Create a learning goal first, then add gaps from a job.' }
    const missing = trackIds.filter((id) => !goal.tracks.some((t) => t.trackId === id))
    if (!missing.length) return { ok: true, message: 'Every track is already in your goal.' }
    const nextGoal: Goal = { ...goal, tracks: [...goal.tracks, ...missing.map((trackId) => ({ trackId, priority: 'Medium' as const }))], updatedAt: new Date().toISOString() }
    let nextRoadmap = roadmap
    let added = 0
    for (const trackId of missing) {
      const result = scheduleTrackIntoRoadmap(nextGoal, nextRoadmap, trackId, dateKey())
      nextRoadmap = result.roadmap
      added += result.added
    }
    const nextGoals = goals.map((g) => (g.id === goal.id ? nextGoal : g))
    persistCareer({ ...snapshotRef.current, goals: nextGoals, roadmap: nextRoadmap })
    setGoals(nextGoals)
    setRoadmap(nextRoadmap)
    const message = `Added ${missing.length} track${missing.length === 1 ? '' : 's'} to your goal${added ? ` and scheduled ${added} tasks into free days` : ''}.`
    showToast(message)
    return { ok: true, message }
  }

  const updateFromEmail = (id: string, data: Partial<NewJobApplication>) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, ...data, updatedAt: new Date().toISOString() } : app)),
    )
    const target = applications.find((a) => a.id === id)
    showToast(target ? `Updated ${target.company} from email` : 'Updated from email')
  }

  const updateStatus = (id: string, status: Status) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status, updatedAt: new Date().toISOString() } : app)),
    )
    showToast(`Moved to ${status}`)
  }

  const togglePin = (id: string) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, pinned: !app.pinned, updatedAt: new Date().toISOString() } : app)),
    )
  }

  const deleteApplication = (id: string) => {
    const target = applications.find((a) => a.id === id)
    setApplications((prev) => prev.filter((app) => app.id !== id))
    showToast(target ? `Deleted ${target.company}` : 'Deleted application')
  }

  const bulkUpdateStatus = (ids: Set<string>, status: Status) => {
    setApplications((prev) =>
      prev.map((app) => (ids.has(app.id) ? { ...app, status, updatedAt: new Date().toISOString() } : app)),
    )
    showToast(`Updated ${ids.size} applications`)
  }

  const bulkDelete = (ids: Set<string>) => {
    setApplications((prev) => prev.filter((app) => !ids.has(app.id)))
    showToast(`Deleted ${ids.size} applications`)
  }

  const downloadJson = (data: unknown, filename: string) => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const exportData = () => {
    downloadJson({ ...snapshot, exportedAt: new Date().toISOString() }, `jobappy-backup-${dateKey()}.json`)
    showToast('Backup downloaded')
  }

  const importData = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(String(e.target?.result ?? '')) as Partial<Storage>
        if (!data || !Array.isArray(data.applications)) {
          throw new Error('Invalid data format')
        }
        const summary = `${data.applications.length} applications, ${(data.goals || []).length} goals, ${(data.prepNotes || []).length} notes`
        if (!window.confirm(`Replace the data on this device with the backup (${summary})?`)) return
        applyCloud({ ...emptyStorage(), ...data, version: 1 })
        skipNextCloudSave.current = false
        showToast(`Imported ${summary}`)
      } catch (err) {
        console.error(err)
        showToast('Import failed. Choose a Prep backup JSON file.')
      }
    }
    reader.readAsText(file)
  }

  const handleExportLocal = async () => {
    try {
      const historyStr = await exportLocalHistory()
      downloadJson(JSON.parse(historyStr), `jobappy-local-history-${dateKey()}.json`)
      showToast('Local history downloaded')
    } catch (err) {
      console.error(err)
      showToast('Export failed')
    }
  }

  const handleImportLocal = (file: File) => {
    const reader = new FileReader()
    reader.onload = async (e) => {
      try {
        const imported = await importLocalHistory(String(e.target?.result ?? ''))
        showToast(imported ? `Imported ${imported} local history items` : 'No history items found in that file')
      } catch (err) {
        console.error(err)
        showToast('Local history import failed')
      }
    }
    reader.readAsText(file)
  }

  const clearLocalData = () => {
    if (!window.confirm('Clear all Prep data stored in this browser? This cannot be undone.')) return
    clearStorage()
    writeLocal(STORAGE_OWNER_KEY, null)
    if (user) writeLocal(pendingKey(user.$id), null)
    applyCloud({ ...emptyStorage(), systemDesignExercises: systemDesignSeed, engineeringLabs: engineeringLabsSeed, dsaProblems: javaDsaSeed })
    skipNextCloudSave.current = true
    setView('today')
    showToast(user ? 'Local data cleared. Sign out and back in to reload from cloud.' : 'Local data cleared')
  }

  const openCreate = () => {
    setEditing(null)
    setPrefill(null)
    setFormOpen(true)
  }

  const openEdit = (app: JobApplication) => {
    setEditing(app)
    setPrefill(null)
    setFormOpen(true)
  }

  const requireGoal = (context: Partial<PickerContext>) => {
    if (!goals.length) {
      showToast('Create a learning goal first, then schedule tasks.')
      setCreatingGoal(true)
      setView('roadmap')
      return
    }
    setPicker({ date: dateKey(), goalId: planGoalId, ...context })
  }

  // Writes through to storage synchronously so an edit flushed during page unload is never lost.
  const knowledgeRef = useRef(knowledgeWorkspaces)
  knowledgeRef.current = knowledgeWorkspaces
  const saveWorkspace = (ws: KnowledgeWorkspace) => {
    const prev = knowledgeRef.current
    const idx = prev.findIndex((w) => w.topicId === ws.topicId)
    const next = idx >= 0 ? prev.map((w, i) => (i === idx ? ws : w)) : [...prev, ws]
    knowledgeRef.current = next
    persistCareer({ ...snapshotRef.current, knowledgeWorkspaces: next })
    setKnowledgeWorkspaces(next)
  }

  const isTrackerView = view === 'dashboard' || view === 'board' || view === 'list'
  const isSettingUpGoal = (view === 'today' || view === 'roadmap') && (creatingGoal || (view === 'roadmap' && !goals.length))
  const header = isSettingUpGoal
    ? { title: 'Build your study plan', subtitle: 'Choose what to learn and how much time you have. We turn it into a day-by-day plan.' }
    : HEADER_COPY[view]
  const selectedProblem = selectedProblemId ? dsaProblems.find((p) => p.id === selectedProblemId) : undefined
  const selectedLab = selectedLabId ? engineeringLabs.find((l) => l.id === selectedLabId) : undefined
  const selectedExercise = selectedSystemDesignId ? systemDesignExercises.find((e) => e.id === selectedSystemDesignId) : undefined
  const showAuthGate = !user
  const hiddenViews: ViewMode[] = platformConfig && !platformConfig.flags.jobsModule ? ['jobs', 'jobDetail', 'referrals'] : []
  /** Paid access follows the resolved plan (subscription, pass or allowlist); the legacy entitlement is the fallback while config loads. */
  const onFreePlan = platformConfig ? platformConfig.plan.isDefault : Boolean(billing?.entitlement && !billing.entitlement.access)
  // Forget a preset round once the learner leaves Mock interviews (not before arriving: a link's view applies only after sign-in).
  const lastView = useRef(view)
  useEffect(() => {
    if (lastView.current === 'mock' && view !== 'mock') setMockPreset(null)
    lastView.current = view
  }, [view])
  const showOnboarding = Boolean(user) && view === 'home' && (onboardingOpen || (!preferences.onboarding?.completedAt && !onboardingDismissed))
  /** Free accounts get the pass picker from the phone top bar; null hides the button. */
  const upgradeFromHeader = user && billing?.entitlement && onFreePlan ? () => openPaywall() : undefined
  const paywallOpen = Boolean(user && billing?.entitlement && onFreePlan && (paywallForced || !FREE_VIEWS.includes(view)))

  return (
    <div className="app-page text-foreground bg-background min-h-screen flex selection:bg-primary/20 relative">
      <a className="skip-link" href="#workspace-content">Skip to workspace</a>
      <Sidebar
        view={view}
        setView={setView}
        theme={theme}
        setTheme={setTheme}
        user={user}
        syncing={syncing}
        syncError={syncError}
        onSignIn={() => setAuthModalOpen(true)}
        onSignOut={handleSignOut}
        hiddenViews={hiddenViews}
        adminHref={platformConfig?.canOpenAdmin ? '/admin' : null}
        collapsed={sidebarCollapsed}
        onToggleCollapse={toggleSidebar}
        isPro={!onFreePlan}
        onUpgrade={() => setPaywallForced(true)}
      />

      <MobileNav
        view={view}
        setView={setView}
        theme={theme}
        setTheme={setTheme}
        user={user}
        onSignIn={() => setAuthModalOpen(true)}
        onSignOut={handleSignOut}
        hiddenViews={hiddenViews}
        adminHref={platformConfig?.canOpenAdmin ? '/admin' : null}
      />

      <MobileHeader
        view={view}
        setView={setView}
        theme={theme}
        setTheme={setTheme}
        user={user}
        syncing={syncing}
        onSignIn={() => setAuthModalOpen(true)}
        onSignOut={handleSignOut}
        hiddenViews={hiddenViews}
        adminHref={platformConfig?.canOpenAdmin ? '/admin' : null}
        onUpgrade={upgradeFromHeader}
      />

      <main
        id="workspace-content"
        tabIndex={-1}
        className={`flex-1 min-w-0 transition-all duration-300 ease-in-out ${sidebarCollapsed ? 'md:ml-[72px]' : 'md:ml-[260px]'
          } pt-14 md:pt-0 pb-24 md:pb-0 relative`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background -z-10 pointer-events-none"></div>
        <div className="app-shell pt-5 sm:pt-8">
          {user && billing?.entitlement?.access && !billing.entitlement.complimentary && billing.entitlement.daysLeft <= 7 && (
            <div className="trial-banner">
              <span>
                <strong>{billing.entitlement.daysLeft === 1 ? 'Your pass ends tomorrow.' : `Your pass ends in ${billing.entitlement.daysLeft} days.`}</strong> Extend it now and the new days are added to the end.
              </span>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setView('settings')}>
                Extend pass
              </button>
            </div>
          )}
          {user && billing?.entitlement && onFreePlan && !freeStripHidden && view !== 'mock' && !showOnboarding && (
            <div className="free-strip" role="status">
              <span>
                <strong>Free plan.</strong> One 20-minute mock interview and one full coding submission a day, the job tracker and a sample of live openings.
              </span>
              <span className="free-strip-actions">
                <button type="button" className="free-strip-cta" onClick={() => openPaywall()}>
                  See passes
                </button>
                <button
                  type="button"
                  className="free-strip-close"
                  aria-label="Hide for now"
                  onClick={() => {
                    setFreeStripHidden(true)
                    try {
                      sessionStorage.setItem('prep-free-strip-hidden', '1')
                    } catch {
                      /* Storage unavailable. */
                    }
                  }}
                >
                  <X size={14} aria-hidden="true" />
                </button>
              </span>
            </div>
          )}
          {header && (
            <header className="workspace-header animate-rise mb-6 w-full min-w-0 sm:mb-8 flex flex-col gap-5">
              <div className="flex flex-col items-start text-left">
                <h1 className="workspace-heading text-foreground">
                  {header.title}
                </h1>
                <p className="mt-2 text-sm text-muted-foreground sm:text-base max-w-2xl">{header.subtitle}</p>
              </div>

              {isTrackerView && (
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 w-full sm:w-auto">
                  <div className="flex items-center gap-1 p-1 bg-muted/60 border border-border/50 rounded-xl" role="group" aria-label="Show applications as">
                    <button
                      type="button"
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${view === 'board' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                      onClick={() => setView('board')}
                    >
                      Board
                    </button>
                    <button
                      type="button"
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${view === 'list' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                      onClick={() => setView('list')}
                    >
                      Table
                    </button>
                    <button
                      type="button"
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${view === 'dashboard' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                      onClick={() => setView('dashboard')}
                    >
                      Stats
                    </button>
                  </div>

                  <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:w-auto">
                    <button
                      type="button"
                      className="btn btn-primary col-span-2 sm:col-span-1 shadow-md shadow-primary/20 hover:shadow-primary/30 h-10 text-sm font-semibold"
                      onClick={openCreate}
                    >
                      + Add application
                    </button>
                    <button type="button" className="btn btn-ghost h-10 text-xs font-medium" onClick={() => setEmailOpen(true)}>
                      Paste email
                    </button>
                    <button type="button" className="btn btn-ghost h-10 text-xs font-medium" onClick={() => setGmailOpen(true)}>
                      Gmail sync
                    </button>
                    <button type="button" className="btn btn-ghost col-span-2 sm:col-span-1 h-10 text-xs font-medium" onClick={() => setBookmarkletOpen(true)}>
                      Save from job sites
                    </button>
                  </div>
                </div>
              )}
            </header>
          )}

          {isTrackerView && applications.length > 0 && (
            <section className="stats-grid animate-rise mb-6 w-full min-w-0 sm:mb-8" aria-label="Applications summary">
              {[
                { label: 'Tracked', value: stats.total, icon: ChartNoAxesCombined },
                { label: 'Open', value: stats.open, icon: Mail },
                { label: 'Interviews', value: stats.interviews, icon: MessagesSquare },
                { label: 'Offers', value: stats.offers, icon: Trophy },
                { label: 'Overdue', value: stats.overdue, alert: stats.overdue > 0, icon: TriangleAlert },
              ].map((item) => (
                <div
                  key={item.label}
                  className="stat-card rounded-2xl bg-card border border-border shadow-soft flex items-center justify-between p-5"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">{item.label}</p>
                    <p className={`stat-value ${item.alert ? 'text-destructive' : 'text-foreground'}`}>{item.value}</p>
                  </div>
                  <div className="rounded-xl bg-muted p-2.5 text-muted-foreground" aria-hidden="true">
                    <item.icon size={21} strokeWidth={1.7} />
                  </div>
                </div>
              ))}
            </section>
          )}

          {(view === 'board' || view === 'list') && (
            <div className="mb-6 w-full bg-card rounded-xl p-2 border border-border">
              <SearchFilter
                query={searchQuery}
                setQuery={setSearchQuery}
                status={filterStatus}
                setStatus={setFilterStatus}
                sortBy={sortBy}
                setSortBy={setSortBy}
                sortDir={sortDir}
                setSortDir={setSortDir}
                resultCount={sortedApplications.length}
                onClear={() => {
                  setSearchQuery('')
                  setFilterStatus('')
                }}
              />
            </div>
          )}

          {editingCurriculumGoalId && goals.some((g) => g.id === editingCurriculumGoalId) && (
            <GoalCurriculumEditor
              goal={goals.find((g) => g.id === editingCurriculumGoalId)!}
              customTracks={customTracks}
              onCustomTracksChange={setCustomTracks}
              onClose={() => setEditingCurriculumGoalId(null)}
              onOpenTopic={(topicId) => {
                setEditingCurriculumGoalId(null)
                setLearningReturn('roadmap')
                setSelectedTopicId(topicId)
                setActivityTab('Concepts')
                setLearningActivity('')
                setView('topicWorkspace')
              }}
              onSave={(goal, replan) => {
                const nextGoals = goals.map((g) => (g.id === goal.id ? goal : g))
                let nextRoadmap = roadmap
                let added = 0
                if (replan) {
                  const result = fillRoadmap(goal, roadmap, dateKey())
                  nextRoadmap = result.roadmap
                  added = result.added
                }
                persistCareer({ ...snapshotRef.current, goals: nextGoals, roadmap: nextRoadmap })
                setGoals(nextGoals)
                setRoadmap(nextRoadmap)
                setEditingCurriculumGoalId(null)
                showToast(replan ? (added ? `Curriculum saved. ${added} tasks scheduled into free days.` : 'Curriculum saved. Nothing new to schedule.') : 'Curriculum saved')
              }}
            />
          )}
          {picker && (
            <LearningTaskPicker
              problems={dsaProblems}
              labs={engineeringLabs}
              exercises={systemDesignExercises}
              context={picker}
              goals={goals}
              workspaces={knowledgeWorkspaces}
              onClose={() => setPicker(null)}
              onSave={(goalId, date, tasks) => {
                const goal = goals.find((g) => g.id === goalId)
                if (!goal) throw new Error('Create a goal first')
                const target = roadmap.find((d) => d.goalId === goalId && dayDate(d.date) === date) || makeDay(goal, date)
                const ids = new Set(tasks.map((t) => t.id))
                const next = roadmap.map((d) => ({ ...d, tasks: d.tasks.filter((t) => !ids.has(t.id)) }))
                const index = next.findIndex((d) => d.goalId === goalId && dayDate(d.date) === date)
                const day = index < 0 ? target : next[index]
                const updated = { ...day, tasks: [...day.tasks, ...tasks.map((t) => ({ ...t, dayId: day.id }))] }
                if (index < 0) next.push(updated)
                else next[index] = updated
                persistCareer({ ...snapshotRef.current, goals, roadmap: next, knowledgeWorkspaces })
                setRoadmap(next)
                setPlanGoalId(goalId)
                setPlanDate(date)
                setView('roadmap')
                showToast(tasks.length > 1 ? `${tasks.length} tasks saved` : 'Task saved')
              }}
            />
          )}

          {syncError && user && (
            <div className="surface p-4 mb-4 rounded-xl border-amber-500/40" role="status">
              <p className="font-semibold text-foreground">Saved on this device. Cloud sync is paused.</p>
              <p className="text-sm text-muted-foreground mt-1">{syncError}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSyncEpoch((n) => n + 1)}>
                  Retry sync
                </button>
                {syncError.includes('Another device') && (
                  <>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => downloadJson(loadStorage(), `jobappy-local-recovery-${dateKey()}.json`)}
                    >
                      Download local backup
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => {
                        writeLocal('jobappy-before-cloud-recovery', JSON.stringify(loadStorage()))
                        writeLocal(pendingKey(user.$id), null)
                        setSyncEpoch((n) => n + 1)
                      }}
                    >
                      Use cloud copy (keeps a local backup)
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          <div className="w-full relative">
            {view === 'today' || view === 'roadmap' ? (
              creatingGoal || (view === 'roadmap' && !goals.length) ? (
                <GoalManager
                  goal={null}
                  initialPathId={creatingFromPath}
                  customTracks={customTracks}
                  onCustomTracksChange={setCustomTracks}
                  onCancel={goals.length ? () => {
                    setCreatingGoal(false)
                    setCreatingFromPath(undefined)
                  } : undefined}
                  onOpenTopic={(topicId) => {
                    setLearningReturn('roadmap')
                    setSelectedTopicId(topicId)
                    setActivityTab('Concepts')
                    setLearningActivity('')
                    setView('topicWorkspace')
                  }}
                  onSaveGoal={(goal, days, next) => {
                    setGoals((prev) => (prev.some((g) => g.id === goal.id) ? prev.map((g) => (g.id === goal.id ? goal : g)) : [...prev, goal]))
                    if (days.length) {
                      setRoadmap((prev) => [
                        ...prev,
                        ...days.filter((d) => !prev.some((old) => old.goalId === d.goalId && dayDate(old.date) === dayDate(d.date))),
                      ])
                    }
                    setPlanGoalId(goal.id)
                    setPlanDate(dayDate(goal.startDate))
                    setCreatingGoal(false)
                    setCreatingFromPath(undefined)
                    if (next === 'start') {
                      const first = goal.tracks
                        .slice()
                        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
                        .map((t) => {
                          const include = t.topicIds ? new Set(t.topicIds) : null
                          const exclude = new Set([...(t.excludedTopicIds || []), ...(goal.knownTopicIds || [])])
                          return allTopics().find((x) => x.track.id === t.trackId && (!include || include.has(x.topic.id)) && !exclude.has(x.topic.id))
                        })
                        .find(Boolean)
                      if (first) {
                        setLearningReturn('roadmap')
                        setSelectedTopicId(first.topic.id)
                        setActivityTab('Concepts')
                        setLearningActivity('')
                        setView('topicWorkspace')
                        showToast('Goal created. Starting with your first topic.')
                        return
                      }
                    }
                    showToast(next === 'roadmap' ? 'Goal created. Your roadmap is ready.' : 'Goal created. Add tasks from any day or topic.')
                  }}
                />
              ) : (
                <LearningDayWorkspace
                  revisions={revisionItems}
                  onGoals={setGoals}
                  goals={goals}
                  goalId={planGoalId}
                  onGoal={setPlanGoalId}
                  roadmap={roadmap}
                  onChange={(next) => {
                    persistCareer({ ...snapshotRef.current, roadmap: next })
                    setRoadmap(next)
                  }}
                  onPick={(context) => requireGoal(context)}
                  workspaces={knowledgeWorkspaces}
                  mode={view}
                  onCreate={() => setCreatingGoal(true)}
                  onTracks={() => setView('tracks')}
                  selectedDate={planDate}
                  onDate={setPlanDate}
                  onOpenRevision={(topicId) => {
                    setLearningReturn(view)
                    setSelectedTopicId(topicId)
                    setActivityTab('Revision')
                    setLearningActivity('')
                    setView('topicWorkspace')
                  }}
                  onEditCurriculum={(goalId) => setEditingCurriculumGoalId(goalId)}
                  onReplan={(goalId) => {
                    const goal = goals.find((g) => g.id === goalId)
                    if (!goal) return
                    const { roadmap: next, added } = fillRoadmap(goal, roadmap, dateKey())
                    persistCareer({ ...snapshotRef.current, roadmap: next })
                    setRoadmap(next)
                    showToast(added ? `${added} tasks scheduled into free days` : 'Nothing left to plan: every topic is already scheduled or the goal has no free time')
                  }}
                  onDeleteGoal={(goalId) => {
                    const remainingGoals = goals.filter((g) => g.id !== goalId)
                    const remainingDays = roadmap.filter((d) => d.goalId !== goalId)
                    persistCareer({ ...snapshotRef.current, goals: remainingGoals, roadmap: remainingDays })
                    setGoals(remainingGoals)
                    setRoadmap(remainingDays)
                    setPlanGoalId(remainingGoals.find((g) => g.status === 'Active')?.id || remainingGoals[0]?.id || '')
                    showToast('Goal deleted. Your notes and learning work are kept.')
                  }}
                  onStart={(task) => {
                    setLearningReturn(view)
                    setLearningActivity(task.activity || '')
                    const info = allTopics().find(
                      (x) =>
                        x.topic.id === task.topicId ||
                        x.topic.subtopics.some(
                          (sub) => sub.tasks.some((t) => t.id === task.curriculumTaskId) || sub.questions?.some((q) => q.id === task.curriculumTaskId),
                        ),
                    )
                    if (info) {
                      setKnowledgeWorkspaces((prev) => {
                        const ws = prev.find((w) => w.topicId === info.topic.id) || {
                          topicId: info.topic.id,
                          learningStatus: 'Not Started' as const,
                          notes: [],
                          examples: [],
                          diagrams: [],
                          codeSnippets: [],
                          mistakes: [],
                          flashcards: [],
                          linkedActivities: [],
                          customResources: [],
                        }
                        const next = [
                          ...prev.filter((w) => w.topicId !== ws.topicId),
                          {
                            ...ws,
                            lastStudiedAt: new Date().toISOString(),
                            learningStatus: ws.learningStatus === 'Not Started' ? ('Learning' as const) : ws.learningStatus,
                          },
                        ]
                        persistCareer({ ...snapshotRef.current, knowledgeWorkspaces: next })
                        return next
                      })
                    }
                    if (task.activity?.includes('LeetCode') && task.linkedActivityId) {
                      setSelectedProblemId(task.linkedActivityId)
                      setView('dsa')
                    } else if (task.activity?.includes('HLD') && task.linkedActivityId) {
                      setSelectedSystemDesignId(task.linkedActivityId)
                      setView('systemDesign')
                    } else if (task.activity?.includes('Engineering Lab') && task.linkedActivityId) {
                      setSelectedLabId(task.linkedActivityId)
                      setView('labs')
                    } else if (task.activity === 'Take Mock Interview') {
                      // The free plan runs Easy 20-minute rounds; a pass gets the realistic Medium 30-minute default.
                      setActiveInterview({ roundId: roundForTrack(info?.track.title), level: onFreePlan ? 'Easy' : 'Medium', minutes: onFreePlan ? 20 : 30, personaId: 'standard', voice: true, candidateName: greetingName(user) || undefined })
                      setView('mock')
                    } else if (task.curriculumTaskId && task.curriculumTaskId.startsWith('q-')) {
                      setSelectedTopicId(task.curriculumTaskId)
                      setView('topicWorkspace')
                    } else if (info) {
                      setSelectedTopicId(info.topic.id)
                      setActivityTab(
                        task.activity?.includes('Diagram')
                          ? 'Diagrams'
                          : /Examples/.test(task.activity || '')
                            ? 'Examples'
                            : /Revise|Review Notes|Revision/.test(task.activity || '') || task.type === 'Revision'
                              ? 'Revision'
                              : /Coding|Code|Quiz|Problems|Project|Practice/.test(task.activity || '') || task.type === 'Practice' || task.type === 'Coding'
                                ? 'Practice'
                                : 'Concepts',
                      )
                      setView('topicWorkspace')
                    } else if (task.type === 'DSA') {
                      if (task.linkedActivityId) setSelectedProblemId(task.linkedActivityId)
                      setView('dsa')
                    } else if (task.type === 'SystemDesign') {
                      if (task.linkedActivityId) setSelectedSystemDesignId(task.linkedActivityId)
                      setView('systemDesign')
                    } else if (task.type === 'Engineering') setView('labs')
                    else if (task.type === 'Mock') setView('mock')
                    else {
                      setSelectedTopicId(task.topicId || `custom-${task.id}`)
                      setActivityTab('Concepts')
                      setView('topicWorkspace')
                    }
                  }}
                />
              )
            ) : view === 'home' ? (
              showOnboarding ? (
                <OnboardingFlow
                  firstName={greetingName(user)}
                  hasGoal={goals.length > 0}
                  isPro={!onFreePlan}
                  onCreateGoal={(goal, nextRoadmap) => {
                    setGoals((prev) => [...prev, goal])
                    setRoadmap((prev) => [...prev, ...nextRoadmap])
                  }}
                  onComplete={(state, next: OnboardingNext) => {
                    setPreferences((p) => ({ ...p, onboarding: state }))
                    setOnboardingOpen(false)
                    setOnboardingDismissed(true)
                    if (next === 'mock') setView('mock')
                  }}
                />
              ) : (
                <CommandCenter
                  user={user}
                  goals={goals}
                  roadmap={roadmap}
                  knowledgeWorkspaces={knowledgeWorkspaces}
                  applications={applications}
                  revisionItems={revisionItems}
                  mockInterviewSummaries={mockInterviewSummaries}
                  onboarding={preferences.onboarding ?? null}
                  plan={platformConfig ? platformConfig.plan : null}
                  features={platformConfig?.features ?? []}
                  onNavigate={setView}
                  onOpenJob={(id) => {
                    setSelectedJobId(id)
                    setView('jobDetail')
                  }}
                  onOpenRevision={(item) => {
                    if (item.entityType === 'DSA') {
                      setLearningReturn('dsa')
                      setSelectedProblemId(item.entityId)
                      setView('dsa')
                    } else if (item.entityType === 'SystemDesign') {
                      setLearningReturn('systemDesign')
                      setSelectedSystemDesignId(item.entityId)
                      setView('systemDesign')
                    } else setView('today')
                  }}
                  onStartOnboarding={() => setOnboardingOpen(true)}
                  onSignIn={() => setAuthModalOpen(true)}
                  hiddenViews={hiddenViews}
                />
              )
            ) : view === 'jobs' ? (
              <JobsWorkspace
                user={user}
                isSubscribed={!onFreePlan}
                features={platformConfig?.features ?? []}
                disabledRoleFamilies={platformConfig?.disabledRoleFamilies ?? []}
                goals={goals}
                roadmap={roadmap}
                knowledgeWorkspaces={knowledgeWorkspaces}
                onOpenJob={(id) => {
                  setSelectedJobId(id)
                  setView('jobDetail')
                }}
                onOpenPortals={() => {
                  if (onFreePlan) {
                    openPaywall('portals')
                    return
                  }
                  setView('portals')
                }}
                onSignIn={() => setAuthModalOpen(true)}
                onUpgrade={() => setPaywallForced(true)}
                onToast={showToast}
              />
            ) : view === 'portals' ? (
              <EnterprisePortalsWorkspace
                user={user}
                isSubscribed={!onFreePlan}
                onNavigate={setView}
                onToast={showToast}
                onSignIn={() => setAuthModalOpen(true)}
                onUpgrade={() => setPaywallForced(true)}
                onAddToTracker={(companyName, careersUrl) => {
                  setPrefill({
                    company: companyName,
                    jobUrl: careersUrl,
                    source: 'Direct Portal',
                    role: 'Engineering Role',
                  })
                  setFormOpen(true)
                }}
              />
            ) : view === 'referrals' ? (
              <ReferralsWorkspace
                onBrowseJobs={() => setView('jobs')}
                signedIn={Boolean(user)}
                applications={applications}
                onSignIn={() => setAuthModalOpen(true)}
                onUpgrade={() => setPaywallForced(true)}
                onOpenJob={(id) => {
                  setSelectedJobId(id)
                  setView('jobDetail')
                }}
                onAddToTracker={(job, opts) => addJobToTracker(job, null, opts)}
              />
            ) : view === 'jobDetail' && selectedJobId ? (
              <JobDetail
                key={selectedJobId}
                jobId={selectedJobId}
                user={user}
                onOpenReferrals={() => setView('referrals')}
                features={platformConfig?.features ?? []}
                goals={goals}
                roadmap={roadmap}
                knowledgeWorkspaces={knowledgeWorkspaces}
                applications={applications}
                onBack={() => setView('jobs')}
                onOpenTrack={() => setView('tracks')}
                onOpenTopic={(topicId) => {
                  setLearningReturn('jobDetail')
                  setSelectedTopicId(topicId)
                  setActivityTab('Concepts')
                  setLearningActivity('')
                  setView('topicWorkspace')
                }}
                onAddPlan={async (nextRoadmap) => {
                  persistCareer({ ...snapshotRef.current, roadmap: nextRoadmap })
                  setRoadmap(nextRoadmap)
                  const added = nextRoadmap.flatMap((d) => d.tasks).length - roadmap.flatMap((d) => d.tasks).length
                  showToast(`Added ${added} preparation task${added === 1 ? '' : 's'} to your calendar`)
                }}
                onOpenResumes={() => setView('resume')}
                onOpenTracker={() => setView('list')}
                onAddToTracker={addJobToTracker}
                onAddGaps={addGapsToPlan}
                onSignIn={() => setAuthModalOpen(true)}
                onUpgrade={() => setPaywallForced(true)}
              />
            ) : view === 'resume' ? (
              <ResumeWorkspace
                user={user}
                features={platformConfig?.features ?? []}
                onSignIn={() => setAuthModalOpen(true)}
                onUpgrade={() => setPaywallForced(true)}
                onToast={showToast}
                onOpenJobs={() => setView('jobs')}
                onOpenJob={(id) => {
                  setSelectedJobId(id)
                  setView('jobDetail')
                }}
                onOpenTrack={() => setView('tracks')}
              />
            ) : view === 'prepKit' ? (
              <PrepKit
                prepNotes={prepNotes}
                applications={applications}
                onToast={showToast}
                onSaveNote={(note) => {
                  setPrepNotes((prev) => {
                    const exists = prev.some((n) => n.id === note.id)
                    return exists ? prev.map((n) => (n.id === note.id ? note : n)) : [note, ...prev]
                  })
                }}
                onDeleteNote={(id) => {
                  setPrepNotes((prev) => prev.filter((n) => n.id !== id))
                }}
              />
            ) : view === 'dsa' ? (
              selectedProblem ? (
                <ProblemDetail
                  key={selectedProblem.id}
                  problem={selectedProblem}
                  isPro={!onFreePlan}
                  onUpgrade={() => setPaywallForced(true)}
                  backLabel={learningReturn === 'today' || learningReturn === 'roadmap' ? 'Back to plan' : 'Back to problems'}
                  onBack={() => {
                    setSelectedProblemId(null)
                    if (learningReturn === 'today' || learningReturn === 'roadmap') setView(learningReturn)
                  }}
                  onToast={showToast}
                  leetCodeConfig={leetCodeConfig}
                  onUpdateProblem={(updated) => {
                    setDsaProblems((prev) => prev.map((p) => (p.id === updated.id ? updated : p)))
                  }}
                  onSaveAttempt={(summary, newStatus) => {
                    setDsaAttemptSummaries((prev) => [summary, ...prev.filter((s) => s.id !== summary.id)])
                    setDsaProblems((prev) => prev.map((p) => (p.id === selectedProblem.id ? { ...p, status: newStatus } : p)))
                    setRevisionItems((prev) =>
                      scheduleRevision(prev, {
                        attemptId: summary.id,
                        entityId: selectedProblem.id,
                        entityType: 'DSA',
                        topic: selectedProblem.title,
                        outcome: summary.outcome,
                        confidence: summary.confidence,
                        date: summary.date,
                      })
                    )
                    showToast('Attempt saved')
                  }}
                  onCreateNote={() => {
                    const newNote = {
                      id: uuidv4(),
                      title: `DSA: ${selectedProblem.title}`,
                      content: `<p>Notes for <strong>${selectedProblem.title}</strong></p>`,
                      attachments: [],
                      createdAt: new Date().toISOString(),
                      updatedAt: new Date().toISOString(),
                    }
                    setPrepNotes((prev) => [newNote, ...prev])
                    setView('prepKit')
                  }}
                />
              ) : (
                <DsaWorkspace
                  problems={dsaProblems}
                  attemptSummaries={dsaAttemptSummaries}
                  revisionItems={revisionItems}
                  leetCodeConfig={leetCodeConfig}
                  setLeetCodeConfig={setLeetCodeConfig}
                  setDsaProblems={setDsaProblems}
                  isPro={!onFreePlan}
                  onUpgrade={() => setPaywallForced(true)}
                  onSelectProblem={(id) => {
                    setLearningReturn('dsa')
                    setSelectedProblemId(id)
                  }}
                />
              )
            ) : view === 'labs' ? (
              selectedLab ? (
                <LabTicketDetail
                  key={selectedLab.id}
                  lab={selectedLab}
                  isPro={!onFreePlan}
                  onUpgrade={() => setPaywallForced(true)}
                  backLabel={learningReturn === 'today' || learningReturn === 'roadmap' ? 'Back to plan' : 'Back to labs'}
                  onBack={() => {
                    setSelectedLabId(null)
                    if (learningReturn === 'today' || learningReturn === 'roadmap') setView(learningReturn)
                  }}
                  onToast={showToast}
                  onSaveAttempt={(summary, newStatus) => {
                    setLabAttemptSummaries((prev) => [summary, ...prev])
                    setEngineeringLabs((prev) => prev.map((l) => (l.id === selectedLab.id ? { ...l, status: newStatus } : l)))
                  }}
                />
              ) : (
                <LabWorkspace
                  labs={engineeringLabs}
                  attemptSummaries={labAttemptSummaries}
                  isPro={!onFreePlan}
                  onUpgrade={() => setPaywallForced(true)}
                  onSelectLab={(id) => {
                    setLearningReturn('labs')
                    setSelectedLabId(id)
                  }}
                />
              )
            ) : view === 'mock' ? (
              activeInterview ? (
                <InterviewSession
                  setup={activeInterview}
                  resume={resumeInterview}
                  onEndSession={(summary) => {
                    setMockInterviewSummaries((prev) => [summary, ...prev])
                    setActiveInterview(null)
                    setResumeInterview(null)
                    setOpenReportId(summary.id)
                    showToast(summary.incomplete ? 'Interview saved without feedback' : 'Feedback ready')
                  }}
                  onCancel={() => {
                    setActiveInterview(null)
                    setResumeInterview(null)
                  }}
                  onOpenSettings={() => setView('settings')}
                  onUpgrade={() => setPaywallForced(true)}
                />
              ) : (
                <MockInterviewWorkspace
                  summaries={mockInterviewSummaries}
                  jobInterviews={jobInterviews}
                  onOpenTopic={(topicId) => {
                    setLearningReturn('mock')
                    setSelectedTopicId(topicId)
                    setActivityTab('Concepts')
                    setLearningActivity('')
                    setView('topicWorkspace')
                  }}
                  isPro={!onFreePlan}
                  onUpgrade={() => setPaywallForced(true)}
                  roleCategory={preferences.onboarding?.roleCategory ?? null}
                  presetRoundId={mockPreset}
                  onOpenJob={(id) => {
                    setSelectedJobId(id)
                    setView('jobDetail')
                  }}
                  onStartSession={(setup) => {
                    setResumeInterview(null)
                    setActiveInterview({ ...setup, candidateName: greetingName(user) || undefined })
                  }}
                  onOpenSettings={() => setView('settings')}
                  openReportId={openReportId}
                  onReportClosed={() => setOpenReportId(null)}
                  onDeleteInterview={(id) => setMockInterviewSummaries((prev) => prev.filter((s) => s.id !== id))}
                  onUpdateInterview={(summary) => setMockInterviewSummaries((prev) => prev.map((s) => (s.id === summary.id ? summary : s)))}
                />
              )
            ) : view === 'topicWorkspace' && selectedTopicId ? (
              selectedTopicId.startsWith('q-') ? (
                <InterviewQuestionWorkspace
                  questionId={selectedTopicId}
                  workspaces={knowledgeWorkspaces}
                  onSaveWorkspace={saveWorkspace}
                  onBack={() => {
                    if (typeof window !== 'undefined' && window.history.state?.view === 'topicWorkspace') {
                      window.history.back()
                    } else {
                      setView(learningReturn, true)
                    }
                  }}
                />
              ) : (
                <KnowledgeWorkspaceDetail
                  key={`${selectedTopicId}:${activityTab}`}
                  initialTab={activityTab}
                  initialActivity={learningActivity}
                  isPro={!onFreePlan}
                  onUpgrade={() => setPaywallForced(true)}
                  onSchedule={(activity) => requireGoal({ topicId: selectedTopicId, activity })}
                  topicId={selectedTopicId}
                  workspaces={knowledgeWorkspaces}
                  roadmap={roadmap}
                  onOpenTopic={(id) => {
                    if (typeof window !== 'undefined') window.history.pushState({ view: 'topicWorkspace', topicId: id, returnView: learningReturn }, '', window.location.href)
                    setSelectedTopicId(id)
                    setActivityTab('Concepts')
                    setLearningActivity('')
                    window.scrollTo({ top: 0 })
                  }}
                  onSaveWorkspace={saveWorkspace}
                  onBack={() => {
                    if (typeof window !== 'undefined' && window.history.state?.view === 'topicWorkspace') {
                      window.history.back()
                    } else {
                      setView(learningReturn, true)
                    }
                  }}
                />
              )
            ) : view === 'tracks' || view === 'topicWorkspace' ? (
              <LearningTracksWorkspace
                setView={setView}
                setSelectedTopicId={(id) => {
                  setSelectedTopicId(id)
                  setActivityTab('Concepts')
                  setLearningActivity('')
                  setLearningReturn('tracks')
                }}
                onSchedule={(context) => requireGoal(context)}
                goals={goals}
                onGoals={setGoals}
                onUsePath={(path) => {
                  setCreatingFromPath(path.id)
                  setCreatingGoal(true)
                  setView('roadmap')
                }}
                onEditCurriculum={(goalId) => setEditingCurriculumGoalId(goalId)}
                isPro={!onFreePlan}
                onRehearse={(roundId) => {
                  setMockPreset(roundId)
                  setView('mock')
                }}
                workspaces={knowledgeWorkspaces}
                roadmap={roadmap}
                onTrackAdded={(goalId, trackId) => {
                  const goal = goals.find((g) => g.id === goalId)
                  if (!goal) return
                  const withTrack = { ...goal, tracks: [...goal.tracks.filter((t) => t.trackId !== trackId), { trackId, priority: 'Medium' as const }] }
                  const { roadmap: next, added } = scheduleTrackIntoRoadmap(withTrack, roadmap, trackId, dateKey())
                  persistCareer({ ...snapshotRef.current, roadmap: next })
                  setRoadmap(next)
                  showToast(added ? `Track added: ${added} tasks scheduled from today` : 'Track added. No free time left in this goal to schedule it.')
                }}
              />
            ) : view === 'systemDesign' ? (
              selectedExercise ? (
                <SystemDesignExerciseDetail
                  key={selectedExercise.id}
                  exercise={selectedExercise}
                  isPro={!onFreePlan}
                  onUpgrade={() => setPaywallForced(true)}
                  backLabel={learningReturn === 'today' || learningReturn === 'roadmap' ? 'Back to plan' : 'Back to exercises'}
                  onBack={() => {
                    setSelectedSystemDesignId(null)
                    if (learningReturn === 'today' || learningReturn === 'roadmap') setView(learningReturn)
                  }}
                  onToast={showToast}
                  onSaveAttempt={(summary, newStatus) => {
                    setSystemDesignAttemptSummaries((prev) => [summary, ...prev.filter((s) => s.id !== summary.id)])
                    setSystemDesignExercises((prev) => prev.map((e) => (e.id === selectedExercise.id ? { ...e, status: newStatus } : e)))
                    setRevisionItems((prev) =>
                      scheduleRevision(prev, {
                        attemptId: summary.id,
                        entityId: selectedExercise.id,
                        entityType: 'SystemDesign',
                        topic: selectedExercise.title,
                        outcome: summary.outcome ?? 'Needs Review',
                        confidence: summary.confidence,
                        date: summary.date,
                      })
                    )
                  }}
                />
              ) : (
                <SystemDesignWorkspace
                  exercises={systemDesignExercises}
                  attemptSummaries={systemDesignAttemptSummaries}
                  isPro={!onFreePlan}
                  onUpgrade={() => setPaywallForced(true)}
                  onSelectExercise={(id) => {
                    setLearningReturn('systemDesign')
                    setSelectedSystemDesignId(id)
                  }}
                />
              )
            ) : view === 'settings' ? (
              <SettingsWorkspace
                user={user}
                syncing={syncing}
                syncError={syncError}
                theme={theme}
                setTheme={setTheme}
                onSignIn={() => setAuthModalOpen(true)}
                onSignOut={handleSignOut}
                onRetrySync={() => setSyncEpoch((n) => n + 1)}
                onExportBackup={exportData}
                onImportBackup={importData}
                onExportLocalHistory={handleExportLocal}
                onImportLocalHistory={handleImportLocal}
                onClearLocalData={clearLocalData}
                onToast={showToast}
                billing={billing}
                onBillingChange={(entitlement) => setBilling((b) => (b ? { ...b, entitlement } : b))}
              />
            ) : view === 'dashboard' ? (
              <Dashboard
                applications={applications}
                roadmap={roadmap}
                goals={goals}
                dsaProblems={dsaProblems}
                dsaAttemptSummaries={dsaAttemptSummaries}
                leetCodeConfig={leetCodeConfig}
                revisionItems={revisionItems}
                knowledgeWorkspaces={knowledgeWorkspaces}
                onNavigate={setView}
                onAddApplication={openCreate}
              />
            ) : view === 'board' ? (
              <KanbanBoard
                applications={sortedApplications}
                onStatusChange={updateStatus}
                onPinToggle={togglePin}
                onEdit={openEdit}
                onDelete={deleteApplication}
                onAdd={openCreate}
              />
            ) : (
              <TableView
                applications={sortedApplications}
                onStatusChange={updateStatus}
                onPinToggle={togglePin}
                onEdit={openEdit}
                onDelete={deleteApplication}
                onBulkStatusChange={bulkUpdateStatus}
                onBulkDelete={bulkDelete}
                onAdd={openCreate}
                hasAny={applications.length > 0}
              />
            )}
          </div>
          <AppFooter />
        </div>
      </main>

      {toast && (
        <div
          className={`fixed ${paywallOpen ? 'top-4' : 'bottom-24 md:bottom-8'} left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-8 z-[120] pointer-events-none animate-slide-up rounded-2xl bg-foreground/95 backdrop-blur-xl px-5 py-3 font-semibold text-background shadow-2xl border border-border/10 max-w-[calc(100vw-2rem)] text-sm sm:text-base`}
          role="status"
          aria-live="polite"
        >
          {toast}
        </div>
      )}

      <JobForm
        open={formOpen}
        initial={editing ?? null}
        prefill={prefill ?? null}
        onClose={() => {
          setFormOpen(false)
          setEditing(null)
          setPrefill(null)
        }}
        onSave={persistSave}
      />

      <EmailImport
        open={emailOpen}
        applications={applications}
        onClose={() => setEmailOpen(false)}
        onCreate={createFromEmail}
        onUpdate={updateFromEmail}
      />

      <GmailSyncPanel
        open={gmailOpen}
        applications={applications}
        gmailSync={gmailSync}
        onClose={() => setGmailOpen(false)}
        onToast={showToast}
        onApplySync={({ applications: nextApps, gmailSync: nextGmail }) => {
          setApplications(nextApps)
          setGmailSync(nextGmail)
        }}
      />

      <BookmarkletModal open={bookmarkletOpen} onClose={() => setBookmarkletOpen(false)} />

      {!user && !showAuthGate && (
        <AuthPanel
          user={user}
          syncing={syncing}
          initialMode={authMode}
          onModeChange={setAuthMode}
          initialRole={authRole}
          onRoleChange={setAuthRole}
          onSignedIn={handleSignedIn}
          onSignOut={handleSignOut}
          onToast={showToast}
          open={authModalOpen}
          onOpenChange={setAuthModalOpen}
        />
      )}

      {paywallOpen && billing && user && (
        <Paywall
          billing={billing}
          reason={paywallReason ?? (view === 'portals' ? 'portals' : null)}
          email={user.email}
          initialPlanId={intendedPlan}
          onPurchased={(entitlement) => {
            setBilling((b) => (b ? { ...b, entitlement } : b))
            invalidateAiStatus()
            setPaywallForced(false)
            setPaywallReason(null)
            setIntendedPlan(null)
            try { sessionStorage.removeItem('prep-intended-plan') } catch { }
            showToast('Your pass is active')
          }}
          onSignOut={handleSignOut}
          onContinueFree={() => {
            setPaywallForced(false)
            setPaywallReason(null)
            setIntendedPlan(null)
            try { sessionStorage.removeItem('prep-intended-plan') } catch { }
            if (!FREE_VIEWS.includes(view)) setView('jobs')
          }}
        />
      )}
      {!authReady && showAuthGate && (
        <div className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center">
          <div className="animate-pulse">
            <BrandMark size={56} />
          </div>
          <p className="mt-4 font-semibold text-muted-foreground">Loading Prep…</p>
        </div>
      )}
      {authReady && showAuthGate && (
        <AuthGateScreen
          user={user}
          syncing={syncing}
          authMode={authMode}
          onModeChange={setAuthMode}
          authRole={authRole}
          onRoleChange={setAuthRole}
          onSignedIn={handleSignedIn}
          onSignOut={handleSignOut}
          onToast={showToast}
        />
      )}
    </div>
  )
}
