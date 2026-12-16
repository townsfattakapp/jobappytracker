import { defineTrack } from '../define'

export const distributedSystems = defineTrack({
  id: 'track-distributed-systems',
  title: 'Distributed Systems',
  description: 'The theory and mechanisms beneath system design, for backend engineers from campus placements to senior interviews: system and failure models, clocks and ordering, replication, consistency models, CAP and PACELC, Raft and Paxos, partitioning, distributed transactions, delivery semantics, failure detection, and case studies of Dynamo, Spanner, Kafka and ZooKeeper/etcd. Design-interview practice lives in the HLD track.',
  family: 'Computer Science',
  kind: 'domain',
  icon: '🕸️',
  tags: ['distributed systems', 'consensus', 'replication', 'consistency models', 'raft', 'cap theorem', 'backend'],
  languages: [],
  explainMode: 'cs',
  code: { label: 'pseudo-code, or short C-style snippets only where they help', id: 'cpp', fixed: true },
  supports: { practice: true },
  prerequisites: [],
  style: 'practice',
  categories: [
    {
      title: 'Models and Failures',
      description: 'What a distributed system may assume about networks, timing and failures, and the limits those assumptions impose.',
      topics: [
        {
          title: 'Why distributed systems are hard',
          description: 'Systems are distributed for scale, fault tolerance and latency, but then components fail independently: a request can be lost, delayed or processed without a reply, and the sender cannot tell which. Partial failure is the problem the rest of this track addresses.',
          concepts: ['Reasons to distribute a system', 'Partial failure', 'Fallacies of distributed computing', 'Shared-nothing architecture'],
          quiz: [
            ['What makes distributed systems fundamentally harder than one machine?', 'Partial failure: some parts fail while others keep running, and a node often cannot tell a slow peer from a dead one.'],
            ['Name two of the fallacies of distributed computing.', 'For example: the network is reliable, and latency is zero. Others include infinite bandwidth and a topology that never changes.'],
            ['A request times out. What do you know?', 'Nothing certain: the request or the reply may be lost, or the server may still be processing it.'],
          ],
        },
        {
          title: 'Timing models',
          description: 'The synchronous model bounds message delay and processing time, the asynchronous model bounds nothing, and partial synchrony assumes bounds hold after some unknown point. Practical protocols stay safe under asynchrony and make progress under partial synchrony.',
          concepts: ['Synchronous system model', 'Asynchronous system model', 'Partial synchrony and stabilisation', 'Timeouts as guesses'],
          quiz: [
            ['What does the asynchronous model assume about delays?', 'No upper bound on message delay, processing time or clock drift.'],
            ['Which model do Raft and Paxos rely on for liveness?', 'Partial synchrony; their safety holds even under full asynchrony.'],
          ],
          prereqs: ['Why distributed systems are hard'],
        },
        {
          title: 'Failure models',
          description: 'Crash-stop nodes halt for good, crash-recovery nodes come back with whatever was on disk, omission faults drop messages, and Byzantine nodes behave arbitrarily. The model fixes the replica count: 2f + 1 for f crashes with majorities, 3f + 1 for f Byzantine faults.',
          concepts: ['Crash-stop and crash-recovery', 'Omission faults', 'Byzantine faults', 'Replica counts for f failures'],
          quiz: [
            ['Replicas needed to tolerate f crash failures with majority quorums?', '2f + 1.'],
            ['Replicas needed to tolerate f Byzantine failures?', '3f + 1.'],
            ['What must a crash-recovery node persist before replying?', 'Any state it has promised others, such as votes and accepted log entries, so it cannot contradict itself after a restart.'],
          ],
          prereqs: ['Why distributed systems are hard'],
        },
        {
          title: 'Network behaviour and partitions',
          description: 'Real networks lose, delay, duplicate and reorder messages, and can partition so that groups of nodes cannot reach each other while each keeps running. Retransmission plus deduplication builds reliable links, but no protocol can hide a partition.',
          concepts: ['Fair-loss and reliable links', 'Retransmission with deduplication', 'Network partitions', 'Partial and asymmetric partitions'],
          quiz: [
            ['How is a reliable link built on a lossy one?', 'Retransmit until acknowledged and deduplicate at the receiver using sequence numbers.'],
            ['What is an asymmetric partition?', 'A can reach B but B cannot reach A, or only some pairs of nodes can communicate.'],
          ],
          prereqs: ['Why distributed systems are hard'],
        },
        {
          title: 'Impossibility results: Two Generals and FLP',
          description: 'The Two Generals problem shows no protocol over a lossy channel guarantees agreement, and FLP shows deterministic consensus cannot be guaranteed to terminate in an asynchronous system if even one process may crash. Real systems keep safety always and let progress depend on timing.',
          concepts: ['The Two Generals problem', 'FLP impossibility result', 'Safety versus liveness', 'How practical systems sidestep FLP'],
          quiz: [
            ['What exactly does FLP prove?', 'No deterministic protocol can guarantee that consensus terminates in an asynchronous system where one process may crash.'],
            ['How do Raft and Paxos coexist with FLP?', 'They never violate safety, and rely on timeouts, eventual synchrony and randomised timeouts to terminate.'],
            ['Safety versus liveness?', 'Safety: nothing bad ever happens. Liveness: something good eventually happens.'],
          ],
          prereqs: ['Timing models', 'Failure models'],
        },
      ],
    },
    {
      title: 'Time, Clocks and Ordering',
      description: 'Physical clocks, logical clocks and the ordering guarantees built on them.',
      topics: [
        {
          title: 'Physical clocks and synchronisation',
          description: 'Quartz clocks drift by parts per million, NTP keeps them only loosely in step (milliseconds over the internet, worse under congestion), and time-of-day clocks can jump. Durations need a monotonic clock, and ordering writes by wall-clock time can silently lose data.',
          concepts: ['Clock drift and skew', 'NTP synchronisation', 'Monotonic versus time-of-day clocks', 'Last-write-wins data loss'],
          quiz: [
            ['Which clock should measure a timeout?', 'A monotonic clock; time-of-day clocks can jump backwards or forwards.'],
            ['Why is last-write-wins by wall-clock timestamp risky?', 'Clock skew can give a later write an earlier timestamp, so it is silently discarded.'],
          ],
        },
        {
          title: 'Happens-before and Lamport clocks',
          description: 'Lamport\'s happens-before relation orders events by process order and message causality. Lamport clocks (increment on each event, take max(local, received) + 1 on receipt) guarantee that a → b implies L(a) < L(b), and a process-id tie-break gives a total order.',
          concepts: ['The happens-before relation', 'Lamport clock update rules', 'Total order with process-id tie-break', 'Limits of Lamport timestamps'],
          quiz: [
            ['If L(a) < L(b), did a happen before b?', 'Not necessarily; a and b may be concurrent.'],
            ['How does a process update its clock on receiving timestamp t?', 'It sets its clock to max(local, t) + 1.'],
            ['When are two events concurrent?', 'When neither happens before the other.'],
          ],
          prereqs: ['Physical clocks and synchronisation'],
        },
        {
          title: 'Vector clocks and version vectors',
          description: 'A vector clock keeps one counter per process, so comparing two vectors element-wise shows whether events are causally ordered or concurrent, which Lamport clocks cannot. Replicated stores use version vectors to detect conflicting writes instead of overwriting them.',
          concepts: ['Vector clock update rules', 'Comparing vectors element-wise', 'Detecting concurrent events', 'Version vectors in replicated stores'],
          quiz: [
            ['Are events with vectors [2, 1, 0] and [1, 2, 0] ordered?', 'No; neither dominates, so they are concurrent.'],
            ['When is V(a) < V(b)?', 'When every entry of V(a) is ≤ the matching entry of V(b) and at least one is strictly smaller.'],
            ['Main cost of vector clocks?', 'Their size grows with the number of processes or replicas.'],
          ],
          prereqs: ['Happens-before and Lamport clocks'],
        },
        {
          title: 'Hybrid logical clocks and TrueTime',
          description: 'Hybrid logical clocks pair physical time with a logical counter so timestamps stay close to wall time yet respect causality. Google\'s TrueTime instead exposes clock uncertainty as an interval and waits it out, letting Spanner assign globally meaningful commit timestamps.',
          concepts: ['Hybrid logical clocks', 'TrueTime uncertainty intervals', 'Commit wait', 'GPS and atomic clock references'],
          quiz: [
            ['What does TrueTime\'s now() return?', 'An interval [earliest, latest] guaranteed to contain the true current time.'],
            ['Why does Spanner wait before making a commit visible?', 'Until the commit timestamp is certainly in the past, so any later transaction gets a larger timestamp (external consistency).'],
            ['Name databases that use hybrid logical clocks.', 'CockroachDB and YugabyteDB, for example.'],
          ],
          prereqs: ['Happens-before and Lamport clocks'],
        },
        {
          title: 'Broadcast ordering guarantees',
          description: 'Group communication offers FIFO broadcast (per-sender order), causal broadcast (respects happens-before) and total order broadcast (every node delivers every message in the same order). Total order broadcast is equivalent to consensus and underlies replicated logs.',
          concepts: ['Reliable broadcast', 'FIFO and causal broadcast', 'Total order broadcast', 'Equivalence of total order and consensus'],
          quiz: [
            ['What does total order broadcast guarantee?', 'All nodes deliver the same messages in the same order.'],
            ['Does causal broadcast order concurrent messages?', 'No; different nodes may deliver concurrent messages in different orders.'],
          ],
          prereqs: ['Vector clocks and version vectors'],
        },
        {
          title: 'Consistent cuts and distributed snapshots',
          description: 'A consistent cut records a global state in which every received message was also sent. The Chandy-Lamport algorithm captures one without pausing the system by sending markers over FIFO channels, the idea behind checkpointing in stream processors such as Flink.',
          concepts: ['Consistent and inconsistent cuts', 'Chandy-Lamport marker algorithm', 'Recording channel state', 'Snapshots for checkpointing'],
          quiz: [
            ['What makes a cut inconsistent?', 'It includes the receipt of a message whose sending is not included.'],
            ['What channel property does Chandy-Lamport assume?', 'Reliable FIFO channels.'],
            ['Must the system stop to take the snapshot?', 'No; processes keep running and record state as markers arrive.'],
          ],
          prereqs: ['Happens-before and Lamport clocks'],
        },
      ],
    },
    {
      title: 'Replication',
      description: 'Keeping copies of data on several nodes, and the anomalies each replication style allows.',
      topics: [
        {
          title: 'Single-leader replication',
          description: 'One leader accepts writes and streams a replication log that followers apply in order. Synchronous followers make acknowledged writes durable on several nodes at a latency cost; asynchronous followers are fast but can lose recent writes if the leader dies.',
          concepts: ['Leader and follower roles', 'Synchronous versus asynchronous followers', 'Statement, WAL and logical log shipping', 'Bootstrapping followers from snapshots'],
          quiz: [
            ['Risk of fully asynchronous replication?', 'Writes acknowledged by the leader but not yet replicated are lost if it fails.'],
            ['What is semi-synchronous replication?', 'One follower is synchronous and the rest asynchronous, so every acknowledged write is on at least two nodes.'],
            ['Why is statement-based replication fragile?', 'Non-deterministic statements such as NOW() or RAND() can produce different results on followers.'],
          ],
          prereqs: ['Failure models'],
        },
        {
          title: 'Failover and replication lag',
          description: 'Promoting a follower when the leader dies raises hard questions: how long to wait before declaring it dead, what happens to its unreplicated writes, and how to stop two leaders accepting writes. Lagging followers also cause anomalies such as not seeing your own write.',
          concepts: ['Detecting a failed leader', 'Lost writes on async failover', 'Split brain', 'Replication lag anomalies'],
          quiz: [
            ['What is split brain?', 'Two nodes both believe they are leader and accept conflicting writes.'],
            ['How can a user see data go backwards when reading from followers?', 'Successive reads hit followers with different lag, so a later read returns older data.'],
            ['Why is a very short failover timeout risky?', 'Load spikes or brief network delays trigger needless failovers, which add load and can cause split brain.'],
          ],
          prereqs: ['Single-leader replication'],
        },
        {
          title: 'Multi-leader replication',
          description: 'Several leaders, typically one per data centre or per offline device, each accept writes and exchange them asynchronously. Writes stay local and fast, but concurrent edits to the same data conflict and must be resolved by last-write-wins, custom merges or CRDTs.',
          concepts: ['Multi-datacenter write paths', 'Offline clients as leaders', 'Write conflicts and detection', 'Circular, star and all-to-all topologies'],
          quiz: [
            ['Main drawback of multi-leader replication?', 'Concurrent writes to the same item on different leaders conflict and need resolution.'],
            ['Why can an all-to-all topology deliver updates out of causal order?', 'Messages take different paths at different speeds, so an update can overtake the one it depends on.'],
          ],
          prereqs: ['Single-leader replication'],
        },
        {
          title: 'Leaderless replication and quorums',
          description: 'In Dynamo-style stores any replica accepts writes: a write goes to N replicas and waits for W acknowledgements, a read queries R and keeps the newest version. W + R > N makes read and write sets overlap, and read repair plus anti-entropy heal stale replicas.',
          concepts: ['N, W and R parameters', 'The W + R > N overlap rule', 'Read repair and anti-entropy', 'Sloppy quorums and hinted handoff'],
          quiz: [
            ['N = 3. Which W and R guarantee overlapping quorums?', 'Any with W + R > 3, such as W = 2 and R = 2.'],
            ['Does W + R > N guarantee linearizability?', 'No; concurrent writes, sloppy quorums and partially failed writes can still give stale or non-linearizable reads.'],
            ['What is hinted handoff?', 'A node outside the key\'s replica set temporarily stores a write and forwards it when the intended replica recovers.'],
          ],
          prereqs: ['Multi-leader replication'],
        },
        {
          title: 'CRDTs and convergent replication',
          description: 'Conflict-free replicated data types merge concurrent updates deterministically so replicas converge without coordination: counters, sets and registers whose merge is commutative, associative and idempotent. They power collaborative editing and multi-region counters.',
          concepts: ['State-based and operation-based CRDTs', 'Merge as a semilattice join', 'G-Counter and PN-Counter', 'Observed-remove sets'],
          quiz: [
            ['Properties a state-based CRDT merge must have?', 'Commutative, associative and idempotent.'],
            ['How do two G-Counters merge?', 'Take the element-wise maximum of the per-replica counts; the value is their sum.'],
            ['What does an OR-Set do with a concurrent add and remove of the same element?', 'The add wins: a remove only cancels the adds it had observed.'],
          ],
          prereqs: ['Multi-leader replication', 'Vector clocks and version vectors'],
        },
      ],
    },
    {
      title: 'Consistency Models and CAP',
      description: 'What a read is allowed to return, from linearizability to eventual consistency, and the trade-offs CAP and PACELC describe.',
      topics: [
        {
          title: 'Linearizability',
          description: 'Linearizability makes a replicated object behave like a single copy: each operation appears to take effect atomically at some instant between its start and end, so once a write completes every later read sees it. Leader election, locks and uniqueness checks rely on it.',
          concepts: ['Single-copy illusion', 'Real-time ordering constraint', 'Linearizable compare-and-set', 'Locks, elections and uniqueness checks'],
          quiz: [
            ['What does linearizability add beyond a total order?', 'The order must respect real time: if one operation finishes before another starts, it comes first.'],
            ['Name a task that needs a linearizable store.', 'Electing a single leader, holding a lock, or enforcing a unique username.'],
            ['Is a single-leader system serving reads from async followers linearizable?', 'No; followers may return stale data.'],
          ],
          prereqs: ['Failover and replication lag'],
        },
        {
          title: 'Sequential consistency and serializability',
          description: 'Sequential consistency requires one total order that respects each process\'s program order but not real time. Serializability is a transaction isolation guarantee, not a recency one; strict serializability combines it with linearizability. Interviews probe these distinctions.',
          concepts: ['Sequential consistency', 'Linearizability versus sequential consistency', 'Serializability as isolation', 'Strict serializability'],
          quiz: [
            ['How does sequential consistency differ from linearizability?', 'It respects each process\'s program order but not real-time order across processes.'],
            ['Can a serializable database return stale reads?', 'Yes; serializability only requires equivalence to some serial order, which need not match real time.'],
            ['What is strict serializability?', 'Serializability whose serial order also respects real time; Spanner calls it external consistency.'],
          ],
          prereqs: ['Linearizability'],
        },
        {
          title: 'Causal consistency',
          description: 'Causal consistency guarantees that if one write could have influenced another, every node sees them in that order, while concurrent writes may appear in different orders. It needs dependency tracking but no global coordination, so it can stay available during partitions.',
          concepts: ['Causally related versus concurrent writes', 'Dependency tracking with metadata', 'Causal consistency under partitions', 'Causal+ consistency with convergence'],
          quiz: [
            ['Example of a causal violation?', 'Seeing a reply to a comment before the comment itself.'],
            ['Is causal consistency weaker than sequential consistency?', 'Yes; concurrent writes need not be seen in the same order everywhere.'],
          ],
          prereqs: ['Sequential consistency and serializability', 'Vector clocks and version vectors'],
        },
        {
          title: 'Eventual consistency and session guarantees',
          description: 'Eventual consistency only promises that replicas converge once writes stop. Session guarantees restore sanity per client: read-your-writes, monotonic reads, monotonic writes and writes-follow-reads, implemented with sticky routing or version tokens.',
          concepts: ['Convergence once writes stop', 'Read-your-writes guarantee', 'Monotonic reads and writes', 'Writes-follow-reads guarantee', 'Version tokens for sessions'],
          quiz: [
            ['What does eventual consistency promise about a read right after a write?', 'Nothing; it may return an older value until replicas converge.'],
            ['How can read-your-writes be provided on a replicated store?', 'Read recently written data from the leader, or send the last write\'s version and read only from replicas that have it.'],
          ],
          prereqs: ['Causal consistency'],
        },
        {
          title: 'Tunable consistency in practice',
          description: 'Real stores let you choose per request: Cassandra\'s ONE, QUORUM and ALL, bounded-staleness reads, or leader reads for freshness. Each choice trades latency and availability for stronger guarantees, and fault-injection testing such as Jepsen checks the claims.',
          concepts: ['Per-request consistency levels', 'Bounded staleness reads', 'Leader reads for freshness', 'Verifying claims with Jepsen'],
          quiz: [
            ['With replication factor 3, how many replicas must answer a Cassandra QUORUM read?', '2.'],
            ['What does Jepsen do?', 'Runs a database under injected faults such as partitions and checks the recorded history against the claimed consistency model.'],
          ],
          prereqs: ['Eventual consistency and session guarantees', 'Leaderless replication and quorums'],
        },
        {
          title: 'The CAP theorem',
          description: 'CAP says that during a network partition a replicated system must choose between linearizability and availability (every non-failed node answers). Partitions are not optional, so CA is not a real choice, and CAP says nothing about latency or behaviour without partitions.',
          concepts: ['What C, A and P mean formally', 'Choosing C or A during partitions', 'Why CA is not a real option', 'Common misreadings of CAP'],
          quiz: [
            ['Which consistency model does the C in CAP mean?', 'Linearizability.'],
            ['What does a CP system do for a client on the minority side of a partition?', 'Refuses or blocks requests it cannot serve linearizably, returning errors or timeouts.'],
            ['Can a system be "CA"?', 'Only if partitions never happen; in a real network the choice is C or A during a partition.'],
          ],
          prereqs: ['Linearizability', 'Network behaviour and partitions'],
        },
        {
          title: 'PACELC and the latency trade-off',
          description: 'PACELC extends CAP: if there is a Partition, choose Availability or Consistency; Else, choose Latency or Consistency. It explains why Dynamo-style stores (PA/EL) and Spanner-style databases (PC/EC) behave differently even when the network is healthy.',
          concepts: ['Latency versus consistency without partitions', 'PA/EL systems', 'PC/EC systems', 'Per-operation trade-offs'],
          quiz: [
            ['Why is there a latency-consistency trade-off without partitions?', 'Strong consistency needs coordination with other replicas, often across regions, before answering.'],
            ['How does PACELC classify Cassandra and Riak by default?', 'PA/EL: available under partition, low latency otherwise.'],
            ['Where does Spanner sit?', 'PC/EC: it favours consistency both during partitions and in normal operation.'],
          ],
          prereqs: ['The CAP theorem'],
        },
        {
          title: 'Coordination avoidance',
          description: 'Some invariants survive concurrent updates without coordination and some do not: per-node ID prefixes stay unique, but "balance never negative" under concurrent withdrawals needs agreement. Finding which operations need coordination keeps the expensive path small.',
          concepts: ['Invariant confluence', 'Coordination-free operations', 'Operations that need agreement', 'Escrow and reservation techniques'],
          quiz: [
            ['Which needs coordination: unique IDs with per-node prefixes, or balance ≥ 0 under concurrent withdrawals?', 'The balance check; prefixed IDs stay unique without coordination.'],
            ['What is an escrow technique?', 'Pre-allocating a share of a limited quantity, such as stock, to each node so it can decrement locally without coordination.'],
          ],
          prereqs: ['PACELC and the latency trade-off', 'CRDTs and convergent replication'],
        },
      ],
    },
    {
      title: 'Consensus',
      description: 'Getting nodes to agree on a value or a log despite crashes, with Raft in depth and Paxos at an introductory level.',
      topics: [
        {
          title: 'The consensus problem and state machine replication',
          description: 'Consensus requires agreement (no two nodes decide differently), validity (the decision was proposed) and termination. Agreeing on each log slot lets deterministic replicas apply the same commands in the same order, which is how fault-tolerant services are built.',
          concepts: ['Agreement, validity and termination', 'State machine replication', 'Majority quorums and intersection', 'Uses of consensus in practice'],
          quiz: [
            ['Why do majority quorums give safety?', 'Any two majorities share at least one node, so a later quorum always sees an earlier decision.'],
            ['What must replicas be for state machine replication?', 'Deterministic: the same commands in the same order produce the same state.'],
            ['How many failures can a 5-node majority-based cluster tolerate?', '2.'],
          ],
          prereqs: ['Impossibility results: Two Generals and FLP', 'Broadcast ordering guarantees'],
        },
        {
          title: 'Raft leader election',
          description: 'Raft divides time into terms with at most one leader each. A follower that hears no heartbeat within a randomised timeout becomes a candidate and requests votes; a node grants one vote per term, and only to candidates whose log is at least as up to date as its own.',
          concepts: ['Terms as logical epochs', 'Follower, candidate and leader states', 'Randomised election timeouts', 'The election restriction'],
          quiz: [
            ['Why are election timeouts randomised?', 'So one node usually times out first and wins before others compete, avoiding repeated split votes.'],
            ['What does a node do when it sees a higher term?', 'Adopts that term and becomes a follower.'],
            ['Why must a candidate\'s log be at least as up to date as the voter\'s?', 'So any elected leader already holds every committed entry.'],
          ],
          prereqs: ['The consensus problem and state machine replication'],
        },
        {
          title: 'Raft log replication and commitment',
          description: 'The leader appends client commands to its log and replicates them with AppendEntries, whose previous index and term check forces followers\' logs to match. An entry from the current term commits once a majority stores it, and committed entries are never lost.',
          concepts: ['AppendEntries consistency check', 'Commit index and majority replication', 'Log matching property', 'Committing only current-term entries'],
          quiz: [
            ['When is a log entry committed in Raft?', 'When the leader of its term has stored it on a majority; earlier-term entries commit indirectly once a current-term entry after them commits.'],
            ['What happens to a follower\'s conflicting entries?', 'They are deleted and replaced by the leader\'s entries.'],
            ['Does a Raft leader ever overwrite its own log?', 'No; leaders only append.'],
          ],
          prereqs: ['Raft leader election'],
        },
        {
          title: 'Raft in production',
          description: 'Running Raft needs more than the core algorithm: snapshots to bound the log, safe membership changes, linearizable reads via ReadIndex or leases rather than plain local reads, and client session ids so retried commands are not applied twice.',
          concepts: ['Snapshots and log compaction', 'Cluster membership changes', 'ReadIndex and lease-based reads', 'Deduplicating client retries'],
          quiz: [
            ['Why can\'t a leader serve linearizable reads from local state without checks?', 'It may have been deposed without knowing; it must confirm leadership with a majority or rely on a valid lease.'],
            ['How does Raft catch up a follower that is behind a compacted log?', 'The leader sends it a snapshot (InstallSnapshot).'],
            ['Why add or remove one server at a time?', 'Old and new majorities then always overlap, so two leaders cannot be elected for the same term.'],
          ],
          prereqs: ['Raft log replication and commitment'],
        },
        {
          title: 'Paxos at an introductory level',
          description: 'Single-decree Paxos chooses one value in two phases: prepare and promise with a ballot number, then accept and accepted. A proposer must adopt the highest-numbered value already accepted. Multi-Paxos keeps a stable leader to skip phase 1 for each new slot.',
          concepts: ['Proposers, acceptors and learners', 'Prepare and promise phase', 'Accept phase and value choice', 'Multi-Paxos with a stable leader', 'Raft compared with Paxos'],
          quiz: [
            ['What does an acceptor promise in phase 1?', 'Not to accept any proposal with a ballot number lower than n.'],
            ['Which value must a proposer send in phase 2?', 'The value of the highest-numbered proposal reported in the promises, or its own value if none was reported.'],
            ['Main practical difference between Raft and Multi-Paxos?', 'Raft specifies details Paxos leaves open, such as leader election and log repair, so it is easier to implement correctly.'],
          ],
          prereqs: ['The consensus problem and state machine replication'],
        },
        {
          title: 'Byzantine fault tolerance',
          description: 'When nodes may lie, agreement needs 3f + 1 replicas and quorums of 2f + 1, as in PBFT\'s pre-prepare, prepare and commit phases. The extra replicas and messages are rarely worth it inside a trusted data centre but underpin permissioned blockchains.',
          concepts: ['Byzantine quorums of 2f + 1', 'PBFT message phases', 'Cost of Byzantine tolerance', 'When BFT is justified'],
          quiz: [
            ['Why does BFT need 3f + 1 nodes?', 'So that any two quorums of 2f + 1 overlap in at least f + 1 nodes, at least one of them honest.'],
            ['Does Raft tolerate Byzantine faults?', 'No; it assumes crash faults and trusts messages from other nodes.'],
          ],
          prereqs: ['Paxos at an introductory level'],
        },
      ],
    },
    {
      title: 'Partitioning',
      description: 'Splitting data across nodes so load and storage scale, and routing each request to the right place.',
      topics: [
        {
          title: 'Partitioning strategies',
          description: 'Key-range partitioning keeps keys sorted for efficient range scans but risks hot spots on sequential keys; hash partitioning spreads load evenly but scatters ranges. Secondary indexes are either local to each partition (scatter-gather reads) or global (partitioned by term).',
          concepts: ['Key-range partitioning', 'Hash partitioning', 'Hot keys and skew', 'Local versus global secondary indexes'],
          quiz: [
            ['Why can timestamp keys overload one range partition?', 'All new writes fall at the end of the key range, so they hit the same partition.'],
            ['Cost of a query on a local (document-partitioned) secondary index?', 'It must scatter to every partition and gather the results.'],
            ['How can one hot key be spread out?', 'Append a small random suffix to split its writes, at the cost of reading every suffix.'],
          ],
        },
        {
          title: 'Consistent hashing',
          description: 'Placing nodes and keys on a hash ring and assigning each key to the next node clockwise means adding or removing a node moves only about 1/N of the keys, unlike mod-N hashing. Virtual nodes even out load and let bigger machines own more of the ring.',
          concepts: ['The hash ring', 'Keys moved on membership change', 'Virtual nodes', 'Rendezvous hashing'],
          quiz: [
            ['Going from N to N + 1 nodes with hash mod N, roughly what fraction of keys move?', 'About N/(N + 1): almost all of them.'],
            ['And with consistent hashing?', 'About 1/(N + 1) of the keys.'],
            ['Why use virtual nodes?', 'Many points per node smooth out uneven arcs and spread a failed node\'s load across many others.'],
          ],
          prereqs: ['Partitioning strategies'],
        },
        {
          title: 'Rebalancing and request routing',
          description: 'Partitions move as nodes join and leave: a fixed number of partitions reassigned whole, dynamic splitting and merging by size, or partitions proportional to nodes. Requests find the right node through a routing tier, partition-aware clients or forwarding, using a map kept in a coordinator.',
          concepts: ['Fixed partition counts', 'Dynamic splitting and merging', 'Routing tiers and partition-aware clients', 'Partition maps in a coordination service'],
          quiz: [
            ['Why create many more partitions than nodes up front?', 'Whole partitions can then move between nodes without re-splitting data.'],
            ['Why is fully automatic rebalancing risky?', 'Combined with automatic failure detection it can move large amounts of data during an overload and make things worse.'],
          ],
          prereqs: ['Consistent hashing'],
        },
      ],
    },
    {
      title: 'Distributed Transactions',
      description: 'Making a change across several nodes or services all happen or not happen at all. Implementation patterns such as the outbox live in the microservices track.',
      topics: [
        {
          title: 'Two-phase commit',
          description: 'A coordinator asks every participant to prepare, meaning durably promise to commit; if all vote yes it logs commit and tells them, otherwise it aborts. A participant that voted yes must wait for the decision, so a crashed coordinator can block it with locks held.',
          concepts: ['Prepare and commit phases', 'The coordinator\'s decision log', 'Blocking after a yes vote', 'XA transactions'],
          quiz: [
            ['Why is 2PC called blocking?', 'A participant that voted yes cannot decide alone and must wait, holding locks, until the coordinator recovers.'],
            ['What makes the commit decision irrevocable?', 'The coordinator writing the commit record to its log.'],
            ['Can a participant abort after voting yes?', 'No; it has promised to commit if told to.'],
          ],
          prereqs: ['The consensus problem and state machine replication'],
        },
        {
          title: 'Non-blocking commit with consensus',
          description: 'Three-phase commit avoids blocking only if delays are bounded and breaks under partitions. The practical fix is to make the coordinator and participants fault tolerant by replicating each with consensus, as Spanner does by running 2PC across Paxos groups.',
          concepts: ['Three-phase commit assumptions', 'Replicating the coordinator', 'The Paxos Commit idea', 'Commit latency across regions'],
          quiz: [
            ['Why is 3PC rarely used?', 'Its non-blocking guarantee assumes bounded network delays and breaks under partitions.'],
            ['How does Spanner avoid 2PC blocking when a coordinator machine crashes?', 'The coordinator and each participant are Paxos groups, so the decision survives individual machine failures.'],
          ],
          prereqs: ['Two-phase commit', 'Paxos at an introductory level'],
        },
        {
          title: 'Concurrency control across shards',
          description: 'Isolation across shards needs either distributed two-phase locking, with deadlocks handled by wait-for graphs or by wound-wait and wait-die, or multi-version snapshots, which need a consistent timestamp source such as a timestamp oracle, hybrid clocks or TrueTime.',
          concepts: ['Distributed two-phase locking', 'Wound-wait and wait-die', 'Snapshot timestamps across shards', 'Timestamp oracles'],
          quiz: [
            ['In wait-die, what happens when an older transaction requests a lock held by a younger one?', 'The older one waits; a younger requester would instead abort (die).'],
            ['Why do multi-shard MVCC snapshots need a shared timestamp source?', 'A snapshot is consistent only if every shard reads at the same point in one global order of commits.'],
            ['Which system popularised a central timestamp oracle?', 'Google\'s Percolator; TiDB uses the same approach.'],
          ],
          prereqs: ['Two-phase commit', 'Hybrid logical clocks and TrueTime'],
        },
        {
          title: 'Sagas and compensation',
          description: 'A saga splits a long business transaction into local transactions, each with a compensating action that semantically undoes it if a later step fails. Sagas avoid distributed locks but give no isolation, so intermediate states are visible and need countermeasures.',
          concepts: ['Local steps and compensating actions', 'Orchestration versus choreography', 'Missing isolation in sagas', 'Pivot and retriable steps'],
          quiz: [
            ['What does a compensating transaction do?', 'Semantically undoes an earlier step, such as refunding a charge, because it cannot simply be rolled back.'],
            ['Which ACID property do sagas give up?', 'Isolation: other transactions can see intermediate states.'],
            ['Orchestration versus choreography?', 'A central orchestrator tells each service what to do, versus services reacting to each other\'s events.'],
          ],
          prereqs: ['Two-phase commit'],
        },
      ],
    },
    {
      title: 'Delivery Semantics and Idempotency',
      description: 'What retries really guarantee, and how to make repeated work harmless.',
      topics: [
        {
          title: 'At-most-once, at-least-once and exactly-once',
          description: 'Without retries a message may be lost (at most once); with retries it may be duplicated (at least once). Exactly-once delivery over an unreliable network is impossible; systems provide an exactly-once effect by combining retries with idempotent or deduplicated processing.',
          concepts: ['At-most-once delivery', 'At-least-once delivery', 'Exactly-once effect', 'Where exactly-once guarantees end'],
          quiz: [
            ['What does "exactly once" usually mean in a product claim?', 'Exactly-once effect inside the system: retries happen, but duplicates are deduplicated or idempotent.'],
            ['Does Kafka\'s exactly-once cover sending an email from a consumer?', 'No; external side effects are outside its transactions and need their own idempotency.'],
          ],
          prereqs: ['Network behaviour and partitions'],
        },
        {
          title: 'Idempotency keys and deduplication',
          description: 'Clients attach a unique key to each logical request; the server records the key with the outcome and returns the stored result on any retry. Making check-and-insert atomic handles racing duplicates, and a retention window bounds storage.',
          concepts: ['Client-generated idempotency keys', 'Storing and replaying responses', 'Naturally idempotent operations', 'Atomic check-and-insert for races'],
          quiz: [
            ['Is "set balance to 100" idempotent? Is "add 10 to balance"?', 'The first is idempotent; the second is not.'],
            ['How are two concurrent requests with the same key handled safely?', 'A unique constraint or atomic insert on the key lets only one proceed; the other waits or receives the stored result.'],
            ['Who should generate the idempotency key?', 'The client, before the first attempt, so every retry carries the same key.'],
          ],
          prereqs: ['At-most-once, at-least-once and exactly-once'],
        },
        {
          title: 'Retries, timeouts and backoff',
          description: 'A timeout leaves the outcome unknown, so only idempotent operations are safe to retry blindly. Exponential backoff with jitter spreads retries out, retry budgets cap amplification, and propagated deadlines stop servers working on requests the caller has abandoned.',
          concepts: ['Ambiguous outcomes after timeouts', 'Exponential backoff with jitter', 'Retry budgets and amplification', 'Deadline propagation'],
          quiz: [
            ['Why add jitter to backoff?', 'To desynchronise clients so their retries do not arrive in waves.'],
            ['How can retries make an outage worse?', 'Each layer retrying multiplies load on an already struggling service, a retry storm.'],
          ],
          prereqs: ['Idempotency keys and deduplication'],
        },
        {
          title: 'Exactly-once stream processing',
          description: 'Stream processors reach exactly-once state by checkpointing operator state together with input offsets and restoring both after a failure. Kafka transactions commit output records and consumer offsets atomically; external sinks need idempotent writes or two-phase commit.',
          concepts: ['Checkpointing offsets with state', 'Kafka read-process-write transactions', 'Two-phase commit sinks', 'Idempotent sinks'],
          quiz: [
            ['What does a Kafka transaction make atomic in read-process-write?', 'The output records and the consumer offset commit.'],
            ['Why must input offsets be checkpointed with operator state?', 'So after recovery the job replays exactly the input not yet reflected in its state.'],
          ],
          prereqs: ['At-most-once, at-least-once and exactly-once', 'Consistent cuts and distributed snapshots'],
        },
      ],
    },
    {
      title: 'Failure Detection and Coordination',
      description: 'Deciding who is alive and who is in charge, and stopping a deposed node from doing damage.',
      topics: [
        {
          title: 'Heartbeats and failure detectors',
          description: 'A failure detector suspects nodes that stop sending heartbeats. Completeness (crashed nodes are eventually suspected) and accuracy (live nodes are not) pull against each other through the timeout; the phi accrual detector outputs a suspicion level from observed heartbeat intervals.',
          concepts: ['Heartbeats and timeouts', 'Completeness and accuracy', 'Phi accrual failure detection', 'Eventually perfect failure detectors'],
          quiz: [
            ['Can a failure detector be perfect in an asynchronous system?', 'No; a slow node is indistinguishable from a crashed one.'],
            ['Name systems that use phi accrual detection.', 'Cassandra and Akka, for example.'],
            ['Effect of a shorter timeout?', 'Faster detection but more false suspicions of live nodes.'],
          ],
          prereqs: ['Timing models'],
        },
        {
          title: 'Gossip and membership protocols',
          description: 'Gossip spreads information by having each node periodically exchange state with random peers, reaching all N nodes in O(log N) rounds with high probability. SWIM adds indirect probes and a suspicion state so one bad link does not get a healthy node declared dead.',
          concepts: ['Epidemic dissemination', 'Anti-entropy versus rumour mongering', 'SWIM indirect probing', 'Suspicion before removal'],
          quiz: [
            ['Rounds for gossip to reach all N nodes?', 'O(log N) with high probability.'],
            ['Why does SWIM use ping-req?', 'Asking other members to probe a node avoids declaring it dead because of one faulty link.'],
            ['Name systems that use gossip.', 'Cassandra for cluster state, and Consul and Serf (via the SWIM-based memberlist library) for membership.'],
          ],
          prereqs: ['Heartbeats and failure detectors'],
        },
        {
          title: 'Leader election, leases and fencing',
          description: 'A lease grants leadership or a lock until it expires, but a process paused by garbage collection or a VM stall may act after its lease has lapsed. Fencing tokens, monotonically increasing numbers checked by the storage layer, reject writes from such stale holders.',
          concepts: ['Leases with expiry', 'Process pauses and stale leaders', 'Fencing tokens', 'Bully and ring election algorithms'],
          quiz: [
            ['Why is a lease alone not enough to guarantee a single writer?', 'A paused holder can resume after expiry and still believe it holds the lease.'],
            ['How does a fencing token stop a stale writer?', 'The storage service rejects any write carrying a token lower than one it has already seen.'],
            ['Who wins in the bully algorithm?', 'The live node with the highest identifier.'],
          ],
          prereqs: ['Heartbeats and failure detectors', 'Physical clocks and synchronisation'],
        },
      ],
    },
    {
      title: 'Case Studies',
      description: 'How real systems combine the mechanisms above, read as a series of design decisions.',
      topics: [
        {
          title: 'Amazon Dynamo',
          description: 'Dynamo (2007) traded consistency for an always-writable shopping cart: consistent hashing with virtual nodes, a preference list of N replicas, sloppy quorums with hinted handoff, vector clocks with client-side reconciliation, and Merkle-tree anti-entropy.',
          concepts: ['Always-writable design goal', 'Preference lists of replicas', 'Client-side conflict reconciliation', 'Merkle trees for anti-entropy'],
          quiz: [
            ['How did Dynamo handle conflicting versions of a cart?', 'It returned all concurrent versions, tracked with vector clocks, and the application merged them.'],
            ['Why Merkle trees for anti-entropy?', 'Replicas compare hashes top-down and transfer only the key ranges that differ.'],
            ['Is today\'s DynamoDB the same design as the Dynamo paper?', 'No; DynamoDB uses a leader per partition with Multi-Paxos replication.'],
          ],
          prereqs: ['Leaderless replication and quorums', 'Consistent hashing'],
        },
        {
          title: 'Google Spanner',
          description: 'Spanner shards data into splits, replicates each with Paxos, runs two-phase commit across Paxos groups and uses TrueTime with commit wait to give external consistency. Read-only transactions read a consistent snapshot at a timestamp without taking locks.',
          concepts: ['Paxos-replicated splits', 'Two-phase commit across groups', 'External consistency via TrueTime', 'Lock-free snapshot reads'],
          quiz: [
            ['What is external consistency?', 'If transaction T1 commits before T2 starts, T1\'s commit timestamp is smaller than T2\'s.'],
            ['How long is commit wait?', 'Until TrueTime guarantees the commit timestamp has passed, on average about twice the clock uncertainty.'],
          ],
          prereqs: ['Non-blocking commit with consensus', 'Hybrid logical clocks and TrueTime'],
        },
        {
          title: 'Kafka\'s replication protocol',
          description: 'Each Kafka partition has a leader and followers; the in-sync replica set and the high watermark decide which records are committed and visible. acks=all with min.insync.replicas sets durability, and unclean leader election trades data loss for availability.',
          concepts: ['In-sync replica sets', 'High watermark and visibility', 'acks=all with min.insync.replicas', 'Unclean leader election trade-off', 'KRaft metadata quorum'],
          quiz: [
            ['Which records can consumers read?', 'Those below the high watermark, i.e. replicated to all in-sync replicas.'],
            ['RF 3, min.insync.replicas 2, two brokers down: what happens to acks=all writes?', 'They are rejected with a not-enough-replicas error rather than accepted under-replicated.'],
            ['What does enabling unclean leader election risk?', 'An out-of-sync replica becomes leader and committed records are lost.'],
          ],
          prereqs: ['Single-leader replication', 'Exactly-once stream processing'],
        },
        {
          title: 'ZooKeeper and etcd',
          description: 'Coordination services keep small, critical state behind a consensus protocol (ZAB in ZooKeeper, Raft in etcd), with linearizable writes, sessions or leases tied to client liveness, watches for change notification, and recipes for locks, leader election and configuration.',
          concepts: ['ZAB and Raft underneath', 'Ephemeral and sequential znodes', 'Watches and change notification', 'Leases and revisions in etcd', 'Lock and election recipes'],
          quiz: [
            ['Are ZooKeeper reads linearizable by default?', 'No; any server answers reads locally and may lag. Call sync first for a fresher read.'],
            ['How is leader election built on ZooKeeper?', 'Each candidate creates an ephemeral sequential znode; the lowest number leads and every other node watches its predecessor.'],
            ['Why keep only small data in etcd or ZooKeeper?', 'Every write goes through one consensus log, so throughput and total size are limited; they suit metadata, not bulk data.'],
          ],
          prereqs: ['Raft in production', 'Leader election, leases and fencing'],
        },
        {
          title: 'The Google File System',
          description: 'GFS used a single master for metadata, 64 MB chunks replicated three times by default, and leases that make one replica primary to order mutations. Its relaxed consistency, with at-least-once record append, pushed duplicate handling into applications.',
          concepts: ['Single master for metadata', 'Chunk replication and placement', 'Primary leases for mutation order', 'Relaxed consistency and record append'],
          quiz: [
            ['How did a single master avoid becoming a bottleneck?', 'Clients get only metadata from it, then read and write data directly with chunkservers.'],
            ['What guarantee did record append give?', 'The record is appended atomically at least once, so readers may see duplicates or padding.'],
          ],
          prereqs: ['Single-leader replication', 'Leader election, leases and fencing'],
        },
      ],
    },
    {
      title: 'Interview Preparation',
      description: 'Theory questions that senior backend and distributed-systems rounds ask, answered with mechanisms rather than buzzwords.',
      style: 'reading',
      topics: [
        {
          title: 'Explaining consistency trade-offs',
          description: 'Answering "which consistency model would you choose" by naming the anomaly to prevent, choosing per operation (payments versus like counts) and doing quorum arithmetic aloud, instead of reciting CAP.',
          concepts: ['Naming the anomaly to prevent', 'Choosing consistency per operation', 'Quorum arithmetic aloud', 'Avoiding CAP clichés'],
          quiz: [
            ['Why are odd cluster sizes preferred for majority quorums?', 'A 4-node cluster tolerates one failure, like a 3-node one, but needs bigger quorums; 5 nodes tolerate two.'],
            ['A like counter and a bank transfer: what consistency for each?', 'Eventual consistency or a CRDT counter for likes; serializable, strongly consistent handling for the transfer.'],
          ],
          prereqs: ['PACELC and the latency trade-off'],
        },
        {
          title: 'Consensus and replication walkthroughs',
          description: 'Talking through scenarios step by step: a Raft leader crashing after replicating an entry to a minority, a partition isolating the old leader, async failover losing writes, and how each system recovers or refuses requests.',
          concepts: ['Leader crash mid-replication', 'Partitioned old leader behaviour', 'Recovering after failover', 'Drawing logs on a whiteboard'],
          quiz: [
            ['A Raft leader replicates an entry to one follower out of five nodes, then crashes. Is the entry safe?', 'Not guaranteed: it was never committed and can be overwritten if a node without it becomes leader.'],
            ['What does a Raft leader stranded on the minority side of a partition do?', 'It still thinks it leads but cannot commit anything; it steps down once it sees a higher term.'],
          ],
          prereqs: ['Raft in production'],
        },
        {
          title: 'Failure scenario drills',
          description: 'Practising the failures interviewers like to inject: a long GC pause during a lease, clock skew under last-write-wins, duplicated and reordered messages, a slow node mistaken for a dead one, and a retry storm after an outage.',
          concepts: ['GC pauses and expired leases', 'Clock skew scenarios', 'Duplicated and reordered messages', 'Retry storms after recovery'],
          quiz: [
            ['Two writes under LWW land on nodes with skewed clocks. What can happen?', 'The causally later write gets the smaller timestamp and is discarded.'],
            ['A consumer processes a message, then crashes before committing its offset. What happens?', 'The message is redelivered, so processing must be idempotent.'],
          ],
          prereqs: ['Leader election, leases and fencing', 'Retries, timeouts and backoff'],
        },
        {
          title: 'Common senior backend questions',
          description: 'Recurring questions with mechanism-level answers: generating unique IDs without coordination, why distributed locks need fencing, what exactly-once really means, designing idempotent payment APIs, and comparing Raft-based stores with Dynamo-style ones.',
          concepts: ['Unique ID generation schemes', 'Distributed lock pitfalls', 'Idempotent payment APIs', 'Raft stores versus Dynamo-style stores'],
          quiz: [
            ['How is a Snowflake ID laid out?', 'A sign bit, a 41-bit millisecond timestamp, a 10-bit machine id and a 12-bit per-millisecond sequence.'],
            ['Why are random UUIDv4 primary keys slow in B-tree indexes?', 'Random values scatter inserts across pages; time-ordered IDs such as UUIDv7 append near the end of the index.'],
          ],
          prereqs: ['Idempotency keys and deduplication', 'Amazon Dynamo'],
        },
      ],
    },
  ],
})
