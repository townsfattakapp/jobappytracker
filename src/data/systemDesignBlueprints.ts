import type {
  SystemDesignScaffold,
  SystemDesignReferenceBlueprint,
  SystemDesignAiReview,
  SystemDesignAiRubricCategory,
} from '../types'
import { chatWithAI, extractJsonObject, isAiAvailable } from '../lib/aiGatewayClient'
import { additionalReferenceBlueprints } from './systemDesignReferenceBlueprints'

export const systemDesignScaffolds: Record<string, SystemDesignScaffold> = {
  'sd-design-a-url-shortener': {
    requirements: `### 1. Functional Requirements
- Shorten a long URL into a unique 7-character code (e.g., https://sho.rt/a8K2qZ).
- Redirect visitors entering the short URL to the original destination URL.
- Support custom short aliases (e.g., https://sho.rt/summer-sale) if available.
- Support link expiration date (default: 1 year, optional permanent).

### 2. Non-Functional Requirements
- High Availability: 99.99% uptime for the redirection path (reads cannot fail).
- Ultra-Low Latency: Redirection response < 15ms at p99.
- Unpredictability: Generated keys should not be sequentially guessable.

### 3. Capacity & Scale Estimations
- Write Volume: 100 Million new URLs / month = ~40 writes/sec (Peak: 120 writes/sec).
- Read Volume: 100:1 read-to-write ratio = 4,000 redirects/sec (Peak: 12,000 reads/sec).
- Storage: 100M URLs * 250 bytes/record = 25 GB/month = 300 GB/year (1.5 TB over 5 years).
- Cache Memory (80/20 rule): Cache top 20% URLs: 20% of 4,000 * 86,400 reads * 250 bytes = ~17.2 GB RAM needed.`,

    architectureDiagram: `graph TD
  User[Client Browser / Mobile] --> DNS[Route53 / Cloudflare CDN]
  DNS --> LB[Application Load Balancer]
  LB --> APIGW[API Gateway & Rate Limiter]
  APIGW --> ShortenSvc[URL Shortener Service]
  APIGW --> RedirectSvc[Redirect Service]
  ShortenSvc --> KGS[Key Generation Service / Token Bucket]
  ShortenSvc --> PrimaryDB[(PostgreSQL Primary DB)]
  RedirectSvc --> Cache[(Redis Cache Cluster)]
  Cache -. Cache Miss .-> ReplicaDB[(PostgreSQL Read Replicas)]
  RedirectSvc --> Kafka[Kafka Analytics Topic]
  Kafka --> AnalyticsWorker[Analytics Stream Consumer]
  AnalyticsWorker --> ClickHouse[(ClickHouse Analytics Store)]`,

    dataModel: `### Database Selection
Relational Database (PostgreSQL with read replicas) or NoSQL (DynamoDB). PostgreSQL is preferred here because:
1. Unique constraints on short_key are strictly enforced.
2. Read-heavy key-value lookups are extremely fast with B-Tree indexes.
3. Total 5-year dataset is ~1.5 TB, easily manageable with read-replicas or horizontal hash sharding.

### Schema Definition: urls
- id: BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY
- short_key: VARCHAR(10) UNIQUE NOT NULL (Indexed via B-Tree)
- original_url: TEXT NOT NULL
- user_id: UUID NULL (Foreign key to users table)
- created_at: TIMESTAMP WITH TIME ZONE DEFAULT NOW()
- expires_at: TIMESTAMP WITH TIME ZONE NULL (Indexed for batch purge)
- click_count: BIGINT DEFAULT 0

### Indexes
- CREATE UNIQUE INDEX idx_urls_short_key ON urls(short_key);
- CREATE INDEX idx_urls_user_created ON urls(user_id, created_at DESC);
- CREATE INDEX idx_urls_expires ON urls(expires_at) WHERE expires_at IS NOT NULL;`,

    apiDesign: `### 1. Create Short Link
POST /api/v1/urls
Headers:
  Authorization: Bearer <jwt_token> (optional)
  Content-Type: application/json
Request Body:
{
  "originalUrl": "https://example.com/products/deals/2026/special-offer?ref=newsletter",
  "customAlias": "spring-deal-26", // optional
  "expiresInDays": 30 // optional
}
Response 201 Created:
{
  "shortUrl": "https://sho.rt/spring-deal-26",
  "shortKey": "spring-deal-26",
  "originalUrl": "https://example.com/products/deals/2026/special-offer?ref=newsletter",
  "expiresAt": "2026-10-25T12:00:00Z"
}
Errors:
  400 Bad Request: Invalid URL format
  409 Conflict: Custom alias already taken
  429 Too Many Requests: Rate limit exceeded (100 req/min per IP)

### 2. Redirect to Original URL
GET /{shortKey}
Response 302 Found:
Headers:
  Location: https://example.com/products/deals/2026/special-offer?ref=newsletter
  Cache-Control: private, max-age=300
Errors:
  404 Not Found: URL expired or does not exist`,

    bottlenecks: `### 1. 301 vs 302 Redirect Trade-off
- 301 Permanent Redirect: Browser caches redirect locally. Fastest for subsequent visits, BUT our servers never see repeated clicks, destroying analytics accuracy.
- 302 Temporary Redirect: Browser checks our server on every click. Enables real-time click tracking, geolocation, and fraud detection. (We choose 302).

### 2. Hash Collision Resolution vs Key Generation Service (KGS)
- Traditional MD5/SHA256 Base62 hashing can collide. Checking the DB on every collision slows write latency.
- Solution: Key Generation Service (KGS) pre-computes unique 7-character Base62 keys in advance and stores loaded batches in Redis. The write path simply pops a key (O(1), zero collisions).

### 3. Caching Strategy & Thundering Herd
- Cache-Aside pattern: Redirect service checks Redis first. On miss, queries PostgreSQL replica and populates Redis with 24h TTL.
- Cache Eviction: LRU (Least Recently Used).
- Thundering Herd protection: Mutex / singleflight lock on cache misses for popular viral links so only one DB query runs.

### 4. Database Sharding
- Shard key: Hash(short_key) % num_shards.
- Evenly distributes reads and writes across database instances without hotspots.`
  },

  'sd-design-a-chat-application': {
    requirements: `### 1. Functional Requirements
- 1-on-1 direct messaging and group messaging (up to 500 members).
- Real-time message delivery with delivery receipts (sent, delivered, read).
- Offline messaging: store messages and deliver when recipient reconnects.
- Conversation history sync across multiple devices.

### 2. Non-Functional Requirements
- Low Latency: Sub-100ms real-time delivery for online users.
- High Concurrency: Support 10 Million Daily Active Users, 1 Million concurrent WebSocket connections.
- Message Ordering: Messages within a chat must appear in exact monotonic sequence.
- Reliability: Zero message loss; at-least-once delivery with client deduplication.

### 3. Scale Estimations
- 10M DAU * 50 messages/day = 500 Million messages / day.
- Ingestion QPS: ~6,000 msgs/sec average (Peak: ~25,000 msgs/sec).
- Storage: 500M * 200 bytes = 100 GB/day = 36.5 TB/year.`,

    architectureDiagram: `graph TD
  Client[Web / Mobile Clients] --> LB[Network Load Balancer / WAF]
  LB --> WSServer[WebSocket Gateway Fleet]
  LB --> RESTServer[REST API: Auth, History, Media]
  WSServer --> SessionStore[(Redis Session & Presence Registry)]
  WSServer --> PubSub[Kafka / Redis PubSub Message Bus]
  RESTServer --> DocDB[(Cassandra / ScyllaDB Message Store)]
  RESTServer --> MetaDB[(PostgreSQL Users & Groups)]
  RESTServer --> S3[AWS S3 Media Bucket]
  PubSub --> PushSvc[Push Notification Service: APNs / FCM]`,

    dataModel: `### Database Strategy
- PostgreSQL: User profiles, group metadata, membership tables (ACID required).
- Cassandra / ScyllaDB: Message history (Append-heavy, wide-column, partition by conversation_id).

### Schema: messages (Cassandra)
- conversation_id: UUID (Partition Key)
- message_id: TIMEUUID (Clustering Key, Ordered DESC)
- sender_id: UUID
- content: TEXT
- media_url: TEXT NULL
- status: INT (1=Sent, 2=Delivered, 3=Read)
- created_at: TIMESTAMP`,

    apiDesign: `### 1. WebSocket Protocol
- CLIENT_SEND: { "tempId": "uuid", "conversationId": "cid", "text": "hello" }
- SERVER_ACK: { "tempId": "uuid", "messageId": "timeuuid", "timestamp": 1720000000 }
- MESSAGE_DELIVERY: { "messageId": "timeuuid", "senderId": "uid", "content": "hello" }

### 2. REST Endpoints
- GET /api/v1/conversations/{id}/messages?cursor={last_message_id}&limit=50
- POST /api/v1/conversations/{id}/read-receipt { "lastReadMessageId": "timeuuid" }`,

    bottlenecks: `### 1. WebSocket Fleet State & Routing
- Problem: Senders and receivers connect to different WebSocket nodes.
- Solution: Maintain Redis Presence registry mapping user_id -> server_ip. Publish message to recipient's server via Redis Pub/Sub or Kafka topic.

### 2. Group Chat Fanout (The Celebrity Problem)
- For small groups (<= 50): Direct fanout to all active WebSocket connections.
- For large groups (500+): Avoid N writes. Write once to conversation partition in Cassandra; active members pull via message cursor or lightweight pub/sub topic.`
  },

  'sd-design-a-rate-limiter': {
    requirements: `### 1. Functional Requirements
- Limit client requests based on API Key or IP address (e.g. 100 req/minute).
- Support burst allowance for short spikes.
- Return HTTP 429 Too Many Requests with Retry-After header upon exhaustion.
- Allow configurable tiers (e.g., Free: 60 rpm, Pro: 1,000 rpm).

### 2. Non-Functional Requirements
- Ultra-Low Latency: Rate limiter overhead < 2ms per request.
- High Availability: If the rate limiter crashes, fail open (allow traffic) to protect business availability.
- Distributed Accuracy: Must coordinate limits across multiple API Gateway instances.`,

    architectureDiagram: `graph TD
  Client[Client Traffic] --> LB[Load Balancer]
  LB --> Gateway[Kong / Envoy API Gateway]
  Gateway --> RLWorker[Rate Limiter Middleware Plugin]
  RLWorker --> RedisCluster[(Redis Cluster / Memcached)]
  Gateway --> AppService[Application Backend Microservices]
  RLWorker -. Fallback Fail-Open .-> AppService`,

    dataModel: `### Redis Data Structure
- Algorithm: Sliding Window Counter with Redis sorted set (ZSET) or Lua script with atomic hash:
Key: ratelimit:{client_id}:{window_epoch_minute}
TTL: 120 seconds
Hash Fields:
  - count: INTEGER
  - last_reset: TIMESTAMP`,

    apiDesign: `### Rejection Contract
HTTP/1.1 429 Too Many Requests
Headers:
  X-RateLimit-Limit: 100
  X-RateLimit-Remaining: 0
  X-RateLimit-Reset: 1727280060
  Retry-After: 42
Body:
{
  "error": "rate_limit_exceeded",
  "message": "Quota of 100 requests per minute exceeded. Retry in 42 seconds."
}`,

    bottlenecks: `### 1. Race Conditions in Distributed Counters
- Problem: Read-Modify-Write creates race conditions under high concurrency.
- Solution: Execute atomic Redis Lua script or Token Bucket with INCR and EXPIRE in a single pipeline.

### 2. Redis Latency & Failure Policy
- In-memory Redis cluster with local memory cache (L1 Guava cache, L2 Redis).
- Fail-open policy: If Redis is unreachable, log warning and let request pass through rather than blocking genuine customers.`
  }
}

export const systemDesignReferenceBlueprints: Record<string, SystemDesignReferenceBlueprint> = {
  'sd-design-a-url-shortener': {
    title: 'Staff-Level Reference Blueprint: Distributed URL Shortener',
    scaleAssumptions: [
      '100M URLs created/month (~40 writes/sec avg, 150 writes/sec peak)',
      '10B redirects/month (~4,000 reads/sec avg, 15,000 reads/sec peak)',
      '100:1 Read-to-Write ratio',
      'Target p99 redirect latency < 15ms',
      '5-year storage footprint: ~1.5 Terabytes'
    ],
    architectureDiagram: `graph TD
  User[Clients] --> CDN[Cloudflare Edge Anycast CDN]
  CDN --> ALB[AWS Application Load Balancer]
  ALB --> APIGateway[Kong API Gateway & Token Bucket Rate Limiter]
  APIGateway --> ShortenerSvc[URL Shortener Microservice]
  APIGateway --> RedirectSvc[Redirect Microservice]
  ShortenerSvc --> KGS[Key Generation Service / Zookeeper]
  ShortenerSvc --> PrimaryDB[(PostgreSQL Primary Multi-AZ)]
  RedirectSvc --> Redis[(Redis Sharded Cluster - LRU Cache)]
  Redis -. Miss .-> ReplicaDB[(PostgreSQL Read Replicas)]
  RedirectSvc --> KafkaTopic[Kafka Topic: url-redirect-events]
  KafkaTopic --> SparkWorker[ClickStream Analytics Worker]
  SparkWorker --> ClickHouse[(ClickHouse Analytics DB)]`,
    dataModel: `TABLE urls:
  id BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  short_key VARCHAR(10) NOT NULL,
  original_url TEXT NOT NULL,
  user_id UUID NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NULL,
  click_count BIGINT NOT NULL DEFAULT 0

INDEXES:
  CREATE UNIQUE INDEX uq_urls_short_key ON urls(short_key);
  CREATE INDEX idx_urls_user_created ON urls(user_id, created_at DESC);
  CREATE INDEX idx_urls_expires ON urls(expires_at) WHERE expires_at IS NOT NULL;`,
    apiDesign: `POST /api/v1/urls
Request: { "originalUrl": "https://example.com/item", "customAlias": "sale", "expiresInDays": 30 }
Response 201 Created: { "shortUrl": "https://sho.rt/sale", "shortKey": "sale", "expiresAt": "2026-10-25T12:00:00Z" }

GET /{shortKey}
Response 302 Found
Headers:
  Location: https://example.com/item
  Cache-Control: private, max-age=300`,
    bottlenecksAndTradeoffs: `1. 302 vs 301 Redirect: 302 chosen to maintain accurate click metrics and geo-analytics.
2. Key Generation Service: Eliminates collision retries by allocating non-overlapping token ranges to shortener nodes.
3. 80/20 Caching: 20% of short links generate 80% of read traffic. A 32GB Redis Cluster comfortably caches active URLs.
4. Database Partitioning: Consistent hashing on short_key partitions data across independent database shards.`,
    deepDiveNotes: [
      'Pre-generating 7-character Base62 keys yields 62^7 = 3.5 Trillion unique identifiers.',
      'Using singleflight cache mutex prevents DB thundering herd during cache cold-starts for viral links.',
      'Asynchronous Kafka event logging ensures redirect latency is completely decoupled from analytical writes.'
    ]
  },
  // Every other exercise: see systemDesignReferenceBlueprints.ts
  ...additionalReferenceBlueprints,
}

/**
 * Returns a scaffold template tailored for the given exercise.
 * If a custom scaffold exists, it returns it; otherwise, creates a robust default framework.
 */
export function getExerciseScaffold(exerciseId: string, title: string, type: 'HLD' | 'LLD'): SystemDesignScaffold {
  if (systemDesignScaffolds[exerciseId]) {
    return systemDesignScaffolds[exerciseId]
  }

  if (type === 'LLD') {
    return {
      requirements: `### 1. Core Use Cases & Actors
- Actor 1: User / Operator
- Primary Flow: Execute main system workflow with valid inputs.
- Secondary Flow: Handle cancellations, updates, and refunds.

### 2. Invariants & Business Rules
- Rule 1: No two entities can hold the same reserved state simultaneously.
- Rule 2: Operations must maintain thread safety under concurrent requests.
- Rule 3: Error handling must throw explicit domain exceptions.`,

      architectureDiagram: `classDiagram
  class Client
  class Controller {
    +executeAction()
  }
  class Service {
    -repository: Repository
    -strategy: PricingStrategy
    +process()
  }
  class Repository {
    <<interface>>
    +save()
    +findById()
  }
  class DomainModel {
    -id: UUID
    -status: StatusEnum
    +transitionState()
  }
  Client --> Controller
  Controller --> Service
  Service --> Repository
  Service --> DomainModel`,

      dataModel: `### Classes, Responsibilities & State
1. DomainModel: Holds business entity state and enforces state invariants.
2. Service: Coordinates use cases, delegates logic, orchestrates transactions.
3. Strategy Pattern: Decouples dynamic algorithms (pricing, matching, routing).
4. Repository: Encapsulates storage and persistence operations.`,

      apiDesign: `### Public Interface Contracts
interface IService {
  Result process(RequestDTO request);
  Status queryState(UUID entityId);
}`,

      bottlenecks: `### Design Trade-offs & Test Strategy
- Concurrency Strategy: Use ReentrantLock or ConcurrentHashMap for thread-safe state access.
- Test Coverage:
  1. Happy path: Valid complete execution.
  2. Edge case: Zero, negative, or invalid boundary inputs.
  3. Race condition: Two concurrent requests attempting to mutate the same resource.`,

      code: `// Core Domain Skeleton
public class Manager {
    private final Map<String, Resource> store = new ConcurrentHashMap<>();

    public synchronized BookingResult book(String userId, String resourceId) {
        Resource res = store.get(resourceId);
        if (res == null || !res.isAvailable()) {
            throw new IllegalStateException("Resource unavailable");
        }
        res.setReserved(true);
        return new BookingResult(true, UUID.randomUUID().toString());
    }
}`
    }
  }

  // Default HLD scaffold
  return {
    requirements: `### 1. Functional Requirements
- Core Feature 1: Main read and write workflows for ${title}.
- Core Feature 2: Search, notifications, or status tracking.
- Core Feature 3: Administrative or analytical reporting.

### 2. Non-Functional Requirements
- High Availability: 99.99% SLA (multi-region active-passive or active-active).
- Low Latency: Sub-100ms API response time at p95.
- Consistency: Eventual consistency for reads, strong consistency for critical financial/identity writes.

### 3. Capacity Estimations
- Daily Active Users (DAU): 10 Million users.
- Average QPS: ~2,000 requests/sec (Peak: ~6,000 requests/sec).
- Storage Growth: ~50 GB / day = ~18 TB / year.`,

    architectureDiagram: `graph TD
  Client[Web & Mobile Clients] --> CDN[CDN / Edge Network]
  CDN --> LB[Application Load Balancer]
  LB --> APIGW[API Gateway / Auth / Rate Limiter]
  APIGW --> CoreService[Core Application Service]
  CoreService --> Cache[(Redis Cache Cluster)]
  CoreService --> PrimaryDB[(Primary Database)]
  CoreService --> MessageQueue[Kafka / SQS Event Queue]
  MessageQueue --> AsyncWorker[Background Worker Fleet]
  AsyncWorker --> Storage[(Object Storage / Analytics)]`,

    dataModel: `### Database Strategy
- Relational (PostgreSQL) vs NoSQL (MongoDB / Cassandra / DynamoDB).
- Schema Entities:
  1. Core Entity Table (id, status, metadata, timestamps)
  2. Association Table (foreign keys, relations)
  3. Audit / History Table (immutable event log)`,

    apiDesign: `### API Specifications
1. POST /api/v1/resource
   Request: { "name": "example", "payload": {} }
   Response 201 Created: { "id": "uuid", "status": "ACTIVE" }

2. GET /api/v1/resource/{id}
   Response 200 OK: { "id": "uuid", "details": {} }
   Errors: 404 Not Found, 429 Rate Limited`,

    bottlenecks: `### Scalability & Fault Tolerance
1. Single Points of Failure (SPOF): Add redundant multi-AZ load balancers and database replicas.
2. Caching Strategy: Cache-aside with Redis using LRU eviction.
3. Database Sharding: Partition by customer_id or hash(id) once table exceeds 100M rows.
4. Rate Limiting: Token bucket algorithm at the API Gateway to prevent DDoS.`
  }
}

/** The diagram a fresh canvas starts with, before the learner writes anything. */
export function defaultDiagramFor(type: 'HLD' | 'LLD'): string {
  return type === 'HLD'
    ? 'graph TD;\n  Client-->LB[Load Balancer];\n  LB-->APIGW[API Gateway];\n  APIGW-->ServiceA[Core Service];\n  ServiceA-->DB[(Database)];'
    : 'classDiagram\n  Client --> Controller\n  Controller --> Service\n  Service --> Repository'
}

export const DESIGN_SECTIONS = ['requirements', 'architectureDiagram', 'dataModel', 'apiDesign', 'bottlenecks', 'code'] as const
export type DesignSection = (typeof DESIGN_SECTIONS)[number]
type DesignDraft = Record<Exclude<DesignSection, 'code'>, string> & { code?: string }

const SECTION_LABELS: Record<DesignSection, string> = {
  requirements: 'Requirements & Scope',
  architectureDiagram: 'Architecture Diagram (Mermaid)',
  dataModel: 'Data Model & Schema',
  apiDesign: 'API Design & Contracts',
  bottlenecks: 'Bottlenecks & Trade-offs',
  code: 'Implementation Code',
}

const normalizeLine = (line: string) => line.trim().replace(/;$/, '').replace(/\s+/g, ' ').toLowerCase()

/**
 * Splits a draft into what the learner wrote and what came from the starter
 * scaffold or the default diagram. Template lines earn no credit, so loading
 * the scaffold and pressing review scores nothing.
 */
export function authoredDesign(params: { exerciseId: string; exerciseTitle: string; exerciseType: 'HLD' | 'LLD' } & DesignDraft) {
  const scaffold = getExerciseScaffold(params.exerciseId, params.exerciseTitle, params.exerciseType)
  const templateLines = new Set(
    [...Object.values(scaffold), defaultDiagramFor(params.exerciseType)]
      .filter((t): t is string => typeof t === 'string')
      .flatMap((t) => t.split('\n').map(normalizeLine))
      .filter(Boolean)
  )
  // Lines pasted from the reference answer ("Copy Blueprint to Canvas") are not the learner's work either.
  const reference = systemDesignReferenceBlueprints[params.exerciseId]
  const referenceLines = new Set(
    (reference
      ? [
          reference.architectureDiagram,
          reference.dataModel,
          reference.apiDesign,
          reference.bottlenecksAndTradeoffs,
          reference.code ?? '',
          ...reference.scaleAssumptions,
          ...reference.deepDiveNotes,
        ]
      : []
    )
      .flatMap((t) => t.split('\n').map(normalizeLine))
      .filter((l) => l && !templateLines.has(l))
  )
  const tagFor = (line: string) => {
    const n = normalizeLine(line)
    if (!n) return ''
    if (templateLines.has(n)) return '[template] '
    if (referenceLines.has(n)) return '[reference] '
    return ''
  }
  const own = {} as Record<DesignSection, string>
  const marked = {} as Record<DesignSection, string>
  let copiedLines = 0
  for (const key of DESIGN_SECTIONS) {
    const text = (params[key] ?? '').replace(/\r/g, '')
    const lines = text.split('\n')
    const mine = lines.filter((l) => normalizeLine(l) && !tagFor(l))
    copiedLines += lines.filter((l) => tagFor(l) === '[reference] ').length
    own[key] = mine.join('\n').trim()
    marked[key] = !text.trim()
      ? '(Empty)'
      : !own[key]
        ? '(Only the starter template or the reference answer: the candidate wrote nothing of their own here)'
        : lines.map((l) => `${tagFor(l)}${l}`).join('\n')
  }
  const wroteAnything = DESIGN_SECTIONS.some((k) => own[k].length > 0)
  return { own, marked, wroteAnything, copiedLines }
}

const CATEGORY_SECTIONS: Record<string, DesignSection> = {
  scope: 'requirements',
  architecture: 'architectureDiagram',
  data_model: 'dataModel',
  api_design: 'apiDesign',
  resiliency: 'bottlenecks',
}
const CATEGORY_NAMES: Record<string, string> = {
  scope: 'Requirements & Scope',
  architecture: 'Architecture & Flow',
  data_model: 'Data Model & Schema',
  api_design: 'API & Interface Contracts',
  resiliency: 'Scale, Resiliency & Bottlenecks',
}

function levelFor(score: number): SystemDesignAiReview['levelRating'] {
  if (score >= 92) return 'L6 - Principal / Staff'
  if (score >= 80) return 'L5 - Strong Senior'
  if (score >= 65) return 'L4 - Solid Mid-Level'
  return 'L4 - Needs Preparation'
}

function verdictFor(score: number): SystemDesignAiReview['verdict'] {
  if (score >= 80) return 'Pass'
  if (score >= 65) return 'Borderline'
  return 'Needs Revision'
}

const stringList = (value: unknown, max = 5): string[] =>
  Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string' && v.trim().length > 0).map((v) => v.trim()).slice(0, max) : []

/**
 * Reviews a design. With AI, a strict reviewer scores only what the learner
 * wrote (template lines are marked and earn nothing; an untouched section
 * scores 0). Without AI, or if the reviewer fails, the result is a keyword
 * coverage checklist, labelled as such, which can never pass.
 */
export async function evaluateSystemDesign(params: {
  exerciseId: string
  exerciseTitle: string
  exerciseType: 'HLD' | 'LLD'
} & DesignDraft): Promise<SystemDesignAiReview> {
  const { exerciseId, exerciseTitle, exerciseType } = params
  const authored = authoredDesign(params)

  if (!authored.wroteAnything) {
    return {
      overallScore: 0,
      levelRating: 'L4 - Needs Preparation',
      verdict: 'Needs Revision',
      executiveSummary: 'Nothing to review yet: every section is empty or still holds the starter template. Write your own requirements, numbers, components, schema and trade-offs; only what you write is scored.',
      categories: Object.keys(CATEGORY_SECTIONS).map((id) => ({ id, name: CATEGORY_NAMES[id], score: 0, maxScore: 20, feedback: 'Nothing written yet.' })),
      strengths: [],
      criticalGaps: ['No design of your own in any section yet.'],
      recommendations: ['Start with scope: list 3–4 functional requirements and the numbers (users, requests per second, storage) that shape the design.'],
      reviewedAt: new Date().toISOString(),
      source: 'checklist',
    }
  }

  if (await isAiAvailable()) {
    try {
      return await reviewWithAi(exerciseId, exerciseTitle, exerciseType, authored)
    } catch {
      return evaluateLocally(exerciseTitle, exerciseType, authored.own, 'The AI reviewer did not answer, so this is only the keyword checklist. Run the review again for real feedback.')
    }
  }
  return evaluateLocally(exerciseTitle, exerciseType, authored.own, 'AI review is not available right now, so this is only the keyword checklist.')
}

async function reviewWithAi(
  exerciseId: string,
  exerciseTitle: string,
  exerciseType: 'HLD' | 'LLD',
  authored: ReturnType<typeof authoredDesign>
): Promise<SystemDesignAiReview> {
  const reference = systemDesignReferenceBlueprints[exerciseId]
  const sections = DESIGN_SECTIONS.filter((k) => k !== 'code' || exerciseType === 'LLD')
  const system = [
    `You are a strict system design interviewer at a top product company, grading a written ${exerciseType === 'HLD' ? 'high-level' : 'low-level (object-oriented)'} design for "${exerciseTitle}".`,
    'Grade only what the candidate wrote. Lines starting with [template] came from a starter template we gave them, and lines starting with [reference] were copied from the model answer: neither earns credit, and a section that holds only such lines or is empty scores 0.',
    'Score each area 0-20. 16+ means a senior engineer would be satisfied with that area as written; 10 means present but shallow or with a real flaw; under 6 means missing or wrong. Check the numbers: wrong capacity maths, components with no reason to exist, a schema that cannot serve the main queries, or an API that does not match the requirements all lose points.',
    'Feedback must be specific to this submission: quote or name the exact part, say what is wrong or missing and what a strong answer would add. Do not praise anything that is not there. No generic advice.',
    'Return ONLY JSON: {"categories":[{"id":"scope"|"architecture"|"data_model"|"api_design"|"resiliency","score":0-20,"feedback":"..."}],"executiveSummary":"2-3 sentences","strengths":["..."],"criticalGaps":["..."],"recommendations":["..."]}',
  ].join('\n')
  const user = [
    `Problem: ${exerciseTitle} (${exerciseType})`,
    ...sections.map((k) => `--- ${SECTION_LABELS[k]} ---\n${authored.marked[k]}`),
    reference
      ? `--- Reference points (a guide for you only; a different sound design scores just as well) ---\n${[
          ...reference.scaleAssumptions,
          ...reference.deepDiveNotes,
          reference.bottlenecksAndTradeoffs,
        ]
          .join('\n')
          .slice(0, 8000)}`
      : '',
  ]
    .filter(Boolean)
    .join('\n\n')

  const raw = await chatWithAI({
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: user },
    ],
    temperature: 0.2,
    json: true,
    maxTokens: 3000,
  })
  const parsed = extractJsonObject<{ categories?: { id?: string; score?: unknown; feedback?: unknown }[]; executiveSummary?: unknown; strengths?: unknown; criticalGaps?: unknown; recommendations?: unknown }>(raw)

  const categories: SystemDesignAiRubricCategory[] = []
  for (const id of Object.keys(CATEGORY_SECTIONS)) {
    const c = parsed.categories?.find((x) => x?.id === id)
    const score = typeof c?.score === 'number' ? c.score : Number(c?.score)
    if (!c || !Number.isFinite(score)) throw new Error('incomplete review')
    const wrote = authored.own[CATEGORY_SECTIONS[id]].length > 0 || (id === 'architecture' && exerciseType === 'LLD' && authored.own.code.length > 0)
    categories.push({
      id,
      name: CATEGORY_NAMES[id],
      score: wrote ? Math.max(0, Math.min(20, Math.round(score))) : 0,
      maxScore: 20,
      feedback: wrote ? (typeof c.feedback === 'string' && c.feedback.trim() ? c.feedback.trim() : 'No specific feedback returned.') : 'Nothing of your own here yet: this section is empty or only holds the starter template.',
    })
  }
  const overallScore = categories.reduce((sum, c) => sum + c.score, 0)
  return {
    overallScore,
    levelRating: levelFor(overallScore),
    verdict: verdictFor(overallScore),
    executiveSummary: typeof parsed.executiveSummary === 'string' && parsed.executiveSummary.trim() ? parsed.executiveSummary.trim() : `Scored ${overallScore}/100 across the five areas below.`,
    categories,
    strengths: stringList(parsed.strengths),
    criticalGaps: stringList(parsed.criticalGaps),
    recommendations: stringList(parsed.recommendations),
    reviewedAt: new Date().toISOString(),
    source: 'ai',
  }
}

/**
 * Keyword coverage checklist used when no AI reviewer is available. It only
 * says which usual topics the learner's own text mentions; it cannot tell a
 * good design from a bad one, so it never passes and never marks Solved.
 */
function evaluateLocally(
  exerciseTitle: string,
  exerciseType: 'HLD' | 'LLD',
  own: Record<DesignSection, string>,
  note: string
): SystemDesignAiReview {
  const { requirements, architectureDiagram, dataModel, apiDesign, bottlenecks, code } = own
  const pts = (cond: boolean, n: number) => (cond ? n : 0)

  const hasFunctional = /functional|user can|users can|should be able|feature/i.test(requirements)
  const hasNonFunctional = /non-functional|latency|availability|consistency|uptime|sla|durab/i.test(requirements)
  const hasNumbers = /\d+\s*(k|m|b)?\s*(qps|rps|users|dau|mau|req|requests|writes|reads|mb|gb|tb|pb|ms|seconds|\/s|per\s*(sec|day|month))/i.test(requirements)
  const scopeScore = requirements ? Math.min(20, pts(requirements.length > 80, 5) + pts(hasFunctional, 5) + pts(hasNonFunctional, 5) + pts(hasNumbers, 5)) : 0

  const diagram = `${architectureDiagram}\n${exerciseType === 'LLD' ? code : ''}`
  const hasEdges = /-->|--|->|<\|--|\*--|o--/.test(architectureDiagram)
  const hasLB = /\blb\b|load\s*balancer|gateway|cdn|nginx|controller/i.test(diagram)
  const hasCache = /cache|redis|memcached/i.test(diagram)
  const hasDB = /\bdb\b|database|postgres|sql|mongo|dynamo|cassandra|repository/i.test(diagram)
  const hasQueue = /queue|kafka|pubsub|sqs|worker|stream|observer|event/i.test(diagram)
  const archScore = architectureDiagram || (exerciseType === 'LLD' && code) ? Math.min(20, pts(hasEdges, 4) + pts(hasLB, 4) + pts(hasCache, 4) + pts(hasDB, 4) + pts(hasQueue, 4)) : 0

  const hasTables = /table|class|entity|schema|collection/i.test(dataModel)
  const hasKeys = /primary\s*key|foreign\s*key|\bpk\b|\bfk\b|index|unique/i.test(dataModel)
  const hasTypes = /varchar|bigint|uuid|text|timestamp|\bint\b|boolean/i.test(dataModel)
  const hasDbJustification = /sql|nosql|postgres|dynamo|cassandra|acid|relational/i.test(dataModel)
  const dataScore = dataModel ? Math.min(20, pts(hasTables, 5) + pts(hasKeys, 5) + pts(hasTypes, 5) + pts(hasDbJustification, 5)) : 0

  const hasEndpoints = /(get|post|put|delete|patch)\s+\/[a-z0-9_/{}:-]+|\w+\([^)]*\)\s*[:;{]|interface\s+\w+/i.test(apiDesign)
  const hasPayloads = /\{|\}|json|request|response|headers/i.test(apiDesign)
  const hasStatusCodes = /\b(200|201|204|301|302|400|401|403|404|409|429|500|503)\b|throws?\s+\w+/i.test(apiDesign)
  const apiScore = apiDesign ? Math.min(20, pts(apiDesign.length > 60, 5) + pts(hasEndpoints, 5) + pts(hasPayloads, 5) + pts(hasStatusCodes, 5)) : 0

  const hasSpof = /spof|single\s*point|redundan|multi-az|replica|failover/i.test(bottlenecks)
  const hasEviction = /lru|ttl|eviction|cache-aside|write-through|invalidat/i.test(bottlenecks)
  const hasSharding = /shard|partition|consistent\s*hashing|fan-?out/i.test(bottlenecks)
  const hasTradeoff = /trade-?off|versus|\bvs\b|instead of|eventual|strong consistency|cap\b/i.test(bottlenecks)
  const resScore = bottlenecks ? Math.min(20, pts(hasSpof, 5) + pts(hasEviction, 5) + pts(hasSharding, 5) + pts(hasTradeoff, 5)) : 0

  const overallScore = scopeScore + archScore + dataScore + apiScore + resScore
  const covered: string[] = []
  const missing: string[] = []
  ;(hasNumbers ? covered : missing).push('capacity numbers (users, requests per second, storage)')
  ;(hasNonFunctional ? covered : missing).push('non-functional goals (latency, availability, consistency)')
  ;(hasCache ? covered : missing).push('a caching layer')
  ;(hasKeys ? covered : missing).push('keys and indexes in the data model')
  ;(hasStatusCodes ? covered : missing).push('error cases in the API')
  ;(hasSpof || hasSharding ? covered : missing).push('failure handling or sharding')
  ;(hasTradeoff ? covered : missing).push('trade-offs you chose between')

  const feedback = (wrote: boolean, ok: boolean, yes: string, no: string) => (!wrote ? 'Nothing of your own here yet.' : ok ? yes : no)
  const categories: SystemDesignAiRubricCategory[] = [
    { id: 'scope', name: CATEGORY_NAMES.scope, score: scopeScore, maxScore: 20, feedback: feedback(!!requirements, hasNumbers && hasNonFunctional, 'Mentions both goals and numbers.', 'Add numbers (users, requests per second, storage) and the latency/availability goals they drive.') },
    { id: 'architecture', name: CATEGORY_NAMES.architecture, score: archScore, maxScore: 20, feedback: feedback(!!architectureDiagram || !!code, hasEdges && hasDB, 'Has components connected by data flow.', 'Draw the request path end to end: entry point, services, storage, and anything asynchronous.') },
    { id: 'data_model', name: CATEGORY_NAMES.data_model, score: dataScore, maxScore: 20, feedback: feedback(!!dataModel, hasKeys && hasTypes, 'Mentions entities with keys and types.', 'List each table or entity with its key, the columns that matter, and the index behind each main query.') },
    { id: 'api_design', name: CATEGORY_NAMES.api_design, score: apiScore, maxScore: 20, feedback: feedback(!!apiDesign, hasEndpoints && hasStatusCodes, 'Mentions endpoints or methods and their error cases.', 'Give each endpoint or method its inputs, outputs and failure cases.') },
    { id: 'resiliency', name: CATEGORY_NAMES.resiliency, score: resScore, maxScore: 20, feedback: feedback(!!bottlenecks, hasTradeoff && (hasSpof || hasSharding), 'Mentions failure handling and trade-offs.', 'Say what breaks first at 10x traffic, what happens when a node dies, and which trade-off you accepted.') },
  ]

  return {
    overallScore,
    levelRating: 'L4 - Needs Preparation',
    verdict: overallScore >= 65 ? 'Borderline' : 'Needs Revision',
    executiveSummary: `${note} It only checks which usual topics your own text for ${exerciseTitle} mentions, not whether the design is right, so it cannot pass or mark the problem solved.`,
    categories,
    strengths: covered.map((c) => `You mention ${c}.`),
    criticalGaps: missing.map((m) => `Not mentioned: ${m}.`),
    recommendations: ['Compare your design with the reference blueprint where one exists, or discuss it with the AI tutor.'],
    reviewedAt: new Date().toISOString(),
    source: 'checklist',
    note,
  }
}
