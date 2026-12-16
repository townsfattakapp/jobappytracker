import { defineTrack } from '../define'

export const sre = defineTrack({
  id: 'track-sre',
  title: 'Site Reliability Engineering',
  description: 'Site reliability engineering for SRE and DevOps roles: SLIs, SLOs and error budgets, toil and automation, golden-signal monitoring and burn-rate alerting, on-call and incident response, blameless postmortems, capacity planning, safe releases, reliability patterns, chaos engineering and disaster recovery. Observability tooling and incident handling go deeper in their own tracks.',
  family: 'Cloud, DevOps & Platform',
  kind: 'domain',
  icon: '🛟',
  tags: ['sre', 'reliability', 'slo', 'error budget', 'monitoring', 'alerting', 'on-call', 'postmortem', 'capacity planning', 'chaos engineering', 'disaster recovery', 'devops'],
  languages: ['Shell', 'YAML'],
  explainMode: 'devops',
  code: { label: 'shell, YAML, HCL or Dockerfile, whichever fits', id: 'bash', fixed: true },
  supports: { labs: true, project: true },
  prerequisites: ['track-linux'],
  style: 'practice',
  categories: [
    {
      title: 'SRE Foundations',
      description: 'What SRE is, how reliability is quantified, and why toil is the enemy.',
      topics: [
        {
          title: 'What site reliability engineering is',
          description: 'SRE treats operations as a software problem: engineers own production reliability, cap operational work at about 50% of their time and spend the rest on engineering that removes it, against explicit reliability targets agreed with product teams.',
          concepts: ['Operations as a software problem', 'The 50% cap on ops work', 'Shared ownership with developers', 'SRE versus DevOps and platform teams'],
          quiz: [
            ['Where and when did SRE start?', 'At Google in 2003, when Ben Treynor Sloss set up the first SRE team.'],
            ['How does Google describe SRE\'s relationship to DevOps?', '"class SRE implements interface DevOps": SRE is one concrete way of practising DevOps principles.'],
            ['What happens when ops work exceeds the 50% cap?', 'The excess is handed back to the development team, or the service gets engineering investment to reduce it.'],
          ],
        },
        {
          title: 'Availability, nines and downtime budgets',
          description: 'Availability as successful requests over total, or uptime over time; the downtime each nine allows (99.9% is about 43 minutes per 30 days), what each extra nine costs, and why 100% is the wrong target when users\' own networks are less reliable.',
          concepts: ['Time-based versus request-based availability', 'Downtime allowed per nine', 'Why 100% is the wrong target', 'Composite availability of dependencies'],
          quiz: [
            ['How much downtime does 99.9% allow in 30 days?', 'About 43.2 minutes.'],
            ['How much downtime does 99.99% allow in a year?', 'About 52.6 minutes.'],
            ['A service needs two dependencies in series, each 99.9% available. Upper bound on its availability?', 'About 99.8% (0.999 × 0.999).'],
          ],
          prereqs: ['What site reliability engineering is'],
        },
        {
          title: 'Toil and how to measure it',
          description: 'Toil is manual, repetitive, automatable, tactical work with no enduring value that grows linearly with the service; SREs measure it from tickets and on-call data and cut it, because unchecked toil crowds out the engineering that makes systems reliable.',
          concepts: ['Characteristics of toil', 'Toil versus overhead', 'Measuring toil from tickets', 'Prioritising toil reduction'],
          quiz: [
            ['Is a team planning meeting toil?', 'No, it is overhead. Toil is manual, repetitive operational work tied to running the service.'],
            ['Why does toil scale badly?', 'It grows linearly with service size or traffic, so headcount would have to grow with it.'],
          ],
          prereqs: ['What site reliability engineering is'],
        },
        {
          title: 'Automation that removes toil',
          description: 'Moving from a wiki runbook to a script, to a parameterised tool, to a self-service or fully automatic system; automation must be idempotent, safe to rerun, rate-limited and observable, because buggy automation fails at machine speed.',
          concepts: ['Runbook to script to system', 'Idempotent, rerunnable automation', 'Guardrails and blast-radius limits', 'Self-service operations'],
          quiz: [
            ['Why must operational automation be idempotent?', 'So rerunning it after a partial failure converges on the right state without doing damage twice.'],
            ['What stops automation from taking down a whole fleet?', 'Limits on how many hosts or changes it acts on at once, plus health checks that halt it.'],
          ],
          prereqs: ['Toil and how to measure it'],
        },
      ],
    },
    {
      title: 'SLIs, SLOs and Error Budgets',
      description: 'Turning "reliable enough" into numbers that guide engineering and release decisions.',
      topics: [
        {
          title: 'Service level indicators',
          description: 'An SLI is a ratio of good events to valid events measured as close to the user as practical: availability, latency under a threshold, freshness or correctness; measuring at the load balancer, server or client changes what the number really means.',
          concepts: ['Good events over valid events', 'Request-based versus window-based SLIs', 'Where to measure an SLI', 'SLIs for pipelines and storage'],
          quiz: [
            ['Write a latency SLI as a ratio.', 'Requests served faster than 300 ms divided by all valid requests.'],
            ['Which SLI suits a batch data pipeline?', 'Freshness: the share of time or runs where data is newer than a threshold; correctness and coverage also fit.'],
          ],
          prereqs: ['Availability, nines and downtime budgets'],
        },
        {
          title: 'Setting SLOs around user journeys',
          description: 'An SLO is a target for an SLI over a window, such as 99.9% of checkout requests succeeding over 28 days; good SLOs follow critical user journeys, start from measured performance, use rolling windows and are revisited as needs change.',
          concepts: ['Critical user journeys', 'Rolling versus calendar windows', 'Starting from measured performance', 'Reviewing and tightening SLOs'],
          quiz: [
            ['Why prefer a rolling 28-day window to a calendar month?', 'Every day counts equally, the budget does not reset abruptly, and 28 days holds exactly four weeks of weekly patterns.'],
            ['Should an SLO equal the best performance the system achieves today?', 'Not necessarily; it should reflect what users need, which is often looser than current performance.'],
          ],
          prereqs: ['Service level indicators'],
        },
        {
          title: 'SLAs versus SLOs',
          description: 'An SLA is a contract with consequences such as service credits if it is missed; SLOs are internal targets set tighter than any SLA so the team reacts before the contract is breached, and many internal services have SLOs but no SLA.',
          concepts: ['SLA as a contract with penalties', 'SLO set tighter than SLA', 'Service credits', 'Internal SLOs without SLAs'],
          quiz: [
            ['Why set the SLO stricter than the SLA?', 'To leave a margin, so the team acts on SLO misses before the contractual SLA is breached.'],
            ['Who usually negotiates SLAs?', 'Business and legal teams with customers, informed by engineering\'s SLO data.'],
          ],
          prereqs: ['Setting SLOs around user journeys'],
        },
        {
          title: 'Error budgets and budget policies',
          description: 'The error budget is 1 − SLO: a 99.9% SLO over a million requests allows 1,000 failures. A written error budget policy says what happens when it runs out, typically pausing feature launches for reliability work until the service is back within SLO.',
          concepts: ['Calculating the error budget', 'Spending budget on releases and risk', 'Writing an error budget policy', 'Budget exhaustion and release freezes'],
          quiz: [
            ['A 99.95% SLO over 2 million requests gives what error budget?', '1,000 failed requests.'],
            ['What does an error budget settle between developers and SREs?', 'How much risk to take: spare budget allows faster releases, an exhausted budget shifts work to reliability.'],
          ],
          prereqs: ['SLAs versus SLOs'],
        },
        {
          title: 'Implementing SLOs with Prometheus',
          description: 'Expressing SLIs as PromQL ratios over counters, recording rules that precompute them per window, generating those rules from an SLO spec with tools such as Sloth or Pyrra, and a dashboard showing attainment and budget remaining.',
          concepts: ['SLI ratios in PromQL', 'Recording rules per window', 'Generating rules from an SLO spec', 'Budget-remaining dashboards'],
          quiz: [
            ['Which PromQL function turns a counter into a per-second rate?', 'rate(), for example rate(http_requests_total[5m]).'],
            ['Why use recording rules for SLIs?', 'They precompute expensive queries so dashboards and alerts are fast and consistent.'],
          ],
          prereqs: ['Error budgets and budget policies'],
        },
      ],
    },
    {
      title: 'Monitoring and Alerting',
      description: 'What to watch and when to wake someone up. Metrics, logs and tracing tooling are covered in the Observability track.',
      topics: [
        {
          title: 'The four golden signals',
          description: 'Latency, traffic, errors and saturation are the four signals Google\'s SRE book recommends for any user-facing system; latency of failed requests is tracked separately, and saturation warns of trouble before it reaches users.',
          concepts: ['Latency of success versus failure', 'Traffic as demand', 'Explicit and implicit errors', 'Saturation as leading indicator'],
          quiz: [
            ['Name the four golden signals.', 'Latency, traffic, errors and saturation.'],
            ['Why track the latency of errors separately from successes?', 'Fast failures can pull the average down and hide slow successful requests.'],
          ],
          prereqs: ['Service level indicators'],
        },
        {
          title: 'USE and RED methods',
          description: 'USE (utilisation, saturation, errors) checks every resource such as CPU, disks and connection pools; RED (rate, errors, duration) checks every request-driven service. Together they give a systematic first pass instead of scanning random dashboards.',
          concepts: ['USE for resources', 'RED for services', 'Building a first-look dashboard', 'Aggregating percentiles from histograms'],
          quiz: [
            ['Who proposed the USE method?', 'Brendan Gregg.'],
            ['Why can you not average p99 values across instances?', 'Percentiles do not aggregate; you must combine the underlying histograms and compute the percentile from them.'],
          ],
          prereqs: ['The four golden signals'],
        },
        {
          title: 'Black-box and white-box monitoring',
          description: 'White-box monitoring uses internal metrics and logs to find causes and imminent problems; black-box probes test behaviour from outside like a user (HTTP checks, synthetic transactions), catching DNS, TLS and load balancer failures internal metrics never see.',
          concepts: ['Internal metrics and logs', 'External probes and synthetics', 'Prometheus blackbox exporter', 'Probing from multiple regions'],
          quiz: [
            ['Name a failure black-box monitoring catches that white-box monitoring misses.', 'An expired TLS certificate or a broken DNS record that stops users reaching a healthy server.'],
            ['Why is black-box monitoring alone not enough?', 'It shows something is broken only once users are affected, not why or what is about to fail.'],
          ],
          prereqs: ['The four golden signals'],
        },
        {
          title: 'Symptom-based alerting',
          description: 'Page on symptoms users feel (errors, latency, SLO burn), not on causes such as high CPU; every page must be urgent, actionable and need a human, everything else becomes a ticket or a dashboard, and noisy alerts are fixed or deleted.',
          concepts: ['Symptoms versus causes', 'Pages, tickets and logs', 'Actionable alert checklist', 'Alert fatigue and pruning'],
          quiz: [
            ['Should high CPU page someone at 3 a.m.?', 'Not by itself; page only when users are affected or soon will be, such as a fast SLO burn.'],
            ['What must every paging alert have?', 'Real urgency, a clear action for a human, and a link to a runbook or dashboard.'],
          ],
          prereqs: ['The four golden signals'],
        },
        {
          title: 'Multi-window, multi-burn-rate alerts',
          description: 'Burn rate is how fast the error budget is consumed relative to the SLO; at 1 it runs out exactly at the window\'s end. Paging when 2% of a 30-day budget burns in 1 hour (burn rate 14.4), confirmed by a 5-minute window, gives fast detection and quick reset.',
          concepts: ['Burn rate definition', 'Fast-burn and slow-burn alerts', 'Pairing long and short windows', 'Burn-rate alert rules in Prometheus'],
          quiz: [
            ['What is the burn rate when a 99.9% SLO sees a 1% error rate?', '10, since 0.01 / 0.001 = 10.'],
            ['Why pair a long window with a short window?', 'The long window gives significance; the short one confirms the burn is still happening, so the alert resets soon after recovery.'],
            ['At burn rate 14.4, how long does a 30-day budget last?', 'About 50 hours (720 / 14.4).'],
          ],
          prereqs: ['Symptom-based alerting', 'Error budgets and budget policies'],
        },
      ],
    },
    {
      title: 'On-Call and Incident Response',
      description: 'Running on-call humanely and handling incidents as a team. The Incident Response track goes deeper.',
      topics: [
        {
          title: 'Designing a sustainable on-call rotation',
          description: 'Primary and secondary rotations, follow-the-sun across time zones, clear handoffs, escalation policies in a paging tool, limits on pages per shift, and compensation; an on-call load too high to fix root causes means the service needs engineering work.',
          concepts: ['Primary, secondary and escalation', 'Follow-the-sun rotations', 'Shift handoffs', 'Measuring on-call load'],
          quiz: [
            ['What is a follow-the-sun rotation?', 'On-call passes between teams in different time zones so each covers its own daytime.'],
            ['What should a shift handoff cover?', 'Open incidents, ongoing risks, recent changes and noisy alerts.'],
          ],
          prereqs: ['Symptom-based alerting'],
        },
        {
          title: 'Incident severity and declaration',
          description: 'Severity levels (SEV1 to SEV4, or P1 to P4) defined by user impact rather than how alarming the logs look; declaring early because declaring is cheap and a missed incident is expensive, then opening the incident channel and ticket.',
          concepts: ['Severity defined by user impact', 'Declaring incidents early', 'Incident channel and ticket', 'Escalating and downgrading severity'],
          quiz: [
            ['What should incident severity be based on?', 'User and business impact, such as how many users are affected and which functionality is down.'],
            ['Why declare an incident early?', 'Coordination starts sooner, and downgrading later costs little compared with a slow response.'],
          ],
          prereqs: ['Designing a sustainable on-call rotation'],
        },
        {
          title: 'Incident roles and command',
          description: 'Separating roles stops everyone debugging at once: the incident commander coordinates and decides, an operations lead makes changes, a communications lead updates stakeholders, and a scribe keeps the timeline; the IC delegates rather than debugs.',
          concepts: ['Incident commander responsibilities', 'Operations lead', 'Communications lead', 'Scribe and live timeline', 'Handing over command'],
          quiz: [
            ['Should the incident commander debug the system?', 'No; the IC coordinates, delegates and decides, leaving hands-on work to responders.'],
            ['What does the communications lead do?', 'Posts regular updates to stakeholders and the status page so responders are not interrupted.'],
          ],
          prereqs: ['Incident severity and declaration'],
        },
        {
          title: 'Mitigate first, then find the root cause',
          description: 'Restoring service comes before understanding it: roll back the latest change, fail over, drain a bad zone, scale up or switch off a feature flag, then investigate calmly; "what changed?" is the first question in most incidents.',
          concepts: ['Rollback as first response', 'Failover and traffic draining', 'Asking what changed', 'Preserving evidence while mitigating'],
          quiz: [
            ['A deploy 10 minutes ago lines up with rising errors. First action?', 'Roll back the deploy (or switch off the feature), then investigate.'],
            ['Why preserve evidence while mitigating?', 'Logs, dumps and the bad build are needed to find the cause after service is restored.'],
          ],
          prereqs: ['Incident roles and command'],
        },
        {
          title: 'Runbooks and playbooks',
          description: 'A runbook gives on-call engineers verified steps for a known alert: what it means, how to check impact, safe mitigations and when to escalate; linking every alert to its runbook and rehearsing them in drills keeps them accurate.',
          concepts: ['Alert-linked runbooks', 'Diagnosis and mitigation steps', 'Escalation criteria', 'Keeping runbooks current'],
          quiz: [
            ['What should a runbook start with?', 'What the alert means and how to confirm user impact.'],
            ['How do runbooks stay accurate?', 'Update them after every incident that used them, and rehearse them in drills.'],
          ],
          prereqs: ['Symptom-based alerting'],
        },
      ],
    },
    {
      title: 'Postmortems and Learning',
      description: 'Turning incidents into lasting improvements without blaming people.',
      topics: [
        {
          title: 'Blameless postmortem culture',
          description: 'Postmortems assume people acted reasonably with the information they had and look for system fixes, because blame teaches people to hide mistakes; triggers include user-visible downtime, data loss, on-call intervention or a missed SLO.',
          concepts: ['Assuming good intent', 'Postmortem triggers', 'Psychological safety', 'Sharing postmortems widely'],
          quiz: [
            ['Why are postmortems blameless?', 'So people describe what really happened, which is needed to find system-level fixes.'],
            ['Name two common postmortem triggers.', 'Any two of user-visible downtime beyond a threshold, data loss, a rollback or on-call intervention, or a missed SLO.'],
          ],
          prereqs: ['Mitigate first, then find the root cause'],
        },
        {
          title: 'Writing an effective postmortem',
          description: 'A postmortem records a summary, impact (duration, users, error budget burned), a timestamped timeline, detection and response, root causes and contributing factors, what went well and badly, and owned, prioritised action items with due dates.',
          concepts: ['Impact and timeline sections', 'Detection and response analysis', 'Owned action items', 'Postmortem review meetings'],
          quiz: [
            ['What makes a postmortem action item useful?', 'A specific change with an owner, a priority and a due date, tracked in the bug tracker.'],
            ['Why include what went well?', 'It records practices worth keeping and spreading, not only failures.'],
          ],
          prereqs: ['Blameless postmortem culture'],
        },
        {
          title: 'Root cause analysis techniques',
          description: 'Five whys drills from symptom to systemic cause, fishbone diagrams spread causes across categories, and timeline analysis shows decision points; complex failures usually have several contributing factors, so never stop at "human error".',
          concepts: ['Five whys', 'Fishbone diagrams', 'Contributing factors over single causes', 'Human error as a starting point'],
          quiz: [
            ['Why is "human error" a poor root cause?', 'It ends the analysis; the useful question is why the system let that mistake cause an outage.'],
            ['What is a weakness of five whys?', 'It follows one causal chain and can miss other contributing factors.'],
          ],
          prereqs: ['Writing an effective postmortem'],
        },
        {
          title: 'Learning from incidents over time',
          description: 'Tagging incidents by cause and service, reviewing trends each quarter, tracking action-item completion, and running wheel of misfortune exercises that replay old incidents with newer on-call engineers turn single postmortems into team learning.',
          concepts: ['Incident tagging and trends', 'Action item completion tracking', 'Wheel of misfortune drills', 'Limits of MTTR as a metric'],
          quiz: [
            ['What is a wheel of misfortune exercise?', 'A role-play where an engineer handles a replayed past incident while a game master plays the system.'],
            ['Why is mean time to resolve a noisy metric?', 'Incidents vary hugely in kind and size, so the average swings on a few outliers.'],
          ],
          prereqs: ['Writing an effective postmortem'],
        },
      ],
    },
    {
      title: 'Capacity Planning and Performance',
      description: 'Having enough capacity for tomorrow\'s peak, at a cost the business accepts.',
      topics: [
        {
          title: 'Demand forecasting and headroom',
          description: 'Forecasting organic growth from historical trends and inorganic growth from launches and events such as festival sales or live cricket streams, then provisioning N+2 so the service survives one planned and one unplanned instance loss at peak.',
          concepts: ['Organic versus inorganic demand', 'Peak-to-average ratio', 'N+1 and N+2 redundancy', 'Lead time for provisioning'],
          quiz: [
            ['What does N+2 provisioning protect against?', 'Losing one instance to maintenance and another to failure at peak without overload.'],
            ['Give an example of inorganic demand.', 'A marketing campaign, product launch or festival sale that drives a traffic spike.'],
          ],
          prereqs: ['Availability, nines and downtime budgets'],
        },
        {
          title: 'Load testing to find capacity',
          description: 'Measuring per-instance capacity by ramping load until latency SLOs break (the knee of the curve) in a production-like environment, and turning the result into requests per second per replica that capacity plans and autoscaling targets use.',
          concepts: ['Finding the latency knee', 'Per-instance capacity numbers', 'Production-like test environments', 'Replaying real traffic shapes'],
          quiz: [
            ['What is the knee of the latency curve?', 'The load level where latency starts rising sharply as some resource saturates.'],
            ['Why not run instances at 100% of measured capacity?', 'Latency degrades sharply near saturation and nothing is left for spikes or failures.'],
          ],
          prereqs: ['Demand forecasting and headroom'],
        },
        {
          title: 'Queueing, utilisation and latency',
          description: 'Little\'s law (L = λW) links concurrency, throughput and latency, and queueing theory shows waiting time climbing steeply as utilisation approaches 100%; this is why pools need limits and fleets run well below full utilisation.',
          concepts: ['Little\'s law in practice', 'Utilisation versus latency curve', 'Sizing thread and connection pools', 'Queues that hide overload'],
          quiz: [
            ['A service handles 500 requests/s at 200 ms each. Average concurrency?', '100 requests in flight (500 × 0.2).'],
            ['Why does latency explode near 100% utilisation?', 'Arrivals are bursty, so queues build faster than they drain and waiting time grows sharply.'],
          ],
          prereqs: ['Load testing to find capacity'],
        },
        {
          title: 'Autoscaling and its limits',
          description: 'Horizontal autoscaling on CPU, request rate or queue depth (Kubernetes HPA, cloud autoscaling groups), the delay between a spike and new capacity being ready, pre-scaling before known events, and dependencies such as databases that do not scale with the web tier.',
          concepts: ['Choosing a scaling metric', 'Scale-up lag and warm-up', 'Pre-scaling for known events', 'Dependencies that do not scale'],
          quiz: [
            ['Why is autoscaling alone not enough for a flash sale?', 'New instances take minutes to become ready, so capacity must be added before the spike.'],
            ['Which metric suits scaling a queue consumer?', 'Queue depth or consumer lag rather than CPU.'],
          ],
          prereqs: ['Load testing to find capacity'],
        },
      ],
    },
    {
      title: 'Release Engineering',
      description: 'Shipping changes without breaking production. Pipeline mechanics live in the CI/CD track.',
      topics: [
        {
          title: 'Release engineering principles',
          description: 'Many outages follow a change, so releases must be reproducible, automated and fast: hermetic builds, one artifact built once and promoted through environments, configuration under version control, and a record of exactly what runs where.',
          concepts: ['Changes as a major outage source', 'Build once, promote everywhere', 'Configuration as versioned code', 'Hermetic, reproducible builds'],
          quiz: [
            ['Why build an artifact once and promote it?', 'What was tested is exactly what reaches production; rebuilding could change it.'],
            ['What is a hermetic build?', 'One that depends only on declared, pinned inputs, so it gives the same output on any machine.'],
          ],
          prereqs: ['Error budgets and budget policies'],
        },
        {
          title: 'Canary releases and automated analysis',
          description: 'Sending a small share of traffic to the new version and comparing its errors and latency with a baseline on the old version before widening; tools such as Argo Rollouts, Flagger or Kayenta automate the judgement and the rollback.',
          concepts: ['Canary traffic percentage', 'Comparing canary to baseline', 'Automated promotion and abort', 'Canary duration and signal strength'],
          quiz: [
            ['Why compare the canary with a fresh baseline instead of the whole old fleet?', 'The baseline has similar size, age and warm-up, so differences come from the code rather than from cache state.'],
            ['What does a canary need to be meaningful?', 'Enough traffic and time for error and latency differences to be statistically visible.'],
          ],
          prereqs: ['Release engineering principles', 'The four golden signals'],
        },
        {
          title: 'Feature flags as a safety mechanism',
          description: 'Flags decouple deploy from release: dark launches, percentage rollouts by user, kill switches that disable a failing feature in seconds without a deploy, and the operational cost of stale flags that must be cleaned up.',
          concepts: ['Kill switches', 'Dark launches', 'Percentage rollouts by user', 'Removing stale flags'],
          quiz: [
            ['What is a kill switch?', 'A flag that turns off a feature or dependency in production immediately, without deploying code.'],
            ['What is a dark launch?', 'Running a new code path in production, often on copied traffic, without exposing its results to users.'],
          ],
          prereqs: ['Release engineering principles'],
        },
        {
          title: 'Rollbacks, roll-forwards and schema changes',
          description: 'A rollback is safe only if the previous version still works with current data: backward-compatible changes and the expand-and-contract migration pattern keep both versions running, while rolling forward suits fixes that cannot be undone.',
          concepts: ['Keeping rollback always possible', 'Expand and contract migrations', 'When to roll forward', 'Testing the rollback path'],
          quiz: [
            ['How can a database migration block rollback?', 'If the new schema drops or renames something the old version reads, the old code breaks.'],
            ['Describe expand and contract.', 'Add the new schema alongside the old, move readers and writers over, then remove the old part in a later release.'],
          ],
          prereqs: ['Canary releases and automated analysis'],
        },
      ],
    },
    {
      title: 'Reliability Patterns',
      description: 'Code and architecture patterns that stop one failure from becoming an outage.',
      topics: [
        {
          title: 'Timeouts and deadlines',
          description: 'Every network call needs a timeout chosen from the dependency\'s latency percentiles, and deadlines should propagate through a call chain, as gRPC supports, so downstream services stop work the caller has already abandoned.',
          concepts: ['Choosing timeout values', 'Deadline propagation', 'Connect versus read timeouts', 'Infinite default timeouts'],
          quiz: [
            ['What happens without a timeout when a dependency hangs?', 'Threads or connections pile up waiting, exhaust the pool and spread the outage.'],
            ['Why propagate deadlines?', 'So downstream services skip work whose result the caller will no longer use.'],
          ],
          prereqs: ['The four golden signals'],
        },
        {
          title: 'Retries with exponential backoff and jitter',
          description: 'Retry only transient failures on idempotent operations, back off exponentially with jitter (a random wait up to base × 2^attempt, capped) so clients do not retry in lockstep, cap attempts, and use retry budgets so retries cannot multiply load in an outage.',
          concepts: ['Which failures to retry', 'Exponential backoff with a cap', 'Full jitter', 'Retry budgets and amplification', 'Idempotency keys'],
          quiz: [
            ['Why add jitter to backoff?', 'Without it, clients that failed together retry together, creating synchronised load spikes.'],
            ['Three layers each make up to 3 attempts. Worst-case calls reaching the bottom service per user request?', '27 (3 × 3 × 3).'],
            ['Is it safe to retry a payment POST?', 'Only with an idempotency key, so the server can detect and ignore duplicates.'],
          ],
          prereqs: ['Timeouts and deadlines'],
        },
        {
          title: 'Circuit breakers',
          description: 'A circuit breaker tracks failures to a dependency and opens after a threshold, failing fast instead of waiting on timeouts; after a cool-down it goes half-open and lets trial calls through, closing again if they succeed, as libraries such as Resilience4j implement.',
          concepts: ['Closed, open and half-open states', 'Failure-rate thresholds', 'Fallbacks when the circuit opens', 'Per-dependency breakers'],
          quiz: [
            ['What happens in the half-open state?', 'A limited number of trial calls are allowed; success closes the breaker, failure opens it again.'],
            ['What problem does a circuit breaker solve?', 'It stops spending time and resources on a failing dependency and gives that dependency room to recover.'],
          ],
          prereqs: ['Retries with exponential backoff and jitter'],
        },
        {
          title: 'Load shedding and rate limiting',
          description: 'When demand exceeds capacity, a service that accepts everything serves everyone badly; rejecting excess work early with 429 or 503, prioritising critical traffic, and rate limiting per client with token buckets keeps goodput high.',
          concepts: ['Goodput versus throughput', 'Rejecting early with 429 or 503', 'Priority-based shedding', 'Token bucket rate limiting'],
          quiz: [
            ['Why shed load instead of queueing it?', 'Queued requests time out anyway, so the server wastes capacity on work nobody will use.'],
            ['How does a token bucket work?', 'Tokens refill at a fixed rate up to a burst size; each request takes a token or is rejected.'],
          ],
          prereqs: ['Queueing, utilisation and latency'],
        },
        {
          title: 'Graceful degradation and bulkheads',
          description: 'Designing for partial failure: serve cached or default results when an optional dependency fails, isolate dependencies in separate pools or instances (bulkheads) so one slow dependency cannot take all capacity, and decide in advance what can be switched off.',
          concepts: ['Degraded modes and fallbacks', 'Bulkhead isolation', 'Static stability', 'Critical versus optional features'],
          quiz: [
            ['Give an example of graceful degradation in e-commerce.', 'If the recommendations service fails, show a static bestseller list instead of an error page.'],
            ['What is a bulkhead?', 'Isolated resources per dependency or tenant, so one failure cannot exhaust shared capacity.'],
          ],
          prereqs: ['Circuit breakers'],
        },
        {
          title: 'Cascading failures and health checks',
          description: 'Overload spreads through retries, failovers that swamp the survivors and health checks that kill busy instances; liveness probes should check only the process, readiness probes whether it can serve, and neither should fail just because a shared dependency is down.',
          concepts: ['How overload cascades', 'Liveness versus readiness probes', 'Health checks that cause outages', 'Recovering from a cascade'],
          quiz: [
            ['Why should a liveness probe not check the database?', 'A database outage would restart every instance in a loop and make the outage worse.'],
            ['What does a failing readiness probe do in Kubernetes?', 'Removes the pod from Service endpoints without restarting it.'],
          ],
          prereqs: ['Load shedding and rate limiting'],
        },
      ],
    },
    {
      title: 'Chaos Engineering and Disaster Recovery',
      description: 'Proving the system survives failure before failure proves otherwise.',
      topics: [
        {
          title: 'Principles of chaos engineering',
          description: 'Chaos engineering runs controlled experiments: define steady state with metrics, hypothesise it holds under a fault, inject the fault with a small blast radius and an abort switch, and compare; it finds weaknesses before real incidents do.',
          concepts: ['Steady-state hypothesis', 'Minimising blast radius', 'Abort conditions', 'Experiments in production'],
          quiz: [
            ['What is the first step of a chaos experiment?', 'Define steady state as a measurable output, such as successful orders per minute.'],
            ['Which Netflix tool randomly terminated production instances?', 'Chaos Monkey.'],
          ],
          prereqs: ['Graceful degradation and bulkheads'],
        },
        {
          title: 'Game days and fault injection tools',
          description: 'Planned game days rehearse failures with the team watching: kill pods, add latency, lose a zone, fill a disk; tools include Chaos Mesh and LitmusChaos on Kubernetes, AWS Fault Injection Service, and toxiproxy for network faults in tests.',
          concepts: ['Planning a game day', 'Kubernetes chaos with Chaos Mesh', 'Network faults with toxiproxy', 'Turning findings into fixes'],
          quiz: [
            ['What should a game day plan include?', 'The hypothesis, scope and blast radius, abort criteria, observers and a communication plan.'],
            ['What kind of fault does toxiproxy simulate?', 'Network problems between services: latency, bandwidth limits, timeouts and dropped connections.'],
          ],
          prereqs: ['Principles of chaos engineering'],
        },
        {
          title: 'RPO and RTO',
          description: 'The recovery point objective is how much data loss is tolerable, measured as time since the last recoverable copy; the recovery time objective is how long restoration may take. Both are business decisions that drive backup frequency, replication and DR cost.',
          concepts: ['Recovery point objective', 'Recovery time objective', 'Tiering systems by criticality', 'Cost of tighter objectives'],
          quiz: [
            ['Backups run every 6 hours with nothing else protecting the data. Worst-case data loss?', 'About 6 hours of data.'],
            ['What does RTO measure?', 'The maximum acceptable time to restore service after a disaster.'],
          ],
          prereqs: ['Availability, nines and downtime budgets'],
        },
        {
          title: 'Backups proven by restores',
          description: 'A backup never restored is a hope, not a plan: the 3-2-1 rule, point-in-time recovery from WAL or binlogs, immutable copies against ransomware and accidental deletes, and scheduled automated restore tests that measure real recovery time.',
          concepts: ['The 3-2-1 backup rule', 'Point-in-time recovery', 'Immutable and offsite copies', 'Automated restore testing'],
          quiz: [
            ['What is the 3-2-1 rule?', 'Three copies of the data, on two different media, with one copy offsite.'],
            ['Why is replication not a backup?', 'Replication copies deletions and corruption to the replicas straight away.'],
          ],
          prereqs: ['RPO and RTO'],
        },
        {
          title: 'Disaster recovery strategies',
          description: 'From cheapest and slowest to costliest and fastest: backup and restore, pilot light, warm standby and multi-site active-active; choosing one per system from its RPO and RTO, and rehearsing regional failover including DNS, data and dependencies.',
          concepts: ['Backup and restore strategy', 'Pilot light and warm standby', 'Active-active multi-region', 'Failover rehearsals'],
          quiz: [
            ['What is a pilot light setup?', 'Data is replicated and minimal core infrastructure is kept ready in the recovery region, scaled up only during a disaster.'],
            ['Which strategy gives the lowest RTO?', 'Multi-site active-active, at the highest cost.'],
          ],
          prereqs: ['Backups proven by restores'],
        },
      ],
    },
    {
      title: 'Projects',
      description: 'Hands-on builds that show SRE skills end to end.',
      style: 'project',
      topics: [
        {
          title: 'Project: SLOs and burn-rate alerts for a web service',
          description: 'Instrument a small HTTP service with Prometheus metrics, define availability and latency SLOs, write recording rules and multi-window burn-rate alerts routed by Alertmanager, build a Grafana budget dashboard, and trigger the alerts with injected errors.',
          concepts: ['Instrument and expose metrics', 'Write SLI recording rules', 'Add burn-rate alerts and routing', 'Inject errors to prove alerting'],
          quiz: [
            ['How do you prove the alert works?', 'Inject a known error rate, check it fires within the expected time, then check it resets after recovery.'],
            ['Which Prometheus component groups, deduplicates and routes alerts?', 'Alertmanager.'],
          ],
        },
        {
          title: 'Project: resilience patterns lab',
          description: 'Put toxiproxy between two services in Docker Compose, then add timeouts, jittered retries, a circuit breaker and a fallback to the client, measuring error rate and latency under injected latency and outages before and after each change.',
          concepts: ['Set up services behind toxiproxy', 'Add timeouts and jittered retries', 'Add a breaker and fallback', 'Measure before and after'],
          quiz: [
            ['Which measurement shows retries amplifying load?', 'Requests per second reaching the failing dependency compared with incoming user requests.'],
            ['What should the client return while the breaker is open?', 'A fast fallback, such as cached data or a clear degraded response.'],
          ],
        },
        {
          title: 'Project: chaos game day on Kubernetes',
          description: 'Deploy a multi-service demo app such as Google\'s Online Boutique to a local cluster, define steady state from its metrics, run Chaos Mesh experiments for pod kills, network latency and CPU stress, and write up findings and fixes.',
          concepts: ['Deploy the demo application', 'Define steady-state metrics', 'Run pod, network and stress faults', 'Write the game day report'],
          quiz: [
            ['What does a good chaos experiment report contain?', 'The hypothesis, the fault injected, observed impact against steady state, and the resulting fixes.'],
            ['Why set resource requests and readiness probes before the game day?', 'Otherwise the experiments mostly expose basic misconfiguration rather than real resilience gaps.'],
          ],
        },
        {
          title: 'Project: database backup and restore drill',
          description: 'Run PostgreSQL with scheduled base backups and WAL archiving (for example with pgBackRest or WAL-G), delete data on purpose, perform point-in-time recovery to just before the delete, and record the achieved RPO and RTO in a runbook.',
          concepts: ['Configure backups and WAL archiving', 'Simulate a destructive mistake', 'Restore to a point in time', 'Record RPO, RTO and the runbook'],
          quiz: [
            ['What makes point-in-time recovery possible?', 'A base backup plus archived WAL replayed up to the target time.'],
            ['Why time the restore?', 'The measured duration is your real RTO, which may differ from the assumed one.'],
          ],
        },
      ],
    },
    {
      title: 'SRE Interview Preparation',
      description: 'Concept, troubleshooting, design and behavioural rounds for SRE and DevOps roles.',
      style: 'reading',
      topics: [
        {
          title: 'SRE concept questions',
          description: 'Definitions interviewers expect crisply: SLI versus SLO versus SLA, error budgets and what happens when they run out, toil, the golden signals, burn-rate alerting, MTTR and MTBF, and how SRE differs from traditional operations.',
          concepts: ['SLI, SLO and SLA definitions', 'Error budget scenarios', 'Toil identification questions', 'Alerting philosophy answers'],
          quiz: [
            ['Your service runs at 99.95% against a 99.9% SLO with budget left. What do you do?', 'Keep shipping; the spare budget can fund faster releases or riskier experiments.'],
            ['What is the difference between an SLO and an SLA?', 'An SLO is an internal reliability target; an SLA is a contract with penalties if it is missed.'],
          ],
          prereqs: ['Multi-window, multi-burn-rate alerts'],
        },
        {
          title: 'Troubleshooting scenario questions',
          description: 'Talking through "the website is slow" or "a server is unreachable" methodically: scope the impact, check recent changes, use golden signals and USE, then dig with Linux tools (top, vmstat, iostat, ss, dig, curl, journalctl), stating hypotheses aloud.',
          concepts: ['Scoping impact first', 'Hypothesis-driven debugging', 'Linux triage commands', 'Narrating your reasoning'],
          quiz: [
            ['A Linux server shows a high load average but low CPU use. What might it be?', 'Tasks waiting on I/O in uninterruptible sleep, such as a slow disk or NFS mount.'],
            ['Which command lists listening sockets with their processes?', 'ss -tulpn.'],
          ],
          prereqs: ['USE and RED methods'],
        },
        {
          title: 'Reliability design questions',
          description: 'Design rounds with an SRE lens: make a service reach 99.99%, survive the loss of a zone or region, absorb a 10x traffic spike, or roll out a risky schema change, covering redundancy, dependencies, SLOs, monitoring and rollback plans.',
          concepts: ['Redundancy across zones and regions', 'Dependency availability maths', 'Designing for traffic spikes', 'Monitoring and rollback in designs'],
          quiz: [
            ['Can a service hit 99.99% while hard-depending on a 99.9% database?', 'No; without a fallback, its availability is capped near the dependency\'s 99.9%.'],
            ['How do you survive the loss of one zone?', 'Run across at least two, ideally three, zones with spare capacity to absorb a lost zone\'s traffic.'],
          ],
          prereqs: ['Disaster recovery strategies', 'Graceful degradation and bulkheads'],
        },
        {
          title: 'Behavioural and on-call stories',
          description: 'Preparing STAR stories about an outage you handled, an alert you removed, toil you automated, a disagreement over releasing with little error budget left, and a postmortem that changed how your team works, with numbers wherever possible.',
          concepts: ['STAR story structure', 'Incident story with metrics', 'Automation impact story', 'Conflict over reliability trade-offs'],
          quiz: [
            ['What does STAR stand for?', 'Situation, Task, Action, Result.'],
            ['What makes an incident story convincing?', 'Clear impact, your specific actions, a measurable result and what changed afterwards.'],
          ],
          prereqs: ['Writing an effective postmortem'],
        },
      ],
    },
  ],
})
