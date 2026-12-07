'use client'

import { ArrowLeft, Code2, FileCheck2, Mic, ShieldCheck } from 'lucide-react'
import BrandLogo from './BrandLogo'
import AuthPanel from '../AuthPanel'
import type { AppUser } from '../lib/cloudSync'

interface AuthGateScreenProps {
  user: AppUser | null
  syncing: boolean
  authMode: 'signin' | 'signup'
  onModeChange: (mode: 'signin' | 'signup') => void
  authRole: 'candidate' | 'referrer'
  onRoleChange: (role: 'candidate' | 'referrer') => void
  onSignedIn: (user: AppUser) => void
  onSignOut: () => void
  onToast: (message: string) => void
}

/**
 * Full-viewport split authentication screen focused on onboarding
 * into the free workspace preview without upfront pricing or paywalls.
 */
export default function AuthGateScreen({
  user,
  syncing,
  authMode,
  onModeChange,
  authRole,
  onRoleChange,
  onSignedIn,
  onSignOut,
  onToast,
}: AuthGateScreenProps) {
  return (
    <div className="fixed inset-0 z-[100] bg-background overflow-y-auto">
      <div className="min-h-full grid grid-cols-1 lg:grid-cols-12">
        {/* Left Column: Product Value Overview */}
        <div className="hidden lg:flex lg:col-span-5 flex-col justify-between p-10 xl:p-14 bg-card border-r border-border relative overflow-hidden">
          <div>
            <div className="flex items-center justify-between gap-4 mb-10">
              <a href="/?home=1" aria-label="Prep by EVOLW home">
                <BrandLogo size={34} />
              </a>
              <a
                href="/?home=1"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                <ArrowLeft size={13} aria-hidden="true" />
                <span>Back to overview</span>
              </a>
            </div>

            <div className="space-y-8">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-[11px] font-bold uppercase tracking-wider mb-4">
                  Free Workspace Access
                </span>
                <h1 className="text-3xl font-display font-extrabold tracking-tight text-foreground leading-tight">
                  Structured engineering prep. Built to land the offer.
                </h1>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                  Sign in or create a free account to explore live company openings, test-drive coding and system design studios, and organize your daily study plan.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0">
                    <FileCheck2 size={16} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-xs font-bold text-foreground">ATS Gap Scan &amp; Direct Openings</h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Benchmark your resume against official career-page roles.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0">
                    <Code2 size={16} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-xs font-bold text-foreground">157 Tracks &amp; Sample Studios</h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Preview curated DSA problems, HLD briefs, production labs, and roadmaps.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0">
                    <Mic size={16} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-xs font-bold text-foreground">Voice AI Mock Rounds</h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Start with a guided preview round and upgrade only when you want full access.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-border flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
              <ShieldCheck size={13} className="text-emerald-500" aria-hidden="true" />
              No credit card required
            </span>
            <span>·</span>
            <span>Cloud synced</span>
            <span>·</span>
            <span>Explore before upgrading</span>
          </div>
        </div>

        {/* Right Column: Clean Focused Auth Form */}
        <div className="lg:col-span-7 flex flex-col justify-center items-center p-5 sm:p-8 lg:p-12 bg-background">
          <div className="w-full max-w-[420px]">
            {/* Mobile Top Nav */}
            <div className="lg:hidden flex items-center justify-between mb-6">
              <a href="/?home=1" aria-label="Prep by EVOLW home">
                <BrandLogo size={28} />
              </a>
              <a href="/?home=1" className="text-xs font-medium text-muted-foreground hover:text-foreground">
                ← Overview
              </a>
            </div>

            <div className="mb-6">
              <h2 className="text-2xl sm:text-[1.7rem] font-display font-extrabold tracking-tight text-foreground">
                {authMode === 'signup' ? 'Create your free account' : 'Welcome back'}
              </h2>
              <p className="text-sm text-muted-foreground mt-1.5">
                {authMode === 'signup'
                  ? 'Start exploring tracks, sample labs, and your job pipeline right away.'
                  : 'Sign in to resume your daily plan, tracks, and job tracker.'}
              </p>
            </div>

            <AuthPanel
              user={user}
              syncing={syncing}
              initialMode={authMode}
              onModeChange={onModeChange}
              initialRole={authRole}
              onRoleChange={onRoleChange}
              onSignedIn={onSignedIn}
              onSignOut={onSignOut}
              onToast={onToast}
              inline={true}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
