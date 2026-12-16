// Meta Conversions API: consent gating, hashing, payload shape and request
// parsing. No network: fetch is scripted.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import test from 'node:test'
import { build } from 'esbuild'

await build({
  entryPoints: { metaEvents: 'src/lib/server/metaEvents.ts' },
  outdir: 'scratch/meta-tests',
  bundle: true,
  platform: 'node',
  format: 'esm',
  outExtension: { '.js': '.mjs' },
  logLevel: 'silent',
  // Outside Next there is no request scope: after() throws, like it does in scripts.
  plugins: [
    {
      name: 'next-server-stub',
      setup(b) {
        b.onResolve({ filter: /^next\/server$/ }, () => ({ path: 'next-server', namespace: 'stub' }))
        b.onLoad({ filter: /.*/, namespace: 'stub' }, () => ({ contents: 'export function after() { throw new Error("outside a request") }', loader: 'js' }))
      },
    },
  ],
})
const m = await import('../scratch/meta-tests/metaEvents.mjs')

const sha = (v) => createHash('sha256').update(v).digest('hex')
const withEnv = async (vars, fn) => {
  const saved = {}
  for (const k of Object.keys(vars)) {
    saved[k] = process.env[k]
    if (vars[k] === undefined) delete process.env[k]
    else process.env[k] = vars[k]
  }
  try {
    return await fn()
  } finally {
    for (const k of Object.keys(saved)) {
      if (saved[k] === undefined) delete process.env[k]
      else process.env[k] = saved[k]
    }
  }
}
const ON = { META_PIXEL_ID: '123', META_CAPI_TOKEN: 'tok', NEXT_PUBLIC_META_PIXEL_ID: undefined, META_TEST_EVENT_CODE: undefined }

function req(headers) {
  return new Request('https://prep.evolw.in/api/x', { headers })
}

test('reads consent, Meta cookies, IP and user agent from the request', () => {
  const ctx = m.contextFromRequest(req({ cookie: 'a=1; prep_ads=yes; _fbp=fb.1.1.2; _fbc=fb.1.1.abc', 'x-forwarded-for': '203.0.113.9, 10.0.0.1', 'user-agent': 'UA/1', referer: 'https://prep.evolw.in/pricing' }))
  assert.equal(ctx.consent, true)
  assert.equal(ctx.fbp, 'fb.1.1.2')
  assert.equal(ctx.fbc, 'fb.1.1.abc')
  assert.equal(ctx.ip, '203.0.113.9')
  assert.equal(ctx.userAgent, 'UA/1')
  assert.equal(ctx.url, 'https://prep.evolw.in/pricing')
  assert.equal(m.contextFromRequest(req({ cookie: 'prep_ads=no' })).consent, false)
  assert.equal(m.contextFromRequest(req({})).consent, false)
  // next-auth hands authorize() a plain header record on some paths.
  assert.equal(m.contextFromRequest({ headers: { cookie: 'prep_ads=yes', 'user-agent': 'UA/2' } }).userAgent, 'UA/2')
  assert.equal(m.contextFromRequest(undefined).consent, false)
})

test('campaign tags come from the prep_src cookie, trimmed, and ignore junk', () => {
  const value = encodeURIComponent(JSON.stringify({ utm_source: 'meta', utm_campaign: 'switch-jobs', utm_content: 'reel-scorecard', other: 'x', at: '2026-12-16' }))
  assert.deepEqual(m.attributionFromRequest(req({ cookie: `prep_src=${value}` })), { utm_source: 'meta', utm_campaign: 'switch-jobs', utm_content: 'reel-scorecard' })
  assert.deepEqual(m.attributionFromRequest(req({ cookie: 'prep_src=%7Bnot-json' })), {})
  assert.deepEqual(m.attributionFromRequest(req({})), {})
})

test('payload hashes email and account id, and leaves IP, user agent and cookies as they are', () => {
  const body = m.buildPayload(
    { name: 'Purchase', eventId: 'buy-order_1', email: '  Asha@Example.COM ', userId: 'u-1', value: 599, currency: 'inr', context: { consent: true, ip: '203.0.113.9', userAgent: 'UA/1', fbp: 'fb.1.1.2', fbc: 'fb.1.1.abc', url: 'https://prep.evolw.in/app' } },
    1_800_000_000_000,
  )
  const [e] = body.data
  assert.equal(e.event_name, 'Purchase')
  assert.equal(e.event_id, 'buy-order_1')
  assert.equal(e.event_time, 1_800_000_000)
  assert.equal(e.action_source, 'website')
  assert.equal(e.event_source_url, 'https://prep.evolw.in/app')
  assert.deepEqual(e.user_data.em, [sha('asha@example.com')])
  assert.deepEqual(e.user_data.external_id, [sha('u-1')])
  assert.equal(e.user_data.client_ip_address, '203.0.113.9')
  assert.equal(e.user_data.client_user_agent, 'UA/1')
  assert.equal(e.user_data.fbp, 'fb.1.1.2')
  assert.equal(e.user_data.fbc, 'fb.1.1.abc')
  assert.deepEqual(e.custom_data, { value: 599, currency: 'INR' })
  assert.equal(JSON.stringify(body).includes('asha@example.com'), false, 'the plain email never leaves the server')
  assert.equal(body.test_event_code, undefined)
})

test('a sign-up carries no value, and the test code is added only when set', async () => {
  await withEnv({ META_TEST_EVENT_CODE: 'TEST123' }, () => {
    const body = m.buildPayload({ name: 'CompleteRegistration', eventId: 'signup-u-1', email: 'a@b.co', userId: 'u-1', context: { consent: true } })
    assert.equal(body.data[0].custom_data, undefined)
    assert.equal(body.test_event_code, 'TEST123')
  })
})

test('nothing is sent without consent or without configuration', async () => {
  let calls = 0
  const fake = async () => {
    calls++
    return new Response('{}', { status: 200 })
  }
  await withEnv(ON, async () => {
    assert.equal(await m.sendMetaEvent({ name: 'Purchase', eventId: 'x', context: { consent: false } }, fake), false)
  })
  await withEnv({ META_PIXEL_ID: undefined, NEXT_PUBLIC_META_PIXEL_ID: undefined, META_CAPI_TOKEN: 'tok' }, async () => {
    assert.equal(m.metaConfigured(), false)
    assert.equal(await m.sendMetaEvent({ name: 'Purchase', eventId: 'x', context: { consent: true } }, fake), false)
  })
  await withEnv({ META_PIXEL_ID: '123', META_CAPI_TOKEN: undefined }, async () => {
    assert.equal(await m.sendMetaEvent({ name: 'Purchase', eventId: 'x', context: { consent: true } }, fake), false)
  })
  assert.equal(calls, 0)
})

test('with consent it posts to the pixel’s events endpoint and reports failures without throwing', async () => {
  const seen = []
  await withEnv(ON, async () => {
    const ok = await m.sendMetaEvent({ name: 'InitiateCheckout', eventId: 'ic-1', email: 'a@b.co', context: { consent: true } }, async (url, init) => {
      seen.push({ url: String(url), init })
      return new Response('{"events_received":1}', { status: 200 })
    })
    assert.equal(ok, true)
    assert.match(seen[0].url, /^https:\/\/graph\.facebook\.com\/v\d+\.\d+\/123\/events\?access_token=tok$/)
    assert.equal(seen[0].init.method, 'POST')
    assert.equal(JSON.parse(seen[0].init.body).data[0].event_id, 'ic-1')

    assert.equal(await m.sendMetaEvent({ name: 'Purchase', eventId: 'x', context: { consent: true } }, async () => new Response('bad token', { status: 400 })), false)
    assert.equal(
      await m.sendMetaEvent({ name: 'Purchase', eventId: 'x', context: { consent: true } }, async () => {
        throw new Error('network down')
      }),
      false,
    )
  })
})

test('queueMetaEvent outside a request falls back to a background send and never throws', async () => {
  await withEnv({ META_PIXEL_ID: undefined, NEXT_PUBLIC_META_PIXEL_ID: undefined, META_CAPI_TOKEN: undefined }, () => {
    assert.doesNotThrow(() => m.queueMetaEvent({ name: 'Purchase', eventId: 'x', context: { consent: true } }))
  })
})
