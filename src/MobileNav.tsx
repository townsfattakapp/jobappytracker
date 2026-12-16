import { BookOpen, Briefcase, LayoutDashboard, Mic, Search, Menu, Settings, Sun, Moon, ShieldCheck, LogOut, Cloud, type LucideIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_SECTIONS, navParent, type ViewMode } from './Sidebar'
import type { AppUser } from './lib/cloudSync'

interface MobileNavProps {
  view: ViewMode
  setView: (view: ViewMode) => void
  theme: 'light' | 'dark'
  setTheme: (theme: 'light' | 'dark') => void
  user: AppUser | null
  onSignIn: () => void
  onSignOut: () => void
  hiddenViews?: ViewMode[]
  adminHref?: string | null
}

/** Bottom bar groups mirror the sidebar sections, so both menus teach the same map. */
const GROUPS: { label: string; icon: LucideIcon; matches: ViewMode[]; items: ViewMode[] }[] = [
  { label: 'Home', icon: LayoutDashboard, matches: ['home'], items: ['home'] },
  { label: 'Practise', icon: Mic, matches: ['mock', 'dsa', 'systemDesign', 'labs'], items: ['mock', 'dsa', 'systemDesign', 'labs'] },
  { label: 'Learn', icon: BookOpen, matches: ['today', 'roadmap', 'tracks', 'topicWorkspace', 'prepKit'], items: ['today', 'roadmap', 'tracks', 'prepKit'] },
  { label: 'Get hired', icon: Search, matches: ['jobs', 'jobDetail', 'portals', 'resume', 'board', 'dashboard', 'list', 'referrals'], items: ['jobs', 'portals', 'resume', 'board', 'referrals'] },
  { label: 'More', icon: Menu, matches: ['settings'], items: ['settings'] },
]

const NAV_ITEMS = new Map(NAV_SECTIONS.flatMap((s) => s.items.map((i) => [i.id, i] as const)))
const EXTRA: Partial<Record<ViewMode, { label: string; hint: string; icon: LucideIcon }>> = {
  settings: { label: 'Settings', hint: 'Your account, pass, AI and preferences', icon: Settings },
}

export default function MobileNav({ view, setView, theme, setTheme, user, onSignIn, onSignOut, hiddenViews = [], adminHref = null }: MobileNavProps) {
  const [sheet, setSheet] = useState<string | null>(null)
  const active = navParent(view)

  useEffect(() => {
    if (!sheet) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSheet(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [sheet])

  const openGroup = GROUPS.find((g) => g.label === sheet)
  const sheetItems = (openGroup?.items ?? []).filter((m) => !hiddenViews.includes(m)).map((id) => ({ id, ...(NAV_ITEMS.get(id) ?? EXTRA[id]!) }))

  return (
    <>
      <nav
        data-mobile-nav
        className="fixed bottom-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-xl border-t border-border/50 md:hidden pb-safe"
        aria-label="Primary"
      >
        <div className="grid grid-cols-5 px-1 py-1.5">
          {GROUPS.map((group) => {
            const isActive = group.matches.includes(active)
            const single = group.items.length === 1 && group.label !== 'More'
            return (
              <button
                key={group.label}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                aria-haspopup={single ? undefined : 'dialog'}
                aria-expanded={single ? undefined : sheet === group.label}
                onClick={() => {
                  if (single) {
                    setView(group.items[0])
                    setSheet(null)
                  } else {
                    setSheet(sheet === group.label ? null : group.label)
                  }
                }}
                className={`flex flex-col items-center justify-center gap-1 min-w-0 w-full h-14 rounded-xl transition-all relative ${
                  isActive || sheet === group.label ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                <group.icon size={21} strokeWidth={1.7} aria-hidden="true" />
                <span className="text-[10.5px] font-semibold leading-none whitespace-nowrap">{group.label}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {sheet && openGroup && (
        <div
          className="fixed inset-0 z-[60] bg-background/80 backdrop-blur-sm md:hidden flex flex-col justify-end px-3 pb-[calc(5.5rem+env(safe-area-inset-bottom))]"
          onClick={() => setSheet(null)}
          role="presentation"
        >
          <div
            className="bg-card border border-border/60 rounded-2xl p-3 shadow-2xl flex flex-col gap-1 animate-slide-up max-h-[calc(100dvh-7rem)] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label={`${openGroup.label} menu`}
          >
            <h3 className="px-2 pt-1 pb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">{openGroup.label}</h3>
            {sheetItems.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-current={active === item.id ? 'page' : undefined}
                onClick={() => {
                  setView(item.id)
                  setSheet(null)
                }}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors flex items-center gap-3 ${
                  active === item.id ? 'bg-primary/10 text-primary' : 'hover:bg-muted text-foreground'
                }`}
              >
                <span className="w-9 h-9 shrink-0 rounded-lg bg-muted/70 flex items-center justify-center" aria-hidden="true">
                  <item.icon size={18} strokeWidth={1.7} />
                </span>
                <span className="flex flex-col min-w-0">
                  <span className="text-sm font-semibold">{item.label}</span>
                  <span className="text-xs text-muted-foreground leading-snug">{item.hint}</span>
                </span>
              </button>
            ))}
            {openGroup.label === 'More' && (
              <>
                <a
                  href="/referrer"
                  className="w-full text-left px-3.5 py-2.5 rounded-xl font-medium text-foreground hover:bg-muted flex items-center gap-3"
                >
                  <span className="w-5 flex items-center justify-center" aria-hidden="true">
                    <Briefcase size={18} strokeWidth={1.7} />
                  </span>
                  <span className="flex flex-col flex-1 min-w-0">
                    <span>Refer candidates</span>
                    <span className="text-xs font-normal text-muted-foreground">For employees: refer and earn a bonus</span>
                  </span>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    Earn
                  </span>
                </a>
                {adminHref && (
                  <a
                    href={adminHref}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl font-medium text-foreground hover:bg-muted flex items-center gap-3"
                  >
                    <span className="w-5 text-center text-lg leading-none" aria-hidden="true">
                      <ShieldCheck size={20} />
                    </span>
                    <span className="flex-1">Admin Control Center</span>
                  </a>
                )}
                <div className="h-px bg-border my-1" />
                <button
                  type="button"
                  onClick={() => {
                    setTheme(theme === 'dark' ? 'light' : 'dark')
                  }}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl font-medium hover:bg-muted text-foreground flex items-center gap-3"
                >
                  <span className="w-5 text-center text-lg leading-none" aria-hidden="true">
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                  </span>
                  <span>{theme === 'dark' ? 'Switch to Light mode' : 'Switch to Dark mode'}</span>
                </button>
                {user ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSheet(null)
                      onSignOut()
                    }}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl font-medium text-destructive hover:bg-destructive/10 flex items-center gap-3"
                  >
                    <span className="w-5 text-center text-lg leading-none" aria-hidden="true">
                      <LogOut size={20} />
                    </span>
                    <span className="min-w-0 break-all">Sign out ({user.email})</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setSheet(null)
                      onSignIn()
                    }}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl font-medium text-primary hover:bg-primary/10 flex items-center gap-3"
                  >
                    <span className="w-5 text-center text-lg leading-none" aria-hidden="true">
                      <Cloud size={20} />
                    </span>
                    <span>Sign in to sync progress</span>
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}
