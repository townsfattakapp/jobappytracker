import {
  LayoutDashboard,
  Sun,
  Map as MapIcon,
  Compass,
  Search,
  Building2,
  FileText,
  Columns3,
  Handshake,
  Code2,
  Network,
  FlaskConical,
  Mic,
  NotebookPen,
  Settings,
  Moon,
  ShieldCheck,
  Briefcase,
  Cloud,
  Lock,
  type LucideIcon,
} from 'lucide-react'
import BrandLogo, { BrandMark } from './components/BrandLogo'
import type { AppUser } from './lib/cloudSync'

export type ViewMode =
  | 'home'
  | 'today'
  | 'board'
  | 'referrals'
  | 'list'
  | 'dashboard'
  | 'prepKit'
  | 'roadmap'
  | 'dsa'
  | 'labs'
  | 'mock'
  | 'tracks'
  | 'systemDesign'
  | 'topicWorkspace'
  | 'settings'
  | 'jobs'
  | 'jobDetail'
  | 'resume'
  | 'portals'

export interface NavItem {
  id: ViewMode
  label: string
  /** One plain sentence on what the page is for: tooltips on desktop, second line in mobile menus. */
  hint: string
  icon: LucideIcon
}

/**
 * Navigation grouped by what the learner came to do. Labels are plain words a
 * first-time visitor understands without a tour; the tracker's board, table and
 * stats share one entry ("My applications") and switch inside the page.
 */
export const NAV_SECTIONS: { category: string; items: NavItem[] }[] = [
  {
    category: '',
    items: [{ id: 'home', label: 'Home', hint: 'Where to start, and what needs you today', icon: LayoutDashboard }],
  },
  {
    category: 'Practise',
    items: [
      { id: 'mock', label: 'Mock interviews', hint: 'A timed round with an AI interviewer, then a scorecard', icon: Mic },
      { id: 'dsa', label: 'Coding problems', hint: 'Interview coding questions, grouped by pattern', icon: Code2 },
      { id: 'systemDesign', label: 'System design', hint: 'Design real systems, one step at a time', icon: Network },
      { id: 'labs', label: 'Debugging labs', hint: 'Fix realistic production bugs, like on the job', icon: FlaskConical },
    ],
  },
  {
    category: 'Learn',
    items: [
      { id: 'today', label: "Today's plan", hint: 'Today’s study tasks and anything due for revision', icon: Sun },
      { id: 'roadmap', label: 'My study plan', hint: 'Your goal, broken into days', icon: MapIcon },
      { id: 'tracks', label: 'Learning tracks', hint: 'Every subject you can learn, from the basics', icon: Compass },
      { id: 'prepKit', label: 'Notes', hint: 'Company research, STAR stories and cheat sheets', icon: NotebookPen },
    ],
  },
  {
    category: 'Get hired',
    items: [
      { id: 'jobs', label: 'Find jobs', hint: 'Live openings, ranked by how well they fit you', icon: Search },
      { id: 'portals', label: 'Career pages', hint: 'Apply on the company’s own website', icon: Building2 },
      { id: 'resume', label: 'Resume check', hint: 'See what your resume is missing for a job', icon: FileText },
      { id: 'board', label: 'My applications', hint: 'Every job you’ve applied to, by stage', icon: Columns3 },
      { id: 'referrals', label: 'Referrals', hint: 'Ask an employee to refer you', icon: Handshake },
    ],
  },
]

/** Plain names for views that are not in the menu but still need a title (mobile header, sheets). */
export const VIEW_LABELS = new Map<ViewMode, string>([
  ...NAV_SECTIONS.flatMap((s) => s.items.map((i) => [i.id, i.label] as [ViewMode, string])),
  ['settings', 'Settings'],
  ['topicWorkspace', 'Topic'],
  ['jobDetail', 'Job details'],
  ['dashboard', 'My applications'],
  ['list', 'My applications'],
])

/** Views that are reached from another view and should highlight their parent in navigation. */
export function navParent(view: ViewMode): ViewMode {
  if (view === 'topicWorkspace') return 'tracks'
  if (view === 'jobDetail') return 'jobs'
  if (view === 'dashboard' || view === 'list') return 'board'
  return view
}

interface SidebarProps {
  view: ViewMode
  setView: (view: ViewMode) => void
  theme: 'light' | 'dark'
  setTheme: (theme: 'light' | 'dark') => void
  user: AppUser | null
  syncing: boolean
  syncError: string
  onSignIn: () => void
  onSignOut: () => void
  /** Views to leave out of navigation (feature flags). */
  hiddenViews?: ViewMode[]
  /** Set when the signed-in account may open the admin control center. */
  adminHref?: string | null
  /** Expand / Collapse drawer state */
  collapsed?: boolean
  onToggleCollapse?: () => void
  /** True when account has active Prep Pro access. */
  isPro?: boolean
  /** Opens the Prep Pro upgrade modal. */
  onUpgrade?: () => void
}

export default function Sidebar({
  view,
  setView,
  theme,
  setTheme,
  user,
  syncing,
  syncError,
  onSignIn,
  onSignOut,
  hiddenViews = [],
  adminHref = null,
  collapsed = false,
  onToggleCollapse,
  isPro = true,
  onUpgrade,
}: SidebarProps) {
  const active = navParent(view)

  return (
    <aside
      className={`workspace-sidebar h-screen shrink-0 border-r border-border/40 bg-card/80 backdrop-blur-2xl flex-col justify-between fixed left-0 top-0 z-40 hidden md:flex overflow-y-auto overflow-x-hidden custom-scrollbar shadow-[4px_0_24px_rgba(0,0,0,0.02)] transition-all duration-300 ease-in-out ${
        collapsed ? 'w-[72px] px-2.5 py-4' : 'w-[260px] p-4'
      }`}
      aria-label="Sidebar navigation"
    >
      <div>
        {/* Top Header: Brand Logo / Mark + Toggle Button */}
        <div className={`flex items-center mb-6 mt-1 ${collapsed ? 'flex-col gap-3 justify-center' : 'justify-between px-1'}`}>
          <button
            type="button"
            onClick={() => setView('home')}
            className="flex items-center gap-3 text-left hover:opacity-80 transition-opacity"
            aria-label="Go to Home"
          >
            {collapsed ? <BrandMark size={32} /> : <BrandLogo size={36} />}
          </button>

          {onToggleCollapse && (
            <button
              type="button"
              onClick={onToggleCollapse}
              className={`p-1.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-all ${
                collapsed ? 'w-8 h-8 flex items-center justify-center' : ''
              }`}
              title={collapsed ? 'Expand sidebar (Ctrl+B)' : 'Collapse sidebar (Ctrl+B)'}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <svg
                className="w-4 h-4 transition-transform duration-200"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {collapsed ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                )}
              </svg>
            </button>
          )}
        </div>

        <nav className={`flex flex-col ${collapsed ? 'gap-4' : 'gap-6'}`} aria-label="Primary">
          {NAV_SECTIONS.map((section, idx) => {
            const items = section.items.filter((item) => !hiddenViews.includes(item.id))
            if (items.length === 0) return null
            return (
              <div key={section.category}>
                {!collapsed ? (
                  section.category && (
                    <h3 className="px-3 text-[11px] font-bold uppercase tracking-[0.15em] text-muted-foreground/60 mb-2.5">
                      {section.category}
                    </h3>
                  )
                ) : (
                  idx > 0 && <div className="w-6 h-px bg-border/60 mx-auto my-2" />
                )}
                <div className={`flex flex-col ${collapsed ? 'gap-2' : 'gap-1.5'}`}>
                  {items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setView(item.id)}
                      title={collapsed ? `${item.label}: ${item.hint}` : item.hint}
                      aria-label={item.label}
                      aria-current={active === item.id ? 'page' : undefined}
                      className={`flex items-center rounded-xl text-sm font-medium transition-all duration-200 ${
                        collapsed
                          ? 'w-11 h-11 mx-auto justify-center'
                          : 'w-full gap-3 px-3 py-2'
                      } ${
                        active === item.id
                          ? 'nav-active'
                          : 'text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                      }`}
                    >
                      <span className="text-center text-lg leading-none shrink-0 flex items-center justify-center" aria-hidden="true">
                        <item.icon size={19} strokeWidth={1.7} />
                      </span>
                      {!collapsed && (
                        <>
                          <span className="truncate flex-1 text-left">{item.label}</span>
                          {!isPro && item.id === 'portals' && (
                            <Lock size={13} className="text-amber-500 shrink-0" aria-label="Needs a pass" />
                          )}
                        </>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )
          })}
        </nav>
      </div>

      <div className={`flex flex-col mt-6 ${collapsed ? 'gap-3' : 'gap-4 border-t border-border pt-3'}`}>
        <div className={`flex flex-col ${collapsed ? 'gap-2' : 'gap-1.5'}`}>
          <a
            href="/referrer"
            title="For employees: refer candidates and earn a bonus"
            aria-label="Refer candidates and earn"
            className={`flex items-center rounded-xl text-sm font-medium text-muted-foreground hover:bg-muted/80 hover:text-foreground transition-all duration-200 ${
              collapsed
                ? 'w-11 h-11 mx-auto justify-center'
                : 'w-full gap-3 px-3 py-2'
            }`}
          >
            <span className="text-center text-lg leading-none shrink-0 flex items-center justify-center" aria-hidden="true">
              <Briefcase size={18} />
            </span>
            {!collapsed && (
              <>
                <span className="flex-1 truncate">Refer candidates</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  Earn
                </span>
              </>
            )}
          </a>
          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            aria-label={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            className={`flex items-center rounded-xl text-sm font-medium text-muted-foreground hover:bg-muted/80 hover:text-foreground transition-all duration-200 ${
              collapsed
                ? 'w-11 h-11 mx-auto justify-center'
                : 'w-full gap-3 px-3 py-2'
            }`}
          >
            <span className="w-5 text-center shrink-0 flex items-center justify-center" aria-hidden="true">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </span>
            {!collapsed && <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>}
          </button>
          <button
            type="button"
            aria-current={view === 'settings' ? 'page' : undefined}
            onClick={() => setView('settings')}
            title="Settings"
            aria-label="Settings"
            className={`flex items-center rounded-xl text-sm font-medium transition-all duration-200 ${
              collapsed
                ? 'w-11 h-11 mx-auto justify-center'
                : 'w-full gap-3 px-3 py-2'
            } ${
              view === 'settings'
                ? 'nav-active'
                : 'text-muted-foreground hover:bg-muted/80 hover:text-foreground'
            }`}
          >
            <span className="w-5 text-center shrink-0 flex items-center justify-center" aria-hidden="true">
              <Settings size={18} />
            </span>
            {!collapsed && <span>Settings</span>}
          </button>
          {adminHref && (
            <a
              href={adminHref}
              title="Admin panel"
              aria-label="Admin panel"
              className={`flex items-center rounded-xl text-sm font-medium text-muted-foreground hover:bg-muted/80 hover:text-foreground transition-all duration-200 ${
                collapsed
                  ? 'w-11 h-11 mx-auto justify-center'
                  : 'w-full gap-3 px-3 py-2'
              }`}
            >
              <span className="w-5 text-center shrink-0 flex items-center justify-center" aria-hidden="true">
                <ShieldCheck size={18} />
              </span>
              {!collapsed && <span>Admin panel</span>}
            </a>
          )}
        </div>

        {/* Free plan: what it includes and what a pass adds, in one breath. */}
        {user && !isPro && onUpgrade && !collapsed && (
          <div className="p-3 rounded-xl border border-primary/30 bg-primary/10 space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-primary">Free plan</span>
            <p className="text-[12px] text-muted-foreground leading-snug">
              One 20-minute mock interview and one full coding submission a day. A pass unlocks every round, unlimited submissions and resume checks.
            </p>
            <button type="button" onClick={onUpgrade} className="btn btn-primary btn-sm w-full text-xs">
              See passes
            </button>
          </div>
        )}

        {/* User Card */}
        {user ? (
          !collapsed ? (
            <div className="p-3 bg-muted/50 rounded-xl border border-border/50">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${syncError ? 'bg-amber-500' : syncing ? 'bg-primary animate-pulse' : 'bg-emerald-500'}`}
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold text-foreground">
                  {syncError ? 'Sync paused' : syncing ? 'Syncing…' : 'Cloud synced'}
                </span>
              </div>
              <div className="text-xs text-muted-foreground truncate mb-2" title={user.email}>
                {user.email}
              </div>
              <button
                type="button"
                onClick={onSignOut}
                className="text-xs font-semibold text-destructive hover:text-destructive/80 transition-colors"
              >
                Sign out
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onSignOut}
              className="flex flex-col items-center justify-center p-1.5 bg-muted/50 rounded-xl border border-border/50 hover:border-destructive/40 transition-colors mx-auto"
              title={`Signed in as ${user.email}. Click to sign out.`}
              aria-label="Sign out"
            >
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                  {(user.name?.[0] || user.email?.[0] || 'U').toUpperCase()}
                </div>
                <span
                  className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-card ${
                    syncError ? 'bg-amber-500' : syncing ? 'bg-primary animate-pulse' : 'bg-emerald-500'
                  }`}
                  aria-hidden="true"
                />
              </div>
            </button>
          )
        ) : (
          !collapsed ? (
            <div className="p-3 bg-muted/50 rounded-xl border border-border/50">
              <p className="text-xs font-semibold text-foreground mb-1">Local only</p>
              <p className="text-xs text-muted-foreground mb-2">Data stays in this browser.</p>
              <button type="button" onClick={onSignIn} className="btn btn-primary btn-sm w-full" aria-label="Sign in">
                Sign in to sync
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="w-11 h-11 mx-auto rounded-xl bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors"
              title="Sign in to sync"
              aria-label="Sign in to sync"
            >
              <Cloud size={18} aria-hidden="true" />
            </button>
          )
        )}

        {/* Bottom Expand / Collapse helper */}
        {onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            className={`flex items-center rounded-xl text-xs font-medium text-muted-foreground/80 hover:text-foreground hover:bg-muted/60 transition-all ${
              collapsed
                ? 'w-11 h-9 mx-auto justify-center'
                : 'w-full gap-2 px-3 py-2'
            }`}
            title={collapsed ? 'Expand sidebar (Ctrl+B)' : 'Collapse sidebar (Ctrl+B)'}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <svg
              className="w-3.5 h-3.5 shrink-0 transition-transform duration-200"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {collapsed ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              )}
            </svg>
            {!collapsed && <span className="text-[11px]">Collapse</span>}
            {!collapsed && (
              <kbd className="ml-auto text-[9px] font-mono px-1 py-0.5 rounded bg-muted text-muted-foreground border border-border/50">
                Ctrl+B
              </kbd>
            )}
          </button>
        )}
      </div>
    </aside>
  )
}
