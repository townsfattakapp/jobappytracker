import type { SystemDesignReferenceBlueprint } from '../types'

/**
 * Reference blueprints for the system design exercises, keyed by exercise id.
 * Spread into systemDesignReferenceBlueprints (systemDesignBlueprints.ts), which
 * also holds the URL shortener entry.
 *
 * HLD entries answer the brief and numbers in systemDesignGuides.ts with the
 * arithmetic shown. LLD entries list requirements and invariants as scale
 * assumptions and carry a compact, compiling Java 17 implementation (one file,
 * no libraries, with a demo in Main.main) in code.
 */
export const additionalReferenceBlueprints: Record<string, SystemDesignReferenceBlueprint> = {
  'sd-design-a-chat-application': {
    title: 'Reference Blueprint: Chat with Groups, Receipts and Reconnect',
    scaleAssumptions: [
      'Given: 100,000 concurrent WebSocket connections at peak; groups capped at 100 members. With roughly 10% of daily users online at peak, that is about 1M DAU.',
      'Messages: 1M DAU x 40 sent/day = 40M/day = 40,000,000 / 86,400 = ~463 msg/s average; evening peak 5x = ~2,300/s; design for a 10x New Year midnight burst = ~4,600 msg/s.',
      'Fan-out: 70% of messages are 1:1 (1 recipient), 30% go to groups averaging 20 recipients, so 0.7 + 0.3 x 20 = 6.7 deliveries per message: ~3,100 deliveries/s average, ~31,000/s in the burst.',
      'Storage: 40M x ~300 bytes (body, ids, timestamps, index overhead) = 12 GB/day = ~4.4 TB/year raw, ~13 TB/year with 3 replicas.',
      'Connections: ~30 KB of buffers and session state each, so 100,000 x 30 KB = ~3 GB. Run 4 gateways at ~25k connections each; losing one moves 25k clients onto 3 nodes (~33k each), within capacity.',
      'Heartbeats every 30 s: 100,000 / 30 = ~3,300 pings/s, absorbed by the gateways and never sent to the database.',
      'Bandwidth: 31,000 deliveries/s x ~0.5 KB per frame = ~15.5 MB/s (~125 Mbps) at the burst. Connection count and fan-out are the constraints; bytes are not.',
      'Latency: send-to-ack p99 < 200 ms (includes the durable write); delivery to an online recipient p99 < 500 ms.',
    ],
    architectureDiagram: `flowchart LR
  Client["Mobile and web clients"] --> LB["L4 load balancer, TLS"]
  LB --> GW["WebSocket gateways x4"]
  LB --> API["REST API: history, sync, groups"]
  GW --> Chat["Chat service: validate, sequence, persist"]
  API --> Chat
  Chat --> PG[("Postgres, sharded by conversation_id")]
  Chat --> Outbox["Outbox relay"]
  Outbox --> Kafka["Kafka topic messages, keyed by conversation_id"]
  Kafka --> Fanout["Fan-out workers"]
  Fanout --> Redis[("Redis: sessions, presence, per-user dirty sets")]
  GW --> Redis
  Fanout -->|"online: push frame to the recipient's gateway"| GW
  Fanout -->|"offline: one collapsed notification"| Push["Push service: FCM and APNs"]
  API --> PG
  API --> Redis`,
    dataModel: `STORE CHOICE
Postgres, sharded by hash(conversation_id) into 16 logical shards on 4 nodes to start. Everything keyed by
conversation_id (conversation row, members, messages) lives on the same shard, so "allocate the next
sequence number + insert the message + dedupe the client retry" is one local ACID transaction. 4.4 TB/year
fits 8 shards comfortably; messages are range-partitioned by month inside each shard so old months can be
detached to cheaper storage. At 10x volume (44 TB/year) move message bodies to a wide-column store keyed
(conversation_id, month) and clustered by seq, keeping sequence allocation with a single owner per conversation.

TABLE conversations                      -- shard key: conversation_id
  conversation_id  BIGINT PRIMARY KEY      -- time-sortable 64-bit id
  type             TEXT NOT NULL           -- DIRECT | GROUP
  direct_key       TEXT UNIQUE NULL        -- "minUserId:maxUserId" so a 1:1 chat is created only once
  title            TEXT NULL
  last_seq         BIGINT NOT NULL DEFAULT 0
  member_count     INT NOT NULL CHECK (member_count <= 100)
  last_message_at  TIMESTAMPTZ

TABLE conversation_members               -- shard key: conversation_id
  conversation_id     BIGINT
  user_id             BIGINT
  joined_at_seq       BIGINT NOT NULL      -- members do not see history from before they joined
  delivered_upto_seq  BIGINT NOT NULL DEFAULT 0
  read_upto_seq       BIGINT NOT NULL DEFAULT 0
  PRIMARY KEY (conversation_id, user_id)

TABLE user_conversations                 -- shard key: user_id (the "my chats" list)
  user_id BIGINT, conversation_id BIGINT, joined_at TIMESTAMPTZ
  PRIMARY KEY (user_id, conversation_id)

TABLE messages                           -- shard key: conversation_id; monthly partitions
  conversation_id  BIGINT
  seq              BIGINT                  -- 1, 2, 3 ... per conversation, no gaps
  sender_id        BIGINT NOT NULL
  client_msg_id    UUID NOT NULL           -- generated on the device, reused on every retry
  body             TEXT NOT NULL           -- <= 4 KB; media is a URL to object storage
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now()
  PRIMARY KEY (conversation_id, seq)                       -- history: WHERE conversation_id = ? AND seq > ? ORDER BY seq LIMIT 100
  UNIQUE (conversation_id, sender_id, client_msg_id)       -- retry dedupe

SEND TRANSACTION
  BEGIN;
  UPDATE conversations SET last_seq = last_seq + 1, last_message_at = now()
    WHERE conversation_id = $1 RETURNING last_seq;           -- row lock serialises writers of this chat only
  INSERT INTO messages (...) VALUES ($1, :seq, $sender, $clientMsgId, $body);
  INSERT INTO outbox (topic, key, payload) VALUES ('messages', $1, ...);
  COMMIT;
  A unique violation on (conversation_id, sender_id, client_msg_id) rolls the whole transaction back (so no
  seq is burned) and the service returns the seq already stored for that client_msg_id.

REDIS
  conn:{userId}   HASH deviceId -> gatewayId, TTL 90 s, refreshed by heartbeat (routing table)
  dirty:{userId}  ZSET conversationId -> last change time (ms); trimmed to 500 entries, TTL 7 days (fast sync)`,
    apiDesign: `WEBSOCKET  wss://chat.example.in/v1/ws?deviceId=d_81   (Authorization: Bearer <token> on upgrade)

client -> server  send
  { "type": "send", "clientMsgId": "7f9c...e1", "conversationId": "c_1029", "body": "Reached the station?" }
server -> client  ack (only after the transaction commits)
  { "type": "ack", "clientMsgId": "7f9c...e1", "conversationId": "c_1029", "seq": 4182, "serverTs": "2026-12-16T13:05:11.201Z" }
server -> client  msg
  { "type": "msg", "conversationId": "c_1029", "seq": 4182, "senderId": "u_77", "body": "Reached the station?", "serverTs": "..." }
client -> server  receipt (monotonic watermark, not per message)
  { "type": "receipt", "conversationId": "c_1029", "kind": "delivered" | "read", "upToSeq": 4182 }
server -> client  error
  { "type": "error", "clientMsgId": "7f9c...e1", "code": "NOT_A_MEMBER" | "TOO_LARGE" | "RATE_LIMITED", "retryAfterMs": 2000 }

REST
POST /v1/conversations
  { "type": "GROUP", "title": "Flat 4B", "memberIds": ["u_77", "u_91"] }
  201 { "conversationId": "c_2001", "lastSeq": 0 }
  400 more than 100 members | 404 unknown user | 409 direct chat already exists (body holds its id)

GET /v1/conversations/{id}/messages?afterSeq=4100&limit=100
  200 { "messages": [ { "seq": 4101, ... } ], "hasMore": true }
  403 not a member | 404 unknown conversation

GET /v1/sync?since=1765890311000
  200 { "changed": [ { "conversationId": "c_1029", "lastSeq": 4182, "readUpToSeq": 4170 } ], "cursor": 1765890375000 }
  410 Gone: cursor older than the dirty set keeps -> client calls GET /v1/conversations?cursor=... (full resync)

POST /v1/conversations/{id}/messages     (HTTP fallback when the socket is down; same body and dedupe as "send")
  201 { "seq": 4183 } | 200 same seq if clientMsgId was already stored | 403 | 413 | 429`,
    bottlenecksAndTradeoffs: `1. Ordering: a per-conversation sequence from the conversation row, not timestamps. Device and server clocks
   disagree, and seq gives clients a cheap gap check ("I have 4180, got 4182, fetch afterSeq=4180"). The cost is
   a row lock per chat; one 100-member group never sends more than a few messages a second, so it never contends.

2. Persist before ack, dedupe on retry. The sender gets an ack only after commit. If the ack is lost, the client
   resends the same clientMsgId and gets the same seq back. Delivery to recipients is at-least-once (fan-out
   retries, reconnect replays), and clients drop anything with a (conversationId, seq) they already hold.

3. Offline and reconnect: messages live in Postgres, not in a delivery queue. On reconnect the client sends its
   sync cursor; Redis dirty:{userId} lists the chats that changed, and the client fetches afterSeq=<its last seq>
   for each. If Redis lost the set or the cursor is too old (410), the client does a full resync from
   user_conversations, comparing lastSeq per chat. A Redis failure makes reconnect slower but never loses messages.

4. What breaks first at 10x (1M connections, 400M messages/day): Postgres write volume and storage (44 TB/year)
   before anything else. The fix is moving bodies to a wide-column store; gateways scale out (40 at 25k each);
   Kafka partitions grow (keyed by conversation_id so order holds within a chat).

5. Gateway failure: 25k sockets drop at once. Clients reconnect with exponential backoff plus full jitter
   (1 s, 2 s, 4 s ... capped at 30 s) so the remaining nodes see ~2,500 connects/s, not 25k in one second. The
   dead node's conn: entries expire within 90 s; until then fan-out to a dead gateway fails fast and falls
   back to push, and the message waits in Postgres anyway.

6. Receipts are watermarks: UPDATE conversation_members SET read_upto_seq = GREATEST(read_upto_seq, $seq).
   Out-of-order or duplicate receipts are harmless. One row per member per chat, not one per message per
   member (a 100-member group would otherwise write 100 rows per message).

7. Push notifications use a collapse key per conversation, so 30 messages in a busy group become one
   notification showing the latest, not 30 pings. Push is best effort; the source of truth is the sync API.

8. Trade-off accepted: no cross-conversation ordering. Two chats can show messages in a different relative
   order on two devices; users do not notice, and global ordering would need a single sequencer.`,
    deepDiveNotes: [
      'Why the conversation row and not Redis INCR for seq: INCR succeeds even when the message insert then fails, leaving permanent gaps that every client must treat as missing data. Inside the transaction, a failed insert rolls the seq back.',
      'Exactly-once is an effect, not a transport: at-least-once delivery + unique (conversation_id, sender_id, client_msg_id) on write + (conversation_id, seq) dedupe on the client gives no duplicates and no gaps after any reconnect.',
      'Group membership changes are ordered with messages: a join or leave takes the same row lock and records joined_at_seq, so a removed member cannot read messages sent after removal and a new member cannot fetch history before joining.',
      'Multi-device: conn:{userId} holds one entry per device, each device keeps its own sync cursor, and a read receipt from the phone is fanned out to the other devices of the same user so the laptop clears its unread badge.',
      'End-to-end encryption changes the server: it stores ciphertext, so search moves to an on-device index, a group message is encrypted per device (or with per-group sender keys), and server-side spam filtering only sees metadata.',
      'Hot path budget for an ack: gateway hop ~1 ms + transaction with synchronous replica ~5-10 ms + return ~1 ms, comfortably inside 200 ms; fan-out latency is dominated by Kafka consumer lag, which is the metric to alert on.',
    ],
  },
  'sd-design-an-e-commerce-platform': {
    title: 'Reference Blueprint: Checkout with Inventory Reservation and External Payments',
    scaleAssumptions: [
      'Given: a flash sale sends 10,000 checkout requests/s at one limited-stock SKU. Assume 5,000 units, max 1 per customer. Over a 60 s rush that is 600,000 attempts for 5,000 units, so 99%+ of requests must get a fast, cheap "sold out".',
      'Normal load: 2M orders/day = 2,000,000 / 86,400 = ~23 orders/s; festival-sale day 10x = ~230 orders/s outside the flash SKU.',
      'Browsing: 50M product page views/day = ~580/s average, ~5,800/s at a 10x festival peak; served mostly from CDN and Redis, with Postgres read replicas behind.',
      'Hot row limit: a conditional UPDATE on one inventory row holds its row lock until commit (~1-5 ms with a synchronous replica), so one row sustains roughly 200-1,000 updates/s. 10,000/s on a single row is impossible; a Redis gate must absorb the rush.',
      'Redis gate: one Lua script per attempt on one key; a single Redis shard handles ~50k-100k simple ops/s, so 10,000/s uses well under a quarter of one shard.',
      'Storage: 2M orders/day x ~2 KB (order, lines, payment attempts, state history) = ~4 GB/day = ~1.5 TB/year.',
      'Timers: stock reservation lasts 10 minutes. Payment-provider callbacks can arrive late (UPI collect requests can stay pending for minutes), so design for callbacks up to 30 minutes after expiry.',
    ],
    architectureDiagram: `flowchart LR
  User["Web and app clients"] --> CDN["CDN: images, product pages"]
  User --> GW["API gateway: auth, per-user rate limit, bot checks"]
  GW --> Catalog["Catalog service"]
  Catalog --> CatCache[("Redis product cache")]
  Catalog --> Search[("Search index")]
  GW --> Checkout["Checkout orchestrator"]
  Checkout --> Gate[("Redis stock gate, Lua per SKU")]
  Checkout --> Inventory["Inventory service"]
  Inventory --> InvDB[("Postgres: inventory, reservations")]
  Checkout --> Orders["Order service: state machine"]
  Orders --> OrderDB[("Postgres: orders, payments, outbox")]
  Checkout --> Pay["Payment service"]
  Pay --> PSP["External payment provider"]
  PSP -->|"signed webhook"| Pay
  Pay --> Orders
  Expiry["Reservation expiry worker"] --> Inventory
  Recon["Reconciliation job: polls PSP, settlement files"] --> Orders
  OrderDB --> Relay["Outbox relay"]
  Relay --> Kafka["Kafka: order events"]
  Kafka --> Fulfil["Fulfilment, email, analytics"]`,
    dataModel: `STORE CHOICE
Postgres for inventory and orders: overselling and double charging are prevented by row locks, CHECK
constraints and unique indexes, which need ACID. Inventory and orders are separate databases owned by separate
services; they agree through idempotent calls keyed by order_id (the reservation id IS the order id), not a
distributed transaction. Orders at 1.5 TB/year: one primary + replicas, monthly partitions, shard by user_id later.

INVENTORY DB
TABLE inventory
  sku_id     TEXT PRIMARY KEY
  available  INT NOT NULL CHECK (available >= 0)   -- the database refuses to oversell
  reserved   INT NOT NULL CHECK (reserved >= 0)
  version    BIGINT NOT NULL

TABLE reservations
  order_id    UUID PRIMARY KEY                      -- reserve(order_id) twice = one reservation
  sku_id      TEXT NOT NULL
  qty         INT NOT NULL
  state       TEXT NOT NULL                         -- ACTIVE | CONSUMED | RELEASED | EXPIRED
  expires_at  TIMESTAMPTZ NOT NULL
  INDEX idx_resv_expiry ON reservations(expires_at) WHERE state = 'ACTIVE'   -- expiry sweep

Reserve (one transaction):
  UPDATE inventory SET available = available - :qty, reserved = reserved + :qty
   WHERE sku_id = :sku AND available >= :qty;          -- 0 rows = sold out
  INSERT INTO reservations VALUES (:orderId, :sku, :qty, 'ACTIVE', now() + interval '10 minutes')
   ON CONFLICT (order_id) DO NOTHING;                  -- retry-safe

ORDER DB
TABLE orders
  order_id         UUID PRIMARY KEY
  user_id          BIGINT NOT NULL
  idempotency_key  TEXT NOT NULL
  state            TEXT NOT NULL    -- CREATED, PENDING_PAYMENT, PAID, CONFIRMED, EXPIRED, SOLD_OUT,
                                    -- PAYMENT_FAILED, REFUND_PENDING, REFUNDED
  total_paise      BIGINT NOT NULL
  psp_order_id     TEXT UNIQUE      -- one provider order per checkout, reused on every "Pay" retry
  reservation_expires_at TIMESTAMPTZ
  version          BIGINT NOT NULL
  created_at, updated_at TIMESTAMPTZ
  UNIQUE (user_id, idempotency_key)                                    -- double-click on "Place order"
  INDEX (user_id, created_at DESC)                                     -- order history
  INDEX (state, updated_at) WHERE state IN ('CREATED','PENDING_PAYMENT')  -- reconciliation scan

TABLE order_lines (order_id, line_no, sku_id, qty, unit_price_paise)  PRIMARY KEY (order_id, line_no)

TABLE payments
  payment_id           UUID PRIMARY KEY
  order_id             UUID NOT NULL
  provider_payment_id  TEXT UNIQUE                 -- webhook dedupe
  amount_paise         BIGINT NOT NULL
  status               TEXT NOT NULL               -- CREATED | CAPTURED | FAILED | REFUNDED
  UNIQUE INDEX one_capture_per_order ON payments(order_id) WHERE status = 'CAPTURED'

TABLE order_events (order_id, seq, from_state, to_state, cause, source_event_id UNIQUE, created_at)  -- audit trail
TABLE outbox (id BIGSERIAL, aggregate_id, type, payload JSONB, created_at, published_at NULL)

REDIS (flash SKUs only; a filter, never the source of truth)
  stock:{sku}   INT, loaded from inventory.available when the sale opens
  buyers:{sku}  SET of user ids that already got a unit (same {sku} hash tag, so same cluster slot)
  Lua: if SISMEMBER buyers then return -2; if GET stock < qty then return -1;
       DECRBY stock qty; SADD buyers user; return remaining`,
    apiDesign: `GET /v1/products/{sku}
  200 { "sku": "PH-128-BLK", "title": "...", "pricePaise": 1299900, "availability": "IN_STOCK" | "LOW" | "SOLD_OUT" }
  availability comes from cache and is advisory; checkout re-checks.

POST /v1/checkout
  Headers: Authorization: Bearer <token>, Idempotency-Key: 3f1c9a2e-...
  { "items": [ { "sku": "PH-128-BLK", "qty": 1 } ], "addressId": "addr_12" }
  201 { "orderId": "9b2e...", "state": "PENDING_PAYMENT", "reservationExpiresAt": "2026-12-16T12:10:00Z",
        "payment": { "provider": "psp", "pspOrderId": "order_Nx81", "amountPaise": 1299900 } }
  200 same body when the Idempotency-Key was already used with the same request
  409 { "error": "SOLD_OUT" } | 409 { "error": "ALREADY_PURCHASED" } (1 per customer)
  422 { "error": "IDEMPOTENCY_KEY_REUSED" } (same key, different body)
  429 { "error": "QUEUE_FULL" } with Retry-After: 5

POST /v1/payments/webhook            (called by the provider)
  Headers: X-Signature: <HMAC of body>
  { "eventId": "evt_771", "pspOrderId": "order_Nx81", "providerPaymentId": "pay_Q2", "status": "captured", "amountPaise": 1299900 }
  200 after the state change commits (also for duplicates) | 400 bad signature | 5xx makes the provider retry

GET /v1/orders/{orderId}
  200 { "orderId": "9b2e...", "state": "PAID", "lines": [...], "payments": [...],
        "timeline": [ { "from": "PENDING_PAYMENT", "to": "PAID", "at": "...", "cause": "webhook evt_771" } ] }
  If state is PENDING_PAYMENT, this call also asks the provider for the payment status (client-driven recovery).

POST /v1/orders/{orderId}/cancel
  200 { "state": "CANCELLED" } | 409 { "error": "INVALID_STATE", "state": "SHIPPED" }`,
    bottlenecksAndTradeoffs: `1. Preventing oversell at 10,000 req/s on one SKU. The Redis Lua gate rejects almost everyone in ~1 ms
   without touching Postgres, so the database sees at most ~5,000 reserve transactions for 5,000 units. The
   Postgres conditional UPDATE plus CHECK (available >= 0) is still the only thing that decides; if Redis loses
   writes on failover it may admit a few extra requests, which then fail at the database. Leaked tokens (a
   process dies after DECRBY) are returned by a reconciler that resets the counter to inventory.available
   whenever it has been lower for more than 5 seconds.

2. State machine with idempotent transitions. Every change is
   UPDATE orders SET state = :to, version = version + 1 WHERE order_id = :id AND state = :from
   so duplicate webhooks, client retries and the reconciler can all call the same handler safely. Webhook
   duplicates are also stopped by UNIQUE provider_payment_id and order_events.source_event_id.

3. Payment succeeds but confirmation fails (order DB down, handler crashed after the capture). We only return
   2xx to the webhook after commit, so the provider retries. Two more paths call the same handler: the client
   polling GET /orders/{id}, and a reconciler that every 5 minutes queries the provider for orders stuck in
   PENDING_PAYMENT for more than 15 minutes. The daily settlement file is the last net: any capture with no
   PAID order is refunded automatically.

4. Late payment after the reservation expired (the review question). The expiry worker has already released
   the stock and set the order EXPIRED. When the capture arrives: try to reserve again; if stock is available,
   the order goes EXPIRED -> PAID; if not, it goes to REFUND_PENDING and a refund is issued with idempotency key
   refund:{providerPaymentId}. The customer is charged at most once and either gets the item or the money.
   We also set the provider order expiry equal to reservation_expires_at so most late payments are refused by
   the provider itself.

5. Duplicate charges: one provider order per checkout (psp_order_id stored on the order and reused), so
   pressing Pay twice cannot create two payable orders. If a customer still pays twice (two UPI apps), the
   partial unique index allows one CAPTURED payment per order; the second goes straight to refund.

6. Compensate vs reconcile: reservation, order and refund are compensatable (release stock, cancel, refund).
   The external capture is not: we cannot undo a charge, only refund it, and we cannot know its outcome after a
   timeout. Provider timeouts therefore never mark a payment failed; they leave it PENDING for reconciliation.

7. What breaks first at 10x (100,000 req/s on the SKU): the single Redis key. Split stock into 10 sub-counters
   stock:{sku}:0..9, pick one at random and try another on empty, and put a virtual waiting room at the edge
   that admits a fixed rate. Postgres is still bounded by the unit count, not by demand.

8. Caching: product pages cached at the CDN for 60 s; price and stock shown there are advisory. Checkout reads
   price from the catalog primary and stock from inventory, so a stale page can never sell at the wrong price.`,
    deepDiveNotes: [
      'Proof of no oversell: every unit leaves inventory.available through one conditional UPDATE guarded by available >= qty and a CHECK constraint, under a row lock; Redis can only reduce traffic, never grant stock.',
      'Why the reservation id is the order id: reserve(order_id) becomes naturally idempotent (ON CONFLICT DO NOTHING), so a checkout retry after a timeout can never hold two units.',
      'Outbox instead of dual writes: the OrderPaid event is inserted in the same transaction as the state change, and a relay publishes it, so fulfilment never misses a paid order and never ships an unpaid one.',
      'Expiry race: the expiry worker runs UPDATE ... WHERE state = ACTIVE AND expires_at < now() with FOR UPDATE SKIP LOCKED, and the payment handler updates the same rows; whichever commits first wins and the other takes its compensating branch.',
      'Bot defence for the flash sale: 1 unit per verified account (buyers set), per-account and per-device rate limits at the gateway, and a waiting room token required by /checkout so scripts cannot skip the queue.',
      'Split shipments and partial refunds (stretch): move state to order lines and shipments, each with its own small state machine, and derive the order state from them; refunds are rows in a refunds table linked to lines, summed and checked against the captured amount.',
    ],
  },
  'sd-design-a-notification-system': {
    title: 'Reference Blueprint: Multi-Channel Notifications with Priorities and Provider Limits',
    scaleAssumptions: [
      'Given: 10M notifications/day = 10,000,000 / 86,400 = ~116/s average; given 10x peak = ~1,160/s.',
      'Channel mix (assumed): push 60% = 6M/day (~69/s avg, ~690/s peak), email 25% = 2.5M/day (~29/s avg, ~290/s peak), SMS 15% = 1.5M/day (~17/s avg, ~170/s peak).',
      'Category mix (assumed): 30% transactional (OTPs, order and payment updates), 70% marketing (campaigns). Transactional OTP target: provider hand-off p99 < 5 s even during a campaign.',
      'Provider limits are the real ceiling, not our servers: e.g. an SMS account allowing 100 msg/s means a 2M-user SMS campaign takes 2,000,000 / 100 = 20,000 s = ~5.6 hours, so campaigns must be paced, never dumped into the queue.',
      'Notification log: 10M x ~1 KB (ids, template ref, status history) = 10 GB/day = ~3.65 TB/year; keep 90 days hot (~900 GB) and archive older partitions to object storage.',
      'Status writes: ~4 per notification (queued, sending, sent, delivered) = 40M/day = ~460/s average, ~4,600/s at peak; batch them.',
      'Bandwidth is small: 1,160/s x ~2 KB payload = ~2.3 MB/s to providers at peak.',
    ],
    architectureDiagram: `flowchart LR
  Producers["Order, auth and payment services"] --> API["Notification API: validate, dedupe, preferences"]
  Campaigns["Campaign scheduler: segment expansion, pacing"] --> API
  API --> Prefs[("Preferences and suppression: Postgres + Redis cache")]
  API --> Log[("Postgres notification log, daily partitions")]
  API --> Router["Router: channel and priority"]
  Router --> QTx["Kafka: push, sms, email - transactional"]
  Router --> QMk["Kafka: push, sms, email - marketing"]
  Router --> Deferred[("Deferred store: quiet hours, retries")]
  Deferred --> Router
  QTx --> Workers["Channel workers with per-provider token buckets"]
  QMk --> Workers
  Workers --> Buckets[("Redis: provider rate buckets")]
  Workers --> Adapters["Provider adapters"]
  Adapters --> FCM["Push: FCM and APNs"]
  Adapters --> SMS["SMS providers, primary and fallback"]
  Adapters --> Mail["Email provider"]
  Workers -->|"retries exhausted"| DLQ["Dead-letter topic"]
  SMS -->|"delivery receipts"| Receipts["Receipt webhook"]
  Mail -->|"bounces, complaints"| Receipts
  Receipts --> Log
  Receipts --> Prefs`,
    dataModel: `STORE CHOICE
Postgres for the notification log, preferences and templates: per-notification status transitions need
conditional updates, and lookups are by id, by user and by provider message id. 10 GB/day with daily
partitions dropped after 90 days stays small. Kafka carries the work; Redis holds rate buckets and a
preferences cache. At 10x, move the log to a wide-column or columnar store and keep Postgres for preferences.

TABLE notifications                         -- partitioned by created_at (daily)
  notification_id      UUID PRIMARY KEY
  dedupe_key           TEXT NOT NULL        -- source + source event id + user + channel
  user_id              BIGINT NOT NULL
  channel              TEXT NOT NULL        -- PUSH | SMS | EMAIL
  category             TEXT NOT NULL        -- TRANSACTIONAL | MARKETING
  priority             SMALLINT NOT NULL    -- 0 = urgent (OTP), 1 = normal, 2 = bulk
  template_id          TEXT NOT NULL
  template_version     INT NOT NULL
  data                 JSONB NOT NULL       -- variables only; rendered at send time
  status               TEXT NOT NULL        -- QUEUED, DEFERRED, SENDING, SENT, DELIVERED, FAILED, SUPPRESSED, EXPIRED
  attempts             SMALLINT NOT NULL DEFAULT 0
  next_attempt_at      TIMESTAMPTZ NULL
  expires_at           TIMESTAMPTZ NULL     -- an OTP is useless after 5 minutes
  provider             TEXT NULL
  provider_message_id  TEXT NULL
  created_at, sent_at, delivered_at TIMESTAMPTZ
  UNIQUE (dedupe_key, created_at)                                     -- producer retries create nothing new
  INDEX (user_id, created_at DESC)                                    -- "what did we send this user"
  UNIQUE INDEX (provider, provider_message_id)                        -- receipts find their row
  INDEX (next_attempt_at) WHERE status IN ('DEFERRED')                -- quiet hours and retry wake-ups

TABLE notification_attempts (notification_id, attempt_no, provider, started_at, result, error_class, http_status)
  PRIMARY KEY (notification_id, attempt_no)  -- debugging "why did my OTP not arrive"

TABLE user_channel_prefs (user_id, channel, category, enabled BOOLEAN, updated_at)
  PRIMARY KEY (user_id, channel, category)   -- marketing opt-outs; transactional cannot be disabled except email unsubscribe rules

TABLE destinations
  destination_id  BIGINT PRIMARY KEY
  user_id         BIGINT NOT NULL
  channel         TEXT NOT NULL
  address         TEXT NOT NULL           -- device token, e-mail, E.164 phone
  status          TEXT NOT NULL           -- ACTIVE | INVALID | UNSUBSCRIBED | COMPLAINED
  invalid_reason  TEXT NULL               -- e.g. token unregistered, hard bounce, number not in service
  UNIQUE (channel, address)
  INDEX (user_id, channel) WHERE status = 'ACTIVE'

TABLE users_notify (user_id PRIMARY KEY, timezone TEXT, quiet_start TIME, quiet_end TIME)
TABLE templates (template_id, version, channel, locale, body, sms_registered_template_id, PRIMARY KEY (template_id, version, locale))
TABLE campaigns (campaign_id, segment_id, template_id, channel, starts_at, max_per_second, status)`,
    apiDesign: `POST /v1/notifications
  Headers: Authorization: <service token>, Idempotency-Key: order-svc:evt_99812
  { "userId": "u_42", "type": "ORDER_SHIPPED", "category": "TRANSACTIONAL",
    "channels": ["PUSH", "SMS"], "priority": "NORMAL", "data": { "orderId": "ORD-77", "eta": "18 Dec" } }
  202 { "notifications": [ { "id": "n_1", "channel": "PUSH", "status": "QUEUED" },
                           { "id": "n_2", "channel": "SMS", "status": "SUPPRESSED", "reason": "OPTED_OUT" } ] }
  200 same body for a repeated Idempotency-Key
  400 unknown type or missing template variable | 404 unknown user | 429 producer over its quota

POST /v1/campaigns
  { "segmentId": "seg_diwali_buyers", "templateId": "diwali_offer", "channel": "PUSH",
    "startsAt": "2026-10-20T04:30:00Z", "maxPerSecond": 1000 }
  201 { "campaignId": "cmp_8", "estimatedRecipients": 2000000, "estimatedDurationSeconds": 2000 }
  409 template not approved for this channel

GET /v1/notifications/{id}
  200 { "id": "n_1", "status": "DELIVERED", "attempts": [ { "no": 1, "provider": "fcm", "result": "ACCEPTED" } ],
        "createdAt": "...", "deliveredAt": "..." }

PUT /v1/users/{userId}/preferences
  { "channel": "SMS", "category": "MARKETING", "enabled": false }
  200 { ... } (takes effect for sends not yet handed to a provider, including queued campaign messages)

POST /v1/providers/{provider}/receipts      (provider webhook, signed)
  { "providerMessageId": "abc123", "status": "DELIVERED" | "BOUNCED" | "UNDELIVERABLE", "reason": "..." }
  200 always after recording`,
    bottlenecksAndTradeoffs: `1. Urgent messages never wait behind campaigns. Separate Kafka topics per channel and category, separate
   consumer pools, and a reserved slice of every provider budget (e.g. 30% of SMS throughput is only for
   transactional). A 2M-message campaign backlog sits in the marketing topic and is drained at its own pace.

2. Provider throttling. Workers take a token from a Redis token bucket per provider account before every send,
   sized to the contract rate. On a provider 429 or rising latency, halve the local rate and recover slowly
   (additive increase, multiplicative decrease). A circuit breaker opens after repeated 5xx and the adapter
   fails over to the secondary SMS or email provider; push has a single route per platform, so it just waits.

3. Retries and dead letters. Transient errors (timeouts, 5xx, 429) retry with exponential backoff and jitter:
   30 s, 2 min, 10 min, 1 h, then dead-letter. Each retry goes through the deferred store with next_attempt_at,
   not a sleep in the worker. An OTP is not retried past expires_at. Permanent errors (push token unregistered,
   hard bounce, invalid number) mark the destination INVALID and stop all future sends to it. The dead-letter
   topic is replayed by an operator after a fix; replay reuses notification_id and skips anything already SENT.

4. Deduplication has a hard limit (the review question). Our side is exact: dedupe_key stops producer retries
   and the notification_id status check stops worker redelivery. But if a provider times out after accepting a
   message, we cannot know whether it went out. We pick per category: OTPs and payment alerts retry (a
   duplicate is better than a missing OTP); marketing does not retry an ambiguous timeout (a duplicate offer
   is worse than a missed one). Providers that accept a client reference let us look up the original instead
   of resending, and delivery receipts later fill in the truth.

5. Preferences are checked at send time, not only at enqueue time, because a campaign queued at 9 am may send at
   6 pm after the user opted out. The check hits a Redis cache invalidated on every preference write.

6. Regulatory rules are data: SMS in India must use registered sender IDs and registered templates
   (sms_registered_template_id), and promotional messages are restricted to daytime hours, which the quiet-hours
   logic enforces alongside user-chosen quiet hours.

7. What breaks first at 10x (11,600/s peak): provider contracts first, then status writes (~46,000/s). Batch
   status updates per 100 ms per worker, and move the log to a store built for append-heavy writes.

8. Ordering is not guaranteed across channels and retries; a "shipped" push can arrive after "delivered". Each
   message carries its event time and the app shows the latest state, not the arrival order.`,
    deepDiveNotes: [
      'Quiet hours: compute the user local time from users_notify.timezone; a marketing message inside quiet hours becomes DEFERRED with next_attempt_at = the end of the window plus random jitter, so millions of deferred messages do not all fire at exactly 9:00.',
      'End-to-end delay is measured per channel and priority as provider-accepted time minus event created time (and delivered minus created when receipts exist); alert when transactional p99 goes over 30 s, because that is how a stuck consumer shows up.',
      'Campaign expansion is paced: the scheduler reads the segment in pages of 10,000 users and enqueues at max_per_second, checking preferences per user, so an operator can pause or cancel a campaign halfway.',
      'Fan-out to devices: one push notification becomes one send per active device token; tokens that come back unregistered are deactivated immediately to avoid wasting quota and hurting sender reputation.',
      'At-least-once everywhere inside: Kafka consumers commit offsets only after the status row is updated, and the status update is conditional (WHERE status = QUEUED) so a redelivered message is skipped instead of sent again.',
    ],
  },
  'sd-design-a-file-storage-service': {
    title: 'Reference Blueprint: Private File Storage with Resumable Uploads and Expiring Shares',
    scaleAssumptions: [
      'Given: 100,000 uploads/day at an average of 10 MB, max 1 GB per file.',
      'Daily storage growth: 100,000 x 10 MB = 1,000,000 MB = ~1 TB/day of new bytes, ~365 TB/year (before versions; the object store handles replication or erasure coding internally).',
      'Upload rate: 100,000 / 86,400 = ~1.2 uploads/s average, ~6/s at a 5x office-hours peak. Upload bandwidth: 1 TB / 86,400 s = ~11.6 MB/s (~93 Mbps) average, ~460 Mbps peak; it goes straight to object storage, never through our API servers.',
      'Multipart: 8 MiB parts, so a 1 GiB file is 1,024 / 8 = 128 parts; a 10 MB file is 2 parts. A dropped connection costs at most one 8 MiB part.',
      'Downloads (assumed 5 per file): 500,000/day = ~5.8/s; 5 TB/day = ~58 MB/s (~460 Mbps) average, ~2.3 Gbps peak, served by the object store or CDN with signed URLs.',
      'Metadata: 100,000 rows/day x ~1 KB = 100 MB/day = ~36.5 GB/year: one Postgres primary with a replica is plenty for years.',
      'API calls are tiny: create + complete + status per upload = ~300,000/day = ~3.5/s average.',
    ],
    architectureDiagram: `flowchart LR
  Client["Web, mobile, desktop sync clients"] --> API["Files API: auth, quotas, metadata"]
  API --> Meta[("Postgres: files, versions, upload_sessions, shares")]
  API -->|"create multipart upload, presign part URLs"| Store[("Object storage: private bucket")]
  Client -->|"PUT parts directly with presigned URLs"| Store
  Client -->|"complete"| API
  API -->|"verify parts and checksum, complete multipart"| Store
  Store -->|"object-created event"| Queue["Queue"]
  Queue --> Scanner["Scan and verify worker: size, sha256, malware"]
  Scanner --> Meta
  Client -->|"download or share link"| API
  API -->|"302 to a 5-minute signed URL"| CDN["CDN or storage endpoint"]
  CDN --> Store
  Janitor["Janitor: expired sessions, orphans, purges"] --> Meta
  Janitor --> Store`,
    dataModel: `STORE CHOICE
Bytes in object storage, metadata in Postgres. Object storage gives cheap, durable, effectively unlimited
capacity and serves downloads directly; it cannot do transactions or queries. Postgres holds the state
machine, permissions and share links, which need conditional updates and joins. The object key is derived
from ids (files/{file_id}/v{version}), so metadata can always find its bytes and the janitor can find orphans.

FILE STATE MACHINE
  UPLOADING -> PROCESSING (complete called, all parts present) -> READY (size, sha256 and scan pass)
  UPLOADING -> ABANDONED (session expired after 24 h)      PROCESSING -> QUARANTINED (malware) | FAILED
  READY -> DELETED (soft delete, bytes purged after 30 days)
  Only READY versions are listed as downloadable or shareable.

TABLE files
  file_id          UUID PRIMARY KEY
  owner_id         BIGINT NOT NULL
  name             TEXT NOT NULL
  current_version  INT NULL                -- NULL until the first version is READY
  status           TEXT NOT NULL           -- mirrors the latest version: UPLOADING | PROCESSING | READY | DELETED
  created_at, updated_at, deleted_at TIMESTAMPTZ
  INDEX (owner_id, status, updated_at DESC)                               -- "my files" listing

TABLE file_versions
  file_id     UUID
  version     INT
  object_key  TEXT NOT NULL               -- files/{file_id}/v{version}
  size_bytes  BIGINT NOT NULL CHECK (size_bytes <= 1073741824)
  sha256      TEXT NULL                   -- declared by client, verified by the worker
  status      TEXT NOT NULL
  created_at  TIMESTAMPTZ
  PRIMARY KEY (file_id, version)

TABLE upload_sessions
  upload_id           UUID PRIMARY KEY
  file_id             UUID NOT NULL
  version             INT NOT NULL
  storage_upload_id   TEXT NOT NULL        -- the object store multipart upload id
  part_size           INT NOT NULL         -- 8388608
  total_parts         INT NOT NULL
  status              TEXT NOT NULL        -- OPEN | COMPLETING | COMPLETED | EXPIRED
  expires_at          TIMESTAMPTZ NOT NULL -- created_at + 24 h
  INDEX (expires_at) WHERE status = 'OPEN'                                -- janitor scan

TABLE shares
  share_id      UUID PRIMARY KEY
  file_id       UUID NOT NULL
  token_hash    TEXT UNIQUE NOT NULL     -- store a hash; the raw token is only in the link
  created_by    BIGINT NOT NULL
  grantee_id    BIGINT NULL              -- NULL = anyone with the link
  expires_at    TIMESTAMPTZ NOT NULL
  revoked_at    TIMESTAMPTZ NULL
  INDEX (file_id) WHERE revoked_at IS NULL

TABLE storage_usage (owner_id PRIMARY KEY, bytes_used BIGINT, quota_bytes BIGINT)    -- quota checked at create`,
    apiDesign: `POST /v1/uploads
  { "fileName": "q3-report.pdf", "sizeBytes": 10485760, "contentType": "application/pdf", "sha256": "9f86d0..." }
  201 { "uploadId": "up_31", "fileId": "f_77", "partSize": 8388608, "totalParts": 2,
        "parts": [ { "partNumber": 1, "url": "https://store.example.in/...&X-Signature=...", "expiresAt": "..." }, ... ] }
  413 file larger than 1 GB | 403 { "error": "QUOTA_EXCEEDED" } | 400 bad name or type

GET /v1/uploads/{uploadId}                     (resume after a dropped connection)
  200 { "status": "OPEN", "uploadedParts": [1], "missingParts": [ { "partNumber": 2, "url": "...fresh presigned URL..." } ],
        "expiresAt": "2026-12-17T10:00:00Z" }
  410 session expired (start again)

POST /v1/uploads/{uploadId}/complete
  { "parts": [ { "partNumber": 1, "etag": "a1b2..." }, { "partNumber": 2, "etag": "c3d4..." } ] }
  202 { "fileId": "f_77", "status": "PROCESSING" }
  200 same body if complete was already accepted (idempotent)
  409 { "error": "MISSING_PARTS", "missing": [2] } | 422 size mismatch | 410 session expired

GET /v1/files?cursor=eyJ1cGRhdGVkQXQi...&limit=50
  200 { "items": [ { "fileId": "f_77", "name": "q3-report.pdf", "sizeBytes": 10485760, "status": "READY", "updatedAt": "..." } ],
        "nextCursor": "..." }                    -- keyset pagination on (updated_at, file_id)

GET /v1/files/{fileId}/download
  302 Location: <signed URL valid 5 minutes, Content-Disposition: attachment>
  403 not owner or grantee | 404 | 409 { "error": "NOT_READY", "status": "PROCESSING" }

POST /v1/files/{fileId}/shares
  { "expiresInHours": 72, "granteeEmail": null }
  201 { "shareId": "sh_5", "url": "https://files.example.in/s/Xk3...", "expiresAt": "..." }

GET /s/{token}
  302 to a 5-minute signed URL | 410 Gone when expired or revoked | 404 unknown token

DELETE /v1/shares/{shareId}    204 (new opens fail immediately; an already issued signed URL dies within 5 minutes)
DELETE /v1/files/{fileId}      204 (soft delete; bytes purged after 30 days)`,
    bottlenecksAndTradeoffs: `1. Bytes never touch the API tier. Presigned part URLs send uploads straight to object storage and
   downloads are 302 redirects to short-lived signed URLs. The API servers only handle ~3.5 small calls/s, so
   the design scales with the object store, not with our fleet.

2. Incomplete files can never look ready. The file is READY only after complete succeeded, the worker
   re-read the object metadata, the size matches, the sha256 matches the declared value, and the scan passed.
   Listing and download filter on READY versions, so a half-uploaded or infected file is invisible.

3. Metadata and object storage consistency without a distributed transaction. Order of operations: metadata
   row first (UPLOADING), bytes second, READY last. Every failure leaves a row that is not READY, or bytes with
   no READY row: both are garbage the janitor removes. A lifecycle rule aborts incomplete multipart uploads
   after 1 day (abandoned parts stop costing money), the janitor marks expired sessions ABANDONED, and a weekly
   orphan scan lists object keys with no READY or PROCESSING version older than 24 h and deletes them.

4. Revoking shared access. Revocation sets revoked_at, so the next open of the link fails at once. Signed URLs
   already handed out cannot be recalled, so they live only 5 minutes; that window is the accepted trade-off.
   If even that is too long, serve through a CDN that checks a token per request against a revocation list.

5. Idempotency: complete is safe to repeat (status COMPLETING or COMPLETED returns the same answer), and the
   worker is safe to rerun (it recomputes and sets READY with a conditional update).

6. Malware scanning before download adds minutes for 1 GB files; that is why PROCESSING exists. Uploaders see
   "processing", others see nothing.

7. Cost and 10x (10 TB/day, 3.65 PB/year): storage cost dominates. Move versions not read for 30 days to an
   infrequent-access tier, cap version history (e.g. last 10 or 90 days), and deduplicate only within one
   owner by sha256. Cross-user dedup would leak whether someone else stored a file, so we do not do it.
   Egress is the next bill: a CDN in front helps only for files downloaded many times.

8. Hot file (a link shared in a big group): the object store and CDN absorb it; our only per-download work is
   one share lookup, cached for 30 s with revocation invalidating the cache entry.`,
    deepDiveNotes: [
      'Why 8 MiB parts: small enough that a retry over a mobile network wastes little, large enough to stay far under the typical 10,000-part limit (a 1 GiB file is 128 parts), and every part except the last must meet the store minimum (commonly 5 MiB).',
      'Checksums end to end: the client sends sha256 at create and a per-part checksum with each PUT; the store rejects a corrupted part, and the worker compares the final object hash with the declared one before READY.',
      'Version history (stretch): uploading to an existing file creates version n+1 with its own session; current_version moves only when the new version is READY, so readers keep getting the old version during upload and scan.',
      'Quota is reserved at create (bytes_used += declared size in a conditional update) and corrected at READY or released at ABANDONED, so 50 parallel uploads cannot overshoot a quota.',
      'Authorization is checked by the API on every download and share open; the signed URL is just a short-lived capability for one object key, so the bucket itself stays fully private.',
    ],
  },
  'sd-design-a-rate-limiter': {
    title: 'Reference Blueprint: Distributed Per-Customer Rate Limiter',
    scaleAssumptions: [
      'Given: 100 requests/minute per customer. Defined burst: a token bucket holding 20 tokens, refilled at 100/60 = ~1.67 tokens/s. A quiet customer can fire 20 requests at once; sustained rate is 100/min; the worst case in any 60 s window is 20 + 100 = 120 requests, and that bound is documented.',
      'Traffic (assumed): 1M API customers, 50,000 req/s peak across 20 gateway instances (2,500 req/s each). One Redis script call per request = 50,000 calls/s.',
      'Redis sizing: a script doing ~4 commands runs ~30k-50k/s per primary, so 3 primaries (~17k/s each) leave room for 2x growth; add 1 replica per primary for failover.',
      'Memory: per active customer one hash (tokens, ts) of ~150 bytes with overhead; 1M x 150 B = ~150 MB. Keys expire 13 s after last use (time to refill 20 tokens = 20 / 1.67 = 12 s, plus 1 s), so only active customers use memory.',
      'Latency budget: Redis round trip in the same zone ~0.3-0.5 ms + script ~20 microseconds, so p99 < 2 ms added per request; client timeout 5 ms before falling back.',
    ],
    architectureDiagram: `flowchart LR
  Client["API clients, identified by API key"] --> LB["Load balancer"]
  LB --> GW["Gateway instances x20 with limiter module"]
  GW -->|"one EVALSHA per request, 5 ms timeout"| Redis[("Redis Cluster: token buckets, 3 primaries")]
  GW -->|"allowed"| Backend["Backend services"]
  GW -->|"denied: 429 with Retry-After"| Client
  GW -.->|"Redis unhealthy: local bucket at limit / N"| Fallback["In-process fallback limiter"]
  ConfigDB[("Postgres: plans, overrides, endpoint costs")] --> ConfigSvc["Config service"]
  ConfigSvc -->|"push on change, poll every 30 s"| GW
  GW --> Metrics["Metrics: allowed, denied, fallback mode, Redis latency"]`,
    dataModel: `ALGORITHM CHOICE
- Fixed window counter: 1 integer, but allows 2x at the boundary (100 at 12:00:59 + 100 at 12:01:00 = 200 in 2 s).
- Sliding window log: exact, but stores up to 100 timestamps per customer (1M x 100 entries) and costs O(log n).
- Sliding window counter: 2 integers, approximate (assumes the previous window was evenly spread).
- Token bucket: 2 numbers, O(1), and the burst is an explicit, documented parameter. Chosen.

REDIS KEY (one per customer; the customer id spreads keys across cluster slots)
  rl:{customerId}   HASH { tokens: "17.35", ts: "1765890311123" }   PEXPIRE 13000

LUA SCRIPT (atomic: one read-modify-write per request, no race between gateways)
  -- KEYS[1] = rl:{customerId}; ARGV[1] = refill per ms, ARGV[2] = capacity, ARGV[3] = cost
  local rate, cap, cost = tonumber(ARGV[1]), tonumber(ARGV[2]), tonumber(ARGV[3])
  local t = redis.call('TIME')                          -- Redis clock: gateway clock skew never matters
  local now = t[1] * 1000 + math.floor(t[2] / 1000)
  local s = redis.call('HMGET', KEYS[1], 'tokens', 'ts')
  local tokens = tonumber(s[1]) or cap
  local ts = tonumber(s[2]) or now
  tokens = math.min(cap, tokens + math.max(0, now - ts) * rate)
  local allowed = 0
  if tokens >= cost then tokens = tokens - cost; allowed = 1 end
  redis.call('HSET', KEYS[1], 'tokens', tostring(tokens), 'ts', now)
  redis.call('PEXPIRE', KEYS[1], math.ceil(cap / rate) + 1000)
  local waitMs = 0
  if allowed == 0 then waitMs = math.ceil((cost - tokens) / rate) end
  return { allowed, math.floor(tokens), waitMs }
  (TIME inside a writing script is allowed because Redis 5+ replicates script effects, not the script.)

CONFIG (Postgres, cached in every gateway)
TABLE plans (plan_id TEXT PRIMARY KEY, requests_per_minute INT NOT NULL, burst INT NOT NULL)
  -- FREE: 100 / 20, PRO: 1,000 / 100
TABLE customer_limits (customer_id BIGINT PRIMARY KEY, plan_id TEXT NOT NULL, rpm_override INT NULL, burst_override INT NULL)
TABLE endpoint_costs (route TEXT PRIMARY KEY, cost INT NOT NULL DEFAULT 1)   -- weighted endpoints (stretch)
  -- GET /v1/orders = 1, POST /v1/search = 5, POST /v1/exports = 20`,
    apiDesign: `EVERY RESPONSE carries the current state:
  X-RateLimit-Limit: 100
  X-RateLimit-Remaining: 37
  X-RateLimit-Reset: 38            (seconds until the bucket is full again)

REJECTION
HTTP/1.1 429 Too Many Requests
  Retry-After: 2                   (seconds until enough tokens exist for this request; from waitMs, rounded up)
  X-RateLimit-Limit: 100
  X-RateLimit-Remaining: 0
  Content-Type: application/json
  { "error": "rate_limited", "message": "100 requests per minute (burst 20) exceeded for this API key.",
    "retryAfterSeconds": 2, "docs": "https://developer.example.in/limits" }

LIMITER MODULE (inside the gateway)
  Decision check(String customerId, String route)
  record Decision(boolean allowed, int remaining, long retryAfterMs, Source source)   // source = REDIS | LOCAL_FALLBACK | DENY_CACHE

ADMIN
PUT /v1/admin/customers/{customerId}/limits
  { "requestsPerMinute": 1000, "burst": 100 }
  200 { "customerId": "c_9", "effective": { "requestsPerMinute": 1000, "burst": 100 } }   -- live within 30 s
  400 burst larger than one minute of quota | 404 unknown customer
GET /v1/me/limits
  200 { "requestsPerMinute": 100, "burst": 20, "endpointCosts": { "POST /v1/search": 5 } }`,
    bottlenecksAndTradeoffs: `1. No bypass by spreading requests across gateways (the review question). The bucket lives in Redis keyed
   by customer, and every gateway runs the same atomic script, so 20 gateways share one bucket. The only way
   to exceed the limit is the fallback mode below, and that is bounded and visible in metrics.

2. Shared store unavailable. Each gateway wraps Redis in a 5 ms timeout and a circuit breaker. When open, it
   switches to an in-process token bucket at limit / N (N = live gateways from service discovery), so a
   customer gets roughly the right limit without any coordination. Policy per route: fail open (local
   approximation) for normal API traffic, so a Redis outage does not become an API outage; fail closed for
   abuse-prone routes such as login and OTP, where letting everything through is worse than refusing.

3. Atomicity and clocks. Read-modify-write in application code races (two gateways read 1 token, both allow).
   The Lua script runs atomically on the shard that owns the key, and it uses the Redis server clock, so
   gateway clock drift cannot mint tokens.

4. Accuracy vs latency vs availability. Exact: one Redis call per request (~0.5 ms). Cheaper: each gateway
   counts locally and flushes deltas to Redis every 100 ms, cutting Redis calls sharply, but every gateway can
   admit a full burst before it learns the bucket is empty: up to 20 gateways x 20 = 400 requests instead of
   20. For a 100/min limit that error is unacceptable, so we keep one exact call per request (50k calls/s is
   cheap). Local batching only pays off for tenants with high limits (thousands per second), where a 100 ms
   error is a small fraction of the quota.

5. Hot keys. One abusive customer at 10,000 req/s hammers one Redis shard. After a denial, the gateway caches
   "denied until now + Retry-After" locally and rejects without calling Redis, so a flood costs one Redis call
   per gateway per refill period.

6. Failover accuracy: Redis replication is asynchronous, so a promoted replica may miss the last few
   milliseconds of decrements and allow a handful of extra requests. Acceptable for rate limiting; not
   acceptable for money, which is why a limiter is never used as a quota ledger for billing.

7. What breaks first at 10x (500,000 req/s): Redis CPU. Add shards (keys spread by customer id, ~30
   primaries), and use local batching only for the few high-limit tenants that generate most of the calls.
   Network and gateway CPU scale with the gateways themselves.

8. Regional vs global quotas (stretch). A global bucket would need a cross-region round trip (tens of ms) per
   request. Options: split the quota per region by recent traffic share (e.g. 60/40, rebalanced each minute),
   route each customer to a home region, or sync counters asynchronously and accept overshoot of about
   rate x replication delay. We pick split quotas with a minimum floor per region.`,
    deepDiveNotes: [
      'Retry-After is computed, not guessed: (cost - tokens) / refill rate, rounded up to whole seconds, so a well-behaved client that sleeps exactly that long succeeds on the next try.',
      'Weighted endpoints reuse the same bucket with cost > 1 (search = 5 tokens); a request whose cost exceeds the burst capacity can never pass and must be rejected with 400 at configuration time, not 429 at runtime.',
      'Identify the customer before limiting: the API key is validated from a local cache first, so unauthenticated floods are limited per IP at the load balancer and never reach the per-customer buckets.',
      'Testing: run the script against a real Redis with a fake clock source in a test build, fire 2 x capacity concurrent requests from many threads, and assert exactly capacity are allowed.',
      'Observability: export allowed and denied counts per plan, fallback-mode seconds, and Redis p99 latency; a spike in fallback seconds means limits were approximate during that window.',
    ],
  },
  'sd-design-a-news-feed': {
    title: 'Reference Blueprint: Chronological Home Feed with Hybrid Fan-out',
    scaleAssumptions: [
      'Given: 10M daily readers; a few accounts have millions of followers (assume the largest has 5M).',
      'Feed reads: 10 sessions/day x 2 pages of 20 posts = 20 page loads per reader = 200M/day = 200,000,000 / 86,400 = ~2,300/s average, ~7,000/s at a 3x evening or cricket-match peak.',
      'Posts: 10% of readers post once a day = 1M posts/day = ~12/s average, ~35/s peak. Storage: 1M x ~1 KB of text and metadata = 1 GB/day = ~365 GB/year (media lives in object storage behind a CDN).',
      'Follow graph: average 200 follows per user; 10M x 200 = 2B edges, stored in both directions at ~30 B each = ~120 GB.',
      'Fan-out on write for normal accounts: 1M posts x ~100 recently active followers (half of 200) = 100M feed inserts/day = ~1,160/s average, ~3,500/s peak.',
      'Why not fan out celebrity posts: one post to 5M followers at ~10,000 inserts/s takes 500 s, an 8-minute delay that also starves everyone else. Accounts over 100k followers are pulled at read time instead.',
      'Feed cache: keep the newest 200 post ids per active reader in a Redis sorted set, ~64 B per entry, so 200 x 64 B = ~12.8 KB per reader x 10M = ~128 GB (plus replicas): 8 shards of ~16 GB primaries each.',
      'Visibility targets: a new post reaches followers within 5 s p95 (normal accounts) and on next refresh for celebrities; a deleted or made-private post disappears from every feed within 2 s.',
    ],
    architectureDiagram: `flowchart LR
  Client["Mobile and web clients"] --> GW["API gateway"]
  GW --> PostSvc["Post service"]
  GW --> FeedSvc["Feed service: merge, hydrate, filter"]
  GW --> FollowSvc["Follow service"]
  PostSvc --> Posts[("Posts: wide-column, by post_id and by author")]
  PostSvc --> Kafka["Kafka: post-created, post-deleted, follow-changed"]
  FollowSvc --> Graph[("Follow graph: followers and following tables")]
  FollowSvc --> Kafka
  Kafka --> Fanout["Fan-out workers: skip authors over 100k followers"]
  Fanout --> Graph
  Fanout --> FeedCache[("Redis feed cache: newest 200 ids per reader")]
  FeedSvc --> FeedCache
  FeedSvc --> CelebCache[("Redis: newest 100 ids per celebrity author")]
  FeedSvc --> PostCache[("Redis post cache by post_id")]
  PostCache -.->|"miss"| Posts
  FeedSvc --> Graph`,
    dataModel: `STORE CHOICE
Posts, author timelines and the follow graph are append-heavy and always read by a known key (post_id,
author_id, user_id), never joined, so a wide-column store (Cassandra/ScyllaDB style) fits: partitions per
key, clustering by time, linear scale-out. Precomputed feeds are a cache in Redis and can be rebuilt.

IDS
post_id is a 64-bit time-sortable id: 41 bits of milliseconds + 10 bits of machine id + 12 bits of sequence.
Sorting by post_id is sorting by time, and post_id is also the pagination cursor.

TABLE posts_by_id
  post_id BIGINT PRIMARY KEY, author_id BIGINT, body TEXT, media_keys LIST<TEXT>,
  visibility TEXT,        -- PUBLIC | FOLLOWERS | PRIVATE
  deleted_at TIMESTAMP, created_at TIMESTAMP

TABLE posts_by_author                    -- author profile, celebrity merge, feed rebuilds
  PRIMARY KEY ((author_id), post_id) WITH CLUSTERING ORDER BY (post_id DESC)

TABLE followers                          -- fan-out reads this
  PRIMARY KEY ((followee_id, bucket), follower_id)
  bucket = hash(follower_id) % 64 for accounts over 100k followers (else 0), so no partition holds 5M rows

TABLE following                          -- feed read checks "do I still follow this author"
  PRIMARY KEY ((follower_id), followee_id)

TABLE account_stats (user_id PRIMARY KEY, follower_count COUNTER)
  is_celebrity = follower_count > 100,000, with hysteresis (drops back below 80,000) so accounts do not flap

REDIS
  feed:{userId}       ZSET member = post_id, score = post_id; ZADD then ZREMRANGEBYRANK 0 -201 keeps 200
  celeb:{authorId}    ZSET newest 100 post ids of each celebrity
  post:{postId}       HASH hydrated post; deleted or visibility-changed posts are evicted at once
  follows:{userId}    SET of followee ids for readers, used to filter stale feed entries (TTL 10 min)`,
    apiDesign: `POST /v1/posts
  { "body": "Match day at Chepauk!", "mediaIds": ["m_81"], "visibility": "PUBLIC" }
  201 { "postId": "7412093847126016", "createdAt": "2026-12-16T13:00:00Z" }
  400 empty or too long | 413 media too large | 429 posting too fast

DELETE /v1/posts/{postId}
  204 | 403 not the author | 404

PUT /v1/users/{userId}/follow       204 (idempotent; following twice is fine)
DELETE /v1/users/{userId}/follow    204

GET /v1/feed?limit=20&cursor=7412093847126016
  cursor = "return posts strictly older than this post_id"; omitted for the first page
  200 { "items": [ { "postId": "7412093846000000", "author": { "id": "u_5", "name": "..." },
                     "body": "...", "createdAt": "..." } ],
        "nextCursor": "7412093846000000",     -- the last post_id returned
        "newestPostId": "7412093847126016" }  -- for the "new posts" check
  400 bad cursor | 401

GET /v1/feed/new?since=7412093847126016
  200 { "count": 4 }       -- powers the "4 new posts" pill; the client fetches page one again to show them`,
    bottlenecksAndTradeoffs: `1. Hybrid fan-out. Normal authors: fan-out on write into followers' Redis feeds (cheap reads, ~3,500
   inserts/s at peak). Authors over 100k followers: no fan-out; at read time the feed service merges the
   reader's cached feed with celeb:{authorId} for the few celebrities they follow (usually under 10). Reads
   pay a small merge; writes never pay 5M inserts.

2. Pagination while new posts arrive (the review question). Cursors are post ids, not offsets. Page two asks
   for "older than the last id I saw", so new posts at the top never shift or duplicate items on later pages.
   New posts are announced by /feed/new and shown when the user pulls to refresh.

3. Merge with a single cursor. Every source is sorted by the same time-ordered id, so the feed service asks
   each source for 20 ids below the cursor (ZREVRANGEBYSCORE feed:{u} (cursor -inf LIMIT 0 20, and the same on
   each celebrity set), merges, takes the top 20 and returns the 20th id as nextCursor. Deep pages past the
   200 cached ids fall back to reading posts_by_author for followed authors (rare and slower).

4. Deletions and privacy are enforced at read time, not by rewriting feeds. Every page is hydrated from the
   post cache; deleted posts and posts the viewer may no longer see are dropped before returning (the page may
   come back with 19 items, and the client asks for more). Delete evicts post:{id} immediately, so it vanishes
   within seconds even though its id may sit in a million feed sets until they roll over.

5. Unfollow: the reader's feed still holds that author's ids. The read path filters against follows:{userId},
   and an async job removes the author's recent post ids from that one feed. Follow: an async job backfills the
   author's newest 20 posts into the follower's feed.

6. Feed cache loss is a latency problem, not a correctness problem. A missing feed:{u} is rebuilt on read
   from posts_by_author of followed accounts (fan-out on read), then cached. Inactive users (no login in 30 days)
   get no fan-out at all and are rebuilt this way on return, which also halves fan-out volume.

7. Hot posts: a celebrity post read by millions makes post:{id} a hot key on one Redis shard. The feed
   service keeps a 5-second in-process cache for the top few thousand posts, and deletes are broadcast to
   clear it.

8. What breaks first at 10x (100M readers): feed cache memory (1.28 TB). Keep feeds only for users active in
   the last 7 days, cut to 100 ids, and lower the celebrity threshold so fan-out writes stay bounded.`,
    deepDiveNotes: [
      'Fan-out is idempotent: ZADD of the same post_id with the same score is a no-op, so a fan-out worker can crash and Kafka can redeliver without creating duplicates in the feed of any reader.',
      'Ordering guarantee: posts appear in creation order by id; a post whose fan-out is slow appears in the right position when it lands, which can be below what the user already scrolled past. Acceptable for a chronological feed and the reason we do not promise "you saw everything".',
      'Read-your-own-writes: the author sees their post immediately because the feed service always merges the newest posts of the author, independent of fan-out lag.',
      'Ranked feed with stable pagination (stretch): on the first page, rank ~500 candidates once and store the ordered id list as a snapshot for 30 minutes; later pages are offsets into that snapshot, so rank changes never duplicate or skip items. Refresh creates a new snapshot.',
      'Celebrity threshold is a cost curve: below it fan-out writes are cheaper than read merges; above it the read merge is cheaper. Measure both and move the threshold; hysteresis prevents an account flapping between modes.',
    ],
  },
  'sd-design-a-job-scheduler': {
    title: 'Reference Blueprint: Distributed Job Scheduler with Leases and Fencing',
    scaleAssumptions: [
      'Given: 1M scheduled job runs/day = 1,000,000 / 86,400 = ~11.6 runs/s average; runs take seconds to minutes (assume mean 30 s, p99 10 min).',
      "Average concurrency (Little's law): 11.6 runs/s x 30 s = ~350 runs in flight.",
      'Cron is bursty: assume 100,000 runs are due at 00:00 IST (daily reports, renewals). Starting them within 60 s needs ~1,700 claims/s, and they need 100,000 x 30 s = 3,000,000 slot-seconds of work.',
      'Worker capacity: with 2,000 slots (100 workers x 20 slots) that burst drains in 3,000,000 / 2,000 = 1,500 s = 25 min; finishing within 10 min needs 3,000,000 / 600 = 5,000 slots, so workers pre-scale at 23:50 (the spike is predictable).',
      'Storage: 1M runs/day x ~500 B = 500 MB/day = ~180 GB/year; keep 30 days hot (~15 GB) in monthly partitions, archive the rest. Job definitions: ~200k rows, negligible.',
      'Database writes per run: claim (batched 50 per query), ~2 heartbeats, 1 completion = ~4M writes/day (~46/s average); at the midnight burst ~1,700 completions/s plus ~330 heartbeats/s, well within one Postgres primary.',
      'Timing target: a run starts within 5 s of its scheduled time when capacity is free; fairness and pre-scaling cover the bursts.',
    ],
    architectureDiagram: `flowchart LR
  Client["Tenants: API and console"] --> API["Scheduler API"]
  API --> DB[("Postgres: jobs, job_runs")]
  Planner["Planner x2: materialise due runs"] --> DB
  Workers["Worker fleet: claim, heartbeat, run handler, complete"] -->|"claim with FOR UPDATE SKIP LOCKED"| DB
  Workers -->|"heartbeat with fencing token"| DB
  Reaper["Reaper: expired leases to retry or failed"] --> DB
  Workers -->|"side effects with run_id as idempotency key"| Downstream["Downstream services"]
  DB --> Metrics["Metrics: lag, queue depth, failures per tenant"]
  Autoscaler["Autoscaler: queue depth and cron calendar"] --> Workers`,
    dataModel: `STORE CHOICE
Postgres: claiming work safely needs row locks (FOR UPDATE SKIP LOCKED), conditional updates for leases
and fencing, and unique constraints for planner idempotency. ~12 runs/s average and ~2,000 writes/s at the
midnight peak fit one primary with a synchronous standby. At 10x, partition job_runs by hash(job_id) into N
partitions, each claimed by its own worker group.

TABLE jobs
  job_id          UUID PRIMARY KEY
  tenant_id       BIGINT NOT NULL
  handler         TEXT NOT NULL          -- e.g. "send-invoice-reminders"
  payload         JSONB NOT NULL
  schedule_type   TEXT NOT NULL          -- ONE_TIME | CRON
  cron_expr       TEXT NULL              -- "0 9 * * MON-FRI"
  timezone        TEXT NULL              -- IANA name, e.g. "Asia/Kolkata", "America/New_York"
  next_fire_at    TIMESTAMPTZ NULL       -- always stored in UTC
  overlap_policy  TEXT NOT NULL          -- SKIP (default) | QUEUE_ONE | ALLOW
  max_attempts    SMALLINT NOT NULL DEFAULT 3
  timeout_seconds INT NOT NULL DEFAULT 600
  status          TEXT NOT NULL          -- ACTIVE | PAUSED | CANCELLED
  INDEX (next_fire_at) WHERE status = 'ACTIVE'                    -- planner scan
  INDEX (tenant_id, created_at DESC)

TABLE job_runs                            -- monthly partitions
  run_id            UUID PRIMARY KEY
  job_id            UUID NOT NULL
  tenant_id         BIGINT NOT NULL
  scheduled_at      TIMESTAMPTZ NOT NULL
  state             TEXT NOT NULL        -- QUEUED, RUNNING, SUCCEEDED, FAILED, TIMED_OUT, CANCELLED, SKIPPED
  attempt           SMALLINT NOT NULL DEFAULT 0
  lease_owner       TEXT NULL            -- worker id
  lease_expires_at  TIMESTAMPTZ NULL
  fencing_token     BIGINT NOT NULL DEFAULT 0   -- +1 on every claim
  started_at, finished_at TIMESTAMPTZ
  error             TEXT NULL
  UNIQUE (job_id, scheduled_at)                                   -- planner can run twice safely
  INDEX (scheduled_at) WHERE state = 'QUEUED'                     -- claim query
  INDEX (lease_expires_at) WHERE state = 'RUNNING'                -- reaper
  INDEX (job_id, scheduled_at DESC)                               -- execution history
  UNIQUE INDEX one_running ON job_runs(job_id) WHERE state = 'RUNNING' AND exclusive   -- overlap guard
  (exclusive BOOLEAN is copied from overlap_policy at materialisation)

PLANNER (every second, two instances)
  SELECT ... FROM jobs WHERE status = 'ACTIVE' AND next_fire_at <= now() + interval '30 seconds'
    ORDER BY next_fire_at LIMIT 500 FOR UPDATE SKIP LOCKED;
  INSERT INTO job_runs (...) VALUES (...) ON CONFLICT (job_id, scheduled_at) DO NOTHING;
  UPDATE jobs SET next_fire_at = next_cron_time(cron_expr, timezone, next_fire_at) WHERE job_id = ...;

CLAIM (each worker, when it has free slots)
  UPDATE job_runs SET state = 'RUNNING', lease_owner = :worker, attempt = attempt + 1,
         fencing_token = fencing_token + 1, lease_expires_at = now() + interval '60 seconds', started_at = now()
   WHERE run_id IN (SELECT run_id FROM job_runs WHERE state = 'QUEUED' AND scheduled_at <= now()
                    ORDER BY scheduled_at LIMIT :freeSlots FOR UPDATE SKIP LOCKED)
  RETURNING run_id, job_id, fencing_token, attempt;`,
    apiDesign: `POST /v1/jobs
  Headers: Idempotency-Key: 6a0d...
  { "handler": "send-invoice-reminders", "payload": { "segment": "overdue" },
    "schedule": { "type": "CRON", "cron": "0 9 * * MON-FRI", "timezone": "Asia/Kolkata" },
    "overlapPolicy": "SKIP", "maxAttempts": 3, "timeoutSeconds": 600 }
  201 { "jobId": "j_81", "nextFireAt": "2026-12-17T03:30:00Z" }
  400 invalid cron or timezone | 409 same Idempotency-Key with a different body | 429 tenant job quota reached
  One-time: "schedule": { "type": "ONE_TIME", "runAt": "2026-12-20T10:00:00Z" }

DELETE /v1/jobs/{jobId}
  202 { "status": "CANCELLED", "runningRunId": "r_9" }   -- future runs stop; the running one is asked to stop
  404

POST /v1/jobs/{jobId}/pause    200        POST /v1/jobs/{jobId}/resume    200

GET /v1/jobs/{jobId}/runs?cursor=...&limit=50
  200 { "runs": [ { "runId": "r_9", "scheduledAt": "...", "state": "SUCCEEDED", "attempt": 2,
                   "startedAt": "...", "finishedAt": "...", "error": null } ], "nextCursor": "..." }

WORKER PROTOCOL (internal)
POST /internal/runs/claim         { "workerId": "w-17", "freeSlots": 20, "handlers": ["send-invoice-reminders"] }
  200 { "runs": [ { "runId": "r_9", "jobId": "j_81", "payload": {...}, "attempt": 1, "fencingToken": 41,
                    "leaseExpiresAt": "..." } ] }
POST /internal/runs/{runId}/heartbeat   { "fencingToken": 41 }
  200 { "leaseExpiresAt": "...", "cancelRequested": false } | 409 LEASE_LOST (stop work, do not commit)
POST /internal/runs/{runId}/complete    { "fencingToken": 41, "outcome": "SUCCEEDED" | "FAILED", "error": null }
  200 | 409 LEASE_LOST (another attempt owns this run now)`,
    bottlenecksAndTradeoffs: `1. Scheduled time is not ownership. A row in QUEUED says when to run; a lease says who is running it and
   until when. Workers heartbeat every 15 s to extend a 60 s lease. If a worker crashes, the reaper sees
   lease_expires_at in the past and sets the run back to QUEUED with backoff (attempt < max_attempts) or
   FAILED. Recovery time after a crash is at most one lease (60 s) plus the reaper interval (10 s).

2. Fencing stale workers. A worker paused by a long GC or a network partition may wake up after its lease
   expired and another worker claimed the run. Every claim increments fencing_token, and heartbeat and
   complete are conditional (WHERE run_id = ? AND fencing_token = ?), so the stale worker gets 409 and its
   late result is discarded. Downstream systems that support it receive the token too and reject writes
   with a lower token.

3. Lost acknowledgement (the review question). If a worker finishes but its complete call is lost, the lease
   expires and the run executes again. The scheduler therefore promises at-least-once execution, and the
   handler contract is: the side effect must be idempotent keyed by run_id (the same across attempts), e.g.
   "INSERT ... ON CONFLICT (run_id) DO NOTHING" or passing run_id as the Idempotency-Key to a payment or email
   API. Exactly-once effect = at-least-once execution + idempotent handler.

4. Overlapping recurring runs are a per-job policy. SKIP (default): if the previous run is still RUNNING
   when the next fire time comes, the new run is recorded as SKIPPED. QUEUE_ONE: at most one waiting run.
   ALLOW: runs may overlap. The planner applies the policy (a run of the job already QUEUED or RUNNING means
   the new one is SKIPPED), and the partial unique index on (job_id) WHERE state = RUNNING AND exclusive is the
   backstop that makes overlap impossible even with two planners or workers racing; a claim that hits it is
   retried without that row.

5. Claiming at scale: FOR UPDATE SKIP LOCKED lets 100 workers claim different rows without blocking each
   other, and batches of up to 20 per worker keep the midnight burst at ~100 claim queries/s.

6. Tenant fairness (stretch). One tenant scheduling 80,000 runs at midnight must not starve others. Cap
   running runs per tenant (e.g. 200) and claim in weighted round-robin across tenants with queued work
   (ORDER BY the tenant's running count, then scheduled_at), so small tenants still start on time.

7. What breaks first at 10x (10M runs/day, 1M due at midnight): the single job_runs table and claim query.
   Hash-partition runs into 16 partitions with a worker group per partition, or move dispatch to a queue
   (the planner publishes runs to Kafka, workers still use DB leases). Pre-scaling from the cron calendar
   matters more than raw throughput.

8. Timeouts: a run over timeout_seconds is marked TIMED_OUT by the reaper and its lease is revoked; the
   worker learns on its next heartbeat (409) and must abort the handler.`,
    deepDiveNotes: [
      'Daylight-saving (stretch): store cron + IANA timezone and compute next_fire_at in that zone. In the spring-forward gap (02:30 does not exist) run at the next valid instant; in the fall-back overlap (01:30 happens twice) run once, at the first occurrence. India has no DST, but tenants in other zones do.',
      'Planner idempotency comes from UNIQUE (job_id, scheduled_at): two planners, a retry, or a crash between the INSERT and the next_fire_at UPDATE all converge to one run per fire time.',
      'Misfire policy after an outage: if the scheduler was down for 2 hours, an hourly job either runs once now (coalesce, default) or runs all missed times (catch-up); without an explicit policy a restart floods workers.',
      'Cancellation is cooperative: DELETE marks the job CANCELLED and sets cancelRequested on its running run, which the worker sees on the next heartbeat; killing a thread mid-write would leave side effects half-done.',
      'Why not just a queue with visibility timeouts: queues lack history, overlap rules and fencing tokens; we use the database as the source of truth and could add a queue later only as a faster wake-up signal.',
    ],
  },
  'sd-design-a-video-streaming-platform': {
    title: 'Reference Blueprint: On-Demand Video Upload, Transcoding and Adaptive Playback',
    scaleAssumptions: [
      'Given: 100,000 concurrent viewers averaging 3 Mbps. Delivery bandwidth = 100,000 x 3 Mbps = 300,000 Mbps = 300 Gbps at peak.',
      'In bytes: 300 Gbps = 37.5 GB/s = 37.5 x 3,600 = ~135 TB per peak hour. If average concurrency over a day is 40% of peak: 0.4 x 37.5 GB/s x 86,400 s = ~1.3 PB/day of egress, almost all of it from CDNs.',
      'CDN offload: with a 95% hit ratio, origin serves 5% of 300 Gbps = 15 Gbps at peak. Segment requests: one 4 s segment per viewer every 4 s = 100,000 / 4 = 25,000 req/s at the edge, ~1,250 req/s at origin.',
      'Uploads (assumed): 10,000 videos/day, average 10 min, average source file 1 GB = 10 TB/day of sources = ~116 MB/s (~0.9 Gbps) of upload bandwidth on average.',
      'Rendition ladder (H.264): 240p 0.4, 360p 0.8, 480p 1.4, 720p 2.8, 1080p 5.0 Mbps = 10.4 Mbps total. A 10-min video = 600 s x 10.4 Mb/s = 6,240 Mb = 780 MB for all renditions vs 375 MB for 1080p alone: the ladder costs ~2.1x the top rendition.',
      'Rendition storage: 10,000 x 780 MB = 7.8 TB/day = ~2.85 PB/year; sources (10 TB/day) move to an archive tier after 30 days.',
      'Transcoding (rough assumption: ~1 vCPU-minute per minute of video per rendition): 10,000 x 10 min x 5 renditions = 500,000 vCPU-min/day = ~8,300 vCPU-hours/day = ~350 vCPUs busy on average, run on autoscaled spot capacity.',
      'Watch progress: a heartbeat every 30 s per viewer = 100,000 / 30 = ~3,300 writes/s; session starts at an average 20-minute session = 100,000 / 1,200 = ~83/s.',
    ],
    architectureDiagram: `flowchart LR
  Creator["Creator app"] --> UploadAPI["Upload API: presigned multipart"]
  Creator -->|"parts"| Raw[("Object storage: raw sources")]
  Raw -->|"upload complete event"| Orchestrator["Pipeline orchestrator"]
  Orchestrator --> Meta[("Postgres: videos, renditions, tasks")]
  Orchestrator --> TaskQ["Task queue: chunk x rendition"]
  TaskQ --> Encoders["Transcode workers, autoscaled spot"]
  Encoders --> Media[("Object storage: CMAF segments, playlists")]
  Encoders --> Orchestrator
  Orchestrator -->|"publish when minimum ladder is ready"| Meta
  Viewer["Viewer apps: TV, mobile, web"] --> PlayAPI["Playback API: entitlement, signed token, CDN choice"]
  PlayAPI --> Meta
  Viewer -->|"manifests and segments"| CDNA["CDN A"]
  Viewer -.->|"fallback"| CDNB["CDN B"]
  CDNA --> Shield["Origin shield per region"]
  CDNB --> Shield
  Shield --> Media
  Viewer -->|"progress every 30 s"| Progress["Progress service"]
  Progress --> ProgDB[("Wide-column store: watch progress")]`,
    dataModel: `STORE CHOICE
Video bytes in object storage (cheap, durable, served via CDN). Metadata and the processing state machine
in Postgres: ~10,000 new videos/day and ~50 tasks each is small, and per-task conditional updates make retries
safe. Watch progress is a high-rate, last-write-wins key-value write (~3,300/s), so a wide-column store keyed by
user fits better than Postgres.

VIDEO STATE MACHINE
  UPLOADING -> PROCESSING -> READY (minimum ladder 360p + 720p done) -> FULLY_READY (all renditions)
  PROCESSING -> FAILED (a mandatory rendition failed after retries)     any -> BLOCKED (policy takedown)
  Only READY and FULLY_READY videos are playable or listed.

TABLE videos
  video_id          UUID PRIMARY KEY
  owner_id          BIGINT NOT NULL
  title             TEXT NOT NULL
  status            TEXT NOT NULL
  visibility        TEXT NOT NULL        -- PUBLIC | UNLISTED | PRIVATE
  duration_ms       INT NULL
  source_key        TEXT NOT NULL        -- raw/{video_id}/source
  manifest_version  INT NOT NULL DEFAULT 0   -- master_v{n}.m3u8, bumped when renditions are added
  published_at, created_at TIMESTAMPTZ
  INDEX (owner_id, created_at DESC)
  INDEX (status, updated_at) WHERE status = 'PROCESSING'      -- stuck-pipeline alarm

TABLE renditions
  video_id      UUID
  rendition     TEXT                     -- '240p' ... '1080p'
  bitrate_kbps  INT NOT NULL
  mandatory     BOOLEAN NOT NULL         -- 360p and 720p
  status        TEXT NOT NULL            -- PENDING | RUNNING | READY | FAILED
  chunks_total  INT NOT NULL
  chunks_done   INT NOT NULL DEFAULT 0
  playlist_key  TEXT NULL
  PRIMARY KEY (video_id, rendition)

TABLE transcode_tasks
  task_id           UUID PRIMARY KEY
  video_id          UUID NOT NULL
  rendition         TEXT NOT NULL
  chunk_index       INT NOT NULL         -- 2-minute chunks, cut on keyframes
  state             TEXT NOT NULL        -- QUEUED | RUNNING | DONE | FAILED
  attempt           SMALLINT NOT NULL DEFAULT 0
  lease_expires_at  TIMESTAMPTZ NULL
  UNIQUE (video_id, rendition, chunk_index)                 -- re-planning is idempotent
  INDEX (state, lease_expires_at)                           -- lease reaper

TABLE watch_progress (wide-column)
  PRIMARY KEY ((user_id), video_id)  position_ms INT, device_id TEXT, updated_at TIMESTAMP
  -- write with USING TIMESTAMP = client event time so the latest position wins across devices

OBJECT LAYOUT (segments are immutable; only master playlists change)
  media/{video_id}/{rendition}/init.mp4, seg_00001.m4s ... seg_00150.m4s, index.m3u8
  media/{video_id}/master_v{n}.m3u8 (HLS) and manifest_v{n}.mpd (DASH), listing only READY renditions`,
    apiDesign: `POST /v1/videos
  { "title": "Goa trip vlog", "sizeBytes": 1073741824, "contentType": "video/mp4" }
  201 { "videoId": "v_81", "uploadId": "up_4", "partSize": 16777216, "parts": [ { "partNumber": 1, "url": "..." } ] }
  413 over the size limit | 403 upload quota

POST /v1/videos/{videoId}/upload-complete
  { "parts": [ { "partNumber": 1, "etag": "..." } ] }
  202 { "status": "PROCESSING" } | 409 missing parts

GET /v1/videos/{videoId}
  200 { "videoId": "v_81", "status": "READY", "durationMs": 600000,
        "renditions": [ { "name": "720p", "status": "READY" }, { "name": "1080p", "status": "RUNNING" } ] }

GET /v1/videos/{videoId}/playback
  200 { "manifestUrl": "https://cdn-a.example.in/v/v_81/master_v2.m3u8",
        "token": "exp=1765900000~acl=/v/v_81/*~hmac=...", "expiresAt": "2026-12-16T16:00:00Z",
        "fallbackBaseUrls": ["https://cdn-b.example.in"], "resumePositionMs": 312000 }
  403 private or not entitled | 404 | 409 { "error": "NOT_READY" } | 451 not available in this region

PUT /v1/me/progress/{videoId}
  { "positionMs": 318000, "deviceId": "tv_living_room", "clientTs": "2026-12-16T14:05:30Z" }
  204 | 400 position beyond duration`,
    bottlenecksAndTradeoffs: `1. Upload and processing are separate from playback. Uploads go to a raw bucket; transcoding is an async
   pipeline; playback only ever reads finished segments through CDNs. A transcoding backlog delays new videos
   but cannot slow playback of existing ones.

2. Parallel, retryable transcoding. The source is split into 2-minute chunks on keyframes; each (chunk,
   rendition) is a task with a lease, so a 10-minute video becomes 5 x 5 = 25 tasks and finishes in minutes.
   A failed task is retried up to 3 times on another worker (spot instances get reclaimed, which looks exactly
   like a crash). Tasks are idempotent: output keys are deterministic, so a retry overwrites the same object.

3. Partial renditions (the review question). The video becomes READY as soon as the mandatory 360p and 720p
   renditions are complete, with a master playlist listing only those. When 1080p finishes, a new
   master_v{n+1} is written and manifest_version bumped; players starting after that see 1080p, players already
   watching keep their old manifest, and nothing breaks. If an optional rendition fails permanently, it is
   simply never listed. If a mandatory one fails, the video is FAILED and the creator is told why.

4. Cache behaviour: segments are immutable and cached for a year (Cache-Control: max-age=31536000, immutable);
   master playlists are versioned by name, so they can be cached too and never need purging. The signed token
   is excluded from the CDN cache key, so one cached copy serves every entitled viewer.

5. Access control: the playback API checks entitlement, then issues a token scoped to /v/{videoId}/* that
   expires in a few hours; the CDN edge validates the HMAC before serving. Paid content adds DRM licences on top,
   because tokens stop hotlinking but not a viewer re-uploading decrypted segments.

6. Geographically distributed viewers: multi-CDN with points of presence in metros and tier-2 cities, an origin
   shield per region so each segment is fetched from origin roughly once per region, and media replicated to a
   second region. Adaptive bitrate in the player drops to 360p or 240p on weak mobile networks instead of
   stalling.

7. Regional CDN outage (stretch): the player retries a failed segment on the fallback CDN base URL; DNS-level
   steering moves new sessions within minutes. The danger is a cold cache on the second CDN sending a surge
   to origin, so the origin shield absorbs it and popular titles are pre-warmed on both CDNs.

8. Cost and what breaks at 10x (1M viewers = 3 Tbps): CDN capacity and price. Levers: per-title encoding
   (cartoons need far fewer bits than sports), newer codecs (HEVC/AV1) for devices that support them, caches
   embedded inside ISPs, and dropping 1080p for long-tail videos nobody watches at that quality.`,
    deepDiveNotes: [
      'Why 4-second segments: shorter segments switch quality faster and start faster, but mean more requests and less efficient compression; 4-6 s with a keyframe at every segment start is the usual balance for VOD.',
      'Storing the ladder vs packaging on the fly: store CMAF fragments once and generate HLS or DASH manifests just in time, instead of storing both formats; it halves storage for multi-format delivery.',
      'Resumable playback across devices (stretch): progress is keyed by (user, video) with last-write-wins on client event time, so the phone picks up where the TV stopped; writes are throttled to one per 30 s per session.',
      'Stuck pipelines are detected, not assumed away: any video in PROCESSING longer than 3x its expected time raises an alert, and the reaper re-queues tasks whose leases expired.',
      'Startup latency budget: playback API ~50 ms, master playlist ~30 ms from cache, first segment at the lowest rendition ~100 ms; start low and let the player climb the ladder.',
    ],
  },
  'sd-design-a-ticket-booking-system': {
    title: 'Reference Blueprint: Reserved-Seat Booking for a High-Demand Sale',
    scaleAssumptions: [
      'Given: 50,000 users compete for 5,000 seats when sales open; a hold expires after 5 minutes.',
      'Outcome math: at an average of 2 seats per booking, at most 2,500 bookings succeed, so at least 47,500 users (95%) leave without tickets. The system must say "sold out" quickly and fairly, not just survive.',
      'Opening spike: if all 50,000 users click within 5 s, that is 10,000 hold requests/s. A waiting room admits 1,000 users/s into seat selection (all 50,000 admitted in 50 s), which bounds hold attempts to roughly 1,000-2,000/s.',
      'Seat map reads: 50,000 users refreshing every 2 s = 25,000 req/s. The availability of 5,000 seats is a 5,000-bit bitmap (625 bytes, ~5 KB as JSON with tiers), rebuilt once per second and served from a 1-second edge or Redis micro-cache.',
      'Data is tiny (5,000 seat rows x ~100 B = 500 KB); the problem is contention on the same rows, not size.',
      'Payments: at most 2,500 confirmations over ~5-10 minutes = ~4-8 payment callbacks/s.',
      'Availability target: no lost confirmed bookings (synchronous replica, RPO 0); a failed hold request is cheap to retry.',
    ],
    architectureDiagram: `flowchart LR
  User["Buyers"] --> Edge["CDN edge: static queue page, seat map micro-cache"]
  Edge --> WR["Waiting room: signed queue tokens, admits 1,000 users/s"]
  WR --> GW["API gateway: requires admission token, per-user limits"]
  GW --> SeatMap["Seat map service"]
  GW --> Booking["Booking service: holds, confirm, release"]
  SeatMap --> Snap[("Redis: availability bitmap per event, rebuilt every second")]
  Booking --> DB[("Postgres: seats, bookings, payments")]
  DB -.->|"snapshot every second"| Snap
  Booking --> Pay["Payment service"]
  Pay --> PSP["Payment provider"]
  PSP -->|"signed webhook"| Pay
  Pay --> Booking
  Sweeper["Expiry sweeper every 5 s"] --> DB
  Recon["Late-payment reconciler and refunds"] --> DB
  Recon --> PSP`,
    dataModel: `STORE CHOICE
Postgres. Correctness rests on row-level locks and conditional updates, and the hot set (5,000 rows) fits in
memory. Each high-demand event can live on its own shard, so one sale never slows another.

SEAT STATE MACHINE (per seat row)
  AVAILABLE -> HELD (booking_id, held_until = now + 5 min) -> BOOKED (payment confirmed)
  HELD -> AVAILABLE (released, or expired and swept)
  An expired HELD seat counts as available for new holds even before the sweeper runs.

TABLE seats
  event_id    BIGINT
  seat_id     TEXT                     -- "B-12"
  section     TEXT, row_label TEXT, price_tier SMALLINT
  state       TEXT NOT NULL            -- AVAILABLE | HELD | BOOKED
  booking_id  UUID NULL                -- the hold owner; doubles as the hold id
  held_until  TIMESTAMPTZ NULL
  version     BIGINT NOT NULL DEFAULT 0
  PRIMARY KEY (event_id, seat_id)

TABLE bookings
  booking_id       UUID PRIMARY KEY      -- created at hold time and stable through payment and refund
  event_id         BIGINT NOT NULL
  user_id          BIGINT NOT NULL
  seat_ids         TEXT[] NOT NULL       -- max 4
  amount_paise     BIGINT NOT NULL
  state            TEXT NOT NULL         -- HELD, CONFIRMED, EXPIRED, RELEASED, LATE_PAYMENT_REFUNDING, REFUNDED
  idempotency_key  TEXT NOT NULL
  held_until       TIMESTAMPTZ NOT NULL
  UNIQUE (user_id, idempotency_key)
  UNIQUE INDEX one_active_hold ON bookings(event_id, user_id) WHERE state = 'HELD'   -- one hold per buyer

TABLE booked_seats (event_id, seat_id, booking_id, PRIMARY KEY (event_id, seat_id))
  -- second, independent guarantee: a seat can be in exactly one confirmed booking

TABLE payments (payment_id PK, booking_id, provider_payment_id UNIQUE, amount_paise, status, created_at)

HOLD (one transaction, all seats or none)
  UPDATE seats SET state = 'HELD', booking_id = :b, held_until = now() + interval '5 minutes', version = version + 1
   WHERE event_id = :e AND seat_id = ANY(:seats)
     AND (state = 'AVAILABLE' OR (state = 'HELD' AND held_until < now()));
  -- if rows updated <> number of seats requested: ROLLBACK and return 409 with the seats that were taken

CONFIRM (on payment success, including a late one)
  UPDATE seats SET state = 'BOOKED', booking_id = :b, held_until = NULL
   WHERE event_id = :e AND seat_id = ANY(:seats)
     AND (   (state = 'HELD' AND booking_id = :b)            -- my hold, even if just past held_until
          OR state = 'AVAILABLE'                             -- swept after expiry, nobody took it
          OR (state = 'HELD' AND held_until < now()));       -- someone else's hold, also expired
  INSERT INTO booked_seats ...;  UPDATE bookings SET state = 'CONFIRMED' WHERE booking_id = :b AND state IN ('HELD','EXPIRED');
  -- if rows updated <> number of seats: ROLLBACK, booking goes to LATE_PAYMENT_REFUNDING`,
    apiDesign: `POST /v1/events/{eventId}/queue
  200 { "queueToken": "q.eyJ...", "position": 23817, "estimatedWaitSeconds": 24 }

GET /v1/events/{eventId}/queue/status?queueToken=q.eyJ...
  200 { "state": "WAITING", "position": 4120 }
  200 { "state": "ADMITTED", "accessToken": "a.eyJ...", "accessExpiresAt": "..." }   -- 10 min, bound to user + event

GET /v1/events/{eventId}/seats
  200 { "version": 1834, "generatedAt": "2026-12-16T10:00:03Z",
        "sections": [ { "id": "B", "tier": 2, "pricePaise": 450000, "availableBitmap": "Af8A..." } ] }
  Cache-Control: public, max-age=1

POST /v1/events/{eventId}/holds
  Headers: Authorization: Bearer <accessToken>, Idempotency-Key: 5c1e...
  { "seatIds": ["B-12", "B-13"] }
  201 { "bookingId": "bk_7f2", "seatIds": ["B-12", "B-13"], "heldUntil": "2026-12-16T10:05:41Z", "amountPaise": 900000 }
  409 { "error": "SEATS_UNAVAILABLE", "unavailable": ["B-13"] }
  409 { "error": "ACTIVE_HOLD_EXISTS", "bookingId": "bk_7a0" }
  400 more than 4 seats | 403 not admitted from the waiting room | 429

DELETE /v1/bookings/{bookingId}/hold        204 (seats return immediately)

POST /v1/bookings/{bookingId}/payment
  201 { "pspOrderId": "order_Q8", "amountPaise": 900000, "expiresAt": "2026-12-16T10:05:41Z" }   -- provider order expires with the hold
  410 { "error": "HOLD_EXPIRED" }

POST /v1/payments/webhook   (provider, signed)  200 after the confirm or refund decision is committed

GET /v1/bookings/{bookingId}
  200 { "state": "CONFIRMED", "seatIds": [...], "tickets": [ { "seatId": "B-12", "qr": "..." } ] }`,
    bottlenecksAndTradeoffs: `1. Proof that two buyers cannot confirm the same seat (the review question). A seat row carries one
   booking_id at a time. Holds and confirms are single UPDATE statements with the expected state in the
   WHERE clause, and Postgres takes a row lock per seat: when two transactions race for B-12, the second waits,
   then re-checks the WHERE clause against the committed row, finds booking_id changed, and updates 0 rows, so
   its whole transaction rolls back. Confirm succeeds only on seats held by this booking or free; a seat that is
   BOOKED, or held by someone else whose hold has not expired, updates 0 rows. booked_seats with PRIMARY KEY
   (event_id, seat_id) is an independent second lock on the same invariant.

2. Payment racing the 5-minute expiry. Expiry is lazy (an expired HELD seat is holdable by others) plus a
   sweeper that marks expired bookings EXPIRED and seats AVAILABLE. A payment that arrives late tries to
   confirm with booking_id = :b: if nobody else took the seats yet, the confirm succeeds (we keep the sale);
   if another buyer re-held any seat, 0 rows update and the booking goes to LATE_PAYMENT_REFUNDING, a refund is
   issued with idempotency key refund:{providerPaymentId}, and the buyer is notified. The provider order
   expiry equals held_until, so most late payments are refused by the provider before they happen.

3. Reconciliation: a job every minute queries the provider for bookings still HELD or EXPIRED with a payment
   attempt, and the daily settlement file catches any capture with no CONFIRMED booking. Both call the same
   idempotent confirm-or-refund handler as the webhook.

4. The opening spike. The waiting room is a static page at the CDN plus a token service (a Redis INCR gives
   each joiner a position; the token is signed so it cannot be forged or reused). Admission at a fixed rate
   turns 10,000 req/s into a steady load the database handles. The seat map is a 1-second snapshot, so 25,000
   reads/s never touch Postgres.

5. Hot seats: everyone wants the front rows, so most conflicts are on a few rows. Conflicts fail fast with the
   list of taken seats and a fresh map; a "best available" endpoint that picks seats server-side reduces
   collisions further.

6. Fairness against bots (stretch): one queue token per verified account (phone OTP), randomised positions for
   everyone who joined before the sale opened (so arriving at 09:59:59.9 does not beat 09:59:58), max 4 seats
   and one active hold per account, and the admission token is required by every booking API.

7. What breaks first at 10x (500,000 buyers for 5,000 seats): the waiting room join rate, not the database,
   because admission still caps hold traffic. Joins become 100k/s for a few seconds: stateless signed tokens
   and Redis INCR (100k+ ops/s per shard) cover it.

8. Failover during the sale: a synchronous replica means a confirmed booking is never lost; in-flight holds
   fail and clients retry with the same Idempotency-Key, which returns the existing hold if it committed.`,
    deepDiveNotes: [
      'Why not hold seats only in Redis: a Redis lock with TTL looks simpler, but confirm must still be atomic with the booking record, and a failover can lose a lock and let two buyers in; Postgres row locks keep one source of truth.',
      'All-or-nothing multi-seat holds: one UPDATE over ANY(:seats) and a row-count check; locking rows in a consistent order (sorted seat ids) avoids deadlocks when two buyers want overlapping pairs.',
      'Stable booking ids: booking_id is created at hold time and travels to the provider as the order receipt, so every webhook, retry and refund refers to the same booking even across expiry.',
      'Expired holds are available without waiting for the sweeper because the hold condition includes held_until < now(); the sweeper only tidies state for the seat map and for analytics.',
      'Observability during the sale: hold success rate, conflict rate per section, queue admission rate, and p99 hold latency; if the database p99 rises, lower the admission rate instead of letting requests pile up.',
    ],
  },
  'sd-design-a-parking-lot': {
    title: 'Reference Blueprint: Parking Lot (LLD)',
    scaleAssumptions: [
      'Use cases: a vehicle enters and gets a compatible free spot plus a unique ticket; on exit the fee is calculated, payment is taken, and only then is the spot released.',
      'Invariant 1: a spot has at most one active ticket at any moment, even when many entry gates allocate at the same time.',
      'Invariant 2: a ticket is charged at most once; a repeated exit request for a paid ticket returns the original receipt.',
      'Rules: two-wheelers use two-wheeler or compact spots, cars use compact or large, buses only large; smaller spots are preferred so small vehicles do not waste large ones.',
      'Errors are explicit: full lot (LotFullException), unknown or forged ticket (InvalidTicketException), declined payment (PaymentFailedException, spot stays occupied).',
      'Scale for sizing: 5 floors x 400 spots = 2,000 spots and ~10 gates; a linear scan per entry is fine at this size, and the free-list optimisation is noted for larger lots.',
    ],
    architectureDiagram: `classDiagram
  class ParkingLot {
    +enter(Vehicle vehicle) Ticket
    +quote(String ticketId) long
    +exit(String ticketId) Receipt
    +freeSpots(SpotType type) long
  }
  class ParkingSpot {
    +String id
    +int floor
    +SpotType type
    +tryOccupy(String ticketId) boolean
    +release(String ticketId) boolean
    +isFree() boolean
  }
  class Ticket {
    +String id
    +Vehicle vehicle
    +ParkingSpot spot
    +Instant entryTime
    +TicketStatus status
  }
  class Vehicle {
    +String registration
    +VehicleType type
  }
  class CompatibilityRules {
    +spotTypesFor(VehicleType type) List
  }
  class SpotAllocationStrategy {
    <<interface>>
    +candidates(VehicleType type, List spots, CompatibilityRules rules) List
  }
  class NearestFirstStrategy
  class PricingPolicy {
    <<interface>>
    +feePaise(Ticket ticket, Instant exitTime) long
  }
  class HourlyPricing
  class PaymentProcessor {
    <<interface>>
    +charge(String idempotencyKey, long amountPaise) boolean
  }
  class Receipt {
    +String ticketId
    +long feePaise
    +Instant exitTime
  }
  ParkingLot *-- ParkingSpot
  ParkingLot o-- Ticket
  ParkingLot --> SpotAllocationStrategy
  ParkingLot --> PricingPolicy
  ParkingLot --> PaymentProcessor
  ParkingLot --> CompatibilityRules
  SpotAllocationStrategy <|-- NearestFirstStrategy
  PricingPolicy <|-- HourlyPricing
  Ticket --> ParkingSpot
  Ticket --> Vehicle
  ParkingLot --> Receipt`,
    dataModel: `CLASSES, RESPONSIBILITIES AND STATE
ParkingLot (facade)        Owns the spots and the ticket registry; coordinates entry and exit. Holds no pricing
                           or allocation logic itself, only calls the injected policies.
ParkingSpot                Physical spot: id, floor, SpotType. Its only mutable state is occupantTicketId
                           (AtomicReference). tryOccupy is a compare-and-set from null, release is a CAS from the
                           expected ticket id: this is where "one spot, at most one active ticket" is enforced.
Vehicle (record)           Registration and VehicleType; immutable.
Ticket                     id, vehicle, spot, entryTime, status (ACTIVE -> PAID) and the receipt once paid.
CompatibilityRules         VehicleType -> ordered list of allowed SpotTypes. Adding an e-rickshaw or EV type is an
                           entry here (plus a rate in the pricing policy); nothing else changes.
SpotAllocationStrategy     Returns candidate spots in preference order. NearestFirstStrategy: lowest floor, then
                           smallest compatible spot type. Others: closest to exit gate, EV-charging first.
PricingPolicy              feePaise(ticket, exitTime). HourlyPricing: first hour flat plus every started hour,
                           per vehicle type (car: Rs 60 then Rs 40/hour). Money is integer paise.
PaymentProcessor           Port to UPI, card or FASTag; must be idempotent on the key "parking:{ticketId}".
Clock (java.time)          Injected so tests can move time forward and fees are deterministic.

STATE OF A SPOT:   FREE --tryOccupy(ticketId)--> OCCUPIED(ticketId) --release(ticketId)--> FREE
STATE OF A TICKET: ACTIVE --exit, payment ok--> PAID (receipt stored)
                   ACTIVE --exit, payment declined--> ACTIVE (spot still occupied, can retry)`,
    apiDesign: `public final class ParkingLot {
  public ParkingLot(List<ParkingSpot> spots, CompatibilityRules rules, SpotAllocationStrategy allocation,
                    PricingPolicy pricing, PaymentProcessor payments, Clock clock);
  public Ticket enter(Vehicle vehicle);          // throws LotFullException
  public long quote(String ticketId);            // fee if paid now; 0 if already paid; throws InvalidTicketException
  public Receipt exit(String ticketId);          // charges, then releases; idempotent for a paid ticket
                                                 // throws InvalidTicketException, PaymentFailedException
  public long freeSpots(SpotType type);          // display boards
}

public interface SpotAllocationStrategy {
  List<ParkingSpot> candidates(VehicleType type, List<ParkingSpot> spots, CompatibilityRules rules);
}
public interface PricingPolicy { long feePaise(Ticket ticket, Instant exitTime); }
public interface PaymentProcessor { boolean charge(String idempotencyKey, long amountPaise); }

public final class ParkingSpot {
  public boolean tryOccupy(String ticketId);     // CAS null -> ticketId
  public boolean release(String ticketId);       // CAS ticketId -> null; false if someone else holds it
}`,
    bottlenecksAndTradeoffs: `CONCURRENCY
- Two cars race for the last compact spot: both get the same candidate list, both call tryOccupy, and the
  AtomicReference CAS lets exactly one win. The loser moves to its next candidate or gets LotFullException.
  No global lock, so gates do not queue behind each other.
- Repeated or concurrent exit for one ticket: exit synchronizes on the ticket, so the payment call happens at
  most once; a second exit sees status PAID and returns the stored receipt. The payment key "parking:{ticketId}"
  makes even a retried network call safe on the provider side.
- Release happens only after a successful charge, so a declined payment never frees a spot that a car still
  occupies.
- In a database-backed version the same invariants become: UPDATE spots SET ticket_id = :t WHERE id = :s AND
  ticket_id IS NULL (1 row or try the next), and a partial unique index on tickets(spot_id) WHERE status = 'ACTIVE'.

EXTENSIBILITY (the review question)
- New vehicle type: add the enum value, its compatibility entry and its rate. Payment and allocation code do not
  change, because PricingPolicy and SpotAllocationStrategy only see types as data.
- New pricing (weekend flat rate, monthly passes): another PricingPolicy implementation, chosen at wiring time.

PATTERNS AND WHY
- Strategy for allocation and pricing: they change for business reasons independent of each other.
- Facade (ParkingLot): gates and payment kiosks call three methods and never touch spots directly.
- Dependency injection of Clock and PaymentProcessor: fee tests run in milliseconds with fixed times.

TRADE-OFFS
- The linear scan of candidates is O(spots) per entry: fine for 2,000 spots. For 50,000 spots keep a free list
  (ConcurrentLinkedDeque) per (floor, SpotType) and still use the CAS as the final guard, because a free list
  alone can hand the same spot to two gates.`,
    deepDiveNotes: [
      'Walk-through of two concurrent entries for the last LARGE spot: both threads see it as a candidate, thread A CAS null -> T1 succeeds, thread B CAS null -> T2 fails, B finds no other candidate and throws LotFullException. The demo in main runs exactly this race.',
      'Reservations (stretch): a reserved spot is occupied by a reservation id with an expiry; the allocation strategy skips reserved spots unless the entering vehicle presents that reservation, and a sweeper frees no-shows after the grace period.',
      'Accessible spots (stretch): a separate SpotType with an allocation priority list: accessible-permit vehicles try ACCESSIBLE first, everyone else never gets them, even when the lot is otherwise full.',
      'Lost ticket: look up the active ticket by vehicle registration (a secondary index on the registry) and charge a lost-ticket fee policy, which is just another PricingPolicy.',
      'Fee rounding: minutes are rounded up to started hours with integer arithmetic ((minutes + 59) / 60), never floating point, so Rs 140.00 is exactly 14,000 paise.',
    ],
    code: `import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.atomic.AtomicReference;

enum VehicleType { TWO_WHEELER, CAR, BUS }

enum SpotType { TWO_WHEELER, COMPACT, LARGE }

record Vehicle(String registration, VehicleType type) {}

/** One physical spot. The CAS on occupant enforces "at most one active ticket per spot". */
final class ParkingSpot {
    final String id;
    final int floor;
    final SpotType type;
    private final AtomicReference<String> occupantTicketId = new AtomicReference<>();

    ParkingSpot(String id, int floor, SpotType type) { this.id = id; this.floor = floor; this.type = type; }

    boolean isFree() { return occupantTicketId.get() == null; }
    boolean tryOccupy(String ticketId) { return occupantTicketId.compareAndSet(null, ticketId); }
    boolean release(String ticketId) { return occupantTicketId.compareAndSet(ticketId, null); }
}

/** Which spot types a vehicle may use, in order of preference. A new vehicle type is one entry here. */
final class CompatibilityRules {
    private final Map<VehicleType, List<SpotType>> allowed = new EnumMap<>(VehicleType.class);

    CompatibilityRules() {
        allowed.put(VehicleType.TWO_WHEELER, List.of(SpotType.TWO_WHEELER, SpotType.COMPACT));
        allowed.put(VehicleType.CAR, List.of(SpotType.COMPACT, SpotType.LARGE));
        allowed.put(VehicleType.BUS, List.of(SpotType.LARGE));
    }

    List<SpotType> spotTypesFor(VehicleType type) { return allowed.getOrDefault(type, List.of()); }
}

interface SpotAllocationStrategy {
    /** Candidates in the order they should be tried; the caller claims one atomically. */
    List<ParkingSpot> candidates(VehicleType type, List<ParkingSpot> spots, CompatibilityRules rules);
}

/** Lowest floor first, then preferred spot type, so small vehicles do not waste large spots. */
final class NearestFirstStrategy implements SpotAllocationStrategy {
    public List<ParkingSpot> candidates(VehicleType type, List<ParkingSpot> spots, CompatibilityRules rules) {
        List<ParkingSpot> result = new ArrayList<>();
        for (SpotType preferred : rules.spotTypesFor(type)) {
            for (ParkingSpot s : spots) if (s.type == preferred && s.isFree()) result.add(s);
        }
        result.sort((a, b) -> a.floor - b.floor); // stable: keeps type preference within a floor
        return result;
    }
}

interface PricingPolicy { long feePaise(Ticket ticket, Instant exitTime); }

/** First hour flat, then per started hour, per vehicle type. Rates live in data, not in code paths. */
final class HourlyPricing implements PricingPolicy {
    private final Map<VehicleType, long[]> rates = new EnumMap<>(VehicleType.class); // {firstHour, perExtraHour}

    HourlyPricing() {
        rates.put(VehicleType.TWO_WHEELER, new long[]{2_000, 1_000});
        rates.put(VehicleType.CAR, new long[]{6_000, 4_000});
        rates.put(VehicleType.BUS, new long[]{20_000, 15_000});
    }

    public long feePaise(Ticket t, Instant exitTime) {
        long minutes = Math.max(1, Duration.between(t.entryTime, exitTime).toMinutes());
        long startedHours = (minutes + 59) / 60;
        long[] r = rates.get(t.vehicle.type());
        return r[0] + Math.max(0, startedHours - 1) * r[1];
    }
}

interface PaymentProcessor {
    /** Must be idempotent on idempotencyKey: a retried charge returns the original result. */
    boolean charge(String idempotencyKey, long amountPaise);
}

enum TicketStatus { ACTIVE, PAID }

final class Ticket {
    final String id;
    final Vehicle vehicle;
    final ParkingSpot spot;
    final Instant entryTime;
    volatile TicketStatus status = TicketStatus.ACTIVE;
    volatile Receipt receipt;

    Ticket(String id, Vehicle vehicle, ParkingSpot spot, Instant entryTime) {
        this.id = id; this.vehicle = vehicle; this.spot = spot; this.entryTime = entryTime;
    }
}

record Receipt(String ticketId, String spotId, long feePaise, Instant exitTime) {}

class LotFullException extends RuntimeException { LotFullException(String m) { super(m); } }
class InvalidTicketException extends RuntimeException { InvalidTicketException(String m) { super(m); } }
class PaymentFailedException extends RuntimeException { PaymentFailedException(String m) { super(m); } }

/** Facade: entry allocates a spot and issues a ticket; exit prices, charges, then releases. */
final class ParkingLot {
    private final List<ParkingSpot> spots;
    private final CompatibilityRules rules;
    private final SpotAllocationStrategy allocation;
    private final PricingPolicy pricing;
    private final PaymentProcessor payments;
    private final Clock clock;
    private final Map<String, Ticket> tickets = new ConcurrentHashMap<>();

    ParkingLot(List<ParkingSpot> spots, CompatibilityRules rules, SpotAllocationStrategy allocation,
               PricingPolicy pricing, PaymentProcessor payments, Clock clock) {
        this.spots = List.copyOf(spots); this.rules = rules; this.allocation = allocation;
        this.pricing = pricing; this.payments = payments; this.clock = clock;
    }

    Ticket enter(Vehicle vehicle) {
        String ticketId = "T-" + UUID.randomUUID().toString().substring(0, 8);
        for (ParkingSpot spot : allocation.candidates(vehicle.type(), spots, rules)) {
            if (spot.tryOccupy(ticketId)) { // the CAS decides races for the last spot
                Ticket ticket = new Ticket(ticketId, vehicle, spot, clock.instant());
                tickets.put(ticketId, ticket);
                return ticket;
            }
        }
        throw new LotFullException("No free spot for " + vehicle.type());
    }

    long quote(String ticketId) {
        Ticket t = find(ticketId);
        return t.status == TicketStatus.PAID ? 0 : pricing.feePaise(t, clock.instant());
    }

    /** Idempotent: a repeated exit for a paid ticket returns the same receipt and never charges twice. */
    Receipt exit(String ticketId) {
        Ticket t = find(ticketId);
        synchronized (t) {
            if (t.status == TicketStatus.PAID) return t.receipt;
            Instant now = clock.instant();
            long fee = pricing.feePaise(t, now);
            if (!payments.charge("parking:" + t.id, fee)) throw new PaymentFailedException("Payment declined for " + t.id);
            t.receipt = new Receipt(t.id, t.spot.id, fee, now);
            t.status = TicketStatus.PAID;
            t.spot.release(t.id);
            return t.receipt;
        }
    }

    long freeSpots(SpotType type) { return spots.stream().filter(s -> s.type == type && s.isFree()).count(); }

    private Ticket find(String ticketId) {
        Ticket t = ticketId == null ? null : tickets.get(ticketId);
        if (t == null) throw new InvalidTicketException("Unknown ticket " + ticketId);
        return t;
    }
}

/** Test clock that the demo can move forward. */
final class MutableClock extends Clock {
    private Instant now;
    MutableClock(Instant start) { this.now = start; }
    void advance(Duration d) { now = now.plus(d); }
    public Instant instant() { return now; }
    public java.time.ZoneId getZone() { return ZoneOffset.UTC; }
    public Clock withZone(java.time.ZoneId zone) { return this; }
}

public class Main {
    public static void main(String[] args) throws Exception {
        List<ParkingSpot> spots = new ArrayList<>();
        spots.add(new ParkingSpot("G-2W-1", 0, SpotType.TWO_WHEELER));
        spots.add(new ParkingSpot("G-C-1", 0, SpotType.COMPACT));
        spots.add(new ParkingSpot("1-L-1", 1, SpotType.LARGE));

        Map<String, Integer> charges = new ConcurrentHashMap<>();
        PaymentProcessor fakeGateway = (key, amount) -> { charges.merge(key, 1, Integer::sum); return true; };
        MutableClock clock = new MutableClock(Instant.parse("2026-12-16T09:00:00Z"));
        ParkingLot lot = new ParkingLot(spots, new CompatibilityRules(), new NearestFirstStrategy(),
                new HourlyPricing(), fakeGateway, clock);

        Ticket car = lot.enter(new Vehicle("KA01AB1234", VehicleType.CAR));
        System.out.println("Car parked at " + car.spot.id + " with ticket " + car.id);

        // Two buses race for the single LARGE spot: exactly one wins.
        CountDownLatch start = new CountDownLatch(1);
        List<String> results = java.util.Collections.synchronizedList(new ArrayList<>());
        Runnable busEntry = () -> {
            try {
                start.await();
                results.add("parked at " + lot.enter(new Vehicle("MH12-" + Thread.currentThread().getName(), VehicleType.BUS)).spot.id);
            } catch (LotFullException e) {
                results.add("rejected: " + e.getMessage());
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        };
        Thread b1 = new Thread(busEntry), b2 = new Thread(busEntry);
        b1.start(); b2.start(); start.countDown(); b1.join(); b2.join();
        System.out.println("Last-spot race: " + results);
        if (results.stream().filter(r -> r.startsWith("parked")).count() != 1) throw new AssertionError("double allocation");

        // Fee after 2h10m: first hour 60.00 + 2 started extra hours x 40.00 = 140.00
        clock.advance(Duration.ofMinutes(130));
        System.out.println("Quote: Rs " + lot.quote(car.id) / 100.0);
        Receipt first = lot.exit(car.id);
        Receipt again = lot.exit(car.id); // repeated exit request
        System.out.println("Exit fee Rs " + first.feePaise() / 100.0 + ", repeated exit same receipt: " + (first == again)
                + ", charges sent: " + charges.get("parking:" + car.id));
        System.out.println("Free compact spots after exit: " + lot.freeSpots(SpotType.COMPACT));

        try { lot.exit("T-bogus"); } catch (InvalidTicketException e) { System.out.println("Rejected: " + e.getMessage()); }
    }
}`,
  },
  'sd-design-an-elevator-system': {
    title: 'Reference Blueprint: Elevator Bank (LLD)',
    scaleAssumptions: [
      'Use cases: hall calls (floor + UP/DOWN) from any floor, car calls (destination buttons) inside a car, and operator switches for emergency stop and out-of-service.',
      'State per car: current floor, direction (UP, DOWN, IDLE), door state (OPEN, CLOSED), mode (NORMAL, EMERGENCY_STOP, OUT_OF_SERVICE), load in kg, and pending stops split into car stops, up calls and down calls.',
      'Safety invariant 1: a car never moves unless doors are CLOSED and mode is NORMAL. The car enforces this itself; nothing outside can bypass it.',
      'Safety invariant 2: doors do not close while load exceeds capacity (680 kg in the demo), and an overloaded or nearly full car (90%) is not offered new hall calls.',
      'Liveness: every accepted call is eventually served. Within a car, LOOK scheduling bounds the wait to one round trip; across cars, unassignable calls wait in FIFO order and are retried every tick.',
      'Separation: dispatch policy (which car answers a hall call) is a strategy; movement and doors are a state machine inside the car. A dispatcher can add stops but cannot open, close or move anything.',
    ],
    architectureDiagram: `classDiagram
  class ElevatorBank {
    +submit(Input input) void
    +tick() List
    +car(int id) ElevatorCar
    +waitingCalls() int
  }
  class ElevatorCar {
    +int id
    +int capacityKg
    +floor() int
    +direction() Direction
    +door() DoorState
    +mode() CarMode
    +assign(HallCall call) void
    +pressFloor(int floor) void
    +board(int kg) void
    +alight(int kg) void
    +step(List events) Optional
    +moveOneFloor() void
    +releaseHallCalls() List
  }
  class DispatchStrategy {
    <<interface>>
    +choose(HallCall call, List cars) Optional
  }
  class NearestCarStrategy
  class DirectionAwareStrategy {
    +cost(ElevatorCar car, HallCall call) int
  }
  class HallCall {
    +int floor
    +Direction direction
  }
  class Input {
    <<interface>>
  }
  class HallPress
  class CarPress
  class EmergencySwitch
  class ServiceSwitch
  class Direction {
    <<enumeration>>
    UP
    DOWN
    IDLE
  }
  class DoorState {
    <<enumeration>>
    OPEN
    CLOSED
  }
  class CarMode {
    <<enumeration>>
    NORMAL
    EMERGENCY_STOP
    OUT_OF_SERVICE
  }
  ElevatorBank *-- ElevatorCar
  ElevatorBank --> DispatchStrategy
  ElevatorBank o-- HallCall
  DispatchStrategy <|-- NearestCarStrategy
  DispatchStrategy <|-- DirectionAwareStrategy
  Input <|-- HallPress
  Input <|-- CarPress
  Input <|-- EmergencySwitch
  Input <|-- ServiceSwitch
  ElevatorBank --> Input
  ElevatorCar --> Direction
  ElevatorCar --> DoorState
  ElevatorCar --> CarMode`,
    dataModel: `CLASSES, RESPONSIBILITIES AND STATE
ElevatorCar        The state machine for one car. State: floor, direction, door, mode, loadKg, doorTicks and three
                   TreeSets: carStops, upCalls, downCalls. Owns every safety rule: moveOneFloor() throws unless
                   doors are CLOSED and mode is NORMAL; doors stay open while overloaded; board/alight only with
                   doors open. Scheduling inside the car is LOOK: keep going while stops remain in the current
                   direction, then reverse.
DispatchStrategy   Picks a car for a hall call from the cars that accept hall calls. It only calls assign(),
                   which adds a floor to upCalls or downCalls.
  NearestCarStrategy       smallest |car floor - call floor|.
  DirectionAwareStrategy   cost = distance if idle or already heading to the caller in the caller's direction;
                           otherwise distance + 2 x floors left in its current sweep. Ties: fewer pending stops.
ElevatorBank       The controller. Inputs from button panels on many threads go into a ConcurrentLinkedQueue;
                   tick() runs on one thread: apply inputs, dispatch waiting calls oldest first, step every car.
                   Tracks waitingSince per lit hall button (a second press of a lit button is merged).
HallCall, Pickup   Value objects (records).

CAR STATE MACHINE (one step per tick)
  doors OPEN    -> count down doorTicks; at 0: overloaded ? stay OPEN : CLOSED ("doors closed" event)
  doors CLOSED  -> mode != NORMAL ? stay put
                 : stop wanted here ? ARRIVE (choose departure direction, clear served stop, doors OPEN)
                 : choose travel direction (LOOK) and moveOneFloor()
  Stop wanted here = a car stop on this floor, or a hall call in the current direction, or a hall call in the
  opposite direction when nothing remains ahead (the turnaround floor).

MODES
  NORMAL -> EMERGENCY_STOP (switch on: car halts, its hall calls go back to the bank for another car)
  EMERGENCY_STOP -> NORMAL (switch reset)
  any -> OUT_OF_SERVICE (hall calls reassigned, car stops cleared, ignores new calls) -> NORMAL`,
    apiDesign: `public final class ElevatorBank {
  public ElevatorBank(List<ElevatorCar> cars, DispatchStrategy strategy);
  public void submit(Input input);     // thread-safe: HallPress, CarPress, EmergencySwitch, ServiceSwitch
  public List<Pickup> tick();          // single simulation or controller thread; returns hall calls served
  public ElevatorCar car(int id);
  public int waitingCalls();
}

public final class ElevatorCar {
  public ElevatorCar(int id, int startFloor, int capacityKg);
  public int floor(); public Direction direction(); public DoorState door(); public CarMode mode();
  public boolean acceptsHallCalls();   // NORMAL and load < 90% of capacity
  public int sweepRemaining();         // floors left before it can reverse
  void assign(HallCall call);          // dispatcher entry point: only adds a stop
  void pressFloor(int floor);          // car button
  void board(int kg); void alight(int kg);   // throw IllegalStateException unless doors are open
  Optional<HallCall> step(List<String> events);
  void moveOneFloor();                 // throws IllegalStateException if doors open or mode not NORMAL
}

public interface DispatchStrategy { Optional<ElevatorCar> choose(HallCall call, List<ElevatorCar> cars); }

public record HallPress(int floor, Direction direction) implements Input {}
public record CarPress(int carId, int floor) implements Input {}
public record EmergencySwitch(int carId, boolean engaged) implements Input {}
public record ServiceSwitch(int carId, boolean outOfService) implements Input {}`,
    bottlenecksAndTradeoffs: `CONCURRENCY
- Many producers, one writer: buttons on 20 floors and 3 cars press at the same time, but they only enqueue
  immutable Input records into a ConcurrentLinkedQueue. Car state is touched by exactly one thread (the tick
  loop), so there are no locks inside ElevatorCar and no torn state such as "moving with doors half open".
- The same shape suits a production controller: one control loop per bank, events in, commands out.

SAFETY VS DISPATCH (the review question "can a car move with doors open?")
- No. moveOneFloor() checks door == CLOSED and mode == NORMAL and throws otherwise; step() only calls it after
  the door state machine has reached CLOSED. Dispatch strategies receive cars but can only call assign(); they
  have no method that moves a car or touches doors. The demo calls moveOneFloor() with doors open and prints
  the refusal.

STARVATION
- Inside a car, LOOK serves every stop ahead before reversing, so a call waits at most one full sweep up and
  down, no matter how busy the other direction is.
- Across cars, calls that no car can take (all full or out of service) stay in a FIFO deque and are retried
  first on the next tick. An aging rule is the next step: calls waiting more than N ticks get dispatched to the
  car with the fewest pending stops even if it is not the cheapest.
- Morning up-peak (everyone at the lobby going UP) favours one direction; direction-aware cost stops cars from
  being sent against their sweep, which is why its average and maximum waits are lower in the simulation.

CAPACITY, EMERGENCY, OUT OF SERVICE
- Overload: doors stay open and an event is raised until someone steps out.
- Emergency stop: the car freezes; its hall calls are released back to the bank so other cars answer them.
- Out of service: same release, plus car stops cleared and no new calls accepted.

PATTERNS AND WHY
- Strategy (DispatchStrategy) so policies can be compared and swapped without touching safety logic.
- State machine inside ElevatorCar (an enum-driven state, not the State pattern classes, because the car has
  few states and the transitions read clearly in one step() method).
- Command objects (Input records) for a thread-safe, replayable event stream: a recorded input log can
  re-run a whole day of traffic deterministically.`,
    deepDiveNotes: [
      'Simulation (stretch) in main: the same seeded arrival stream is run under both strategies; with 3 cars and 10 floors direction-aware dispatch gives a lower average and maximum wait than nearest-car, because nearest-car often assigns a car that is moving away.',
      'Why three TreeSets instead of one: an UP call at floor 5 should not stop a car passing 5 on its way down; splitting by direction lets the car stop only for calls it can actually serve on this sweep.',
      'Destination dispatch is a natural extension: passengers enter their floor at the lobby, the dispatcher groups people by destination and assigns cars, and ElevatorCar does not change at all.',
      'Tick-based time keeps tests deterministic: travel time per floor and door time are tick counts, so a unit test can assert "arrives at floor 7 on tick 3" without sleeping.',
      'Fire service mode is one more CarMode: all cars return to the lobby and ignore hall calls, implemented as a mode transition plus a single forced car stop, again without changing dispatch.',
    ],
    code: `import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.Deque;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Random;
import java.util.TreeSet;
import java.util.concurrent.ConcurrentLinkedQueue;

enum Direction { UP, DOWN, IDLE }

enum DoorState { OPEN, CLOSED }

enum CarMode { NORMAL, EMERGENCY_STOP, OUT_OF_SERVICE }

record HallCall(int floor, Direction direction) {}

/** Inputs arrive from many threads (buttons, fire panel) and are applied by the single tick thread. */
interface Input {}
record HallPress(int floor, Direction direction) implements Input {}
record CarPress(int carId, int floor) implements Input {}
record EmergencySwitch(int carId, boolean engaged) implements Input {}
record ServiceSwitch(int carId, boolean outOfService) implements Input {}

record Pickup(int carId, HallCall call, long waitedTicks) {}

/**
 * Movement and door state machine for one car. It owns every safety rule (no movement with doors
 * open, no door close when overloaded, no movement unless NORMAL); dispatch only adds stops.
 * Scheduling inside the car is LOOK: finish all stops in the current direction, then reverse.
 */
final class ElevatorCar {
    static final int DOOR_TICKS = 2;
    final int id;
    final int capacityKg;
    private int floor;
    private int loadKg;
    private int doorTicks;
    private Direction direction = Direction.IDLE;
    private DoorState door = DoorState.CLOSED;
    private CarMode mode = CarMode.NORMAL;
    private final TreeSet<Integer> carStops = new TreeSet<>();
    private final TreeSet<Integer> upCalls = new TreeSet<>();
    private final TreeSet<Integer> downCalls = new TreeSet<>();

    ElevatorCar(int id, int startFloor, int capacityKg) { this.id = id; this.floor = startFloor; this.capacityKg = capacityKg; }

    int floor() { return floor; }
    Direction direction() { return direction; }
    DoorState door() { return door; }
    CarMode mode() { return mode; }
    int pendingStops() { return carStops.size() + upCalls.size() + downCalls.size(); }
    boolean acceptsHallCalls() { return mode == CarMode.NORMAL && loadKg < capacityKg * 9 / 10; }

    /** Floors still to travel before this car can reverse; used by direction-aware dispatch. */
    int sweepRemaining() {
        if (direction == Direction.UP) return Math.max(0, maxStop() - floor);
        if (direction == Direction.DOWN) return Math.max(0, floor - minStop());
        return 0;
    }

    void assign(HallCall c) { (c.direction() == Direction.UP ? upCalls : downCalls).add(c.floor()); }

    void pressFloor(int f) {
        if (mode != CarMode.NORMAL) return;
        if (f != floor || door == DoorState.CLOSED) carStops.add(f);
    }

    void board(int kg) { requireDoorsOpen(); loadKg += kg; }
    void alight(int kg) { requireDoorsOpen(); loadKg = Math.max(0, loadKg - kg); }

    void engageEmergency(boolean on) {
        if (on && mode == CarMode.NORMAL) mode = CarMode.EMERGENCY_STOP;
        else if (!on && mode == CarMode.EMERGENCY_STOP) mode = CarMode.NORMAL;
    }

    void setOutOfService(boolean out) {
        mode = out ? CarMode.OUT_OF_SERVICE : CarMode.NORMAL;
        if (out) { carStops.clear(); direction = Direction.IDLE; }
    }

    /** Removes hall calls so the bank can give them to another car. */
    List<HallCall> releaseHallCalls() {
        List<HallCall> out = new ArrayList<>();
        upCalls.forEach(f -> out.add(new HallCall(f, Direction.UP)));
        downCalls.forEach(f -> out.add(new HallCall(f, Direction.DOWN)));
        upCalls.clear();
        downCalls.clear();
        return out;
    }

    /** One tick of the state machine. Returns the hall call served if the car opened its doors for one. */
    Optional<HallCall> step(List<String> events) {
        if (door == DoorState.OPEN) {
            if (--doorTicks > 0) return Optional.empty();
            if (loadKg > capacityKg) {
                doorTicks = 1;
                events.add("car " + id + " overloaded (" + loadKg + " kg): doors held open");
                return Optional.empty();
            }
            door = DoorState.CLOSED;
            events.add("car " + id + " doors closed at " + floor);
            return Optional.empty();
        }
        if (mode != CarMode.NORMAL) return Optional.empty();
        if (shouldStopHere()) return arrive(events);
        direction = travelDirection();
        if (direction != Direction.IDLE) moveOneFloor();
        return Optional.empty();
    }

    /** Package-private so a test can prove the guard: a car never moves with doors open. */
    void moveOneFloor() {
        if (door != DoorState.CLOSED) throw new IllegalStateException("car " + id + " cannot move with doors open");
        if (mode != CarMode.NORMAL) throw new IllegalStateException("car " + id + " is " + mode);
        floor += direction == Direction.UP ? 1 : -1;
    }

    private Optional<HallCall> arrive(List<String> events) {
        carStops.remove(floor);
        direction = departureDirection();
        HallCall served = null;
        if (direction == Direction.UP && upCalls.remove(floor)) served = new HallCall(floor, Direction.UP);
        else if (direction == Direction.DOWN && downCalls.remove(floor)) served = new HallCall(floor, Direction.DOWN);
        door = DoorState.OPEN;
        doorTicks = DOOR_TICKS;
        events.add("car " + id + " arrived at " + floor + ", leaving " + direction + ", doors open");
        return Optional.ofNullable(served);
    }

    private boolean shouldStopHere() {
        if (carStops.contains(floor)) return true;
        boolean upHere = upCalls.contains(floor), downHere = downCalls.contains(floor);
        return switch (direction) {
            case UP -> upHere || (downHere && !hasAbove());
            case DOWN -> downHere || (upHere && !hasBelow());
            case IDLE -> upHere || downHere;
        };
    }

    private Direction departureDirection() {
        boolean upHere = upCalls.contains(floor), downHere = downCalls.contains(floor);
        if (direction == Direction.DOWN) {
            if (downHere || hasBelow()) return Direction.DOWN;
            if (upHere || hasAbove()) return Direction.UP;
        } else if (direction == Direction.UP) {
            if (upHere || hasAbove()) return Direction.UP;
            if (downHere || hasBelow()) return Direction.DOWN;
        } else {
            if (upHere) return Direction.UP;
            if (downHere) return Direction.DOWN;
            if (hasAbove()) return Direction.UP;
            if (hasBelow()) return Direction.DOWN;
        }
        return Direction.IDLE;
    }

    private Direction travelDirection() {
        if (direction == Direction.UP && hasAbove()) return Direction.UP;
        if (direction == Direction.DOWN && hasBelow()) return Direction.DOWN;
        if (hasAbove() && hasBelow()) return maxStop() - floor <= floor - minStop() ? Direction.UP : Direction.DOWN;
        if (hasAbove()) return Direction.UP;
        if (hasBelow()) return Direction.DOWN;
        return Direction.IDLE;
    }

    private boolean hasAbove() { return carStops.higher(floor) != null || upCalls.higher(floor) != null || downCalls.higher(floor) != null; }
    private boolean hasBelow() { return carStops.lower(floor) != null || upCalls.lower(floor) != null || downCalls.lower(floor) != null; }

    private int maxStop() {
        int m = floor;
        for (TreeSet<Integer> s : List.of(carStops, upCalls, downCalls)) if (!s.isEmpty()) m = Math.max(m, s.last());
        return m;
    }

    private int minStop() {
        int m = floor;
        for (TreeSet<Integer> s : List.of(carStops, upCalls, downCalls)) if (!s.isEmpty()) m = Math.min(m, s.first());
        return m;
    }

    private void requireDoorsOpen() {
        if (door != DoorState.OPEN) throw new IllegalStateException("doors are closed on car " + id);
    }
}

/** Chooses a car for a hall call. It never touches doors or movement. */
interface DispatchStrategy { Optional<ElevatorCar> choose(HallCall call, List<ElevatorCar> cars); }

final class NearestCarStrategy implements DispatchStrategy {
    public Optional<ElevatorCar> choose(HallCall call, List<ElevatorCar> cars) {
        return cars.stream().filter(ElevatorCar::acceptsHallCalls)
                .min(Comparator.comparingInt((ElevatorCar c) -> Math.abs(c.floor() - call.floor())).thenComparingInt(c -> c.id));
    }
}

/** Prefers a car already heading to the caller in the caller's direction; otherwise charges the detour. */
final class DirectionAwareStrategy implements DispatchStrategy {
    public Optional<ElevatorCar> choose(HallCall call, List<ElevatorCar> cars) {
        return cars.stream().filter(ElevatorCar::acceptsHallCalls)
                .min(Comparator.comparingInt((ElevatorCar c) -> cost(c, call)).thenComparingInt(ElevatorCar::pendingStops).thenComparingInt(c -> c.id));
    }

    static int cost(ElevatorCar c, HallCall call) {
        int distance = Math.abs(c.floor() - call.floor());
        if (c.direction() == Direction.IDLE) return distance;
        boolean onTheWay = c.direction() == call.direction()
                && (c.direction() == Direction.UP ? c.floor() <= call.floor() : c.floor() >= call.floor());
        return onTheWay ? distance : distance + 2 * c.sweepRemaining();
    }
}

final class ElevatorBank {
    private final List<ElevatorCar> cars;
    private final DispatchStrategy strategy;
    private final ConcurrentLinkedQueue<Input> inbox = new ConcurrentLinkedQueue<>();
    private final Deque<HallCall> unassigned = new ArrayDeque<>();     // FIFO so the oldest call is tried first
    private final Map<HallCall, Long> waitingSince = new HashMap<>();  // a lit button is not pressed twice
    final List<String> events = new ArrayList<>();
    private long tick;

    ElevatorBank(List<ElevatorCar> cars, DispatchStrategy strategy) { this.cars = List.copyOf(cars); this.strategy = strategy; }

    void submit(Input input) { inbox.add(input); }                     // thread-safe entry point
    ElevatorCar car(int id) { return cars.stream().filter(c -> c.id == id).findFirst().orElseThrow(); }
    int waitingCalls() { return waitingSince.size(); }

    /** Single-threaded: apply inputs, dispatch waiting calls, then advance every car one step. */
    List<Pickup> tick() {
        tick++;
        for (Input in; (in = inbox.poll()) != null; ) apply(in);
        for (int n = unassigned.size(); n > 0; n--) {
            HallCall c = unassigned.pollFirst();
            Optional<ElevatorCar> chosen = strategy.choose(c, cars);
            if (chosen.isPresent()) chosen.get().assign(c); else unassigned.addLast(c); // no car free: keep waiting
        }
        List<Pickup> pickups = new ArrayList<>();
        for (ElevatorCar car : cars) {
            car.step(events).ifPresent(served -> {
                Long since = waitingSince.remove(served);
                if (since != null) pickups.add(new Pickup(car.id, served, tick - since));
            });
        }
        return pickups;
    }

    private void apply(Input in) {
        if (in instanceof HallPress p) {
            HallCall c = new HallCall(p.floor(), p.direction());
            if (waitingSince.putIfAbsent(c, tick) == null) unassigned.addLast(c);
        } else if (in instanceof CarPress p) {
            car(p.carId()).pressFloor(p.floor());
        } else if (in instanceof EmergencySwitch e) {
            car(e.carId()).engageEmergency(e.engaged());
            if (e.engaged()) car(e.carId()).releaseHallCalls().forEach(unassigned::addFirst);
        } else if (in instanceof ServiceSwitch s) {
            ElevatorCar c = car(s.carId());
            if (s.outOfService()) c.releaseHallCalls().forEach(unassigned::addFirst);
            c.setOutOfService(s.outOfService());
        }
    }
}

public class Main {
    static List<ElevatorCar> newCars() {
        return List.of(new ElevatorCar(1, 0, 680), new ElevatorCar(2, 0, 680), new ElevatorCar(3, 9, 680));
    }

    /** Stretch: same seeded traffic for both strategies; passengers press a destination when picked up. */
    static String simulate(DispatchStrategy strategy) {
        ElevatorBank bank = new ElevatorBank(newCars(), strategy);
        Random arrivals = new Random(42), destinations = new Random(7); // identical arrival stream per strategy
        long totalWait = 0, maxWait = 0, served = 0;
        for (int t = 0; t < 2_000 && (t < 400 || bank.waitingCalls() > 0); t++) {
            if (t < 400 && arrivals.nextInt(3) == 0) {
                int f = arrivals.nextInt(10);
                Direction d = f == 0 ? Direction.UP : f == 9 ? Direction.DOWN : arrivals.nextInt(4) == 0 ? Direction.DOWN : Direction.UP;
                bank.submit(new HallPress(f, d));
            }
            for (Pickup p : bank.tick()) {
                int f = p.call().floor();
                int dest = p.call().direction() == Direction.UP ? f + 1 + destinations.nextInt(9 - f) : destinations.nextInt(f);
                bank.submit(new CarPress(p.carId(), dest));
                totalWait += p.waitedTicks();
                maxWait = Math.max(maxWait, p.waitedTicks());
                served++;
            }
        }
        return String.format("served %d calls, avg wait %.1f ticks, max wait %d, unserved %d",
                served, (double) totalWait / served, maxWait, bank.waitingCalls());
    }

    public static void main(String[] args) {
        ElevatorBank bank = new ElevatorBank(newCars(), new DirectionAwareStrategy());
        bank.submit(new HallPress(5, Direction.UP));
        bank.submit(new HallPress(5, Direction.UP)); // same lit button: merged
        bank.submit(new HallPress(7, Direction.DOWN));
        for (int t = 0; t < 8; t++) for (Pickup p : bank.tick()) {
            System.out.println("pickup " + p);
            if (p.call().floor() == 5) bank.submit(new CarPress(p.carId(), 8));
        }
        bank.events.forEach(e -> System.out.println("  " + e));

        ElevatorCar car1 = bank.car(1);
        bank.submit(new HallPress(0, Direction.UP));   // car 1 is idle at the lobby
        for (int t = 0; t < 5 && car1.door() != DoorState.OPEN; t++) bank.tick();
        try { car1.moveOneFloor(); } catch (IllegalStateException e) { System.out.println("guard: " + e.getMessage()); }

        bank.events.clear();
        car1.board(700);                       // over the 680 kg limit
        for (int t = 0; t < 3; t++) bank.tick();
        car1.alight(100);
        for (int t = 0; t < 2; t++) bank.tick();
        bank.events.stream().filter(e -> e.startsWith("car 1")).forEach(e -> System.out.println("  " + e));

        bank.submit(new ServiceSwitch(3, true));
        bank.submit(new HallPress(2, Direction.UP));
        bank.submit(new EmergencySwitch(2, true));
        bank.tick();
        System.out.println("car 3 mode " + bank.car(3).mode() + ", car 2 mode " + bank.car(2).mode()
                + ", call at floor 2 now pending on car 1: " + bank.car(1).pendingStops());
        bank.submit(new EmergencySwitch(2, false));
        bank.tick();
        System.out.println("car 2 after reset: " + bank.car(2).mode());

        System.out.println("nearest-car:     " + simulate(new NearestCarStrategy()));
        System.out.println("direction-aware: " + simulate(new DirectionAwareStrategy()));
    }
}`,
  },
  'sd-design-a-library-management-system': {
    title: 'Reference Blueprint: Library Lending (LLD)',
    scaleAssumptions: [
      'Use cases: borrow a physical copy, return it, reserve a title when no copy is on the shelf, renew a loan, pay a fine for late returns.',
      'A Book is a title (ISBN, title, author); a BookCopy is one lendable item with its own barcode and status. Five copies of the same ISBN are five BookCopy objects.',
      'Invariant 1: a copy has at most one active loan. Two members can never borrow the same copy.',
      'Invariant 2: a loan is returned exactly once; a second return of the same copy is rejected, never silently accepted.',
      'Eligibility lives in a BorrowingPolicy per member type: students 3 books / 14 days / 1 renewal / Rs 2 per late day; staff 10 books / 30 days / 3 renewals / Rs 1 per late day. Members with an overdue book cannot borrow.',
      'Reservations are FIFO per title. A returned copy goes to the hold shelf for the first waiting member for 3 days; nobody else can borrow it meanwhile. A title with someone waiting cannot be renewed.',
    ],
    architectureDiagram: `classDiagram
  class LibraryService {
    +borrow(String memberId, String barcode) Loan
    +returnCopy(String barcode) long
    +reserve(String memberId, String isbn) Reservation
    +renew(String barcode) Loan
    +status(String barcode) CopyStatus
  }
  class Book {
    +String isbn
    +String title
    +String author
  }
  class BookCopy {
    +String barcode
    +Book book
    +CopyStatus status
    +Reservation heldFor
  }
  class Member {
    +String id
    +String name
    +MemberType type
  }
  class Loan {
    +String id
    +LocalDate borrowedOn
    +LocalDate dueOn
    +LocalDate returnedOn
    +int renewals
    +isActive() boolean
    +close(LocalDate on) void
  }
  class Reservation {
    +String id
    +ReservationStatus status
    +LocalDate pickupBy
  }
  class BorrowingPolicy {
    <<interface>>
    +maxActiveLoans() int
    +loanDays() int
    +maxRenewals() int
    +finePerDayPaise() long
  }
  class StudentPolicy
  class StaffPolicy
  class CopyStatus {
    <<enumeration>>
    AVAILABLE
    ON_LOAN
    ON_HOLD_SHELF
    LOST
  }
  BookCopy --> Book
  Loan --> BookCopy
  Loan --> Member
  Reservation --> Member
  Reservation --> Book
  LibraryService o-- BookCopy
  LibraryService o-- Loan
  LibraryService o-- Reservation
  LibraryService --> BorrowingPolicy
  BorrowingPolicy <|-- StudentPolicy
  BorrowingPolicy <|-- StaffPolicy`,
    dataModel: `CLASSES, RESPONSIBILITIES AND STATE
Book (record)        Title-level data only. Never holds availability, because availability is per copy.
BookCopy             barcode, book, status (AVAILABLE, ON_LOAN, ON_HOLD_SHELF, LOST), heldFor (the reservation
                     it is waiting for while ON_HOLD_SHELF).
Member (record)      id, name, MemberType (STUDENT, STAFF).
Loan                 Owns the loan state (the review question): copy, member, borrowedOn, dueOn, returnedOn,
                     renewals. close() refuses to run twice. A loan is history: it is never deleted.
Reservation          member, book, createdAt, status (WAITING, READY_FOR_PICKUP, FULFILLED, EXPIRED, CANCELLED),
                     pickupBy.
BorrowingPolicy      Eligibility and terms per member type (limits, loan period, renewals, fine rate). The
                     service asks the policy; Book and Member contain no rules.
LibraryService       Orchestrates use cases and keeps the indexes: activeLoanByBarcode (the "one active loan
                     per copy" index), loansByMember, a FIFO queue of reservations per ISBN.
Clock                Injected; due dates and fines are computed in the library's time zone (Asia/Kolkata).

COPY LIFECYCLE
  AVAILABLE --borrow--> ON_LOAN --return, nobody waiting--> AVAILABLE
  ON_LOAN --return, someone waiting--> ON_HOLD_SHELF (for that reservation, 3 days) --borrow by that member--> ON_LOAN
  ON_HOLD_SHELF --pickup window passed--> next waiting member, or AVAILABLE
  any --declared lost--> LOST (fine = replacement cost)

TRACE: unavailable book reserved through a return (the review question)
  1. Ananya borrows C-001 (the only copy). Rohit tries to borrow it: rejected, ON_LOAN.
  2. Rohit reserves the ISBN: WAITING in the queue. Ananya tries to renew: rejected, someone is waiting.
  3. Ananya returns 2 days late: the Loan closes, fine = 2 x Rs 2 = Rs 4, the copy goes ON_HOLD_SHELF for
     Rohit's reservation, which becomes READY_FOR_PICKUP until today + 3 days.
  4. A staff member tries to borrow C-001: rejected, held for another member.
  5. Rohit borrows it: reservation FULFILLED, new Loan, copy ON_LOAN.

DATABASE VERSION OF THE SAME INVARIANTS
  loans(loan_id PK, copy_id, member_id, borrowed_on, due_on, returned_on NULL, renewals)
  CREATE UNIQUE INDEX one_active_loan ON loans(copy_id) WHERE returned_on IS NULL;
  return = UPDATE loans SET returned_on = :today WHERE copy_id = :c AND returned_on IS NULL  (0 rows = duplicate)`,
    apiDesign: `public final class LibraryService {
  public LibraryService(Map<MemberType, BorrowingPolicy> policies, Clock clock);
  public Loan borrow(String memberId, String barcode);
      // throws LibraryException: unknown member or copy, at loan limit, has an overdue loan,
      //                          copy ON_LOAN or LOST, copy on the hold shelf for someone else
  public long returnCopy(String barcode);
      // returns the fine in paise; throws LibraryException("Duplicate or unknown return") if no active loan
  public Reservation reserve(String memberId, String isbn);
      // throws if a copy is on the shelf (borrow it instead) or the member already waits for this title
  public Loan renew(String barcode);
      // throws if overdue, renewal limit reached, or another member is waiting for the title
  public CopyStatus status(String barcode);
}

public interface BorrowingPolicy {
  int maxActiveLoans(); int loanDays(); int maxRenewals(); long finePerDayPaise();
}
public record StudentPolicy() implements BorrowingPolicy { ... }   // 3, 14, 1, 200
public record StaffPolicy() implements BorrowingPolicy { ... }     // 10, 30, 3, 100`,
    bottlenecksAndTradeoffs: `CONCURRENCY
- Two members at two counters scan the same copy: every LibraryService method is synchronized, so the second
  borrow sees ON_LOAN and is rejected. A single small library has a tiny write rate, so one lock is the simplest
  correct choice. With many branches, lock per copy (or rely on the database unique index above) instead.
- Duplicate return (a copy scanned twice at the drop box): the first return removes the active loan from the
  index and closes it; the second finds no active loan and is rejected. Loan.close() also refuses a second call,
  so the invariant holds even if someone bypasses the index.

WHO OWNS WHAT (the review question)
- Loan owns loan state (active or returned, due date, renewals).
- BorrowingPolicy owns member eligibility and terms; LibraryService asks it before creating a loan.
- BookCopy owns physical status; the service changes it only together with the loan in the same method, so a
  copy is ON_LOAN exactly when an active loan exists.

EXTENSIBILITY
- Different policies for students and staff (stretch) are two classes; a "visiting researcher" type is a third,
  with no change to LibraryService.
- Renewal restrictions are rules in renew(): overdue, limit reached, someone waiting. Adding "no renewals in exam
  week" is one more check, or a policy method if it varies by member type.

PATTERNS AND WHY
- Strategy (BorrowingPolicy) to keep rules out of entities.
- Entity per loan (not a "borrowedBy" field on the copy) to keep full history, compute fines, and support renewals.
- Repository-style indexes (maps) that would become tables and indexes in a database version.

TRADE-OFFS
- Hold-shelf expiry is not automatic in the demo; a daily job would move expired READY_FOR_PICKUP reservations to
  EXPIRED and pass the copy to the next member. It is a scheduled job rather than logic inside borrow().`,
    deepDiveNotes: [
      'Title vs copy is the first thing interviewers check: search and reservations work on the title (ISBN), borrowing and returns work on a copy (barcode).',
      'Fines are computed at return from dueOn and the injected clock in the library time zone; storing a fine per day would need a nightly job and would be wrong whenever the job is late.',
      'Reservation fairness: FIFO per ISBN, skipping cancelled or expired entries; a member can hold only one waiting reservation per title, enforced when reserving.',
      'Tests use a fake Clock: borrow, move time 16 days forward, return, and assert the fine is exactly 400 paise; no sleeping, no real dates.',
      'Lost copies: marking a copy LOST closes its loan with a replacement fee and removes it from the available pool; if it turns up later, a librarian action restores it to AVAILABLE and may refund the fee.',
    ],
    code: `import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.temporal.ChronoUnit;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

enum MemberType { STUDENT, STAFF }

enum CopyStatus { AVAILABLE, ON_LOAN, ON_HOLD_SHELF, LOST }

enum ReservationStatus { WAITING, READY_FOR_PICKUP, FULFILLED, EXPIRED, CANCELLED }

/** A title (what you search for). */
record Book(String isbn, String title, String author) {}

/** A physical, lendable copy of a title, identified by its barcode. */
final class BookCopy {
    final String barcode;
    final Book book;
    CopyStatus status = CopyStatus.AVAILABLE;
    Reservation heldFor; // set while ON_HOLD_SHELF
    BookCopy(String barcode, Book book) { this.barcode = barcode; this.book = book; }
}

record Member(String id, String name, MemberType type) {}

/** Owns its own lifecycle: active until returned exactly once. */
final class Loan {
    final String id;
    final BookCopy copy;
    final Member member;
    final LocalDate borrowedOn;
    LocalDate dueOn;
    LocalDate returnedOn;
    int renewals;

    Loan(String id, BookCopy copy, Member member, LocalDate borrowedOn, LocalDate dueOn) {
        this.id = id; this.copy = copy; this.member = member; this.borrowedOn = borrowedOn; this.dueOn = dueOn;
    }

    boolean isActive() { return returnedOn == null; }

    void close(LocalDate on) {
        if (!isActive()) throw new IllegalStateException("Loan " + id + " already returned");
        returnedOn = on;
    }
}

final class Reservation {
    final String id;
    final Member member;
    final Book book;
    final Instant createdAt;
    ReservationStatus status = ReservationStatus.WAITING;
    LocalDate pickupBy;
    Reservation(String id, Member member, Book book, Instant createdAt) {
        this.id = id; this.member = member; this.book = book; this.createdAt = createdAt;
    }
}

/** Eligibility rules live here, not in Book or Member, so new member types are new policies. */
interface BorrowingPolicy {
    int maxActiveLoans();
    int loanDays();
    int maxRenewals();
    long finePerDayPaise();
}

record StudentPolicy() implements BorrowingPolicy {
    public int maxActiveLoans() { return 3; }
    public int loanDays() { return 14; }
    public int maxRenewals() { return 1; }
    public long finePerDayPaise() { return 200; }
}

record StaffPolicy() implements BorrowingPolicy {
    public int maxActiveLoans() { return 10; }
    public int loanDays() { return 30; }
    public int maxRenewals() { return 3; }
    public long finePerDayPaise() { return 100; }
}

class LibraryException extends RuntimeException { LibraryException(String m) { super(m); } }

/**
 * Orchestrates use cases. Methods are synchronized: one library, low write rate, and it makes
 * "one active loan per copy" and "one return per loan" trivially true. In a database the same
 * invariants are a partial unique index on loans(copy_id) WHERE returned_on IS NULL and a
 * conditional UPDATE ... WHERE returned_on IS NULL.
 */
final class LibraryService {
    private final Map<String, BookCopy> copies = new HashMap<>();
    private final Map<String, Member> members = new HashMap<>();
    private final Map<String, Loan> activeLoanByBarcode = new HashMap<>();
    private final Map<String, List<Loan>> loansByMember = new HashMap<>();
    private final Map<String, Deque<Reservation>> queueByIsbn = new HashMap<>();
    private final Map<MemberType, BorrowingPolicy> policies;
    private final Clock clock;
    private int seq;

    LibraryService(Map<MemberType, BorrowingPolicy> policies, Clock clock) { this.policies = policies; this.clock = clock; }

    synchronized void addCopy(BookCopy c) { copies.put(c.barcode, c); }
    synchronized void addMember(Member m) { members.put(m.id(), m); }

    synchronized Loan borrow(String memberId, String barcode) {
        Member m = member(memberId);
        BookCopy copy = copy(barcode);
        BorrowingPolicy policy = policies.get(m.type());
        if (activeLoans(m).size() >= policy.maxActiveLoans()) throw new LibraryException(m.name() + " is at the loan limit");
        if (activeLoans(m).stream().anyMatch(l -> today().isAfter(l.dueOn))) throw new LibraryException(m.name() + " has an overdue book");
        switch (copy.status) {
            case AVAILABLE -> { }
            case ON_HOLD_SHELF -> {
                if (copy.heldFor.member != m) throw new LibraryException(barcode + " is held for another member");
                copy.heldFor.status = ReservationStatus.FULFILLED;
                copy.heldFor = null;
            }
            default -> throw new LibraryException(barcode + " is not available (" + copy.status + ")");
        }
        Loan loan = new Loan("L" + (++seq), copy, m, today(), today().plusDays(policy.loanDays()));
        copy.status = CopyStatus.ON_LOAN;
        activeLoanByBarcode.put(barcode, loan);
        loansByMember.computeIfAbsent(m.id(), k -> new ArrayList<>()).add(loan);
        return loan;
    }

    /** Returns the fine due. A second return of the same copy is rejected, not silently accepted. */
    synchronized long returnCopy(String barcode) {
        Loan loan = activeLoanByBarcode.remove(barcode);
        if (loan == null) throw new LibraryException("Duplicate or unknown return for " + barcode);
        loan.close(today());
        long lateDays = Math.max(0, ChronoUnit.DAYS.between(loan.dueOn, today()));
        long fine = lateDays * policies.get(loan.member.type()).finePerDayPaise();
        BookCopy copy = loan.copy;
        Optional<Reservation> next = peekWaiting(copy.book.isbn());
        if (next.isPresent()) {                       // hand the copy to the first waiting member
            Reservation r = next.get();
            queueByIsbn.get(copy.book.isbn()).pollFirst();
            r.status = ReservationStatus.READY_FOR_PICKUP;
            r.pickupBy = today().plusDays(3);
            copy.status = CopyStatus.ON_HOLD_SHELF;
            copy.heldFor = r;
        } else {
            copy.status = CopyStatus.AVAILABLE;
        }
        return fine;
    }

    /** Reservations are only for titles with no copy on the shelf; FIFO per title. */
    synchronized Reservation reserve(String memberId, String isbn) {
        Member m = member(memberId);
        boolean onShelf = copies.values().stream().anyMatch(c -> c.book.isbn().equals(isbn) && c.status == CopyStatus.AVAILABLE);
        if (onShelf) throw new LibraryException("A copy is on the shelf: borrow it instead");
        Deque<Reservation> q = queueByIsbn.computeIfAbsent(isbn, k -> new ArrayDeque<>());
        if (q.stream().anyMatch(r -> r.member == m && r.status == ReservationStatus.WAITING)) throw new LibraryException("Already reserved");
        Book book = copies.values().stream().filter(c -> c.book.isbn().equals(isbn)).findFirst()
                .orElseThrow(() -> new LibraryException("Unknown ISBN " + isbn)).book;
        Reservation r = new Reservation("R" + (++seq), m, book, clock.instant());
        q.addLast(r);
        return r;
    }

    synchronized Loan renew(String barcode) {
        Loan loan = activeLoanByBarcode.get(barcode);
        if (loan == null) throw new LibraryException("No active loan for " + barcode);
        BorrowingPolicy policy = policies.get(loan.member.type());
        if (today().isAfter(loan.dueOn)) throw new LibraryException("Overdue loans cannot be renewed");
        if (loan.renewals >= policy.maxRenewals()) throw new LibraryException("Renewal limit reached");
        if (peekWaiting(loan.copy.book.isbn()).isPresent()) throw new LibraryException("Another member is waiting for this title");
        loan.renewals++;
        loan.dueOn = loan.dueOn.plusDays(policy.loanDays());
        return loan;
    }

    synchronized CopyStatus status(String barcode) { return copy(barcode).status; }

    /** First member still waiting for the title; skips cancelled or expired entries. Does not remove it. */
    private Optional<Reservation> peekWaiting(String isbn) {
        Deque<Reservation> q = queueByIsbn.getOrDefault(isbn, new ArrayDeque<>());
        while (!q.isEmpty() && q.peekFirst().status != ReservationStatus.WAITING) q.pollFirst();
        return Optional.ofNullable(q.peekFirst());
    }

    private List<Loan> activeLoans(Member m) {
        return loansByMember.getOrDefault(m.id(), List.of()).stream().filter(Loan::isActive).toList();
    }

    private LocalDate today() { return LocalDate.ofInstant(clock.instant(), clock.getZone()); }
    private Member member(String id) { return Optional.ofNullable(members.get(id)).orElseThrow(() -> new LibraryException("Unknown member " + id)); }
    private BookCopy copy(String bc) { return Optional.ofNullable(copies.get(bc)).orElseThrow(() -> new LibraryException("Unknown copy " + bc)); }
}

public class Main {
    static Instant now = Instant.parse("2026-12-01T10:00:00Z");

    public static void main(String[] args) {
        Clock clock = new Clock() {
            public Instant instant() { return now; }
            public ZoneId getZone() { return ZoneId.of("Asia/Kolkata"); }
            public Clock withZone(ZoneId z) { return this; }
        };
        LibraryService lib = new LibraryService(Map.of(MemberType.STUDENT, new StudentPolicy(), MemberType.STAFF, new StaffPolicy()), clock);
        Book clrs = new Book("978-0262046305", "Introduction to Algorithms", "Cormen et al.");
        lib.addCopy(new BookCopy("C-001", clrs));
        lib.addMember(new Member("S1", "Ananya", MemberType.STUDENT));
        lib.addMember(new Member("S2", "Rohit", MemberType.STUDENT));
        lib.addMember(new Member("F1", "Dr. Iyer", MemberType.STAFF));

        Loan loan = lib.borrow("S1", "C-001");
        System.out.println("Ananya borrowed C-001, due " + loan.dueOn);
        System.out.println("Rohit borrows same copy: " + attempt(() -> lib.borrow("S2", "C-001")));

        Reservation r = lib.reserve("S2", clrs.isbn());
        System.out.println("Rohit reserved the title: " + r.status);
        System.out.println("Ananya renews while Rohit waits: " + attempt(() -> lib.renew("C-001")));

        now = now.plusSeconds(16L * 24 * 3600); // 16 days later: 2 days late
        System.out.println("Ananya returns, fine Rs " + lib.returnCopy("C-001") / 100.0 + "; copy is now " + lib.status("C-001")
                + ", reservation " + r.status + " until " + r.pickupBy);
        System.out.println("Duplicate return: " + attempt(() -> lib.returnCopy("C-001")));
        System.out.println("Staff tries to take Rohit's held copy: " + attempt(() -> lib.borrow("F1", "C-001")));
        Loan rohits = lib.borrow("S2", "C-001");
        System.out.println("Rohit picks it up, due " + rohits.dueOn + ", reservation " + r.status);
        System.out.println("Rohit renews once: due " + lib.renew("C-001").dueOn);
        System.out.println("Rohit renews twice: " + attempt(() -> lib.renew("C-001")));
    }

    interface Action { Object run(); }

    static String attempt(Action a) {
        try { a.run(); return "allowed"; } catch (LibraryException e) { return "rejected (" + e.getMessage() + ")"; }
    }
}`,
  },
  'sd-design-a-vending-machine': {
    title: 'Reference Blueprint: Vending Machine (LLD)',
    scaleAssumptions: [
      'Use cases: select a slot, insert coins or notes, purchase, cancel; restock and refill change (operator); pay by card (stretch).',
      'Money is integer paise in Indian denominations: Rs 1, 2, 5, 10 coins and Rs 20, 50 notes. No floating point anywhere.',
      'Invariant 1: inventory, cash box and customer credit change together, and only on a successful dispense. A failed dispense refunds the full credit and leaves stock unchanged.',
      'Invariant 2: one purchase dispenses at most one item. Repeated purchase or cancel events can never dispense twice or refund twice.',
      'Rejections are explicit: insufficient credit ("insert Rs 25 more"), empty or jammed slot, and change unavailable ("exact change only"), decided before anything is dispensed.',
      'Inserted money sits in escrow until the item drops, so cancel returns exactly the coins the customer put in.',
    ],
    architectureDiagram: `classDiagram
  class VendingMachine {
    +select(String slotCode) void
    +insert(Denomination d) void
    +purchase() PurchaseResult
    +cancel() Map
    +payByCard(CardTerminal terminal) PurchaseResult
    +load(String code, Product p, int count) void
    +loadFloat(Denomination d, int count) void
    +state() MachineState
  }
  class MachineState {
    <<enumeration>>
    IDLE
    HAS_SELECTION
    DISPENSING
    OUT_OF_SERVICE
  }
  class Slot {
    +String code
    +Product product
    +int count
    +boolean jammed
  }
  class Product {
    +String name
    +int pricePaise
  }
  class Denomination {
    <<enumeration>>
    RS_1
    RS_2
    RS_5
    RS_10
    RS_20
    RS_50
  }
  class ChangeCalculator {
    +makeChange(int amountPaise, Map available) Optional
  }
  class Dispenser {
    <<interface>>
    +dispense(String slotCode) boolean
  }
  class CardTerminal {
    <<interface>>
    +authorize(int amountPaise) Optional
    +capture(String authId) void
    +voidAuthorization(String authId) void
  }
  class PurchaseResult {
    +boolean dispensed
    +String product
    +Map returnedMoney
    +String message
  }
  VendingMachine *-- Slot
  Slot --> Product
  VendingMachine --> MachineState
  VendingMachine --> ChangeCalculator
  VendingMachine --> Dispenser
  VendingMachine --> CardTerminal
  VendingMachine --> PurchaseResult
  VendingMachine --> Denomination`,
    dataModel: `CLASSES, RESPONSIBILITIES AND STATE
VendingMachine     Transaction control. State: MachineState, selected slot, escrow (coins inserted in this
                   transaction), cashBox (float used for change), slots. Every public method is synchronized and
                   is one transition, so no event can observe a half-finished purchase.
Slot               code, product, count, jammed flag (set when the drop sensor reports a failure).
Product (record)   name, pricePaise.
Denomination       enum of coins and notes with their paise value.
ChangeCalculator   Pure function: fewest coins for an amount given limited stock of each denomination
                   (bounded knapsack). Separate from transaction control so it can be unit-tested alone.
Dispenser          Hardware port: returns false when the item did not drop. Faked in tests.
CardTerminal       Card port (stretch): authorize, capture, void. The machine treats it like the dispenser:
                   another boundary it calls in a fixed order.

TRANSITION TABLE
  state          event      guard                                   result
  IDLE           select     slot exists, stock > 0, not jammed      HAS_SELECTION
  HAS_SELECTION  select     same checks                             HAS_SELECTION (changes selection)
  HAS_SELECTION  insert     -                                       credit += value (escrow)
  HAS_SELECTION  purchase   credit < price                          stay, "insert Rs X more"
  HAS_SELECTION  purchase   no change possible                      stay, "exact change only"
  HAS_SELECTION  purchase   ok                                      DISPENSING -> commit -> IDLE
  DISPENSING     dispense failed                                    refund escrow, slot jammed, IDLE
  HAS_SELECTION  cancel     -                                       refund escrow, IDLE
  IDLE           cancel     -                                       no-op, returns nothing
  IDLE           purchase   -                                       rejected (IllegalStateException)
  anything else                                                     rejected

COMMIT ORDER inside purchase()
  1 check credit >= price   2 compute change from cashBox + escrow   3 state = DISPENSING
  4 dispenser.dispense(slot)   5a fail: refund escrow, flag slot, IDLE
  5b ok: count--, escrow -> cashBox, change out of cashBox, clear escrow, IDLE`,
    apiDesign: `public final class VendingMachine {
  public VendingMachine(ChangeCalculator changeCalculator, Dispenser dispenser);
  public void select(String slotCode);              // IllegalArgumentException unknown slot,
                                                    // IllegalStateException empty or jammed or wrong state
  public void insert(Denomination d);               // IllegalStateException unless HAS_SELECTION
  public PurchaseResult purchase();                 // never throws for business outcomes; returns why it did not dispense
  public Map<Denomination, Integer> cancel();       // exact coins inserted; empty map if nothing to cancel
  public PurchaseResult payByCard(CardTerminal t);  // authorize -> dispense -> capture, or void on failure
  public void load(String code, Product p, int count);        // operator
  public void loadFloat(Denomination d, int count);           // operator: coins for change
  public MachineState state(); public int credit(); public int stock(String code);
}

public final class ChangeCalculator {
  public Optional<Map<Denomination, Integer>> makeChange(int amountPaise, Map<Denomination, Integer> available);
}
public interface Dispenser { boolean dispense(String slotCode); }
public interface CardTerminal {
  Optional<String> authorize(int amountPaise); void capture(String authId); void voidAuthorization(String authId);
}
public record PurchaseResult(boolean dispensed, String product, Map<Denomination, Integer> returnedMoney, String message) {}`,
    bottlenecksAndTradeoffs: `CORRECTNESS UNDER REPEATED EVENTS (the review question)
- A purchase ends in IDLE with credit cleared, so a second purchase press is rejected, and a cancel after a
  purchase returns nothing. Cancel during DISPENSING is rejected because the motor is already running.
- Inventory and money change in one synchronized method after the dispenser confirms the drop, so there is no
  state where the item is gone but credit remains, or credit is taken but stock is unchanged.

CHANGE CALCULATION
- Greedy (largest coin first) fails with limited stock: Rs 6 change with one Rs 5 and three Rs 2 coins takes the
  Rs 5 and gets stuck, though 2 + 2 + 2 works. The bounded-knapsack DP finds the fewest coins or proves none
  exists, over at most a few hundred rupee units, so it costs microseconds.
- Change is decided before dispensing. Refusing with "exact change only" is better than dispensing and owing
  the customer money.

DISPENSE FAILURE AFTER PAYMENT
- Money is held in escrow, not committed, until the drop sensor confirms. On failure: refund the escrow, flag
  the slot as jammed (so nobody else pays for a stuck item), report to maintenance. With a card, the
  authorization is voided instead of captured, so the customer is never charged.

EXTENSIBILITY
- Card payment (stretch) is an adapter behind CardTerminal; inventory rules and the commit order do not change.
  UPI QR payment would be a third adapter with the same authorize/capture/void shape.
- New denominations are an enum value; the change calculator handles any set.

PATTERNS AND WHY
- Explicit state machine with a transition table (enum + guards). The State pattern (one class per state) is the
  alternative when per-state behaviour grows, e.g. maintenance mode with its own commands; with four states, the
  table is easier to read and test.
- Strategy-like separation of ChangeCalculator and ports (Dispenser, CardTerminal) so hardware and payments are
  faked in tests.

CONCURRENCY
- One physical keypad, but the card terminal callbacks and the coin acceptor run on different threads in real
  firmware. synchronized methods serialise them; no event sees a partial transition.`,
    deepDiveNotes: [
      'Test that inventory and credit move together: jam the dispenser, pay Rs 35 for a Rs 35 item, assert stock unchanged, credit refunded as the same three coins, slot flagged; the demo in main runs this case.',
      'Integer minor units are not a style choice: 0.1 + 0.2 in floating point is not 0.3, and a machine that loses one paisa per sale drifts visibly over a month of reconciliation.',
      'Escrow vs immediate deposit: real coin mechanisms often hold the last few coins in an escrow tray so they can return the exact coins on cancel; modelling escrow in software mirrors that behaviour.',
      'Power loss mid-dispense: persist the transaction state (selection, escrow, DISPENSING) before running the motor; on boot, a machine found in DISPENSING asks the sensor and either commits or refunds.',
      'Restocking should switch the machine to OUT_OF_SERVICE (already in the state enum; the operator commands are the next step), which rejects customer events so counts never change while a customer transaction is open.',
    ],
    code: `import java.util.ArrayList;
import java.util.Collections;
import java.util.EnumMap;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/** Indian rupee coins and notes, as integer paise. */
enum Denomination {
    RS_1(100), RS_2(200), RS_5(500), RS_10(1_000), RS_20(2_000), RS_50(5_000);
    final int paise;
    Denomination(int paise) { this.paise = paise; }
}

enum MachineState { IDLE, HAS_SELECTION, DISPENSING, OUT_OF_SERVICE }

record Product(String name, int pricePaise) {}

final class Slot {
    final String code;
    final Product product;
    int count;
    boolean jammed;
    Slot(String code, Product product, int count) { this.code = code; this.product = product; this.count = count; }
}

/** Hardware boundary: returns false if the drop sensor did not see the item fall. */
interface Dispenser { boolean dispense(String slotCode); }

/** Card terminal boundary for the stretch goal: authorize, then capture or void. */
interface CardTerminal {
    Optional<String> authorize(int amountPaise);
    void capture(String authId);
    void voidAuthorization(String authId);
}

/** Bounded-coin change making (fewest coins, limited stock). Greedy fails: Rs 6 from {5x1, 2x3} needs 2+2+2. */
final class ChangeCalculator {
    Optional<Map<Denomination, Integer>> makeChange(int amountPaise, Map<Denomination, Integer> available) {
        if (amountPaise == 0) return Optional.of(Collections.emptyMap());
        if (amountPaise % 100 != 0) return Optional.empty();
        Denomination[] ds = Denomination.values();
        int target = amountPaise / 100;                 // every denomination is a whole rupee
        final int inf = Integer.MAX_VALUE / 2;
        int[] dp = new int[target + 1];                 // dp[i] = fewest coins making i rupees so far
        java.util.Arrays.fill(dp, inf);
        dp[0] = 0;
        int[][] take = new int[ds.length][target + 1];  // coins of ds[j] used in the best way to make i
        for (int j = 0; j < ds.length; j++) {
            int v = ds[j].paise / 100, stock = available.getOrDefault(ds[j], 0);
            int[] next = dp.clone();
            for (int i = 1; i <= target; i++) {
                for (int k = 1; k <= stock && k * v <= i; k++) {
                    if (dp[i - k * v] + k < next[i]) { next[i] = dp[i - k * v] + k; take[j][i] = k; }
                }
            }
            dp = next;
        }
        if (dp[target] >= inf) return Optional.empty();
        Map<Denomination, Integer> result = new EnumMap<>(Denomination.class);
        for (int j = ds.length - 1, rest = target; j >= 0; j--) {
            int k = take[j][rest];
            if (k > 0) { result.put(ds[j], k); rest -= k * (ds[j].paise / 100); }
        }
        return Optional.of(result);
    }
}

record PurchaseResult(boolean dispensed, String product, Map<Denomination, Integer> returnedMoney, String message) {}

/**
 * Transaction control. Every event is one synchronized transition, so inventory, cash box and
 * credit change together or not at all. Inserted money sits in escrow until the item drops.
 */
final class VendingMachine {
    private final Map<String, Slot> slots = new HashMap<>();
    private final Map<Denomination, Integer> cashBox = new EnumMap<>(Denomination.class);
    private final Map<Denomination, Integer> escrow = new EnumMap<>(Denomination.class);
    private final ChangeCalculator changeCalculator;
    private final Dispenser dispenser;
    private MachineState state = MachineState.IDLE;
    private Slot selected;

    VendingMachine(ChangeCalculator changeCalculator, Dispenser dispenser) {
        this.changeCalculator = changeCalculator;
        this.dispenser = dispenser;
    }

    synchronized void load(String code, Product p, int count) { slots.put(code, new Slot(code, p, count)); }
    synchronized void loadFloat(Denomination d, int count) { cashBox.merge(d, count, Integer::sum); }
    synchronized MachineState state() { return state; }
    synchronized int credit() { return total(escrow); }
    synchronized int stock(String code) { return slots.get(code).count; }

    synchronized void select(String code) {
        require(MachineState.IDLE, MachineState.HAS_SELECTION);
        Slot slot = slots.get(code);
        if (slot == null) throw new IllegalArgumentException("Unknown slot " + code);
        if (slot.count == 0 || slot.jammed) throw new IllegalStateException(code + " is unavailable");
        selected = slot;
        state = MachineState.HAS_SELECTION;
    }

    synchronized void insert(Denomination d) {
        require(MachineState.HAS_SELECTION);
        escrow.merge(d, 1, Integer::sum);
    }

    /** Cancel returns exactly the coins inserted. Cancelling with nothing selected is a harmless no-op. */
    synchronized Map<Denomination, Integer> cancel() {
        if (state == MachineState.IDLE) return Collections.emptyMap();
        require(MachineState.HAS_SELECTION);
        return refundEscrowAndReset();
    }

    synchronized PurchaseResult purchase() {
        require(MachineState.HAS_SELECTION);
        int price = selected.product.pricePaise();
        int credit = total(escrow);
        if (credit < price) {
            return new PurchaseResult(false, null, Collections.emptyMap(), "Insert Rs " + (price - credit) / 100 + " more");
        }
        Map<Denomination, Integer> pool = new EnumMap<>(cashBox);
        escrow.forEach((d, n) -> pool.merge(d, n, Integer::sum)); // inserted coins can be used as change
        Optional<Map<Denomination, Integer>> change = changeCalculator.makeChange(credit - price, pool);
        if (change.isEmpty()) {
            return new PurchaseResult(false, null, Collections.emptyMap(), "Exact change only: cancel or add exact amount");
        }
        state = MachineState.DISPENSING;           // no other event is accepted while the motor runs
        if (!dispenser.dispense(selected.code)) {  // failure after payment: refund everything, flag the slot
            selected.jammed = true;
            Map<Denomination, Integer> refund = refundEscrowAndReset();
            return new PurchaseResult(false, null, refund, "Dispense failed: refunded, slot flagged for service");
        }
        // Commit: item dropped, so money and stock move together.
        selected.count--;
        escrow.forEach((d, n) -> cashBox.merge(d, n, Integer::sum));
        change.get().forEach((d, n) -> cashBox.merge(d, -n, Integer::sum));
        String name = selected.product.name();
        escrow.clear();
        selected = null;
        state = MachineState.IDLE;
        return new PurchaseResult(true, name, change.get(), "Enjoy your " + name);
    }

    /** Stretch: card payment through an adapter; inventory rules are unchanged. */
    synchronized PurchaseResult payByCard(CardTerminal terminal) {
        require(MachineState.HAS_SELECTION);
        if (!escrow.isEmpty()) throw new IllegalStateException("Cash already inserted: cancel first");
        Optional<String> auth = terminal.authorize(selected.product.pricePaise());
        if (auth.isEmpty()) return new PurchaseResult(false, null, Collections.emptyMap(), "Card declined");
        state = MachineState.DISPENSING;
        if (!dispenser.dispense(selected.code)) {
            terminal.voidAuthorization(auth.get());
            selected.jammed = true;
            selected = null;
            state = MachineState.IDLE;
            return new PurchaseResult(false, null, Collections.emptyMap(), "Dispense failed: card authorization voided");
        }
        terminal.capture(auth.get());
        selected.count--;
        String name = selected.product.name();
        selected = null;
        state = MachineState.IDLE;
        return new PurchaseResult(true, name, Collections.emptyMap(), "Enjoy your " + name);
    }

    private Map<Denomination, Integer> refundEscrowAndReset() {
        Map<Denomination, Integer> refund = new EnumMap<>(escrow);
        escrow.clear();
        selected = null;
        state = MachineState.IDLE;
        return refund;
    }

    private void require(MachineState... allowed) {
        for (MachineState s : allowed) if (s == state) return;
        throw new IllegalStateException("Event not allowed in state " + state);
    }

    private static int total(Map<Denomination, Integer> coins) {
        int sum = 0;
        for (Map.Entry<Denomination, Integer> e : coins.entrySet()) sum += e.getKey().paise * e.getValue();
        return sum;
    }
}

public class Main {
    public static void main(String[] args) {
        List<String> jamOn = new ArrayList<>();
        Dispenser dispenser = code -> !jamOn.contains(code);
        VendingMachine vm = new VendingMachine(new ChangeCalculator(), dispenser);
        vm.load("A1", new Product("Masala chips", 1_400), 5);
        vm.load("B2", new Product("Lassi", 3_500), 1);
        vm.loadFloat(Denomination.RS_5, 1);
        vm.loadFloat(Denomination.RS_2, 3);

        // Rs 14 chips paid with a Rs 20 note: change Rs 6 must be 2+2+2 (greedy takes the Rs 5 and gets stuck)
        vm.select("A1");
        vm.insert(Denomination.RS_20);
        System.out.println(vm.purchase());
        System.out.println("Repeated purchase in IDLE: " + attempt(vm::purchase));

        // Insufficient credit, then cancel returns the exact coins.
        vm.select("B2");
        vm.insert(Denomination.RS_10);
        System.out.println(vm.purchase());
        System.out.println("Cancel returns " + vm.cancel() + ", second cancel returns " + vm.cancel());

        // Dispense failure after payment: refund, stock unchanged, slot flagged.
        jamOn.add("B2");
        vm.select("B2");
        vm.insert(Denomination.RS_20);
        vm.insert(Denomination.RS_10);
        vm.insert(Denomination.RS_5);
        System.out.println(vm.purchase() + " | B2 stock still " + vm.stock("B2"));
        System.out.println("Selecting jammed slot: " + attempt(() -> { vm.select("B2"); return null; }));

        // Card adapter: authorize, dispense, capture.
        CardTerminal terminal = new CardTerminal() {
            public Optional<String> authorize(int amountPaise) { return Optional.of("AUTH-" + amountPaise); }
            public void capture(String authId) { System.out.println("Captured " + authId); }
            public void voidAuthorization(String authId) { System.out.println("Voided " + authId); }
        };
        vm.select("A1");
        System.out.println(vm.payByCard(terminal) + " | A1 stock now " + vm.stock("A1"));
    }

    interface Action { Object run(); }

    static String attempt(Action a) {
        try { return String.valueOf(a.run()); } catch (RuntimeException e) { return "rejected (" + e.getMessage() + ")"; }
    }
}`,
  },
  'sd-design-an-lru-cache': {
    title: 'Reference Blueprint: LRU Cache (LLD)',
    scaleAssumptions: [
      'Operations: get(key) and put(key, value) in average O(1) time; remove(key) and size() as helpers.',
      'Recency rule: a successful get and any put (insert or replace) make that key the most recently used.',
      'Eviction rule: inserting a new key into a full cache evicts exactly one entry, the least recently used. Replacing an existing key never evicts.',
      'Edge cases: capacity 0 stores nothing (put is a no-op, get is always empty); negative capacity is rejected at construction; a missing key returns Optional.empty() rather than null.',
      'Structural invariant: every map entry points to exactly one node in the recency list, the list contains no other nodes, and size <= capacity.',
      'Stretch: optional time-to-live per entry, using an injected clock so tests control time.',
    ],
    architectureDiagram: `classDiagram
  class LruCache {
    -int capacity
    -long ttlMillis
    -LongSupplier clock
    -HashMap index
    -Node head
    -Node tail
    -ReentrantLock lock
    +get(K key) Optional
    +put(K key, V value) void
    +remove(K key) boolean
    +size() int
    +order() String
    +checkInvariants() void
    -moveToFront(Node node) void
    -addAfterHead(Node node) void
    -removeNode(Node node) void
  }
  class Node {
    +K key
    +V value
    +long expiresAt
    +Node prev
    +Node next
  }
  LruCache *-- Node`,
    dataModel: `CLASSES, RESPONSIBILITIES AND STATE
LruCache<K, V>
  index: HashMap<K, Node>      O(1) lookup from key to its list node.
  head, tail: sentinel Nodes   A doubly linked list in recency order: head.next is the most recent, tail.prev the
                               least recent. Sentinels remove every null check for empty lists and end nodes.
  capacity, ttlMillis, clock   Configuration; clock is a LongSupplier so tests inject fake time.
  lock: ReentrantLock          Guards both structures together (see concurrency).
Node<K, V>
  key (needed to delete the map entry on eviction), value, expiresAt, prev, next.

OPERATIONS AND COST
  get(k):    map lookup O(1); if expired, unlink + remove O(1); else unlink and insert after head O(1).
  put(k, v): existing key: update value and expiry, move to front O(1).
             new key: if full, unlink tail.prev and remove its key from the map O(1); link new node after head.
  remove(k): map remove + unlink O(1).

TRACE (the review question): capacity 2
  put A        list: [A]          map {A}
  put B        list: [B, A]       map {A, B}
  get A        list: [A, B]       A becomes most recent
  put C        full, evict tail.prev = B; list: [C, A]   map {A, C}
  get B        empty: B was evicted; no duplicate nodes, checkInvariants() passes.

WHY NOT JUST LinkedHashMap
  new LinkedHashMap<>(16, 0.75f, true) with removeEldestEntry is a correct 5-line LRU in Java and worth
  mentioning; interviewers ask for the hand-built version to see the map + list invariant.`,
    apiDesign: `public final class LruCache<K, V> {
  public LruCache(int capacity);                                   // no TTL, system clock
  public LruCache(int capacity, long ttlMillis, LongSupplier clock); // ttlMillis 0 = never expires
      // throws IllegalArgumentException for negative capacity or ttl
  public Optional<V> get(K key);       // empty if missing or expired; marks the key most recent
  public void put(K key, V value);     // insert or replace; evicts the LRU entry only when inserting into a full cache
  public boolean remove(K key);        // true if the key was present
  public int size();
  public String order();               // keys from most to least recent (tests and debugging)
  public void checkInvariants();       // throws IllegalStateException if map and list disagree
}`,
    bottlenecksAndTradeoffs: `CONCURRENCY
- get() changes the recency order, so even reads mutate shared state; a ReadWriteLock gives no benefit. One
  ReentrantLock around both the map and the list keeps them consistent. The demo runs 4 threads x 1,000 puts and
  then verifies the invariants and that exactly 100 entries remain.
- That single lock becomes the bottleneck at high core counts. Options, in order of complexity:
  1. Striping: N independent LRU segments chosen by key hash. Scales well; eviction becomes approximately LRU
     (least recent within a segment, not globally).
  2. Buffered recency: record reads in a lock-free buffer and replay them into the list in batches under the
     lock, which is the approach used by high-performance Java caches such as Caffeine; reads stop contending.
  3. Approximate policies (CLOCK, sampled LRU) that avoid moving nodes on every read.

TTL (stretch) AND ITS COST
- Lazy expiry: get() checks expiresAt and drops an expired entry, O(1). Expired entries that are never read
  still occupy space until evicted by LRU order; for a bounded cache that is acceptable.
- Active expiry needs a min-heap or timer wheel ordered by expiresAt: O(log n) per put with a heap, or O(1)
  amortised with a hashed timer wheel, plus a cleanup thread that must take the same lock.
- TTL and LRU can disagree: the LRU entry might be fresh while a recent one has expired. Eviction stays LRU;
  expiry is an extra reason to drop entries, never a reason to skip the size limit.

EDGE CASES
- Capacity 0 short-circuits before taking the lock. Replacement updates in place (no allocation, no eviction).
- Keys must have stable equals/hashCode; a mutable key that changes after insertion is unreachable forever.

PATTERNS
- Sentinel nodes (no special cases), composition of two structures with one invariant, dependency injection of
  the clock. No inheritance needed.`,
    deepDiveNotes: [
      'Why a doubly linked list: removing an arbitrary node in O(1) needs its predecessor, which a singly linked list cannot give without a walk.',
      'Why the node stores its key: on eviction we only have tail.prev; without its key we could not delete the map entry in O(1).',
      'Memory per entry: HashMap entry + Node with two references and a long is roughly 60-80 bytes of overhead on a 64-bit JVM beyond the key and value, which matters when the cache holds millions of small entries.',
      'Write a test for the exact trace in the guide (put A, put B, get A, put C evicts B) plus capacity 0, replacement without eviction, and a TTL boundary at exactly ttl milliseconds; the demo asserts each of these.',
      'Distributed version: the same policy appears in Redis as allkeys-lru, which samples a few keys and evicts the oldest rather than keeping an exact list, trading precision for memory and speed.',
    ],
    code: `import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.locks.ReentrantLock;
import java.util.function.LongSupplier;

/** Bounded cache with O(1) get/put and least-recently-used eviction, optional TTL. */
final class LruCache<K, V> {
    private static final class Node<K, V> {
        final K key;
        V value;
        long expiresAt; // Long.MAX_VALUE = never
        Node<K, V> prev, next;
        Node(K key, V value, long expiresAt) { this.key = key; this.value = value; this.expiresAt = expiresAt; }
    }

    private final int capacity;
    private final long ttlMillis;          // 0 = no expiry
    private final LongSupplier clock;      // injected so tests control time
    private final Map<K, Node<K, V>> index = new HashMap<>();
    private final Node<K, V> head = new Node<>(null, null, 0); // sentinel: most recent after head
    private final Node<K, V> tail = new Node<>(null, null, 0); // sentinel: least recent before tail
    private final ReentrantLock lock = new ReentrantLock();    // get() mutates order, so reads lock too

    LruCache(int capacity) { this(capacity, 0, System::currentTimeMillis); }

    LruCache(int capacity, long ttlMillis, LongSupplier clock) {
        if (capacity < 0) throw new IllegalArgumentException("capacity must be >= 0");
        if (ttlMillis < 0) throw new IllegalArgumentException("ttl must be >= 0");
        this.capacity = capacity;
        this.ttlMillis = ttlMillis;
        this.clock = clock;
        head.next = tail;
        tail.prev = head;
    }

    /** Returns the value and marks the key most recently used; empty if missing or expired. */
    Optional<V> get(K key) {
        lock.lock();
        try {
            Node<K, V> node = index.get(key);
            if (node == null) return Optional.empty();
            if (isExpired(node)) { removeNode(node); index.remove(key); return Optional.empty(); }
            moveToFront(node);
            return Optional.of(node.value);
        } finally { lock.unlock(); }
    }

    /** Inserts or replaces; replacing never changes size. Capacity 0 stores nothing. */
    void put(K key, V value) {
        if (capacity == 0) return;
        lock.lock();
        try {
            long expiresAt = ttlMillis == 0 ? Long.MAX_VALUE : clock.getAsLong() + ttlMillis;
            Node<K, V> node = index.get(key);
            if (node != null) {               // replacement: update in place, refresh recency
                node.value = value;
                node.expiresAt = expiresAt;
                moveToFront(node);
                return;
            }
            if (index.size() == capacity) {   // evict the least recently used entry
                Node<K, V> lru = tail.prev;
                removeNode(lru);
                index.remove(lru.key);
            }
            node = new Node<>(key, value, expiresAt);
            addAfterHead(node);
            index.put(key, node);
        } finally { lock.unlock(); }
    }

    boolean remove(K key) {
        lock.lock();
        try {
            Node<K, V> node = index.remove(key);
            if (node == null) return false;
            removeNode(node);
            return true;
        } finally { lock.unlock(); }
    }

    int size() {
        lock.lock();
        try { return index.size(); } finally { lock.unlock(); }
    }

    /** Keys from most to least recently used (for tests and debugging). */
    String order() {
        lock.lock();
        try {
            StringBuilder sb = new StringBuilder("[");
            for (Node<K, V> n = head.next; n != tail; n = n.next) {
                if (sb.length() > 1) sb.append(", ");
                sb.append(n.key);
            }
            return sb.append("]").toString();
        } finally { lock.unlock(); }
    }

    /** Invariant: every map entry points to exactly one list node and the list has no extra nodes. */
    void checkInvariants() {
        lock.lock();
        try {
            int count = 0;
            for (Node<K, V> n = head.next; n != tail; n = n.next) {
                if (n.next.prev != n) throw new IllegalStateException("broken back-link at " + n.key);
                if (index.get(n.key) != n) throw new IllegalStateException("map/list mismatch at " + n.key);
                count++;
            }
            if (count != index.size()) throw new IllegalStateException("list has " + count + " nodes, map has " + index.size());
            if (count > capacity) throw new IllegalStateException("over capacity");
        } finally { lock.unlock(); }
    }

    private boolean isExpired(Node<K, V> node) { return clock.getAsLong() >= node.expiresAt; }

    private void moveToFront(Node<K, V> node) { removeNode(node); addAfterHead(node); }

    private void addAfterHead(Node<K, V> node) {
        node.prev = head;
        node.next = head.next;
        head.next.prev = node;
        head.next = node;
    }

    private void removeNode(Node<K, V> node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
        node.prev = node.next = null;
    }
}

public class Main {
    static void check(boolean condition, String message) {
        if (!condition) throw new AssertionError(message);
        System.out.println("ok   " + message);
    }

    public static void main(String[] args) {
        // Trace from the review question: capacity 2, put A, put B, get A, put C -> B evicted.
        LruCache<String, Integer> cache = new LruCache<>(2);
        cache.put("A", 1);
        cache.put("B", 2);
        check(cache.get("A").orElse(-1) == 1, "get A returns 1 and makes A most recent");
        cache.put("C", 3);
        check(cache.get("B").isEmpty(), "B was evicted when C arrived");
        check(cache.order().equals("[C, A]"), "recency order is " + cache.order());
        cache.checkInvariants();

        // Replacement keeps size and refreshes recency.
        cache.put("A", 10);
        check(cache.size() == 2 && cache.order().equals("[A, C]"), "replacing A keeps size 2, order " + cache.order());
        check(cache.get("A").orElse(-1) == 10, "A now holds 10");

        // Missing key and zero capacity.
        check(cache.get("Z").isEmpty(), "missing key returns empty");
        LruCache<String, Integer> zero = new LruCache<>(0);
        zero.put("A", 1);
        check(zero.size() == 0 && zero.get("A").isEmpty(), "capacity 0 stores nothing");

        // TTL with an injected clock.
        long[] now = {1_000};
        LruCache<String, String> ttl = new LruCache<>(3, 500, () -> now[0]);
        ttl.put("otp:98xxxx1234", "482913");
        now[0] += 499;
        check(ttl.get("otp:98xxxx1234").isPresent(), "entry alive at 499 ms");
        now[0] += 1;
        check(ttl.get("otp:98xxxx1234").isEmpty() && ttl.size() == 0, "entry expired at 500 ms and was removed");

        // Concurrent writers keep the invariants.
        LruCache<Integer, Integer> shared = new LruCache<>(100);
        Thread[] threads = new Thread[4];
        for (int t = 0; t < threads.length; t++) {
            final int base = t * 1_000;
            threads[t] = new Thread(() -> {
                for (int i = 0; i < 1_000; i++) { shared.put(base + i, i); shared.get(base + i / 2); }
            });
            threads[t].start();
        }
        for (Thread t : threads) {
            try { t.join(); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        }
        shared.checkInvariants();
        check(shared.size() == 100, "after 4 threads x 1000 puts the cache holds exactly 100 entries");
    }
}`,
  },
  'sd-design-a-split-expense-app': {
    title: 'Reference Blueprint: Split Expense Ledger (LLD)',
    scaleAssumptions: [
      'Use cases: add an expense paid by one member and split equally, by exact amounts, or by percentages; view balances; record a settlement; edit an expense; suggest who should pay whom.',
      'Money is a (minor units, ISO currency) pair, e.g. 100,000 paise INR = Rs 1,000. A group has one currency; mixing currencies is rejected.',
      'Invariant 1: the shares of an expense always sum exactly to its total. Exact splits that do not add up and percentages that do not total 100.00% are rejected.',
      'Invariant 2: after every expense, edit and settlement, the balances of all members sum to zero.',
      'Rounding policy (deterministic): floor every share, then give the leftover minor units one each by largest remainder, ties broken by participant order. 100 paise among 3 = 34, 33, 33.',
      'History is append-only: an edit reverses the old entries and adds new ones; nothing is updated or deleted, so any past balance can be recomputed.',
    ],
    architectureDiagram: `classDiagram
  class Group {
    -String currency
    -List members
    -List ledger
    +addExpense(String id, String description, String paidBy, Money total, List participants, SplitStrategy strategy, Map inputs) Expense
    +editExpense(String oldId, String newId, Money total, List participants, SplitStrategy strategy, Map inputs) Expense
    +settle(String from, String to, Money amount) void
    +balances() Map
    +suggestSettlements() List
  }
  class Money {
    +long minor
    +String currency
  }
  class SplitStrategy {
    <<interface>>
    +split(long total, List participants, Map inputs) Map
  }
  class EqualSplit
  class ExactSplit
  class PercentSplit
  class Rounding {
    +allocate(long total, List participants, long[] weights, long denominator) Map
  }
  class Expense {
    +String id
    +String paidBy
    +Money total
    +Map shares
    +String supersedes
  }
  class LedgerEntry {
    +long seq
    +EntryType type
    +String refId
    +String debtor
    +String creditor
    +long amount
  }
  class Transfer {
    +String from
    +String to
    +long amount
  }
  SplitStrategy <|-- EqualSplit
  SplitStrategy <|-- ExactSplit
  SplitStrategy <|-- PercentSplit
  EqualSplit --> Rounding
  PercentSplit --> Rounding
  Group *-- Expense
  Group *-- LedgerEntry
  Group --> SplitStrategy
  Group --> Transfer
  Expense --> Money`,
    dataModel: `CLASSES, RESPONSIBILITIES AND STATE
Money (record)       minor units + currency; constructor rejects a missing currency.
SplitStrategy        Turns (total, participants, inputs) into exact shares. Knows nothing about payers or ledgers.
  EqualSplit         weights 1 each, denominator n.
  ExactSplit         uses the given amounts; rejects if they do not sum to the total.
  PercentSplit       inputs are basis points (33.33% = 3,333) so the 100% check is exact integer arithmetic.
Rounding             The single rounding policy: floor, then largest remainder, ties by participant order.
Expense (record)     id, description, payer, total, final shares, supersedes (id of the version it replaced).
LedgerEntry (record) Immutable line "debtor owes creditor amount", with type EXPENSE, SETTLEMENT or REVERSAL.
Group                Members, currency, expenses, the append-only ledger. Balances are derived from the ledger,
                     never stored and edited.

HOW EACH ACTION BECOMES LEDGER LINES
  Expense E1 Rs 1,000 paid by Aarav, equal among Aarav, Diya, Kabir -> shares 33,334 / 33,333 / 33,333 paise
    EXPENSE E1: Diya owes Aarav 33,333;  EXPENSE E1: Kabir owes Aarav 33,333   (the payer's own share is no line)
  Settlement: Diya pays Kabir Rs 266.50 in cash -> SETTLEMENT: Kabir owes Diya 26,650 (cancels Diya's debt)
  Edit E1 to Rs 1,200 -> REVERSAL lines that swap debtor and creditor of every E1 line, then EXPENSE lines for E1v2
  Balance(person) = sum of amounts where creditor = person - sum where debtor = person.
  Every line adds +x to one member and -x to another, so the sum of balances is always 0.

ROUNDING EXAMPLES
  100 among 3 equally: floor 33 each, 1 left, first participant gets it -> 34, 33, 33
  Rs 5,000 split 33.33% / 33.33% / 33.34% -> 166,650 / 166,650 / 166,700 paise (exact, no leftover)

PERSISTED VERSION
  expenses(expense_id PK, group_id, payer_id, total_minor, currency, split_type, supersedes NULL, created_at)
  expense_shares(expense_id, member_id, share_minor, PRIMARY KEY (expense_id, member_id))
  ledger_entries(entry_id BIGSERIAL PK, group_id, type, ref_id, debtor_id, creditor_id, amount_minor CHECK (amount_minor > 0))
  INDEX (group_id, entry_id); balances via SUM ... GROUP BY, or a balances table updated in the same transaction`,
    apiDesign: `public record Money(long minor, String currency) { public static Money inr(long paise); public String show(); }

public interface SplitStrategy {
  Map<String, Long> split(long total, List<String> participants, Map<String, Long> inputs);
}
public final class EqualSplit implements SplitStrategy { ... }
public final class ExactSplit implements SplitStrategy { ... }      // inputs = exact minor amounts
public final class PercentSplit implements SplitStrategy { ... }    // inputs = basis points, must sum to 10,000

public final class Group {
  public Group(String currency, List<String> members);
  public Expense addExpense(String id, String description, String paidBy, Money total,
                            List<String> participants, SplitStrategy strategy, Map<String, Long> inputs);
  public Expense editExpense(String oldId, String newId, Money total, List<String> participants,
                             SplitStrategy strategy, Map<String, Long> inputs);   // reversal + new version
  public void settle(String from, String to, Money amount);                       // from paid to in cash/UPI
  public Map<String, Long> balances();          // + is owed money, - owes money; sums to 0
  public List<Transfer> suggestSettlements();   // at most n - 1 transfers
  public List<LedgerEntry> ledger();            // read-only copy
}
// All validation failures throw IllegalArgumentException with a message the UI can show:
// "Exact shares sum to 900, expected 1000", "Percentages sum to 99.9%, expected 100%", "X is not in the group".`,
    bottlenecksAndTradeoffs: `CORRECTNESS FIRST
- Sum to total is checked twice: inside each strategy (user-facing message) and again in Group after the strategy
  returns (a buggy new strategy cannot corrupt the ledger).
- Zero-sum balances hold by construction (every line is +x/-x), and the demo asserts it after each step,
  including the edit and the settlements.
- Deterministic rounding means two devices computing the same split get the same paise, so balances shown on
  different phones always match.

SEPARATION (the hint)
- Split calculation (strategies) knows nothing about who paid. The ledger knows nothing about how shares were
  computed. Balances are a projection of the ledger. Each can change without touching the others: adding a
  "by shares" split (2 shares for a couple, 1 for a single) is one new strategy that reuses Rounding.

EDITS WITHOUT LOSING HISTORY (stretch)
- An edit appends REVERSAL lines and a new expense version that points to the old one with supersedes. The old
  lines remain, so the activity feed can show "Aarav changed Scooter rental from Rs 1,000 to Rs 1,200", and an
  audit can recompute any past balance.

SIMPLIFIED SETTLEMENTS (stretch)
- Greedy on net balances: repeatedly match the largest debtor with the largest creditor. It produces at most
  n - 1 transfers. Finding the true minimum number of transfers is NP-hard in general (it hides a subset-sum
  problem), so greedy is the practical choice; for groups under ~15 people an exact search is also feasible.

CONCURRENCY
- Group methods are synchronized: two members adding expenses at once append in a total order. In a database
  version, insert the expense, its shares and its ledger lines in one transaction; if balances are materialised,
  update them in the same transaction with a version check.

PATTERNS AND WHY
- Strategy for split types; immutable records for money and ledger lines; event-sourcing style append-only
  ledger with derived balances (cheap to recompute for a group, and impossible to "fix" by editing a number).`,
    deepDiveNotes: [
      'The guide case: 100 minor units among three people gives 34, 33, 33, and the extra paisa always goes to the same person for the same input order, never randomly.',
      'Percentages are stored as basis points: 33.33% + 33.33% + 33.34% = 10,000 exactly, whereas 33.33 + 33.33 + 33.34 in floating point is not guaranteed to equal 100.0.',
      'Multi-currency groups would keep balances per currency and only convert at settlement using a recorded rate; converting each expense on entry makes balances drift with exchange rates.',
      'Idempotent expense creation: the client sends the expense id, and a duplicate id is rejected, so a retry on a flaky network cannot record the same dinner twice.',
      'Large groups (a 200-person trip) only change cost linearly: an expense writes n - 1 lines, balances are O(lines), and the greedy settlement is O(n log n) with heaps.',
    ],
    code: `import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.PriorityQueue;
import java.util.Set;
import java.util.HashSet;

/** Money in minor units (paise) with its currency; never a double. */
record Money(long minor, String currency) {
    Money {
        if (currency == null || currency.length() != 3) throw new IllegalArgumentException("ISO currency required");
    }
    static Money inr(long paise) { return new Money(paise, "INR"); }
    String show() {
        long a = Math.abs(minor);
        return currency + " " + (minor < 0 ? "-" : "") + a / 100 + "." + String.format("%02d", a % 100);
    }
}

/** Turns a total and the user's inputs into exact per-person shares that sum to the total. */
interface SplitStrategy {
    Map<String, Long> split(long total, List<String> participants, Map<String, Long> inputs);
}

/**
 * Rounding policy shared by every strategy: floor each share, then hand out the leftover minor units
 * one at a time by largest remainder, ties broken by participant order. 100 among 3 = 34, 33, 33.
 */
final class Rounding {
    static Map<String, Long> allocate(long total, List<String> participants, long[] numerators, long denominator) {
        long[] base = new long[participants.size()];
        long[] remainder = new long[participants.size()];
        long assigned = 0;
        for (int i = 0; i < base.length; i++) {
            base[i] = Math.floorDiv(total * numerators[i], denominator);
            remainder[i] = Math.floorMod(total * numerators[i], denominator);
            assigned += base[i];
        }
        List<Integer> order = new ArrayList<>();
        for (int i = 0; i < base.length; i++) order.add(i);
        order.sort(Comparator.comparingLong((Integer i) -> -remainder[i]).thenComparingInt(i -> i));
        for (int k = 0; k < total - assigned; k++) base[order.get(k)]++;
        Map<String, Long> out = new LinkedHashMap<>();
        for (int i = 0; i < base.length; i++) out.put(participants.get(i), base[i]);
        return out;
    }
}

final class EqualSplit implements SplitStrategy {
    public Map<String, Long> split(long total, List<String> participants, Map<String, Long> ignored) {
        long[] ones = new long[participants.size()];
        java.util.Arrays.fill(ones, 1);
        return Rounding.allocate(total, participants, ones, participants.size());
    }
}

final class ExactSplit implements SplitStrategy {
    public Map<String, Long> split(long total, List<String> participants, Map<String, Long> amounts) {
        long sum = 0;
        Map<String, Long> out = new LinkedHashMap<>();
        for (String p : participants) {
            long a = amounts.getOrDefault(p, -1L);
            if (a < 0) throw new IllegalArgumentException("Missing or negative amount for " + p);
            out.put(p, a);
            sum += a;
        }
        if (sum != total) throw new IllegalArgumentException("Exact shares sum to " + sum + ", expected " + total);
        return out;
    }
}

/** Percentages as basis points (33.33% = 3333) so validation is exact integer arithmetic. */
final class PercentSplit implements SplitStrategy {
    public Map<String, Long> split(long total, List<String> participants, Map<String, Long> basisPoints) {
        long[] bp = new long[participants.size()];
        long sum = 0;
        for (int i = 0; i < bp.length; i++) {
            bp[i] = basisPoints.getOrDefault(participants.get(i), -1L);
            if (bp[i] < 0) throw new IllegalArgumentException("Missing percentage for " + participants.get(i));
            sum += bp[i];
        }
        if (sum != 10_000) throw new IllegalArgumentException("Percentages sum to " + sum / 100.0 + "%, expected 100%");
        return Rounding.allocate(total, participants, bp, 10_000);
    }
}

enum EntryType { EXPENSE, SETTLEMENT, REVERSAL }

/** Immutable ledger line: debtor owes creditor amount. Balances are derived, never edited. */
record LedgerEntry(long seq, EntryType type, String refId, String debtor, String creditor, long amount) {}

record Expense(String id, String description, String paidBy, Money total, Map<String, Long> shares, String supersedes) {}

record Transfer(String from, String to, long amount) {}

final class Group {
    private final String currency;
    private final List<String> members;
    private final Map<String, Expense> expenses = new LinkedHashMap<>();
    private final Set<String> voided = new HashSet<>();
    private final List<LedgerEntry> ledger = new ArrayList<>();
    private long seq;

    Group(String currency, List<String> members) { this.currency = currency; this.members = List.copyOf(members); }

    synchronized Expense addExpense(String id, String description, String paidBy, Money total, List<String> participants,
                                    SplitStrategy strategy, Map<String, Long> inputs) {
        return record(id, description, paidBy, total, participants, strategy, inputs, null);
    }

    /** Edit = reverse the old expense's entries, then record a new version. History is never rewritten. */
    synchronized Expense editExpense(String oldId, String newId, Money total, List<String> participants,
                                     SplitStrategy strategy, Map<String, Long> inputs) {
        Expense old = expenses.get(oldId);
        if (old == null || voided.contains(oldId)) throw new IllegalArgumentException("No live expense " + oldId);
        for (LedgerEntry e : List.copyOf(ledger)) {
            if (e.type() == EntryType.EXPENSE && e.refId().equals(oldId)) {
                ledger.add(new LedgerEntry(++seq, EntryType.REVERSAL, oldId, e.creditor(), e.debtor(), e.amount()));
            }
        }
        voided.add(oldId);
        return record(newId, old.description(), old.paidBy(), total, participants, strategy, inputs, oldId);
    }

    /** from pays to in cash: from's debt shrinks, so the entry is "to owes from". */
    synchronized void settle(String from, String to, Money amount) {
        checkMoney(amount);
        requireMember(from); requireMember(to);
        ledger.add(new LedgerEntry(++seq, EntryType.SETTLEMENT, "S" + seq, to, from, amount.minor()));
    }

    /** Positive = the group owes this person; negative = this person owes the group. */
    synchronized Map<String, Long> balances() {
        Map<String, Long> b = new LinkedHashMap<>();
        for (String m : members) b.put(m, 0L);
        for (LedgerEntry e : ledger) {
            b.merge(e.creditor(), e.amount(), Long::sum);
            b.merge(e.debtor(), -e.amount(), Long::sum);
        }
        return b;
    }

    /** Greedy: largest debtor pays largest creditor; at most n-1 transfers (minimum count is NP-hard). */
    synchronized List<Transfer> suggestSettlements() {
        PriorityQueue<long[]> creditors = new PriorityQueue<>((x, y) -> Long.compare(y[1], x[1]));
        PriorityQueue<long[]> debtors = new PriorityQueue<>((x, y) -> Long.compare(y[1], x[1]));
        List<String> names = new ArrayList<>(balances().keySet());
        Map<String, Long> b = balances();
        for (int i = 0; i < names.size(); i++) {
            long v = b.get(names.get(i));
            if (v > 0) creditors.add(new long[]{i, v});
            if (v < 0) debtors.add(new long[]{i, -v});
        }
        List<Transfer> out = new ArrayList<>();
        while (!creditors.isEmpty() && !debtors.isEmpty()) {
            long[] c = creditors.poll(), d = debtors.poll();
            long pay = Math.min(c[1], d[1]);
            out.add(new Transfer(names.get((int) d[0]), names.get((int) c[0]), pay));
            if (c[1] > pay) creditors.add(new long[]{c[0], c[1] - pay});
            if (d[1] > pay) debtors.add(new long[]{d[0], d[1] - pay});
        }
        return out;
    }

    synchronized List<LedgerEntry> ledger() { return Collections.unmodifiableList(new ArrayList<>(ledger)); }

    private Expense record(String id, String description, String paidBy, Money total, List<String> participants,
                           SplitStrategy strategy, Map<String, Long> inputs, String supersedes) {
        checkMoney(total);
        if (expenses.containsKey(id)) throw new IllegalArgumentException("Duplicate expense id " + id);
        if (participants.isEmpty()) throw new IllegalArgumentException("At least one participant");
        requireMember(paidBy);
        participants.forEach(this::requireMember);
        Map<String, Long> shares = strategy.split(total.minor(), participants, inputs);
        long sum = shares.values().stream().mapToLong(Long::longValue).sum();
        if (sum != total.minor()) throw new IllegalStateException("Strategy broke the sum invariant");
        Expense e = new Expense(id, description, paidBy, total, shares, supersedes);
        expenses.put(id, e);
        shares.forEach((person, share) -> {
            if (!person.equals(paidBy) && share > 0) {
                ledger.add(new LedgerEntry(++seq, EntryType.EXPENSE, id, person, paidBy, share));
            }
        });
        return e;
    }

    private void checkMoney(Money m) {
        if (!m.currency().equals(currency)) throw new IllegalArgumentException("Group currency is " + currency);
        if (m.minor() <= 0) throw new IllegalArgumentException("Amount must be positive");
    }

    private void requireMember(String m) {
        if (!members.contains(m)) throw new IllegalArgumentException(m + " is not in the group");
    }
}

public class Main {
    static void assertZero(Group g, String when) {
        long sum = g.balances().values().stream().mapToLong(Long::longValue).sum();
        if (sum != 0) throw new AssertionError("Balances do not sum to zero after " + when);
        System.out.println("after " + when + ": " + g.balances() + " (sum 0)");
    }

    public static void main(String[] args) {
        List<String> trip = List.of("Aarav", "Diya", "Kabir");
        Group goa = new Group("INR", trip);

        System.out.println("100 paise among 3: " + new EqualSplit().split(100, trip, Map.of()));

        goa.addExpense("E1", "Scooter rental", "Aarav", Money.inr(100_000), trip, new EqualSplit(), Map.of());
        assertZero(goa, "equal split of Rs 1000 paid by Aarav");

        goa.addExpense("E2", "Dinner", "Diya", Money.inr(240_000), trip, new ExactSplit(),
                Map.of("Aarav", 100_000L, "Diya", 60_000L, "Kabir", 80_000L));
        assertZero(goa, "exact split of Rs 2400 paid by Diya");

        goa.addExpense("E3", "Hotel", "Kabir", Money.inr(500_000), trip, new PercentSplit(),
                Map.of("Aarav", 3_333L, "Diya", 3_333L, "Kabir", 3_334L));
        assertZero(goa, "33.33/33.33/33.34% split of Rs 5000 paid by Kabir");

        try {
            goa.addExpense("E4", "Bad", "Kabir", Money.inr(1_000), trip, new ExactSplit(), Map.of("Aarav", 500L, "Diya", 400L, "Kabir", 0L));
        } catch (IllegalArgumentException e) { System.out.println("rejected: " + e.getMessage()); }

        goa.editExpense("E1", "E1v2", Money.inr(120_000), trip, new EqualSplit(), Map.of());
        assertZero(goa, "editing E1 to Rs 1200 via reversal");

        List<Transfer> plan = goa.suggestSettlements();
        for (Transfer t : plan) System.out.println("suggested: " + t.from() + " pays " + t.to() + " " + Money.inr(t.amount()).show());
        for (Transfer t : plan) goa.settle(t.from(), t.to(), Money.inr(t.amount()));
        assertZero(goa, "settling up");
        System.out.println("ledger keeps all " + goa.ledger().size() + " entries; first: " + goa.ledger().get(0));
    }
}`,
  },
  'sd-design-a-logging-framework': {
    title: 'Reference Blueprint: Logging Framework (LLD)',
    scaleAssumptions: [
      'Use cases: log debug, info, warn and error events with a message, structured context (key/value) and an optional exception; send them to the console and to files (and later sockets) with per-destination formats.',
      'Levels are ordered DEBUG < INFO < WARN < ERROR. A logger threshold filters before any event object is built; each destination has its own threshold too (console INFO+, file DEBUG+).',
      'Invariant 1: logging never throws into application code and never blocks it indefinitely, even when a destination fails or the buffer is full.',
      'Invariant 2: nothing is dropped silently. Dropped events are counted and reported as a WARN event once the queue drains.',
      'Overflow policy: bounded queue (1,000 events in the demo). When full, DEBUG and INFO are dropped at once; WARN and ERROR wait up to 50 ms for space, then are dropped and counted.',
      'Shutdown flushes everything queued and returns within a caller-given timeout, reporting how many events were left if a sink hangs.',
      'Testability: the clock and every sink are injected, so tests run with a fixed time and an in-memory writer, without a real file system.',
    ],
    architectureDiagram: `classDiagram
  class LoggerFactory {
    +get(String name) Logger
  }
  class Logger {
    +debug(String msg, Map ctx) void
    +info(String msg, Map ctx) void
    +warn(String msg, Map ctx) void
    +error(String msg, Map ctx, Throwable t) void
    +isEnabled(Level level) boolean
  }
  class LogEvent {
    +Instant time
    +Level level
    +String logger
    +String thread
    +String message
    +Map context
    +Throwable error
  }
  class AsyncDispatcher {
    -BlockingQueue queue
    -AtomicLong dropped
    +submit(LogEvent e) void
    +shutdown(long timeoutMillis) boolean
    +droppedCount() long
  }
  class Destination {
    +String name
    -Level threshold
    -int consecutiveFailures
    +accept(LogEvent e, long nowMillis) void
    +flush() void
  }
  class Formatter {
    <<interface>>
    +format(LogEvent e) String
  }
  class TextFormatter
  class JsonFormatter
  class Sink {
    <<interface>>
    +write(String line) void
    +flush() void
  }
  class ConsoleSink
  class WriterSink
  class Redactor {
    +apply(LogEvent e) LogEvent
  }
  LoggerFactory --> Logger
  Logger --> AsyncDispatcher
  Logger --> LogEvent
  AsyncDispatcher --> Redactor
  AsyncDispatcher o-- Destination
  Destination --> Formatter
  Destination --> Sink
  Formatter <|-- TextFormatter
  Formatter <|-- JsonFormatter
  Sink <|-- ConsoleSink
  Sink <|-- WriterSink`,
    dataModel: `CLASSES, RESPONSIBILITIES AND STATE
Logger            Immutable and thread-safe: name, threshold, dispatcher, clock. Checks the level first, then
                  builds one LogEvent (copying the context map) and hands it to the dispatcher.
LogEvent (record) time, level, logger name, thread name, message, context, error. Created once; never mutated.
AsyncDispatcher   Producer-consumer. Bounded ArrayBlockingQueue, one daemon worker thread that owns all sinks,
                  dropped counter, accepting flag for shutdown. Applies redaction before formatting.
Redactor          Replaces values of sensitive keys (otp, pan, cardNumber, aadhaar...) with "***" so no formatter
                  or sink ever sees them.
Destination       Sink + Formatter + its own threshold (stretch) + a small circuit breaker: after 3 consecutive
                  failures it is disabled for 30 s and a diagnostic goes to stderr.
Formatter         Strategy: TextFormatter (one line, newlines escaped to block log injection), JsonFormatter
                  (escapes quotes, backslashes and control characters).
Sink              Where bytes go: ConsoleSink(PrintStream), WriterSink(Writer) for files, sockets or a StringWriter
                  in tests. Sinks know nothing about levels or formats.
LoggerFactory     Caches one Logger per name (ConcurrentHashMap.computeIfAbsent).

EVENT FLOW
  app thread: logger.info(msg, ctx) -> level check -> new LogEvent -> queue.offer
  worker:     take -> redact -> for each destination: threshold check -> format -> sink.write
              when the queue becomes empty: report dropped count, flush all sinks
  shutdown:   stop accepting -> enqueue poison pill -> join(timeout) -> drain leftovers -> flush`,
    apiDesign: `public enum Level { DEBUG, INFO, WARN, ERROR }

public final class Logger {
  public void debug(String msg, Map<String, Object> ctx);
  public void info(String msg, Map<String, Object> ctx);
  public void warn(String msg, Map<String, Object> ctx);
  public void error(String msg, Map<String, Object> ctx, Throwable t);
  public boolean isEnabled(Level level);    // guard expensive message building
}

public final class LoggerFactory {
  public LoggerFactory(AsyncDispatcher dispatcher, Clock clock, Level defaultLevel);
  public Logger get(String name);
}

public final class AsyncDispatcher {
  public AsyncDispatcher(int capacity, List<Destination> destinations, Redactor redactor, Clock clock);
  public void submit(LogEvent e);                          // never throws; counts drops
  public boolean shutdown(long timeoutMillis) throws InterruptedException;   // false if it had to give up
  public long droppedCount();
}

public interface Formatter { String format(LogEvent e); }
public interface Sink { void write(String line) throws IOException; void flush() throws IOException; }
public final class Destination {
  public Destination(String name, Sink sink, Formatter formatter, Level threshold);
}

// Wiring example
// new Destination("console", new ConsoleSink(System.out), new TextFormatter(), Level.INFO)
// new Destination("app-log", new WriterSink(Files.newBufferedWriter(path)), new JsonFormatter(), Level.DEBUG)`,
    bottlenecksAndTradeoffs: `CONCURRENCY
- Application threads only do a level check, build an immutable event and offer() it to a bounded queue (a
  brief internal lock, never a wait on disk or network). One worker thread owns every sink, so FileWriter and PrintStream need no locking and lines from
  different threads never interleave mid-line.
- Synchronous mode (no queue) is simpler and loses nothing on a crash, but puts disk latency on the request
  path. Async is the default; an "audit" destination that must never drop can be wired synchronously.

FAILURE HANDLING (the third requirement)
- A failing destination (disk full, socket down) is isolated: its exception is caught inside Destination, the
  other destinations keep working, and after 3 consecutive failures it is skipped for 30 s instead of failing
  on every event. The demo wires a broken sink and shows the console and JSON outputs unaffected.
- Buffer full: drop low-severity first, give WARN and ERROR a short bounded wait, count everything dropped and
  report it. Blocking forever would turn a slow disk into an application outage.

EXTENSIBILITY (the review question)
- Adding the JSON formatter touched no sink: formatting and output are separate interfaces, combined in a
  Destination. Likewise a socket or cloud sink needs no formatter changes.
- Per-destination thresholds and redaction (stretch) are configuration of Destination and Redactor.

SHUTDOWN WITHOUT WAITING FOREVER
- shutdown(timeout) stops intake, enqueues a poison pill (waiting at most the timeout), joins the worker for the
  timeout, and if the worker is still stuck (a hung network sink) interrupts it and reports how many events were
  left. Applications call it from a shutdown hook with ~2 s.

PATTERNS AND WHY
- Strategy (Formatter), Bridge between formatting and output (Formatter x Sink combined per Destination),
  Producer-consumer with a bounded buffer, Factory with caching (LoggerFactory), Circuit breaker per destination,
  Dependency injection of Clock and Sink for tests.`,
    deepDiveNotes: [
      'Level check before allocation: logger.debug in a hot loop costs one comparison when DEBUG is off, which is why the threshold check comes before building the LogEvent or copying the context.',
      'Log injection: a user-controlled value containing a newline could forge a fake log line in a text log; the text formatter escapes newlines and the JSON formatter escapes control characters, so one event is always one line.',
      'Redaction happens once, centrally, before any formatter runs, so a new destination cannot accidentally write an OTP or card number; tests assert the raw value never appears in any sink output.',
      'Ordering: a single worker preserves the order events were enqueued; across threads that is arrival order, not wall-clock order, so the formatter writes the event timestamp for later sorting.',
      'Testing with injected parts: a fixed Clock makes timestamps exact, a StringWriter sink replaces files, and a sink that throws exercises the breaker; no sleeps or temp files are needed.',
    ],
    code: `import java.io.IOException;
import java.io.PrintStream;
import java.io.StringWriter;
import java.io.Writer;
import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicLong;

enum Level { DEBUG, INFO, WARN, ERROR }

/** Immutable event: created once, then formatted per destination. */
record LogEvent(Instant time, Level level, String logger, String thread, String message, Map<String, Object> context, Throwable error) {}

interface Formatter { String format(LogEvent e); }

final class TextFormatter implements Formatter {
    public String format(LogEvent e) {
        StringBuilder sb = new StringBuilder().append(e.time()).append(' ').append(e.level()).append(' ')
                .append(e.logger()).append(" - ").append(e.message());
        e.context().forEach((k, v) -> sb.append(' ').append(k).append('=').append(v));
        if (e.error() != null) sb.append(" error=").append(e.error());
        return sb.toString().replace("\\r", "\\\\r").replace("\\n", "\\\\n"); // one event = one line: no log injection
    }
}

final class JsonFormatter implements Formatter {
    public String format(LogEvent e) {
        StringBuilder sb = new StringBuilder("{");
        field(sb, "ts", e.time().toString()).append(',');
        field(sb, "level", e.level().name()).append(',');
        field(sb, "logger", e.logger()).append(',');
        field(sb, "thread", e.thread()).append(',');
        field(sb, "msg", e.message());
        e.context().forEach((k, v) -> field(sb.append(','), k, String.valueOf(v)));
        if (e.error() != null) field(sb.append(','), "error", e.error().toString());
        return sb.append('}').toString();
    }

    private static StringBuilder field(StringBuilder sb, String k, String v) {
        return sb.append('"').append(escape(k)).append("\\":\\"").append(escape(v)).append('"');
    }

    private static String escape(String s) {
        StringBuilder out = new StringBuilder();
        for (char c : s.toCharArray()) {
            switch (c) {
                case '"' -> out.append("\\\\\\"");
                case '\\\\' -> out.append("\\\\\\\\");
                case '\\n' -> out.append("\\\\n");
                case '\\r' -> out.append("\\\\r");
                case '\\t' -> out.append("\\\\t");
                default -> { if (c < 0x20) out.append(String.format("\\\\u%04x", (int) c)); else out.append(c); }
            }
        }
        return out.toString();
    }
}

/** Where bytes go. Console, file, socket and test sinks all fit; none knows about formats. */
interface Sink {
    void write(String line) throws IOException;
    void flush() throws IOException;
}

final class WriterSink implements Sink { // a FileWriter, a socket writer or a StringWriter in tests
    private final Writer writer;
    WriterSink(Writer writer) { this.writer = writer; }
    public void write(String line) throws IOException { writer.write(line); writer.write(System.lineSeparator()); }
    public void flush() throws IOException { writer.flush(); }
}

final class ConsoleSink implements Sink {
    private final PrintStream out;
    ConsoleSink(PrintStream out) { this.out = out; }
    public void write(String line) { out.println(line); }
    public void flush() { out.flush(); }
}

/** Masks sensitive context keys before any formatter sees them. */
final class Redactor {
    private final Set<String> keys;
    Redactor(Set<String> keys) { this.keys = keys; }
    LogEvent apply(LogEvent e) {
        if (e.context().keySet().stream().noneMatch(keys::contains)) return e;
        Map<String, Object> masked = new LinkedHashMap<>(e.context());
        masked.replaceAll((k, v) -> keys.contains(k) ? "***" : v);
        return new LogEvent(e.time(), e.level(), e.logger(), e.thread(), e.message(), masked, e.error());
    }
}

/** A sink, its formatter and its own threshold. Failures are contained here and never reach callers. */
final class Destination {
    final String name;
    private final Sink sink;
    private final Formatter formatter;
    private final Level threshold;
    private int consecutiveFailures;
    private long disabledUntilMillis;

    Destination(String name, Sink sink, Formatter formatter, Level threshold) {
        this.name = name; this.sink = sink; this.formatter = formatter; this.threshold = threshold;
    }

    void accept(LogEvent e, long nowMillis) {
        if (e.level().compareTo(threshold) < 0 || nowMillis < disabledUntilMillis) return;
        try {
            sink.write(formatter.format(e));
            consecutiveFailures = 0;
        } catch (IOException | RuntimeException ex) {
            if (++consecutiveFailures >= 3) {        // circuit breaker: stop hammering a dead disk or socket
                disabledUntilMillis = nowMillis + 30_000;
                System.err.println("[logging] destination " + name + " disabled for 30s: " + ex.getMessage());
            }
        }
    }

    void flush() {
        try { sink.flush(); } catch (IOException | RuntimeException ex) { System.err.println("[logging] flush failed for " + name); }
    }
}

/**
 * Producer-consumer: application threads offer to a bounded queue; one worker thread owns every
 * sink, so sinks need no locks. When the queue is full, DEBUG/INFO are dropped at once and WARN/ERROR
 * wait briefly before being dropped. Drops are counted and reported, never silent.
 */
final class AsyncDispatcher {
    private static final LogEvent POISON = new LogEvent(Instant.EPOCH, Level.ERROR, "", "", "", Map.of(), null);
    private final BlockingQueue<LogEvent> queue;
    private final List<Destination> destinations;
    private final Redactor redactor;
    private final Clock clock;
    private final AtomicLong dropped = new AtomicLong();
    private final Thread worker;
    private volatile boolean accepting = true;

    AsyncDispatcher(int capacity, List<Destination> destinations, Redactor redactor, Clock clock) {
        this.queue = new ArrayBlockingQueue<>(capacity);
        this.destinations = List.copyOf(destinations);
        this.redactor = redactor;
        this.clock = clock;
        this.worker = new Thread(this::drain, "log-writer");
        this.worker.setDaemon(true);
        this.worker.start();
    }

    void submit(LogEvent e) {
        if (!accepting) { dropped.incrementAndGet(); return; }
        boolean queued;
        try {
            queued = e.level().compareTo(Level.WARN) >= 0 ? queue.offer(e, 50, TimeUnit.MILLISECONDS) : queue.offer(e);
        } catch (InterruptedException ie) {
            Thread.currentThread().interrupt();
            queued = false;
        }
        if (!queued) dropped.incrementAndGet();
    }

    long droppedCount() { return dropped.get(); }

    private void drain() {
        try {
            while (true) {
                LogEvent e = queue.take();
                if (e == POISON) break;
                write(e);
                if (queue.isEmpty()) {
                    long d = dropped.getAndSet(0);
                    if (d > 0) write(new LogEvent(clock.instant(), Level.WARN, "logging", "log-writer", "dropped events", Map.of("count", d), null));
                    destinations.forEach(Destination::flush);
                }
            }
        } catch (InterruptedException ie) {
            Thread.currentThread().interrupt();
        }
        for (LogEvent e; (e = queue.poll()) != null; ) if (e != POISON) write(e);
        destinations.forEach(Destination::flush);
    }

    private void write(LogEvent e) {
        LogEvent safe = redactor.apply(e);
        long now = clock.millis();
        for (Destination d : destinations) d.accept(safe, now);
    }

    /** Stops intake, drains what is queued, and returns within the timeout even if a sink hangs. */
    boolean shutdown(long timeoutMillis) throws InterruptedException {
        accepting = false;
        if (!queue.offer(POISON, timeoutMillis, TimeUnit.MILLISECONDS)) { worker.interrupt(); }
        worker.join(timeoutMillis);
        if (worker.isAlive()) {
            worker.interrupt();
            System.err.println("[logging] shutdown timed out with " + queue.size() + " events unwritten");
            return false;
        }
        return true;
    }
}

/** Cheap to call: the level check happens before an event object is built. Thread-safe and immutable. */
final class Logger {
    private final String name;
    private final Level threshold;
    private final AsyncDispatcher dispatcher;
    private final Clock clock;

    Logger(String name, Level threshold, AsyncDispatcher dispatcher, Clock clock) {
        this.name = name; this.threshold = threshold; this.dispatcher = dispatcher; this.clock = clock;
    }

    void debug(String msg, Map<String, Object> ctx) { log(Level.DEBUG, msg, ctx, null); }
    void info(String msg, Map<String, Object> ctx) { log(Level.INFO, msg, ctx, null); }
    void warn(String msg, Map<String, Object> ctx) { log(Level.WARN, msg, ctx, null); }
    void error(String msg, Map<String, Object> ctx, Throwable t) { log(Level.ERROR, msg, ctx, t); }

    boolean isEnabled(Level level) { return level.compareTo(threshold) >= 0; }

    private void log(Level level, String msg, Map<String, Object> ctx, Throwable t) {
        if (!isEnabled(level)) return;
        dispatcher.submit(new LogEvent(clock.instant(), level, name, Thread.currentThread().getName(), msg, Map.copyOf(ctx), t));
    }
}

final class LoggerFactory {
    private final Map<String, Logger> loggers = new ConcurrentHashMap<>();
    private final AsyncDispatcher dispatcher;
    private final Clock clock;
    private final Level defaultLevel;

    LoggerFactory(AsyncDispatcher dispatcher, Clock clock, Level defaultLevel) {
        this.dispatcher = dispatcher; this.clock = clock; this.defaultLevel = defaultLevel;
    }

    Logger get(String name) { return loggers.computeIfAbsent(name, n -> new Logger(n, defaultLevel, dispatcher, clock)); }
}

public class Main {
    public static void main(String[] args) throws Exception {
        Clock fixed = Clock.fixed(Instant.parse("2026-12-16T04:30:00Z"), ZoneOffset.UTC);
        StringWriter jsonOut = new StringWriter();          // stands in for a file: no file system in tests
        List<String> failing = new ArrayList<>();
        Sink broken = new Sink() {
            public void write(String line) throws IOException { failing.add(line); throw new IOException("disk full"); }
            public void flush() { }
        };
        List<Destination> destinations = List.of(
                new Destination("console", new ConsoleSink(System.out), new TextFormatter(), Level.INFO),
                new Destination("json-file", new WriterSink(jsonOut), new JsonFormatter(), Level.DEBUG),
                new Destination("broken-disk", broken, new TextFormatter(), Level.DEBUG));
        AsyncDispatcher dispatcher = new AsyncDispatcher(1_000, destinations, new Redactor(Set.of("otp", "pan", "cardNumber")), fixed);
        Logger log = new LoggerFactory(dispatcher, fixed, Level.DEBUG).get("payments");

        log.debug("cache warm", Map.of("entries", 1_200));
        log.info("otp sent", Map.of("userId", "u_42", "otp", "482913"));
        log.warn("upi callback late", Map.of("orderId", "ord_9", "delayMs", 4_200));
        log.error("refund failed", Map.of("orderId", "ord_9", "note", "quote \\" and newline\\n"), new IllegalStateException("gateway 502"));
        log.info("still logging after a sink failed", Map.of());

        boolean clean = dispatcher.shutdown(2_000);
        System.out.println("--- json destination (DEBUG and up, redacted) ---");
        System.out.print(jsonOut);
        System.out.println("--- clean shutdown: " + clean + ", broken sink attempts before breaker opened: " + failing.size()
                + ", dropped: " + dispatcher.droppedCount());
        log.info("after shutdown", Map.of());
        System.out.println("events after shutdown are counted as dropped: " + dispatcher.droppedCount());
    }
}`,
  },
  'sd-design-a-chess-game': {
    title: 'Reference Blueprint: Chess Rules Engine (LLD)',
    scaleAssumptions: [
      'Scope of the first version: board, pieces, turn tracking, legal move validation, check, checkmate and stalemate. The stated extensions are castling, promotion (including under-promotion) and en passant; this implementation includes all three, each with a test.',
      'Out of scope for now: threefold repetition, insufficient material and clocks; the 50-move rule is included because the halfmove clock is already tracked.',
      'Invariant 1: a move is legal only if it does not leave the king of the moving side attacked (covers pins, moving into check, and failing to answer a check).',
      'Invariant 2: validating a move never corrupts the board. Every trial move is made and then exactly unmade, including captures, castling rook moves, en passant captures, promotions, castling rights and the en passant square.',
      'Checkmate = side to move has no legal moves and is in check; stalemate = no legal moves and not in check.',
      'Correctness bar: move counts (perft) match published reference values for the start position and for positions full of castling, en passant, promotion and pins.',
    ],
    architectureDiagram: `classDiagram
  class Game {
    +play(String uci) Move
    +undo() void
    +status() GameStatus
    +turn() Color
    +fen() String
    +perft(int depth) long
  }
  class Board {
    +Piece[] sq
    +Color sideToMove
    +int castlingRights
    +int enPassantSquare
    +int halfmoveClock
    +make(Move m) void
    +unmake() void
    +isAttacked(int square, Color by) boolean
    +inCheck(Color c) boolean
    +fromFen(String fen) Board
    +fen() String
  }
  class MoveGenerator {
    +legalMoves(Board b) List
    +candidates(Board b) List
  }
  class Move {
    +int from
    +int to
    +MoveKind kind
    +PieceType promotion
    +uci() String
  }
  class Undo {
    +Move move
    +Piece moved
    +Piece captured
    +int capturedSquare
    +int castlingRights
    +int enPassantSquare
    +int halfmoveClock
  }
  class Piece {
    +Color color
    +PieceType type
  }
  class MoveKind {
    <<enumeration>>
    NORMAL
    DOUBLE_PUSH
    EN_PASSANT
    CASTLE_KINGSIDE
    CASTLE_QUEENSIDE
    PROMOTION
  }
  class GameStatus {
    <<enumeration>>
    IN_PROGRESS
    CHECK
    CHECKMATE
    STALEMATE
    DRAW_FIFTY_MOVES
  }
  Game *-- Board
  Game --> MoveGenerator
  Game --> GameStatus
  Board o-- Piece
  Board *-- Undo
  Undo --> Move
  MoveGenerator --> Move
  Move --> MoveKind`,
    dataModel: `CLASSES, RESPONSIBILITIES AND STATE
Board          The position: Piece[64] (a1 = 0 ... h8 = 63), side to move, castling rights (4-bit mask), en
               passant target square, halfmove clock, and a history stack of Undo records. make() applies any
               move kind; unmake() restores the exact previous position. isAttacked() looks outward from a
               square for each attacker type (pawn, knight, king, sliding rook/queen, sliding bishop/queen).
Move (record)  from, to, kind, promotion piece. Small and immutable; generated, compared, logged as UCI.
Undo (record)  Everything make() destroys: the moved piece (so a promoted queen turns back into a pawn), the
               captured piece and its square (different from "to" for en passant), previous castling rights,
               en passant square and halfmove clock.
MoveGenerator  Two phases (the hint): candidates() per piece type ignoring king safety, then legalMoves()
               keeps a candidate only if, after make(), the mover's king is not attacked; unmake() always runs.
Game           Turn tracking, input parsing (UCI: e2e4, e1g1, a7a8n), status, move log, undo, perft.
Piece, Color, PieceType, MoveKind, GameStatus   Value types.

SPECIAL RULES
  Castling       king and rook unmoved (rights bit), squares between empty, king not in check, the square it
                 crosses and lands on not attacked. Rights are cleared when the king or that rook moves, or when
                 the rook is captured on its home square.
  En passant     a double push sets the target square for exactly one reply; the capture removes the pawn
                 beside the destination, not on it.
  Promotion      reaching the last rank generates four moves (Q, R, B, N); input without a letter promotes to a queen.

TESTS IN main (all pass)
  perft(3) from the start = 8,902; fool's mate = checkmate; pinned bishop cannot leave the pin line and the
  board is unchanged after the rejected move; king cannot step onto an attacked square; castling through an
  attacked square is rejected while the other side is allowed; en passant capture and its undo; promotion to
  queen gives check, under-promotion to knight does not, undo restores the pawn; stalemate detected; undo of
  a capture restores the captured piece.
  Separately verified: perft matches reference counts for 6 standard positions (start depth 4 = 197,281,
  "Kiwipete" depth 3 = 97,862, and four more covering promotions, pins and en passant).`,
    apiDesign: `public final class Game {
  public static Game standard();
  public Game(Board board);                 // any position, e.g. Board.fromFen("...") for tests
  public Move play(String uci);             // throws IllegalMoveException (board unchanged) or IllegalStateException (game over)
  public void undo();                       // throws IllegalStateException when there is nothing to undo
  public GameStatus status();               // IN_PROGRESS, CHECK, CHECKMATE, STALEMATE, DRAW_FIFTY_MOVES
  public Color turn();
  public String fen();                      // position as FEN (without the fullmove number)
  public List<String> moves();              // move log in UCI
  public long perft(int depth);             // number of leaf positions: the standard generator test
}

public final class Board {
  public static Board fromFen(String fen);
  public void make(Move m);
  public void unmake();
  public boolean isAttacked(int square, Color by);
  public boolean inCheck(Color c);
}

public final class MoveGenerator {
  public List<Move> legalMoves(Board b);   // candidates filtered by king safety
  public List<Move> candidates(Board b);   // pseudo-legal: obeys piece movement, ignores own king safety
}

public record Move(int from, int to, MoveKind kind, PieceType promotion) { public String uci(); }`,
    bottlenecksAndTradeoffs: `VALIDATION WITHOUT CORRUPTING THE BOARD (the review question)
- play() only applies a move found in legalMoves(); generating that list makes and unmakes each candidate on the
  same board. Undo records capture everything a move changes, so the board after validation is bit-for-bit the
  board before. The demo checks this by comparing FEN strings before and after a rejected move.
- An alternative is copying the board for every trial move: simpler to get right, but allocates 64-slot arrays
  thousands of times per second in search; make/unmake is the standard choice and also gives undo for free.

PINS AND KING SAFETY
- No special pin logic is needed: a pinned bishop's move is generated as a candidate, then rejected because
  after make() the king is attacked along the opened line. The same check rejects king moves into attacked
  squares and moves that ignore a check. Castling adds its own "not through check" test because the crossed
  square is never occupied by the king after the move.

EXTENSIBILITY
- New piece behaviour lives in MoveGenerator per piece type; fairy pieces or chess variants would turn the switch
  into a MovementRule strategy per PieceType. Draw rules (repetition, insufficient material) are new GameStatus
  checks in Game.status() using the history already kept.
- Move history and undo (stretch) are already supported, including capture, castling, en passant and promotion
  restoration.

PERFORMANCE
- Mailbox board with attack detection from the target square is fast enough for a game server and for tests
  (perft 4 from the start, ~200k positions, runs in well under a second). Engines needing millions of positions
  per second switch to bitboards; the public API above would not change.

CONCURRENCY
- A Game is single-threaded by design: one game, two players, alternating turns. A server holds one Game per
  match and serialises incoming moves per match (an actor or a per-game lock); different matches never share state.

PATTERNS AND WHY
- Command with undo (Move + Undo records on a stack), separation of generation and validation, value objects for
  moves and pieces, FEN as the test fixture format so any position can be set up in one line.`,
    deepDiveNotes: [
      'Perft is the strongest test for a move generator: counting all leaf nodes to depth n and comparing with published numbers catches missed castling rights, illegal en passant and broken promotions that hand-written cases miss.',
      'En passant has a rare legality trap: capturing can expose your king along the rank when both pawns leave it (e.g. king and enemy rook on the fifth rank); the make-then-check approach handles it automatically.',
      'Castling rights are lost when the rook is captured on its home square, not only when it moves; forgetting this produces illegal castles that perft exposes.',
      'Checkmate vs stalemate is one bit of information: both mean "no legal moves", and inCheck decides the result, so status() computes the legal move list once and checks the king once.',
      'Network play: the server is the authority; clients send UCI strings, the server validates with play(), and broadcasts the resulting FEN, so a modified client cannot make an illegal move.',
    ],
    code: `import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;

enum Color {
    WHITE, BLACK;
    Color opposite() { return this == WHITE ? BLACK : WHITE; }
}

enum PieceType {
    PAWN('p'), KNIGHT('n'), BISHOP('b'), ROOK('r'), QUEEN('q'), KING('k');
    final char symbol;
    PieceType(char symbol) { this.symbol = symbol; }
    static PieceType of(char c) {
        for (PieceType t : values()) if (t.symbol == Character.toLowerCase(c)) return t;
        throw new IllegalArgumentException("bad piece " + c);
    }
}

record Piece(Color color, PieceType type) {
    char symbol() { return color == Color.WHITE ? Character.toUpperCase(type.symbol) : type.symbol; }
}

enum MoveKind { NORMAL, DOUBLE_PUSH, EN_PASSANT, CASTLE_KINGSIDE, CASTLE_QUEENSIDE, PROMOTION }

/** Squares are 0..63: a1 = 0, h1 = 7, a8 = 56. */
record Move(int from, int to, MoveKind kind, PieceType promotion) {
    String uci() { return Board.name(from) + Board.name(to) + (promotion == null ? "" : String.valueOf(promotion.symbol)); }
}

/** Everything needed to restore the position exactly, including what the move destroyed. */
record Undo(Move move, Piece moved, Piece captured, int capturedSquare, int castlingRights, int enPassantSquare, int halfmoveClock) {}

enum GameStatus { IN_PROGRESS, CHECK, CHECKMATE, STALEMATE, DRAW_FIFTY_MOVES }

class IllegalMoveException extends RuntimeException { IllegalMoveException(String m) { super(m); } }

/** Position plus make/unmake. It knows the rules of motion, not which moves are legal. */
final class Board {
    static final int WK = 1, WQ = 2, BK = 4, BQ = 8;
    static final int[][] KNIGHT = {{1, 2}, {2, 1}, {2, -1}, {1, -2}, {-1, -2}, {-2, -1}, {-2, 1}, {-1, 2}};
    static final int[][] KING = {{1, 0}, {1, 1}, {0, 1}, {-1, 1}, {-1, 0}, {-1, -1}, {0, -1}, {1, -1}};
    static final int[][] ROOK_DIRS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};
    static final int[][] BISHOP_DIRS = {{1, 1}, {1, -1}, {-1, 1}, {-1, -1}};

    final Piece[] sq = new Piece[64];
    Color sideToMove = Color.WHITE;
    int castlingRights;
    int enPassantSquare = -1;
    int halfmoveClock;
    private final Deque<Undo> history = new ArrayDeque<>();

    static boolean on(int rank, int file) { return rank >= 0 && rank < 8 && file >= 0 && file < 8; }
    static String name(int s) { return "" + (char) ('a' + s % 8) + (char) ('1' + s / 8); }
    static int square(String n) { return (n.charAt(1) - '1') * 8 + (n.charAt(0) - 'a'); }

    static Board fromFen(String fen) {
        String[] f = fen.trim().split(" ");
        Board b = new Board();
        int rank = 7, file = 0;
        for (char c : f[0].toCharArray()) {
            if (c == '/') { rank--; file = 0; }
            else if (Character.isDigit(c)) file += c - '0';
            else b.sq[rank * 8 + file++] = new Piece(Character.isUpperCase(c) ? Color.WHITE : Color.BLACK, PieceType.of(c));
        }
        b.sideToMove = f[1].equals("w") ? Color.WHITE : Color.BLACK;
        for (char c : f[2].toCharArray()) b.castlingRights |= c == 'K' ? WK : c == 'Q' ? WQ : c == 'k' ? BK : c == 'q' ? BQ : 0;
        b.enPassantSquare = f[3].equals("-") ? -1 : square(f[3]);
        b.halfmoveClock = f.length > 4 ? Integer.parseInt(f[4]) : 0;
        return b;
    }

    String fen() {
        StringBuilder s = new StringBuilder();
        for (int r = 7; r >= 0; r--) {
            int empty = 0;
            for (int f = 0; f < 8; f++) {
                Piece p = sq[r * 8 + f];
                if (p == null) { empty++; continue; }
                if (empty > 0) { s.append(empty); empty = 0; }
                s.append(p.symbol());
            }
            if (empty > 0) s.append(empty);
            if (r > 0) s.append('/');
        }
        String rights = ((castlingRights & WK) != 0 ? "K" : "") + ((castlingRights & WQ) != 0 ? "Q" : "")
                + ((castlingRights & BK) != 0 ? "k" : "") + ((castlingRights & BQ) != 0 ? "q" : "");
        return s + (sideToMove == Color.WHITE ? " w " : " b ") + (rights.isEmpty() ? "-" : rights) + " "
                + (enPassantSquare < 0 ? "-" : name(enPassantSquare)) + " " + halfmoveClock;
    }

    void make(Move m) {
        Piece moved = sq[m.from()];
        int capSq = m.kind() == MoveKind.EN_PASSANT ? m.to() + (moved.color() == Color.WHITE ? -8 : 8) : m.to();
        Piece captured = sq[capSq];
        history.push(new Undo(m, moved, captured, capSq, castlingRights, enPassantSquare, halfmoveClock));
        sq[capSq] = null;
        sq[m.from()] = null;
        sq[m.to()] = m.kind() == MoveKind.PROMOTION ? new Piece(moved.color(), m.promotion()) : moved;
        if (m.kind() == MoveKind.CASTLE_KINGSIDE) { sq[m.to() - 1] = sq[m.to() + 1]; sq[m.to() + 1] = null; }
        if (m.kind() == MoveKind.CASTLE_QUEENSIDE) { sq[m.to() + 1] = sq[m.to() - 2]; sq[m.to() - 2] = null; }
        enPassantSquare = m.kind() == MoveKind.DOUBLE_PUSH ? (m.from() + m.to()) / 2 : -1;
        castlingRights &= rightsKeptAfterTouching(m.from()) & rightsKeptAfterTouching(m.to());
        halfmoveClock = moved.type() == PieceType.PAWN || captured != null ? 0 : halfmoveClock + 1;
        sideToMove = sideToMove.opposite();
    }

    void unmake() {
        if (history.isEmpty()) throw new IllegalStateException("nothing to undo");
        Undo u = history.pop();
        Move m = u.move();
        sideToMove = sideToMove.opposite();
        if (m.kind() == MoveKind.CASTLE_KINGSIDE) { sq[m.to() + 1] = sq[m.to() - 1]; sq[m.to() - 1] = null; }
        if (m.kind() == MoveKind.CASTLE_QUEENSIDE) { sq[m.to() - 2] = sq[m.to() + 1]; sq[m.to() + 1] = null; }
        sq[m.to()] = null;
        sq[m.from()] = u.moved();                       // a promoted piece turns back into the pawn
        if (u.captured() != null) sq[u.capturedSquare()] = u.captured();
        castlingRights = u.castlingRights();
        enPassantSquare = u.enPassantSquare();
        halfmoveClock = u.halfmoveClock();
    }

    int historySize() { return history.size(); }

    private static int rightsKeptAfterTouching(int s) {
        return switch (s) {
            case 4 -> ~(WK | WQ); case 0 -> ~WQ; case 7 -> ~WK;
            case 60 -> ~(BK | BQ); case 56 -> ~BQ; case 63 -> ~BK;
            default -> ~0;
        };
    }

    int kingSquare(Color c) {
        for (int s = 0; s < 64; s++) if (sq[s] != null && sq[s].type() == PieceType.KING && sq[s].color() == c) return s;
        throw new IllegalStateException("no " + c + " king");
    }

    boolean inCheck(Color c) { return isAttacked(kingSquare(c), c.opposite()); }

    /** Looks outward from the square for each attacker type instead of generating the enemy's moves. */
    boolean isAttacked(int s, Color by) {
        int r = s / 8, f = s % 8;
        int pawnRank = by == Color.WHITE ? r - 1 : r + 1;
        if (is(pawnRank, f - 1, by, PieceType.PAWN) || is(pawnRank, f + 1, by, PieceType.PAWN)) return true;
        for (int[] d : KNIGHT) if (is(r + d[0], f + d[1], by, PieceType.KNIGHT)) return true;
        for (int[] d : KING) if (is(r + d[0], f + d[1], by, PieceType.KING)) return true;
        for (int[] d : ROOK_DIRS) if (slider(r, f, d, by, PieceType.ROOK)) return true;
        for (int[] d : BISHOP_DIRS) if (slider(r, f, d, by, PieceType.BISHOP)) return true;
        return false;
    }

    private boolean is(int r, int f, Color c, PieceType t) {
        if (!on(r, f)) return false;
        Piece p = sq[r * 8 + f];
        return p != null && p.color() == c && p.type() == t;
    }

    private boolean slider(int r, int f, int[] d, Color by, PieceType lineType) {
        for (int rr = r + d[0], ff = f + d[1]; on(rr, ff); rr += d[0], ff += d[1]) {
            Piece p = sq[rr * 8 + ff];
            if (p != null) return p.color() == by && (p.type() == lineType || p.type() == PieceType.QUEEN);
        }
        return false;
    }

    @Override public String toString() {
        StringBuilder s = new StringBuilder();
        for (int r = 7; r >= 0; r--) {
            s.append(r + 1).append(' ');
            for (int f = 0; f < 8; f++) s.append(sq[r * 8 + f] == null ? '.' : sq[r * 8 + f].symbol()).append(' ');
            s.append('\\n');
        }
        return s.append("  a b c d e f g h").toString();
    }
}

/** Step 1 generates candidate moves per piece; step 2 keeps those that do not leave the mover's king attacked. */
final class MoveGenerator {
    List<Move> legalMoves(Board b) {
        Color me = b.sideToMove;
        List<Move> legal = new ArrayList<>();
        for (Move m : candidates(b)) {
            b.make(m);
            if (!b.inCheck(me)) legal.add(m);
            b.unmake();                                   // the board is always restored
        }
        return legal;
    }

    List<Move> candidates(Board b) {
        List<Move> out = new ArrayList<>();
        for (int s = 0; s < 64; s++) {
            Piece p = b.sq[s];
            if (p == null || p.color() != b.sideToMove) continue;
            switch (p.type()) {
                case PAWN -> pawn(b, s, out);
                case KNIGHT -> step(b, s, Board.KNIGHT, out);
                case BISHOP -> slide(b, s, Board.BISHOP_DIRS, out);
                case ROOK -> slide(b, s, Board.ROOK_DIRS, out);
                case QUEEN -> { slide(b, s, Board.ROOK_DIRS, out); slide(b, s, Board.BISHOP_DIRS, out); }
                case KING -> { step(b, s, Board.KING, out); castle(b, s, out); }
            }
        }
        return out;
    }

    private void pawn(Board b, int s, List<Move> out) {
        Color c = b.sideToMove;
        int dir = c == Color.WHITE ? 8 : -8, startRank = c == Color.WHITE ? 1 : 6, lastRank = c == Color.WHITE ? 7 : 0;
        int one = s + dir;
        if (b.sq[one] == null) {
            addPawnMove(s, one, lastRank, out);
            if (s / 8 == startRank && b.sq[one + dir] == null) out.add(new Move(s, one + dir, MoveKind.DOUBLE_PUSH, null));
        }
        for (int df = -1; df <= 1; df += 2) {
            int file = s % 8 + df;
            if (file < 0 || file > 7) continue;
            int t = one + df;
            Piece target = b.sq[t];
            if (target != null && target.color() != c) addPawnMove(s, t, lastRank, out);
            else if (t == b.enPassantSquare) out.add(new Move(s, t, MoveKind.EN_PASSANT, null));
        }
    }

    private void addPawnMove(int from, int to, int lastRank, List<Move> out) {
        if (to / 8 != lastRank) { out.add(new Move(from, to, MoveKind.NORMAL, null)); return; }
        for (PieceType t : new PieceType[]{PieceType.QUEEN, PieceType.ROOK, PieceType.BISHOP, PieceType.KNIGHT}) {
            out.add(new Move(from, to, MoveKind.PROMOTION, t));
        }
    }

    private void step(Board b, int s, int[][] deltas, List<Move> out) {
        for (int[] d : deltas) {
            int r = s / 8 + d[0], f = s % 8 + d[1];
            if (!Board.on(r, f)) continue;
            Piece t = b.sq[r * 8 + f];
            if (t == null || t.color() != b.sideToMove) out.add(new Move(s, r * 8 + f, MoveKind.NORMAL, null));
        }
    }

    private void slide(Board b, int s, int[][] dirs, List<Move> out) {
        for (int[] d : dirs) {
            for (int r = s / 8 + d[0], f = s % 8 + d[1]; Board.on(r, f); r += d[0], f += d[1]) {
                Piece t = b.sq[r * 8 + f];
                if (t != null && t.color() == b.sideToMove) break;
                out.add(new Move(s, r * 8 + f, MoveKind.NORMAL, null));
                if (t != null) break;                     // capture ends the ray
            }
        }
    }

    /** Not out of, through, or into check; squares between king and rook empty; rights not lost. */
    private void castle(Board b, int s, List<Move> out) {
        Color c = b.sideToMove, them = c.opposite();
        int home = c == Color.WHITE ? 4 : 60;
        if (s != home || b.isAttacked(home, them)) return;
        Piece rook = new Piece(c, PieceType.ROOK);
        int king = c == Color.WHITE ? Board.WK : Board.BK, queen = c == Color.WHITE ? Board.WQ : Board.BQ;
        if ((b.castlingRights & king) != 0 && rook.equals(b.sq[home + 3]) && b.sq[home + 1] == null && b.sq[home + 2] == null
                && !b.isAttacked(home + 1, them) && !b.isAttacked(home + 2, them)) {
            out.add(new Move(home, home + 2, MoveKind.CASTLE_KINGSIDE, null));
        }
        if ((b.castlingRights & queen) != 0 && rook.equals(b.sq[home - 4]) && b.sq[home - 1] == null && b.sq[home - 2] == null
                && b.sq[home - 3] == null && !b.isAttacked(home - 1, them) && !b.isAttacked(home - 2, them)) {
            out.add(new Move(home, home - 2, MoveKind.CASTLE_QUEENSIDE, null));
        }
    }
}

/** Turn tracking, move validation by lookup in the legal list, end conditions and undo. */
final class Game {
    private final Board board;
    private final MoveGenerator generator = new MoveGenerator();
    private final List<String> moveLog = new ArrayList<>();

    Game(Board board) { this.board = board; }
    static Game standard() { return new Game(Board.fromFen("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1")); }

    Color turn() { return board.sideToMove; }
    String fen() { return board.fen(); }
    Board board() { return board; }
    List<String> moves() { return List.copyOf(moveLog); }

    GameStatus status() {
        boolean noMoves = generator.legalMoves(board).isEmpty();
        boolean check = board.inCheck(board.sideToMove);
        if (noMoves) return check ? GameStatus.CHECKMATE : GameStatus.STALEMATE;
        if (board.halfmoveClock >= 100) return GameStatus.DRAW_FIFTY_MOVES;
        return check ? GameStatus.CHECK : GameStatus.IN_PROGRESS;
    }

    /** UCI notation: e2e4, e1g1 (castle), a7a8n (under-promotion). Promotion defaults to a queen. */
    Move play(String uci) {
        GameStatus s = status();
        if (s == GameStatus.CHECKMATE || s == GameStatus.STALEMATE || s == GameStatus.DRAW_FIFTY_MOVES) throw new IllegalStateException("game over: " + s);
        int from = Board.square(uci.substring(0, 2)), to = Board.square(uci.substring(2, 4));
        PieceType promo = uci.length() == 5 ? PieceType.of(uci.charAt(4)) : PieceType.QUEEN;
        for (Move m : generator.legalMoves(board)) {
            if (m.from() == from && m.to() == to && (m.kind() != MoveKind.PROMOTION || m.promotion() == promo)) {
                board.make(m);
                moveLog.add(m.uci());
                return m;
            }
        }
        throw new IllegalMoveException(uci + " is not legal for " + board.sideToMove);
    }

    void undo() {
        board.unmake();
        moveLog.remove(moveLog.size() - 1);
    }

    long perft(int depth) {
        if (depth == 0) return 1;
        long n = 0;
        for (Move m : generator.legalMoves(board)) { board.make(m); n += perft(depth - 1); board.unmake(); }
        return n;
    }
}

public class Main {
    static void check(boolean ok, String what) {
        if (!ok) throw new AssertionError(what);
        System.out.println("ok   " + what);
    }

    static boolean rejected(Game g, String uci) {
        String before = g.fen();
        try { g.play(uci); return false; } catch (IllegalMoveException e) { return g.fen().equals(before); }
    }

    public static void main(String[] args) {
        check(Game.standard().perft(3) == 8_902, "perft(3) from the start position = 8,902");

        Game fools = Game.standard();
        for (String m : List.of("f2f3", "e7e5", "g2g4", "d8h4")) fools.play(m);
        check(fools.status() == GameStatus.CHECKMATE && fools.turn() == Color.WHITE, "fool's mate is checkmate, white to move and lost");
        fools.undo();
        check(fools.status() == GameStatus.IN_PROGRESS && fools.turn() == Color.BLACK, "undo restores the position before Qh4");

        Game pin = new Game(Board.fromFen("4k3/4r3/8/8/8/8/4B3/4K3 w - - 0 1"));
        check(rejected(pin, "e2d3"), "pinned bishop cannot leave the e-file, board unchanged");

        Game attacked = new Game(Board.fromFen("4k3/8/8/8/8/8/r7/4K3 w - - 0 1"));
        check(rejected(attacked, "e1e2"), "king cannot step onto a square the rook attacks");
        attacked.play("e1d1");
        check(attacked.turn() == Color.BLACK, "king can step to a safe square");

        Game castle = new Game(Board.fromFen("r3k2r/8/8/8/8/8/5r2/R3K2R w KQkq - 0 1"));
        check(rejected(castle, "e1g1"), "cannot castle kingside through f1 attacked by the rook on f2");
        castle.play("e1c1");
        check(castle.fen().startsWith("r3k2r/8/8/8/8/8/5r2/2KR3R b kq"), "queenside castle moves the rook to d1 and drops white's rights");
        castle.undo();
        check(castle.fen().equals("r3k2r/8/8/8/8/8/5r2/R3K2R w KQkq - 0"), "undo restores king, rook and castling rights");

        Game ep = new Game(Board.fromFen("4k3/3p4/8/4P3/8/8/8/4K3 b - - 0 1"));
        ep.play("d7d5");
        ep.play("e5d6");
        check(ep.fen().startsWith("4k3/8/3P4/8/8/8/8/4K3 b"), "en passant removes the pawn on d5");
        ep.undo();
        check(ep.fen().equals("4k3/8/8/3pP3/8/8/8/4K3 w - d6 0"), "undo of en passant restores the captured pawn and the d6 target");

        Game promo = new Game(Board.fromFen("4k3/P7/8/8/8/8/8/4K3 w - - 0 1"));
        promo.play("a7a8");
        check(promo.fen().startsWith("Q3k3") && promo.status() == GameStatus.CHECK, "promotion to queen gives check along the 8th rank");
        promo.undo();
        promo.play("a7a8n");
        check(promo.fen().startsWith("N3k3") && promo.status() == GameStatus.IN_PROGRESS, "under-promotion to knight does not give check");
        promo.undo();
        check(promo.fen().startsWith("4k3/P7"), "undo turns the promoted piece back into a pawn");

        Game stale = new Game(Board.fromFen("7k/5Q2/6K1/8/8/8/8/8 b - - 0 1"));
        check(stale.status() == GameStatus.STALEMATE, "black has no legal move and is not in check: stalemate");

        Game capture = Game.standard();
        for (String m : List.of("e2e4", "d7d5", "e4d5")) capture.play(m);
        capture.undo();
        check(capture.fen().startsWith("rnbqkbnr/ppp1pppp/8/3p4/4P3"), "undo of a capture puts the captured pawn back");
        System.out.println(capture.board());
    }
}`,
  },
  'sd-design-an-order-workflow': {
    title: 'Reference Blueprint: Order Lifecycle State Machine (LLD)',
    scaleAssumptions: [
      'Happy path: CREATED -> PAID -> SHIPPED -> COMPLETED. Side paths: cancel before payment (CANCELLED), cancel after payment (REFUND_PENDING -> REFUNDED), return after completion (REFUND_PENDING -> REFUNDED).',
      'Every input is an event with a unique id from its source (payment gateway event id, courier scan id, user request id). Applying the same event id twice is a no-op that reports DUPLICATE.',
      'Invalid transitions are rejected and recorded in the order history, never silently ignored; some rejections also trigger a compensating command (intercept a shipment, refund a duplicate payment).',
      'Out-of-order events that will become valid later (a delivery scan arriving before the dispatch scan) are parked and applied automatically when the order reaches a state that accepts them.',
      'State change, processed event id and requested side effects are saved together (one transaction with an outbox), and side effects run only after that save.',
      'Payment and shipping are behind interfaces with idempotency keys, so tests use fakes and a retried command never refunds or ships twice.',
    ],
    architectureDiagram: `classDiagram
  class OrderWorkflow {
    +handle(OrderEvent e) Outcome
    -decide(Order o, OrderEvent e, List commands) Outcome
    -drainParked(Order o, List commands) void
    -reject(Order o, OrderEvent e, List commands) void
  }
  class TransitionTable {
    +next(OrderState s, EventType e) Optional
    +acceptsLater(OrderState s, EventType e) boolean
  }
  class Order {
    +String id
    +long amountPaise
    +OrderState state
    +long version
    +Set processedEventIds
    +List parked
    +List history
  }
  class OrderEvent {
    +String eventId
    +String orderId
    +EventType type
  }
  class Command {
    +String type
    +String orderId
    +long amountPaise
    +String idempotencyKey
  }
  class OrderRepository {
    +load(String id) Order
    +save(Order o, long expectedVersion, List commands) void
  }
  class OutboxRelay {
    +relay(OrderRepository repo) void
  }
  class PaymentGateway {
    <<interface>>
    +refund(String orderId, long amountPaise, String idempotencyKey) void
  }
  class ShippingGateway {
    <<interface>>
    +createShipment(String orderId, String idempotencyKey) void
    +interceptShipment(String orderId, String idempotencyKey) void
  }
  class OrderState {
    <<enumeration>>
    CREATED
    PAID
    SHIPPED
    COMPLETED
    CANCELLED
    REFUND_PENDING
    REFUNDED
  }
  OrderWorkflow --> TransitionTable
  OrderWorkflow --> OrderRepository
  OrderWorkflow --> OrderEvent
  OrderRepository o-- Order
  OrderRepository o-- Command
  Order --> OrderState
  OutboxRelay --> OrderRepository
  OutboxRelay --> PaymentGateway
  OutboxRelay --> ShippingGateway`,
    dataModel: `TRANSITION TABLE (written before choosing any pattern, as the hint says)
  from            event                to               side effect (outbox command)
  CREATED         PAYMENT_CAPTURED     PAID             CREATE_SHIPMENT
  CREATED         CANCEL_REQUESTED     CANCELLED        -
  PAID            SHIPMENT_DISPATCHED  SHIPPED          -
  PAID            CANCEL_REQUESTED     REFUND_PENDING   REFUND (full amount)
  SHIPPED         DELIVERY_CONFIRMED   COMPLETED        -
  COMPLETED       RETURN_RECEIVED      REFUND_PENDING   REFUND
  REFUND_PENDING  REFUND_COMPLETED     REFUNDED         -
  Any other (state, event): park it if some reachable state accepts it, otherwise reject and record it.
  Rejected SHIPMENT_DISPATCHED -> INTERCEPT_SHIPMENT; rejected PAYMENT_CAPTURED (a second capture) -> REFUND.

CLASSES, RESPONSIBILITIES AND STATE
TransitionTable   Pure data: EnumMap<OrderState, EnumMap<EventType, OrderState>>, plus acceptsLater(), a graph
                  search over reachable states used to tell "early" from "wrong".
Order             The aggregate: id, amount, state, version (optimistic lock), processedEventIds, parked events,
                  human-readable history (accepted, parked and rejected events).
OrderWorkflow     The single decision point for an order: load, decide, save with expected version, retry on
                  conflict. Pure decision logic in decide(); no I/O inside it.
OrderRepository   Stands in for one database transaction: saves order state, processed event ids and outbox
                  commands together, or fails with a version conflict.
OutboxRelay       Delivers saved commands to PaymentGateway / ShippingGateway at least once; the gateways dedupe
                  on the idempotency key (orderId + ":refund", orderId + ":ship").

DATABASE VERSION
  orders(order_id PK, state, amount_paise, version)
  order_events(order_id, event_id, type, outcome, reason, created_at, PRIMARY KEY (order_id, event_id))
      -- the primary key is the dedupe; rejected and parked events are rows too
  outbox(id BIGSERIAL PK, order_id, command, idempotency_key UNIQUE, created_at, sent_at NULL)
  One transaction: INSERT order_events ... ; UPDATE orders SET state = :to, version = version + 1
                   WHERE order_id = :id AND version = :v ; INSERT outbox ...`,
    apiDesign: `public enum OrderState { CREATED, PAID, SHIPPED, COMPLETED, CANCELLED, REFUND_PENDING, REFUNDED }
public enum EventType { PAYMENT_CAPTURED, SHIPMENT_DISPATCHED, DELIVERY_CONFIRMED, CANCEL_REQUESTED,
                        RETURN_RECEIVED, REFUND_COMPLETED }
public enum Outcome { APPLIED, DUPLICATE, PARKED, REJECTED }

public record OrderEvent(String eventId, String orderId, EventType type) {}
public record Command(String type, String orderId, long amountPaise, String idempotencyKey) {}

public final class OrderWorkflow {
  public OrderWorkflow(TransitionTable table, OrderRepository repo);
  public Outcome handle(OrderEvent e);   // safe to call concurrently and repeatedly for the same event
}

public final class TransitionTable {
  public Optional<OrderState> next(OrderState s, EventType e);
  public boolean acceptsLater(OrderState s, EventType e);
}

public interface PaymentGateway { void refund(String orderId, long amountPaise, String idempotencyKey); }
public interface ShippingGateway {
  void createShipment(String orderId, String idempotencyKey);
  void interceptShipment(String orderId, String idempotencyKey);
}

// HTTP surface in a service: POST /v1/orders/{id}/events { "eventId": "...", "type": "CANCEL_REQUESTED" }
// 200 { "outcome": "APPLIED", "state": "REFUND_PENDING" } | 200 DUPLICATE | 202 PARKED | 409 REJECTED with reason`,
    bottlenecksAndTradeoffs: `CANCELLATION RACING SHIPMENT (the review question)
- The order aggregate is the only component allowed to decide. Cancel (from the customer) and dispatch (from the
  warehouse) are both events to the same order, saved with an expected version. Whichever saves first wins; the
  other gets a version conflict, reloads, and is decided again against the new state:
  - cancel first: order REFUND_PENDING, refund queued; the late dispatch is rejected, recorded, and an
    INTERCEPT_SHIPMENT command asks the courier to return the parcel.
  - dispatch first: order SHIPPED; the cancel is rejected ("use the return flow") and recorded.
  The demo starts the two events on two threads at the same instant and asserts exactly one is APPLIED.
- Better still, the warehouse asks the order service before handing over to the courier, so the race window
  shrinks to the few seconds between that check and the physical hand-over.

DUPLICATES AND ORDERING
- processedEventIds (order_events primary key) makes every event idempotent; gateways retry webhooks freely.
- Early events are parked, not rejected, because the courier and the payment gateway are different systems with
  no ordering between them. Parked events need a time limit: if one is still parked after 24 h, raise an alert
  (it usually means the earlier event was lost upstream).

SIDE EFFECTS
- Commands go into the outbox in the same save as the state change. If the process dies after the save, the
  relay sends them later; if it dies after sending but before marking them sent, they are resent and the gateway
  ignores the duplicate by idempotency key. No refund can happen for a state change that was not saved.

EXTENSIBILITY (stretch: partial shipment and partial refunds)
- Do not add PARTIALLY_SHIPPED_AND_PARTIALLY_REFUNDED states. Move the state machine down to order lines (or
  shipments): each line runs its own small table (PENDING -> SHIPPED -> DELIVERED, or CANCELLED -> REFUNDED), and
  the order state is derived (all lines delivered = COMPLETED). Refunds become rows against lines, summed and
  checked against the captured amount.

PATTERNS AND WHY
- Table-driven state machine instead of the State pattern: transitions are data that can be printed, reviewed
  and tested exhaustively (every state x every event). The State pattern fits better when each state has rich,
  different behaviour, which order states do not.
- Transactional outbox, idempotent consumer, optimistic concurrency control, ports and adapters for gateways.`,
    deepDiveNotes: [
      'Test every cell of the table: for each state and each event, assert APPLIED, PARKED or REJECTED; it is 7 x 6 = 42 cases and catches accidental transitions immediately.',
      'Why optimistic locking rather than a lock held during gateway calls: decisions are pure and fast, and side effects run after commit, so conflicts are rare and retries are cheap; holding a lock across a payment call would block the order for seconds.',
      'Rejected events are data: they show up in support tooling ("courier scanned after cancellation") and drive compensation, which is why they are recorded with a reason instead of being dropped.',
      'Event ids must come from the source, not be generated on receipt; a generated id would make every webhook retry look new and defeat deduplication.',
      'If the business later allows cancellation after shipment (intercept and refund on return), it is two new table rows and a command, with no change to OrderWorkflow.',
    ],
    code: `import java.util.ArrayList;
import java.util.ConcurrentModificationException;
import java.util.EnumMap;
import java.util.EnumSet;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;
import java.util.concurrent.CountDownLatch;

enum OrderState { CREATED, PAID, SHIPPED, COMPLETED, CANCELLED, REFUND_PENDING, REFUNDED }

enum EventType { PAYMENT_CAPTURED, SHIPMENT_DISPATCHED, DELIVERY_CONFIRMED, CANCEL_REQUESTED, RETURN_RECEIVED, REFUND_COMPLETED }

/** Every input carries a unique id from its source (gateway event id, courier scan id, user request id). */
record OrderEvent(String eventId, String orderId, EventType type) {}

/** Side effects requested by a transition, stored in the same save as the state (transactional outbox). */
record Command(String type, String orderId, long amountPaise, String idempotencyKey) {}

enum Outcome { APPLIED, DUPLICATE, PARKED, REJECTED }

/** The whole lifecycle as data. Adding a state or event is a table edit, not a new if-chain. */
final class TransitionTable {
    private final Map<OrderState, Map<EventType, OrderState>> table = new EnumMap<>(OrderState.class);

    TransitionTable() {
        on(OrderState.CREATED, EventType.PAYMENT_CAPTURED, OrderState.PAID);
        on(OrderState.CREATED, EventType.CANCEL_REQUESTED, OrderState.CANCELLED);
        on(OrderState.PAID, EventType.SHIPMENT_DISPATCHED, OrderState.SHIPPED);
        on(OrderState.PAID, EventType.CANCEL_REQUESTED, OrderState.REFUND_PENDING);
        on(OrderState.SHIPPED, EventType.DELIVERY_CONFIRMED, OrderState.COMPLETED);
        on(OrderState.COMPLETED, EventType.RETURN_RECEIVED, OrderState.REFUND_PENDING);
        on(OrderState.REFUND_PENDING, EventType.REFUND_COMPLETED, OrderState.REFUNDED);
    }

    private void on(OrderState from, EventType e, OrderState to) {
        table.computeIfAbsent(from, k -> new EnumMap<>(EventType.class)).put(e, to);
    }

    Optional<OrderState> next(OrderState s, EventType e) { return Optional.ofNullable(table.getOrDefault(s, Map.of()).get(e)); }

    /** True if some state reachable from s accepts e: the event is early, not wrong, so park it. */
    boolean acceptsLater(OrderState s, EventType e) {
        Set<OrderState> seen = EnumSet.noneOf(OrderState.class);
        List<OrderState> frontier = new ArrayList<>(table.getOrDefault(s, Map.of()).values());
        while (!frontier.isEmpty()) {
            OrderState x = frontier.remove(frontier.size() - 1);
            if (!seen.add(x)) continue;
            if (next(x, e).isPresent()) return true;
            frontier.addAll(table.getOrDefault(x, Map.of()).values());
        }
        return false;
    }
}

final class Order {
    final String id;
    final long amountPaise;
    OrderState state = OrderState.CREATED;
    long version;
    final Set<String> processedEventIds = new HashSet<>();
    final List<OrderEvent> parked = new ArrayList<>();
    final List<String> history = new ArrayList<>();

    Order(String id, long amountPaise) { this.id = id; this.amountPaise = amountPaise; }

    Order copy() {
        Order o = new Order(id, amountPaise);
        o.state = state; o.version = version;
        o.processedEventIds.addAll(processedEventIds); o.parked.addAll(parked); o.history.addAll(history);
        return o;
    }
}

/** In-memory stand-in for one database transaction: state, processed event ids and outbox rows together. */
final class OrderRepository {
    private final Map<String, Order> rows = new HashMap<>();
    final List<Command> outbox = new ArrayList<>();

    synchronized void insert(Order o) { rows.put(o.id, o.copy()); }
    synchronized Order load(String id) { return rows.get(id).copy(); }

    /** Optimistic concurrency: UPDATE orders SET ..., version = version + 1 WHERE id = ? AND version = ? */
    synchronized void save(Order o, long expectedVersion, List<Command> commands) {
        if (rows.get(o.id).version != expectedVersion) throw new ConcurrentModificationException("order " + o.id + " changed");
        o.version = expectedVersion + 1;
        rows.put(o.id, o.copy());
        outbox.addAll(commands);
    }
}

interface PaymentGateway { void refund(String orderId, long amountPaise, String idempotencyKey); }
interface ShippingGateway {
    void createShipment(String orderId, String idempotencyKey);
    void interceptShipment(String orderId, String idempotencyKey);
}

/** Single decision point for an order. Side effects are commands, executed after the save commits. */
final class OrderWorkflow {
    private final TransitionTable table;
    private final OrderRepository repo;

    OrderWorkflow(TransitionTable table, OrderRepository repo) { this.table = table; this.repo = repo; }

    Outcome handle(OrderEvent e) {
        for (int attempt = 0; attempt < 5; attempt++) {
            Order order = repo.load(e.orderId());
            long expected = order.version;
            List<Command> commands = new ArrayList<>();
            Outcome outcome = decide(order, e, commands);
            if (outcome == Outcome.DUPLICATE) return outcome;
            try {
                repo.save(order, expected, commands);
                return outcome;
            } catch (ConcurrentModificationException lostRace) {
                // another event committed first: reload and decide again against the new state
            }
        }
        throw new IllegalStateException("too much contention on " + e.orderId());
    }

    private Outcome decide(Order o, OrderEvent e, List<Command> commands) {
        if (!o.processedEventIds.add(e.eventId())) return Outcome.DUPLICATE;
        Optional<OrderState> next = table.next(o.state, e.type());
        if (next.isEmpty()) {
            if (table.acceptsLater(o.state, e.type())) {
                o.parked.add(e);
                o.history.add("parked " + e.type() + " (arrived early in " + o.state + ")");
                return Outcome.PARKED;
            }
            reject(o, e, commands);
            return Outcome.REJECTED;
        }
        transition(o, e, next.get(), commands);
        drainParked(o, commands);
        return Outcome.APPLIED;
    }

    private void drainParked(Order o, List<Command> commands) {
        boolean progressed = true;
        while (progressed) {
            progressed = false;
            for (Iterator<OrderEvent> it = o.parked.iterator(); it.hasNext(); ) {
                OrderEvent p = it.next();
                Optional<OrderState> n = table.next(o.state, p.type());
                if (n.isPresent()) { it.remove(); transition(o, p, n.get(), commands); progressed = true; }
                else if (!table.acceptsLater(o.state, p.type())) { it.remove(); reject(o, p, commands); }
            }
        }
    }

    private void transition(Order o, OrderEvent e, OrderState to, List<Command> commands) {
        o.history.add(o.state + " --" + e.type() + "--> " + to);
        o.state = to;
        switch (to) {
            case PAID -> commands.add(new Command("CREATE_SHIPMENT", o.id, 0, o.id + ":ship"));
            case REFUND_PENDING -> commands.add(new Command("REFUND", o.id, o.amountPaise, o.id + ":refund"));
            default -> { }
        }
    }

    /** Rejected events are recorded, and some need a compensating action rather than silence. */
    private void reject(Order o, OrderEvent e, List<Command> commands) {
        o.history.add("rejected " + e.type() + " in " + o.state);
        if (e.type() == EventType.SHIPMENT_DISPATCHED) commands.add(new Command("INTERCEPT_SHIPMENT", o.id, 0, o.id + ":intercept"));
        if (e.type() == EventType.PAYMENT_CAPTURED) commands.add(new Command("REFUND", o.id, o.amountPaise, e.eventId() + ":dup-refund"));
    }
}

/** Delivers outbox commands at least once; gateways dedupe on the idempotency key. */
final class OutboxRelay {
    private final PaymentGateway payments;
    private final ShippingGateway shipping;
    private int delivered;

    OutboxRelay(PaymentGateway payments, ShippingGateway shipping) { this.payments = payments; this.shipping = shipping; }

    void relay(OrderRepository repo) {
        List<Command> pending;
        synchronized (repo) { pending = new ArrayList<>(repo.outbox.subList(delivered, repo.outbox.size())); }
        for (Command c : pending) {
            switch (c.type()) {
                case "REFUND" -> payments.refund(c.orderId(), c.amountPaise(), c.idempotencyKey());
                case "CREATE_SHIPMENT" -> shipping.createShipment(c.orderId(), c.idempotencyKey());
                case "INTERCEPT_SHIPMENT" -> shipping.interceptShipment(c.orderId(), c.idempotencyKey());
                default -> throw new IllegalStateException("unknown command " + c.type());
            }
            delivered++;
        }
    }
}

public class Main {
    public static void main(String[] args) throws Exception {
        OrderRepository repo = new OrderRepository();
        OrderWorkflow wf = new OrderWorkflow(new TransitionTable(), repo);
        List<String> calls = new ArrayList<>();
        OutboxRelay relay = new OutboxRelay(
                (id, amt, key) -> calls.add("refund " + id + " Rs " + amt / 100 + " key=" + key),
                new ShippingGateway() {
                    public void createShipment(String id, String key) { calls.add("ship " + id + " key=" + key); }
                    public void interceptShipment(String id, String key) { calls.add("intercept " + id + " key=" + key); }
                });

        // Happy path with a duplicate webhook and an out-of-order courier event.
        repo.insert(new Order("ORD-1", 249_900));
        System.out.println("payment:            " + wf.handle(new OrderEvent("pay_evt_1", "ORD-1", EventType.PAYMENT_CAPTURED)));
        System.out.println("same webhook again: " + wf.handle(new OrderEvent("pay_evt_1", "ORD-1", EventType.PAYMENT_CAPTURED)));
        System.out.println("delivered first:    " + wf.handle(new OrderEvent("scan_9", "ORD-1", EventType.DELIVERY_CONFIRMED)));
        System.out.println("then dispatched:    " + wf.handle(new OrderEvent("scan_8", "ORD-1", EventType.SHIPMENT_DISPATCHED)));
        System.out.println("cancel too late:    " + wf.handle(new OrderEvent("req_1", "ORD-1", EventType.CANCEL_REQUESTED)));
        Order o1 = repo.load("ORD-1");
        System.out.println("ORD-1 " + o1.state + " v" + o1.version + " " + o1.history);

        // Cancellation races shipment on a paid order: exactly one wins, the loser is recorded.
        repo.insert(new Order("ORD-2", 89_900));
        wf.handle(new OrderEvent("pay_evt_2", "ORD-2", EventType.PAYMENT_CAPTURED));
        CountDownLatch go = new CountDownLatch(1);
        Map<String, Outcome> results = new java.util.concurrent.ConcurrentHashMap<>();
        Thread cancel = new Thread(() -> { await(go); results.put("cancel", wf.handle(new OrderEvent("req_2", "ORD-2", EventType.CANCEL_REQUESTED))); });
        Thread ship = new Thread(() -> { await(go); results.put("ship", wf.handle(new OrderEvent("scan_2", "ORD-2", EventType.SHIPMENT_DISPATCHED))); });
        cancel.start(); ship.start(); go.countDown(); cancel.join(); ship.join();
        Order o2 = repo.load("ORD-2");
        System.out.println("race results " + results + " -> ORD-2 " + o2.state + " " + o2.history);
        if (results.values().stream().filter(r -> r == Outcome.APPLIED).count() != 1) throw new AssertionError("both won");

        relay.relay(repo);
        relay.relay(repo); // relaying again sends nothing new
        calls.forEach(c -> System.out.println("gateway call: " + c));
    }

    static void await(CountDownLatch l) {
        try { l.await(); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
    }
}`,
  },
}
