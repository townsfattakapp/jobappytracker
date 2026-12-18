// General mock-interview catalogue: curriculum rounds reach the interviewer
// prompt with their own brief (not the first built-in round), whole-area rounds
// exist for every learning-track family with a syllabus free of placeholder
// topics, the syllabus rotates its starting area between sessions, and the
// scorecard scores the round's own dimensions. Pure; no database, no network.
import assert from 'node:assert/strict'
import test from 'node:test'
import { build } from 'esbuild'

await build({
  entryPoints: {
    config: 'src/lib/interview/config.ts',
    rounds: 'src/lib/interview/curriculumRounds.ts',
    registry: 'src/lib/curriculum/registry.ts',
    placeholders: 'src/lib/curriculum/placeholders.ts',
    taxonomy: 'src/lib/jobs/taxonomy.ts',
  },
  outdir: 'scratch/mock-round-tests',
  bundle: true,
  platform: 'node',
  format: 'esm',
  outExtension: { '.js': '.mjs' },
  external: ['react'],
  logLevel: 'silent',
})

const { ROUNDS, PERSONAS, buildInterviewerMessages, buildScorecardMessages, syllabusLines, DURATIONS, roundForRole, roundForTrack, personaTitle } = await import('../scratch/mock-round-tests/config.mjs')
const { buildCurriculumRounds, familyRoundId, familySyllabus, roundIdForTrack } = await import('../scratch/mock-round-tests/rounds.mjs')
const { ROLE_CATEGORIES } = await import('../scratch/mock-round-tests/taxonomy.mjs')
const { getCurriculum } = await import('../scratch/mock-round-tests/registry.mjs')
const { isPlaceholderTopic } = await import('../scratch/mock-round-tests/placeholders.mjs')

const cur = getCurriculum()
const rounds = buildCurriculumRounds(cur)
const system = (messages) => messages[0].content

test('a learning-track round is interviewed with its own brief, not the first built-in round', () => {
  const airflow = rounds.find((r) => r.id === 'track-airflow')
  assert.ok(airflow, 'Apache Airflow round exists')
  const setup = { roundId: airflow.id, level: 'Mid', minutes: 30, personaId: 'standard', voice: false }
  const prompt = system(buildInterviewerMessages(setup, [], 30, airflow))
  assert.match(prompt, /Apache Airflow mock interview round/)
  assert.match(prompt, /Run a technical interview on Apache Airflow/)
  assert.doesNotMatch(prompt, new RegExp(ROUNDS[0].brief.slice(0, 40).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
  const score = system(buildScorecardMessages(setup, [], 0, 12, airflow))
  assert.match(score, /Round: Apache Airflow \(Curriculum\)/)
  assert.match(score, /Core concepts; Practical application/)
})

test('every learning-track family has a whole-area round whose syllabus holds only real topics', () => {
  const families = Array.from(new Set(cur.tracks.filter((t) => t.source !== 'personal').map((t) => t.family || 'Other tracks')))
  assert.ok(families.length >= 10, `families: ${families.length}`)
  for (const family of families) {
    const round = rounds.find((r) => r.id === familyRoundId(family))
    assert.ok(round, `whole-area round for ${family}`)
    assert.equal(round.family, family)
    assert.ok(round.syllabus.length >= 2, `${family} has at least two areas`)
    for (const area of round.syllabus) {
      assert.ok(area.topics.length >= 1 && area.topics.length <= 6, `${area.title}: ${area.topics.length} topics`)
      for (const topic of area.topics) {
        assert.ok(!isPlaceholderTopic(topic), `${family} / ${area.title}: placeholder "${topic}"`)
        assert.doesNotMatch(topic, /interview questions$/i)
      }
    }
  }
  const de = familySyllabus(cur, 'Data Engineering')
  assert.ok(de.some((a) => /Airflow/.test(a.title)) && de.some((a) => /Kafka/.test(a.title)), 'Data Engineering lists Airflow and Kafka')
  assert.ok(!de.some((a) => a.title === 'Spark'), 'the placeholder-only Spark track is not an area')
})

test('the whole-area prompt carries the syllabus, rotates the starting area and asks for breadth', () => {
  const round = rounds.find((r) => r.id === familyRoundId('Data Engineering'))
  const base = { roundId: round.id, level: 'Senior', minutes: 60, personaId: 'bar-raiser', voice: true }
  const first = system(buildInterviewerMessages({ ...base, rotation: 0 }, [], 60, round))
  assert.match(first, /Syllabus for this round \(\d+ areas/)
  assert.match(first, /^\d+\. Apache Airflow: /m)
  assert.match(first, /starting with area 1\./)
  assert.match(first, /10 to 12 main questions, each from a different syllabus area/)
  const third = system(buildInterviewerMessages({ ...base, rotation: 2 }, [], 60, round))
  assert.match(third, /starting with area 3, continuing past the last area back to area 1/)
  const wrapped = syllabusLines(round, round.syllabus.length + 1)
  assert.match(wrapped[wrapped.length - 1], /starting with area 2,/)
  const score = system(buildScorecardMessages({ ...base, rotation: 0 }, [], 0, 55, round))
  assert.match(score, /whole-area round over these syllabus areas: /)
  assert.match(score, /Breadth across the area; Depth of understanding/)
  assert.ok(first.length < 12_000, `prompt stays compact (${first.length} chars)`)
})

test('built-in rounds are unchanged and the catalogue offers 20 to 60 minutes', () => {
  assert.deepEqual([...DURATIONS], [20, 30, 45, 60])
  const dsa = ROUNDS[0]
  const prompt = system(buildInterviewerMessages({ roundId: dsa.id, level: 'Mid', minutes: 30, personaId: 'standard', voice: false }, [], 30))
  assert.match(prompt, new RegExp(`${dsa.label} mock interview round`))
  assert.doesNotMatch(prompt, /Syllabus for this round/)
  assert.equal(rounds.filter((r) => r.group === 'Curriculum' && !r.syllabus).length, cur.tracks.filter((t) => !ROUNDS.some((r) => r.id === t.id || r.label === t.title)).length)
})

const { normalizeScorecard } = await import('../scratch/mock-round-tests/config.mjs')

test('silence prompts are never sent to the interviewer model, and the history opens with a user turn', () => {
  const dsa = ROUNDS.find((r) => r.id === 'dsa')
  const setup = { roundId: 'dsa', level: 'Medium', minutes: 30, personaId: 'standard', voice: true }
  const turns = [
    { role: 'interviewer', content: 'Hi, tell me about yourself.', stage: 'intro', question: 1 },
    { role: 'interviewer', content: 'Take your time.', stage: 'follow_up', question: 1, nudge: true },
    { role: 'candidate', content: 'I am a backend engineer.' },
  ]
  const msgs = buildInterviewerMessages(setup, turns, 25, dsa)
  assert.equal(msgs[1].role, 'user', 'the first message after the system prompt is from the user')
  assert.ok(!msgs.some((m) => m.content.includes('Take your time.')), 'the nudge is not in the model history')
  assert.deepEqual(msgs.map((m) => m.role), ['system', 'user', 'assistant', 'user'])
})

test('a 60-minute round stays under the chat limits by condensing early turns', () => {
  const dsa = ROUNDS.find((r) => r.id === 'dsa')
  const setup = { roundId: 'dsa', level: 'Medium', minutes: 60, personaId: 'standard', voice: false }
  const turns = []
  for (let i = 1; i <= 50; i++) {
    turns.push({ role: 'interviewer', content: `Question ${i}: explain approach ${i}.`, stage: 'question', question: i })
    turns.push({ role: 'candidate', content: `Answer ${i} `.repeat(40), code: i % 5 === 0 ? 'int x = 1;\n'.repeat(30) : undefined, language: 'java' })
  }
  const msgs = buildInterviewerMessages(setup, turns, 10, dsa)
  assert.ok(msgs.length <= 40, `sent ${msgs.length} messages`)
  assert.ok(msgs.reduce((n, m) => n + m.content.length, 0) < 120_000, 'under the character limit')
  assert.match(msgs[1].content, /Earlier in this interview, condensed/)
  assert.match(msgs[1].content, /Question 1: explain approach 1/)
  assert.equal(msgs[2].role, 'assistant', 'the verbatim window starts at an interviewer turn')
  assert.match(msgs.at(-1).content, /Answer 50/)
  assert.match(msgs.at(-1).content, /Time remaining: 10 minutes/)
})

test('the scorecard never invents a score the reviewer did not give', () => {
  const dsa = ROUNDS.find((r) => r.id === 'dsa')
  const card = normalizeScorecard({ overall: 62, verdict: 'Lean hire', dimensions: [{ name: dsa.dimensions[0].toUpperCase(), score: 4, comment: 'Clear.' }, { name: 'Testing', score: 'n/a' }] }, dsa)
  assert.deepEqual(card.dimensions.map((d) => [d.name, d.score]), [[dsa.dimensions[0], 4]])
  assert.throws(() => normalizeScorecard({ summary: 'cut off' }, dsa), /without any scores/)
})

test('a repeat session is told which questions the learner already had', () => {
  const setup = { roundId: 'dsa', level: 'Medium', minutes: 30, personaId: 'standard', voice: false, avoidQuestions: ['Find the longest substring without repeating characters.', 'Merge k sorted lists.'] }
  const [system] = buildInterviewerMessages(setup, [], 30)
  assert.match(system.content, /practised this round before/)
  assert.match(system.content, /longest substring without repeating characters/)
  assert.match(system.content, /Merge k sorted lists/)
  const [fresh] = buildInterviewerMessages({ ...setup, avoidQuestions: [] }, [], 30)
  assert.doesNotMatch(fresh.content, /practised this round before/)
})

test('real-world rounds: HR negotiation, project deep dive and machine coding have their own shape', () => {
  for (const [id, title, budget] of [
    ['hr-negotiation', 'HR Partner', /offer and one round of negotiation/],
    ['project-deep-dive', 'Hiring Manager', /1 project explored in depth/],
    ['machine-coding', 'Machine Coding Interviewer', /built over the whole round/],
  ]) {
    const round = ROUNDS.find((r) => r.id === id)
    assert.ok(round, id)
    const [system] = buildInterviewerMessages({ roundId: id, level: 'Medium', minutes: 45, personaId: 'standard', voice: false }, [], 45, round)
    assert.match(system.content, new RegExp(`"${title}"`), id)
    assert.match(system.content, budget, id)
    assert.equal(round.dimensions.length, 5)
  }
  assert.match(ROUNDS.find((r) => r.id === 'hr-negotiation').brief, /notice period/)
  assert.match(ROUNDS.find((r) => r.id === 'hr-negotiation').brief, /CTC/)
})

test('data and AI rounds are run by interviewers from that discipline, with the right editor', () => {
  for (const [id, title, language, standardTitle] of [
    ['data-analyst', 'Analytics Interviewer', 'sql', 'Analytics Lead'],
    ['analytics-case', 'Analytics Interviewer', undefined, 'Analytics Lead'],
    ['data-science', 'Data Science Interviewer', 'python', 'Staff Data Scientist'],
    ['data-engineering', 'Data Engineering Interviewer', 'sql', 'Staff Data Engineer'],
    ['ml-engineering', 'ML Engineering Interviewer', 'python', 'Staff ML Engineer'],
  ]) {
    const round = ROUNDS.find((r) => r.id === id)
    assert.ok(round, id)
    assert.equal(round.group, 'Data & AI')
    assert.equal(round.dimensions.length, 5)
    assert.equal(round.defaultLanguage, language, id)
    assert.equal(Boolean(round.coding), Boolean(language), id)
    const [system] = buildInterviewerMessages({ roundId: id, level: 'Medium', minutes: 30, personaId: 'standard', voice: false }, [], 30, round)
    assert.match(system.content, new RegExp(`a ${standardTitle} conducting a live`), id)
    assert.match(system.content, new RegExp(`"${title}"`), id)
    assert.doesNotMatch(system.content, /Staff Engineer conducting/, id)
  }
  const dsa = ROUNDS.find((r) => r.id === 'dsa')
  assert.equal(personaTitle(PERSONAS.find((p) => p.id === 'standard'), dsa), 'Staff Engineer')
  const airflow = rounds.find((r) => r.id === 'track-airflow')
  assert.equal(personaTitle(PERSONAS.find((p) => p.id === 'bar-raiser'), airflow), 'Data Engineering Manager, bar raiser')
})

test('every role picked at sign-up opens on a round that exists, and data roles get data rounds', () => {
  const exists = (id) => rounds.some((r) => r.id === id)
  for (const role of ROLE_CATEGORIES) assert.ok(roundForRole(role.id, exists), `${role.id} has a first round`)
  assert.equal(roundForRole('data-analyst'), 'data-analyst')
  assert.equal(roundForRole('data-scientist'), 'data-science')
  assert.equal(roundForRole('data-engineer'), 'data-engineering')
  assert.equal(roundForRole('ai-ml'), 'ml-engineering')
  assert.equal(roundForRole('software-engineer'), 'dsa')
  assert.equal(roundForRole('mobile', (id) => id === 'track-android'), 'track-android', 'falls back when the whole-area round is not loaded')
  assert.equal(roundForRole(null), null)
  assert.equal(roundForRole('no-such-role'), null)
})

test('a learning track is rehearsed in the round for its subject', () => {
  assert.equal(roundForTrack('SQL for Analytics'), 'data-analyst')
  assert.equal(roundForTrack('Power BI'), 'data-analyst')
  assert.equal(roundForTrack('Statistics for Analysts'), 'data-analyst')
  assert.equal(roundForTrack('Data Science Projects'), 'data-science', 'no longer caught by the "ci" in "science"')
  assert.equal(roundForTrack('Machine Learning'), 'data-science')
  assert.equal(roundForTrack('Apache Airflow'), 'data-engineering')
  assert.equal(roundForTrack('Retrieval-Augmented Generation (RAG)'), 'ml-engineering')
  assert.equal(roundForTrack('High-Level System Design (HLD)'), 'system-design')
  assert.equal(roundForTrack('SQL, PostgreSQL and MySQL'), 'sql')
  assert.equal(roundForTrack('CI/CD'), 'devops')
  for (const track of cur.tracks.filter((t) => t.source !== 'personal')) {
    const id = roundIdForTrack(track.id)
    assert.ok(rounds.some((r) => r.id === id), `${track.id} → ${id} is a round`)
  }
  assert.equal(roundIdForTrack('track-sql-analytics'), 'data-analyst')
  assert.equal(roundIdForTrack('track-hld'), 'system-design')
  assert.equal(roundIdForTrack('track-airflow'), 'track-airflow')
})
