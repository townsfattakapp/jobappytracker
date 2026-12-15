// Captures the product screenshots on the home page into public/screens:
//   interview-setup, interview-room, interview-scorecard (desktop at 1.5x, and "-m" phone versions at 2x)
//   og-interview (the 1200x630 share image used in Open Graph / Twitter metadata)
// The UI is the real app running locally with a temporary paid account. The AI interviewer's
// replies are scripted (a typical coding round) so the shots do not depend on an AI provider key.
//
// Needs the dev server and its database: BASE_URL (default http://localhost:3000) and DATABASE_URL
// from .env.development.local or .env.local. Run: npm run screens:landing (CHROME_PATH=... for a custom browser)
import { chromium } from 'playwright'
import dotenv from 'dotenv'
import pg from 'pg'

dotenv.config({ path: '.env.development.local', quiet: true })
dotenv.config({ path: '.env.local', quiet: true })
const base = process.env.BASE_URL || 'http://localhost:3000'
const out = 'public/screens'
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL })

const TURNS = [
  { say: "Thanks for joining. Let's start with a warm-up. You're given an array of integers and a target. Return the indices of the two numbers that add up to the target. Before you write anything, talk me through your first idea and its cost.", stage: 'question', question: 1 },
  { say: "Right, the nested loop is O(n²). Can you get it to a single pass? Think about what you'd want to remember about the numbers you've already seen.", stage: 'followup', question: 1 },
  { say: 'Good, a HashMap from value to index gives you O(n) time and O(n) space. Walk me through the case where the same number appears twice, like [3, 3] with target 6. Does your code still return two different indices?', stage: 'followup', question: 1 },
]
const SCORECARD = {
  overall: 74,
  verdict: 'Hire',
  summary: 'Reached the optimal one-pass solution after a nudge and explained the trade-off clearly. Testing was reactive: the duplicate-value case came from the interviewer, not from you.',
  dimensions: [
    { name: 'Problem solving', score: 4, comment: 'Moved from O(n²) to O(n) on your own once you named what to remember.' },
    { name: 'Code quality', score: 4, comment: 'Clean Java, sensible names, no off-by-one errors.' },
    { name: 'Complexity analysis', score: 4, comment: 'Stated time and space for both approaches without being asked.' },
    { name: 'Edge cases and testing', score: 2, comment: 'Did not volunteer edge cases. List them before you code next time.' },
    { name: 'Communication', score: 4, comment: 'Thought out loud throughout; easy to follow.' },
  ],
  strengths: ['Explained the brute force and its cost before optimising', 'Checked the map before inserting, which handles duplicates correctly'],
  improvements: ['Name edge cases up front: empty array, duplicates, no answer', 'Say what you will return when there is no pair'],
  modelAnswers: [{ question: 'Two numbers that add up to a target', answer: 'One pass with a HashMap of value → index. For each number, check whether target − number is already in the map; if so, return both indices, otherwise store the number. O(n) time, O(n) space.' }],
  recommendedTopics: ['Hashing', 'Two pointers', 'Edge-case checklists'],
  nextSteps: ['Do two more hashing problems at Medium', 'Practise saying edge cases before coding'],
}
const SOLUTION = `import java.util.*;\n\nclass Solution {\n    int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> seen = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int need = target - nums[i];\n            if (seen.containsKey(need)) {\n                return new int[] { seen.get(need), i };\n            }\n            seen.put(nums[i], i);\n        }\n        return new int[0];\n    }\n}\n`

// CHROME_PATH: optional browser binary when Playwright's own download is not installed.
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] })

async function capture(mobile) {
  const sfx = mobile ? '-m' : ''
  const ctx = await browser.newContext(
    mobile
      ? { viewport: { width: 390, height: 780 }, deviceScaleFactor: 2, colorScheme: 'dark', isMobile: true, hasTouch: true }
      : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5, colorScheme: 'dark' },
  )
  await ctx.addInitScript(() => {
    try {
      localStorage.setItem('job-app-theme', 'dark')
    } catch {
      /* ignore */
    }
  })
  const page = await ctx.newPage()
  let turn = 0
  await page.route('**/api/ai/chat', async (route) => {
    if (route.request().method() !== 'POST') return route.continue()
    const content = JSON.stringify(turn >= TURNS.length ? SCORECARD : TURNS[turn++])
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ content, provider: 'scripted/screens' }) })
  })
  const shot = async (name, clip) => {
    await page.evaluate(() => {
      if (document.getElementById('shot-css')) return
      const css = document.createElement('style')
      css.id = 'shot-css'
      css.textContent = 'nextjs-portal, [data-nextjs-toast], [data-next-badge-root] { display: none !important; } .toast, .free-strip { display: none !important; }'
      document.head.appendChild(css)
    })
    await page.waitForTimeout(1500)
    await page.screenshot({ path: `${out}/${name}${sfx}.jpg`, type: 'jpeg', quality: 84, ...(clip && !mobile ? { clip } : {}) })
    console.log('captured', `${name}${sfx}`)
  }
  const scrollToText = (pattern) =>
    page.evaluate((src) => {
      const re = new RegExp(src, 'i')
      const el = [...document.querySelectorAll('*')].find((x) => x.children.length === 0 && re.test((x.textContent || '').trim()))
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 84)
    }, pattern)

  // A fresh account with a paid pass, so every level and length is open.
  const email = `screens-${Date.now()}@example.com`
  await page.goto(`${base}/app?mode=signup`, { waitUntil: 'networkidle', timeout: 120000 })
  await page.getByPlaceholder('Your full name').fill('Asha Rao')
  await page.getByPlaceholder('you@example.com').fill(email)
  await page.getByPlaceholder('At least 8 characters').fill('correct-horse-42')
  await page.getByRole('button', { name: /create account/i }).last().click()
  for (let i = 0; i < 90; i++) {
    const session = await page.evaluate(() => fetch('/api/auth/session').then((r) => r.json()).catch(() => null))
    if (session?.user?.id) break
    await page.waitForTimeout(500)
  }
  await pool.query(
    `INSERT INTO subscriptions (id, "userId", "planId", status, "currentStart", "currentEnd", "lastPaymentId")
     VALUES ($1, (SELECT id FROM users WHERE email = $2), 'half', 'paid', now(), now() + interval '180 days', 'pay_screens')`,
    [`order_screens_${Date.now()}`, email],
  )
  await page.reload({ waitUntil: 'networkidle' })
  await page.getByRole('button', { name: /skip setup/i }).click({ timeout: 15000 }).catch(() => {})
  await page.evaluate(() => [...document.querySelectorAll('button')].find((b) => /^\s*mock interviews?\s*$/i.test(b.textContent || ''))?.click())
  await page.waitForTimeout(2000)

  // 1. Setup: DSA coding, Medium, 30 minutes, text answers.
  await page.getByRole('button', { name: /^All rounds/ }).click().catch(() => {})
  await page.getByRole('radio', { name: 'Medium' }).click().catch(() => {})
  await page.getByRole('radio', { name: '30 min' }).click().catch(() => {})
  const voice = page.getByLabel(/Voice interview/)
  if (await voice.isChecked().catch(() => false)) await voice.uncheck()
  if (mobile) await scrollToText('^Find the right round')
  else await page.evaluate(() => window.scrollTo(0, 520))
  await shot('interview-setup', { x: 300, y: 0, width: 1110, height: 700 })

  // 2. The room: two answers, a solution in the editor.
  await page.getByRole('button', { name: /start interview/i }).click()
  await page.waitForTimeout(5000)
  for (const answer of [
    'My first idea is two nested loops: for each number, scan the rest for target minus that number. That is O(n²) time and O(1) extra space.',
    'I can keep a HashMap from value to index. For each number I check whether target minus it is already in the map. If it is, I return both indices; if not, I add the current number. One pass, O(n) time.',
  ]) {
    await page.locator('textarea').first().fill(answer)
    await page.keyboard.press('Control+Enter').catch(() => {})
    await page.waitForTimeout(500)
    const send = page.getByRole('button', { name: /^(send|send answer|submit)/i }).first()
    if (await send.count()) await send.click().catch(() => {})
    await page.waitForTimeout(2500)
  }
  await page.evaluate((code) => window.monaco?.editor?.getModels?.()[0]?.setValue(code), SOLUTION)
  if (mobile) await scrollToText('^transcript$')
  else await page.evaluate(() => window.scrollTo(0, 0))
  await shot('interview-room', { x: 108, y: 166, width: 1224, height: 734 })
  if (!mobile) {
    await page.setViewportSize({ width: 1200, height: 800 })
    await page.waitForTimeout(800)
    await page.screenshot({ path: `${out}/og-interview.jpg`, type: 'jpeg', quality: 86, clip: { x: 0, y: 150, width: 1200, height: 630 } })
    console.log('captured og-interview')
    await page.setViewportSize({ width: 1440, height: 900 })
  }

  // 3. The scorecard. The scripted round lasts about a minute, so its duration line is hidden rather than shown.
  await page.getByRole('button', { name: /end interview/i }).click()
  await page.waitForTimeout(800)
  const confirm = page.getByRole('button', { name: /end and get feedback|end now|yes|get feedback/i }).first()
  if (await confirm.count()) await confirm.click().catch(() => {})
  await page.waitForTimeout(6000)
  await page.evaluate(() => {
    for (const el of document.querySelectorAll('p, span, div')) if (el.children.length === 0 && /\d+ min · \d+ question/.test(el.textContent || '')) el.style.visibility = 'hidden'
  })
  const box = await page.locator('[role="dialog"]').last().boundingBox()
  await shot('interview-scorecard', box ? { x: box.x, y: box.y, width: box.width, height: Math.min(box.height, 760) } : undefined)
  await ctx.close()
}

try {
  await capture(false)
  await capture(true)
} finally {
  await browser.close()
  await pool.end()
}
