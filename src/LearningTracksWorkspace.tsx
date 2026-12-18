import { useEffect, useMemo, useState } from "react";
import { Check, ChevronRight, Clock, Play, Search, SlidersHorizontal } from "lucide-react";
import type { CareerPath, CurriculumTrack, Goal, KnowledgeWorkspace, RoadmapDay } from "./types";
import type { PickerContext } from "./components/LearningTaskPicker";
import type { ViewMode } from "./Sidebar";
import { searchCurriculum, tracksByFamily } from "./lib/curriculum/registry";
import { useCurriculum } from "./lib/curriculum/useCurriculum";
import { countTrack } from "./data/curriculum/define";
import { careerPaths } from "./data/careerPaths";
import { formatMinutes, topicStates, trackOutline, trackProgress } from "./lib/learningProgress";
import TrackPage, { type TrackView } from "./components/learning/TrackPage";

type Tab = "paths" | "skills";
type Level = "" | "Beginner" | "Intermediate" | "Advanced";

export interface LearningTracksSavedState {
  tab: Tab;
  query: string;
  family: string;
  kind: string;
  language: string;
  level: Level;
  status: string;
  expandedTrackId: string | null;
  openFamilies: string[];
  openCategoryIds: string[];
  lastTopicId: string | null;
  scrollY: number;
  /** The track page that was open, so Back from a lesson returns to it. */
  openTrackId?: string | null;
  trackView?: TrackView;
}

export const TRACKS_STATE_KEY = "prep-learning-tracks-state";

function loadSavedTracksState(): LearningTracksSavedState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(TRACKS_STATE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const SHORT_FAMILY: Record<string, string> = {
  "Software Engineering Interviews": "Interviews",
  "Programming Languages": "Languages",
  "Backend Frameworks": "Backend",
  "Frontend & Web": "Frontend",
  "Mobile Development": "Mobile",
  "AI & Generative AI": "AI",
  "Data Science": "Data science",
  "Data Analytics & BI": "Analytics",
  "Data Engineering": "Data engineering",
  "Cloud, DevOps & Platform": "Cloud & DevOps",
  Cybersecurity: "Security",
  "Computer Science": "CS basics",
  Personal: "Your tracks",
};

/**
 * Learning tracks: every subject in the library as cards with progress, a page per track with a
 * map and a syllabus table, and career paths drawn as the sequence of tracks they follow.
 */
export default function LearningTracksWorkspace({
  setView,
  setSelectedTopicId,
  onSchedule,
  goals,
  onGoals,
  onTrackAdded,
  onUsePath,
  onEditCurriculum,
  workspaces = [],
  roadmap = [],
  isPro = true,
  onRehearse,
}: {
  setView: (v: ViewMode, preserveScroll?: boolean) => void;
  setSelectedTopicId: (id: string) => void;
  onSchedule: (context: Partial<PickerContext>) => void;
  goals: Goal[];
  onGoals: (goals: Goal[]) => void;
  /** Called after a track is added to the active goal so the roadmap can schedule it. */
  onTrackAdded?: (goalId: string, trackId: string) => void;
  /** Start a new goal from a career path template. */
  onUsePath?: (path: CareerPath) => void;
  /** Open the curriculum builder for the active goal. */
  onEditCurriculum?: (goalId: string) => void;
  workspaces?: KnowledgeWorkspace[];
  roadmap?: RoadmapDay[];
  isPro?: boolean;
  /** Opens Mock interviews with a round chosen (a track page's "Practise this interview"). */
  onRehearse?: (roundId: string) => void;
}) {
  const curriculum = useCurriculum();
  const savedState = useMemo(() => loadSavedTracksState(), []);

  const [tab, setTab] = useState<Tab>(() => savedState?.tab || "skills");
  const [query, setQuery] = useState(() => savedState?.query || "");
  const [family, setFamily] = useState(() => savedState?.family || "");
  const [kind, setKind] = useState(() => savedState?.kind || "");
  const [language, setLanguage] = useState(() => savedState?.language || "");
  const [level, setLevel] = useState<Level>(() => savedState?.level || "");
  const [status, setStatus] = useState(() => savedState?.status || "");
  const [openTrackId, setOpenTrackId] = useState<string | null>(() => savedState?.openTrackId ?? null);
  const [trackView, setTrackView] = useState<TrackView>(() => savedState?.trackView || "map");
  const [showFilters, setShowFilters] = useState(() => Boolean(savedState?.kind || savedState?.language || savedState?.level || savedState?.status));

  const activeGoal = goals.find((g) => g.status === "Active") || goals[0];
  const goalId = activeGoal?.id || "";
  const inGoal = (trackId: string) => Boolean(activeGoal?.tracks.some((t) => t.trackId === trackId));

  const families = useMemo(() => tracksByFamily(curriculum.tracks), [curriculum]);
  const languages = useMemo(() => Array.from(new Set(curriculum.tracks.flatMap((t) => t.languages || []))).sort(), [curriculum]);
  const hits = useMemo(() => (query.trim() ? searchCurriculum(query, { limit: 40, family: family || undefined }) : []), [query, family, curriculum]);
  const states = useMemo(
    () =>
      topicStates(workspaces, roadmap, (id) => {
        const ref = curriculum.byId.get(id);
        return ref?.subtopic ? ref.topic.id : id;
      }),
    [workspaces, roadmap, curriculum],
  );

  const persist = (overrides: Partial<LearningTracksSavedState> = {}) => {
    try {
      const state: LearningTracksSavedState = {
        tab,
        query,
        family,
        kind,
        language,
        level,
        status,
        expandedTrackId: null,
        openFamilies: [],
        openCategoryIds: [],
        lastTopicId: savedState?.lastTopicId || null,
        scrollY: typeof window !== "undefined" ? window.scrollY : 0,
        openTrackId,
        trackView,
        ...overrides,
      };
      sessionStorage.setItem(TRACKS_STATE_KEY, JSON.stringify(state));
    } catch {
      /* storage can be unavailable in private windows */
    }
  };

  useEffect(() => {
    persist();
    // persist reads the same state listed here.
  }, [tab, query, family, kind, language, level, status, openTrackId, trackView]);

  // Coming back from a lesson: bring the last topic into view and highlight it briefly.
  useEffect(() => {
    if (!savedState?.lastTopicId) return;
    const topicId = savedState.lastTopicId;
    let attempts = 0;
    const tryScroll = () => {
      attempts += 1;
      const el = document.getElementById(`topic-item-${topicId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.classList.add("is-recent");
        window.setTimeout(() => el.classList.remove("is-recent"), 2200);
      } else if (attempts < 15) window.setTimeout(tryScroll, 60);
      else if (savedState.scrollY) window.scrollTo({ top: savedState.scrollY, behavior: "smooth" });
    };
    const timer = window.setTimeout(tryScroll, 80);
    return () => window.clearTimeout(timer);
  }, [savedState]);

  const matches = (t: CurriculumTrack) => {
    if (family && (t.source === "personal" ? "Personal" : t.family) !== family) return false;
    if (kind && t.kind !== kind) return false;
    if (language && !(t.languages || []).includes(language)) return false;
    if (level && (t.level || "All Levels") !== "All Levels" && t.level !== level) return false;
    if (status === "In my goal" && !inGoal(t.id)) return false;
    if (status === "Not started" && inGoal(t.id)) return false;
    if (status === "Started" && !trackProgress(t, states).learning && !trackProgress(t, states).done) return false;
    const c = countTrack(t);
    if (status === "Short (under 20 h)" && c.minutes > 20 * 60) return false;
    if (status === "Long (over 60 h)" && c.minutes <= 60 * 60) return false;
    return true;
  };

  const toggleGoal = (trackId: string) => {
    if (!activeGoal) return;
    const added = inGoal(trackId);
    if (added && !confirm("Take this track out of your study plan? Its tasks that are not done yet stay on their days until you remove them.")) return;
    onGoals(
      goals.map((g) =>
        g.id !== activeGoal.id
          ? g
          : { ...g, updatedAt: new Date().toISOString(), tracks: added ? g.tracks.filter((t) => t.trackId !== trackId) : [...g.tracks, { trackId, priority: "Medium", order: g.tracks.length }] },
      ),
    );
    if (!added) onTrackAdded?.(activeGoal.id, trackId);
  };

  const openTopic = (id: string, trackId?: string) => {
    persist({ lastTopicId: id, openTrackId: trackId ?? openTrackId, tab: "skills" });
    if (typeof window !== "undefined") window.history.pushState({ view: "topicWorkspace", topicId: id, returnView: "tracks" }, "", window.location.href);
    setSelectedTopicId(id);
    setView("topicWorkspace");
  };

  const openTrack = (id: string | null) => {
    setOpenTrackId(id);
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  };

  const openTrackData = openTrackId ? curriculum.trackById.get(openTrackId) : undefined;
  if (openTrackData)
    return (
      <div className="max-w-6xl mx-auto w-full">
        {!curriculum.listedIds.has(openTrackData.id) && (
          <div role="note" className="mb-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm">
            <p className="font-semibold text-foreground">This track’s lessons are not written yet</p>
            <p className="mt-1 text-muted-foreground">
              Its topics are outlines only, so it is hidden from browsing and left out of your daily plan until the real content is ready.
              {inGoal(openTrackData.id) ? " You can remove it from your plan and pick a written track in the meantime." : ""}
            </p>
          </div>
        )}
        <TrackPage
          track={openTrackData}
          tracksById={curriculum.trackById}
          states={states}
          inPlan={inGoal(openTrackData.id)}
          view={trackView}
          onView={setTrackView}
          onBack={() => openTrack(null)}
          onOpenTopic={(topicId) => openTopic(topicId, openTrackData.id)}
          onOpenTrack={(id) => openTrack(id)}
          onTogglePlan={activeGoal ? () => toggleGoal(openTrackData.id) : null}
          onSchedule={(ctx) => onSchedule({ ...ctx, goalId })}
          isPro={isPro}
          onRehearse={onRehearse}
          onOpenView={(v) => setView(v)}
        />
      </div>
    );

  const myTracks = (activeGoal?.tracks || [])
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .map((t) => curriculum.trackById.get(t.trackId))
    .filter((t): t is CurriculumTrack => Boolean(t));
  const filtersOn = Boolean(kind || language || level || status);

  const trackCard = (track: CurriculumTrack) => {
    const c = countTrack(track);
    const p = trackProgress(track, states);
    const started = p.done > 0 || p.learning > 0;
    return (
      <li key={track.id}>
        <button type="button" className="track-card" onClick={() => openTrack(track.id)}>
          <span className="track-card-top">
            <span className="track-card-icon" aria-hidden="true">
              {track.icon || "📘"}
            </span>
            {inGoal(track.id) && (
              <span className="track-card-badge">
                <Check size={12} aria-hidden="true" /> In your plan
              </span>
            )}
            {track.source === "personal" && <span className="track-card-badge is-own">Yours</span>}
          </span>
          <span className="track-card-title">{track.title}</span>
          <span className="track-card-desc">{track.description}</span>
          <span className="track-card-meta">
            {c.topics} topics · <Clock size={12} aria-hidden="true" /> about {formatMinutes(c.minutes)}
            {track.level && track.level !== "All Levels" ? ` · ${track.level}` : ""}
          </span>
          {started ? (
            <span className="track-card-progress" aria-label={`${p.done} of ${p.total} topics learned`}>
              <span className="track-bar" aria-hidden="true">
                <span className="is-done" style={{ width: `${(p.done / Math.max(1, p.total)) * 100}%` }} />
                <span className="is-learning" style={{ width: `${(p.learning / Math.max(1, p.total)) * 100}%` }} />
              </span>
              <span>
                {p.done} of {p.total} learned
              </span>
            </span>
          ) : null}
        </button>
      </li>
    );
  };

  return (
    <div className="animate-rise max-w-6xl mx-auto w-full space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-display font-bold text-foreground">Learning tracks</h1>
        <p className="text-muted-foreground max-w-3xl">
          A track teaches one subject from the basics, in order. Open one to see its map and every topic in it. A career path strings several tracks together for a role.
        </p>
      </header>

      {myTracks.length > 0 && (
        <section aria-labelledby="mine-title" className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="mine-title" className="text-lg font-display font-bold">
              In your study plan
            </h2>
            <span className="flex flex-wrap gap-2">
              {onEditCurriculum && activeGoal && (
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => onEditCurriculum(activeGoal.id)}>
                  Choose topics
                </button>
              )}
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setView("roadmap")}>
                Open my study plan
              </button>
            </span>
          </div>
          <ul className="mine-list">
            {myTracks.map((track) => {
              const p = trackProgress(track, states);
              const nextCategory = p.next ? trackOutline(track).find((s) => s.topics.some((t) => t.id === p.next!.id))?.category : undefined;
              return (
                <li key={track.id} className="mine-item">
                  <button type="button" className="mine-open" onClick={() => openTrack(track.id)}>
                    <span className="track-card-icon" aria-hidden="true">
                      {track.icon || "📘"}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="mine-title">{track.title}</span>
                      <span className="track-bar" aria-hidden="true">
                        <span className="is-done" style={{ width: `${(p.done / Math.max(1, p.total)) * 100}%` }} />
                        <span className="is-learning" style={{ width: `${(p.learning / Math.max(1, p.total)) * 100}%` }} />
                      </span>
                      <span className="mine-meta">
                        {p.done} of {p.total} learned{p.next ? ` · next: ${p.next.title}` : " · all learned"}
                      </span>
                    </span>
                    <ChevronRight size={16} aria-hidden="true" className="text-muted-foreground shrink-0" />
                  </button>
                  {p.next && nextCategory && (
                    <button type="button" className="mine-continue" onClick={() => openTopic(p.next!.id, track.id)} aria-label={`Continue ${track.title}: ${p.next.title}`}>
                      <Play size={14} aria-hidden="true" /> Continue
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <div className="iv-tabs max-w-md" role="tablist" aria-label="Browse">
        <button type="button" role="tab" aria-selected={tab === "skills"} className={tab === "skills" ? "is-active" : ""} onClick={() => setTab("skills")}>
          All tracks
        </button>
        <button type="button" role="tab" aria-selected={tab === "paths"} className={tab === "paths" ? "is-active" : ""} onClick={() => setTab("paths")}>
          Career paths
        </button>
      </div>

      {tab === "paths" && (
        <ul className="path-grid">
          {careerPaths.map((p) => {
            const tracks = p.tracks.filter((t) => curriculum.listedIds.has(t.trackId)).map((t) => ({ ...t, track: curriculum.trackById.get(t.trackId) })).filter((t): t is typeof t & { track: CurriculumTrack } => Boolean(t.track));
            const minutes = tracks.reduce((n, t) => n + countTrack(t.track).minutes, 0);
            const months = Math.max(1, Math.round(minutes / 60 / 2 / 30));
            const missing = tracks.filter((t) => !inGoal(t.track.id));
            return (
              <li key={p.id} className="path-card">
                <div>
                  <p className="track-kicker">{p.family}</p>
                  <h2 className="path-title">
                    <span aria-hidden="true">{p.icon}</span> {p.title}
                  </h2>
                  {p.roles?.length ? <p className="path-roles">For roles like {p.roles.join(", ")}</p> : null}
                  <p className="path-desc">{p.description}</p>
                </div>
                <ol className="path-steps" aria-label={`Tracks in the ${p.title} path, in order`}>
                  {tracks.map((t, i) => {
                    const prog = trackProgress(t.track, states);
                    return (
                      <li key={t.track.id} className={prog.done && prog.done === prog.total ? "is-done" : prog.done || prog.learning ? "is-started" : ""}>
                        <span className="path-step-num" aria-hidden="true">
                          {i + 1}
                        </span>
                        <button type="button" onClick={() => openTrack(t.track.id)}>
                          {t.track.title}
                        </button>
                        {t.priority === "High" && <span className="path-core">core</span>}
                      </li>
                    );
                  })}
                </ol>
                <p className="path-size">
                  {tracks.length} tracks · about {formatMinutes(minutes)} in all, roughly {months} month{months === 1 ? "" : "s"} at 2 hours a day. Tracks marked core matter most; you can drop the rest.
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {onUsePath && (
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => onUsePath(p)}>
                      Make a plan from this path
                    </button>
                  )}
                  {activeGoal && missing.length > 0 && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => {
                        onGoals(
                          goals.map((g) =>
                            g.id !== activeGoal.id
                              ? g
                              : { ...g, updatedAt: new Date().toISOString(), tracks: [...g.tracks, ...missing.map((t, i) => ({ trackId: t.track.id, priority: t.priority, order: g.tracks.length + i }))] },
                          ),
                        );
                        for (const t of missing) onTrackAdded?.(activeGoal.id, t.track.id);
                      }}
                    >
                      Add its {missing.length} track{missing.length === 1 ? "" : "s"} to my plan
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {tab === "skills" && (
        <>
          <div className="space-y-3">
            <div className="flex gap-2">
              <label className="track-search">
                <Search size={18} aria-hidden="true" />
                <input type="search" placeholder="Search every topic, e.g. Python decorators, Spring Boot security, RAG evaluation" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search topics" />
              </label>
              <button type="button" className={`btn btn-ghost shrink-0 inline-flex items-center gap-2 ${filtersOn ? "text-primary" : ""}`} aria-expanded={showFilters} onClick={() => setShowFilters((v) => !v)}>
                <SlidersHorizontal size={16} aria-hidden="true" /> <span className="hidden sm:inline">Filters</span>
                {filtersOn && <span className="sr-only">(on)</span>}
              </button>
            </div>
            <div className="field-chips" role="group" aria-label="Field">
              <button type="button" aria-pressed={!family} onClick={() => setFamily("")}>
                All
              </button>
              {families.map((f) => (
                <button key={f.family} type="button" aria-pressed={family === f.family} onClick={() => setFamily(family === f.family ? "" : f.family)} title={f.family}>
                  {SHORT_FAMILY[f.family] || f.family}
                </button>
              ))}
            </div>
            {showFilters && (
              <div className="grid gap-2 sm:grid-cols-4">
                <select className="input-field" value={kind} onChange={(e) => setKind(e.target.value)} aria-label="Track type">
                  <option value="">Any type</option>
                  <option value="language">Programming language</option>
                  <option value="framework">Framework</option>
                  <option value="domain">Subject</option>
                  <option value="tooling">Tool or platform</option>
                  <option value="projects">Projects</option>
                  <option value="interview">Interview prep</option>
                  <option value="custom">My tracks</option>
                </select>
                <select className="input-field" value={language} onChange={(e) => setLanguage(e.target.value)} aria-label="Programming language">
                  <option value="">Any language</option>
                  {languages.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
                <select className="input-field" value={level} onChange={(e) => setLevel(e.target.value as Level)} aria-label="Skill level">
                  <option value="">Any level</option>
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
                <select className="input-field" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status or length">
                  <option value="">Any status or length</option>
                  <option value="In my goal">In my study plan</option>
                  <option value="Not started">Not in my study plan</option>
                  <option value="Started">Started</option>
                  <option value="Short (under 20 h)">Short (under 20 h)</option>
                  <option value="Long (over 60 h)">Long (over 60 h)</option>
                </select>
              </div>
            )}
          </div>

          {query.trim() ? (
            <section aria-label="Search results" className="space-y-2">
              <p className="text-sm text-muted-foreground" role="status">
                {hits.length ? `${hits.length === 40 ? "Top 40" : hits.length} topic${hits.length === 1 ? "" : "s"} match “${query.trim()}”` : `No topic matches “${query.trim()}”.`}
              </p>
              {hits.length === 0 && onEditCurriculum && activeGoal && (
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => onEditCurriculum(activeGoal.id)}>
                  Add it as your own topic
                </button>
              )}
              <ul className="space-y-2">
                {hits.map((h) => (
                  <li key={`${h.ref.topic.id}:${h.concept?.id || ""}`} className="search-hit">
                    <button type="button" className="search-hit-main" onClick={() => openTopic(h.concept?.id || h.ref.topic.id, h.ref.track.id)}>
                      <span className="search-hit-title">{h.concept ? `${h.concept.title} · ${h.ref.topic.title}` : h.ref.topic.title}</span>
                      <span className="search-hit-path">
                        {h.ref.track.icon ? `${h.ref.track.icon} ` : ""}
                        {h.ref.track.title} › {h.ref.category.title}
                      </span>
                      {h.ref.topic.description && <span className="search-hit-desc">{h.ref.topic.description}</span>}
                    </button>
                    <button type="button" className="btn btn-ghost btn-sm shrink-0" onClick={() => onSchedule({ trackId: h.ref.track.id, categoryId: h.ref.category.id, topicId: h.ref.topic.id, subtopicId: h.concept?.id, goalId })}>
                      + Plan
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ) : (
            <div className="space-y-8">
              {families
                .filter((f) => !family || f.family === family)
                .map((f) => {
                  const list = f.tracks.filter(matches);
                  if (!list.length) return null;
                  return (
                    <section key={f.family} aria-labelledby={`fam-${f.family.replace(/\W+/g, "-")}`} className="space-y-3">
                      <div className="flex items-baseline justify-between gap-3">
                        <h2 id={`fam-${f.family.replace(/\W+/g, "-")}`} className="text-lg font-display font-bold">
                          {f.family}
                        </h2>
                        <span className="text-xs text-muted-foreground">
                          {list.length} track{list.length === 1 ? "" : "s"}
                        </span>
                      </div>
                      <ul className="track-grid">{list.map(trackCard)}</ul>
                    </section>
                  );
                })}
              {!families.some((f) => (!family || f.family === family) && f.tracks.some(matches)) && (
                <p className="text-sm text-muted-foreground" role="status">
                  No track matches these filters.{" "}
                  <button
                    type="button"
                    className="text-primary font-semibold"
                    onClick={() => {
                      setKind("");
                      setLanguage("");
                      setLevel("");
                      setStatus("");
                      setFamily("");
                    }}
                  >
                    Clear the filters
                  </button>
                </p>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
