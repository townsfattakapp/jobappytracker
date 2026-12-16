import { defineTrack } from '../define'

export const dbms = defineTrack({
  id: 'track-dbms',
  title: 'Database Management Systems',
  description: 'Database internals and theory as tested in campus placements, product-company interviews and GATE: ER modelling, the relational model, normalisation, transactions and ACID, isolation and concurrency control, recovery, storage and indexing, query processing and distributed databases, grounded in how PostgreSQL and MySQL work. SQL query writing lives in track-sql.',
  family: 'Computer Science',
  kind: 'domain',
  icon: '🗄️',
  tags: ['dbms', 'databases', 'normalisation', 'transactions', 'indexing', 'postgresql', 'gate', 'campus-placements'],
  languages: ['SQL'],
  explainMode: 'cs',
  code: { label: 'SQL (PostgreSQL dialect)', id: 'sql', fixed: true },
  supports: { practice: true },
  prerequisites: [],
  style: 'practice',
  categories: [
    {
      title: 'Database Fundamentals',
      description: 'Why databases exist, how they are layered, and the parts inside a DBMS.',
      topics: [
        {
          title: 'DBMS versus file systems',
          description: 'Storing data in application files leads to redundancy, inconsistency, lost updates under concurrency and half-finished changes after crashes; a DBMS centralises integrity, concurrency, recovery and security so applications do not each reinvent them.',
          concepts: ['Redundancy and inconsistency in files', 'Concurrent access anomalies', 'Atomicity across crashes', 'System catalog and metadata'],
          quiz: [
            ['Name two problems a DBMS solves that flat files do not.', 'Concurrent-access anomalies and partial updates after crashes (also redundancy, integrity and security).'],
            ['What is the system catalog?', 'Tables describing the schema itself: tables, columns, indexes, users and privileges (pg_catalog in PostgreSQL).'],
          ],
        },
        {
          title: 'Three-schema architecture and data independence',
          description: 'The external, conceptual and internal levels separate what users see from the logical schema and the physical storage; that separation gives physical and logical data independence, so indexes or schemas can change without rewriting applications.',
          concepts: ['External, conceptual and internal levels', 'Mappings between schema levels', 'Physical data independence', 'Logical data independence'],
          quiz: [
            ['Which kind of data independence is harder to achieve?', 'Logical data independence.'],
            ['Adding an index without changing any query shows which independence?', 'Physical data independence.'],
            ['At which level do SQL views sit?', 'The external (view) level.'],
          ],
          prereqs: ['DBMS versus file systems'],
        },
        {
          title: 'Data models: hierarchical, network and relational',
          description: 'Early hierarchical and network databases made programs navigate record pointers; the relational model replaced them with tables and declarative queries, and object-relational features and NoSQL models later filled specific gaps.',
          concepts: ['Hierarchical and network models', 'Relational model and declarative queries', 'Object-relational extensions', 'Matching a model to the data'],
          quiz: [
            ['Why did the relational model displace hierarchical and network databases?', 'Queries state what data is wanted instead of navigating pointers, which gives data independence.'],
            ['Which model suits highly connected data such as social graphs?', 'A graph model (e.g. Neo4j).'],
          ],
          prereqs: ['Three-schema architecture and data independence'],
        },
        {
          title: 'DBMS architecture and components',
          description: 'A query passes through the parser, optimiser and executor, which call the storage manager\'s buffer, file, lock, transaction and recovery managers; knowing which component owns which guarantee anchors every later topic.',
          concepts: ['Query processor components', 'Storage manager components', 'Process-per-connection versus thread-per-connection', 'Client-server deployment'],
          quiz: [
            ['Which component decides which pages stay in memory?', 'The buffer manager.'],
            ['Which components implement atomicity and durability?', 'The recovery (log) manager, working with the transaction manager.'],
            ['How does PostgreSQL serve each client connection?', 'With a separate backend process forked by the postmaster.'],
          ],
          prereqs: ['Three-schema architecture and data independence'],
        },
      ],
    },
    {
      title: 'Entity-Relationship Modelling',
      description: 'Designing a schema from requirements with ER diagrams and turning it into tables.',
      topics: [
        {
          title: 'Entities, attributes and entity sets',
          description: 'An ER model starts with entity sets and their attributes, which may be simple or composite, single or multivalued, stored or derived, plus key attributes; getting these right decides how many tables and columns the schema ends up with.',
          concepts: ['Entity and entity set', 'Simple and composite attributes', 'Multivalued and derived attributes', 'Chen notation symbols'],
          quiz: [
            ['Give an example of a derived attribute.', 'Age, derived from date of birth.'],
            ['How is a multivalued attribute drawn in Chen notation?', 'As a double ellipse.'],
            ['How is a multivalued attribute stored in tables?', 'In a separate table holding the owner\'s key and each value.'],
          ],
          prereqs: ['Data models: hierarchical, network and relational'],
        },
        {
          title: 'Relationships, cardinality and participation',
          description: 'Relationships connect entity sets with a degree (unary, binary, ternary), a cardinality ratio (1:1, 1:N, M:N) and total or partial participation; these constraints decide where foreign keys go and whether they can be NULL.',
          concepts: ['Relationship degree', 'Cardinality ratios', 'Total and partial participation', 'Attributes on relationships'],
          quiz: [
            ['What does total participation mean?', 'Every entity in the set must take part in at least one relationship instance.'],
            ['What is the cardinality of Student enrols in Course?', 'Many-to-many.'],
            ['Where does an attribute such as grade on Enrols belong?', 'On the relationship, and later in the table that represents it.'],
          ],
          prereqs: ['Entities, attributes and entity sets'],
        },
        {
          title: 'Weak entities and identifying relationships',
          description: 'A weak entity has no key of its own and is identified by its owner\'s key plus a partial key, such as a dependant of an employee or a room in a building; it always participates totally in its identifying relationship.',
          concepts: ['Partial keys (discriminators)', 'Identifying relationships', 'Owner entity dependence', 'Weak entity notation'],
          quiz: [
            ['What is the primary key of a weak entity\'s table?', 'The owner\'s primary key plus the weak entity\'s partial key.'],
            ['What is a weak entity\'s participation in its identifying relationship?', 'Always total.'],
            ['How are weak entities drawn?', 'A double rectangle, with the identifying relationship as a double diamond.'],
          ],
          prereqs: ['Relationships, cardinality and participation'],
        },
        {
          title: 'Specialisation, generalisation and aggregation',
          description: 'Extended ER adds is-a hierarchies built top-down (specialisation) or bottom-up (generalisation) with disjoint or overlapping and total or partial constraints, and aggregation lets a relationship take part in another relationship.',
          concepts: ['Specialisation and generalisation', 'Disjoint and overlapping constraints', 'Aggregation of relationships', 'Mapping is-a hierarchies to tables'],
          quiz: [
            ['How do generalisation and specialisation differ?', 'Generalisation merges lower-level entity sets bottom-up; specialisation splits an entity set into subgroups top-down.'],
            ['When is aggregation needed?', 'When a relationship must participate in another relationship, e.g. a manager monitoring a works-on relationship.'],
            ['Name the three common ways to map an is-a hierarchy.', 'One table for the whole hierarchy, one table per subclass keyed by the superclass key, or one table per concrete class.'],
          ],
          prereqs: ['Relationships, cardinality and participation'],
        },
        {
          title: 'Converting an ER diagram to tables',
          description: 'Strong entities become tables, weak entities take their owner\'s key, 1:N relationships become a foreign key on the N side, M:N relationships and multivalued attributes get their own tables; minimum-table counts are a common exam question.',
          concepts: ['Mapping strong and weak entities', 'Foreign keys for 1:1 and 1:N', 'Junction tables for M:N', 'Minimum number of tables'],
          quiz: [
            ['Where does the foreign key go for a 1:N relationship?', 'In the table on the N side.'],
            ['How is an M:N relationship mapped?', 'To a separate table whose primary key combines both entities\' keys.'],
            ['What is the minimum number of tables for two strong entities in an M:N relationship?', 'Three.'],
          ],
          prereqs: ['Weak entities and identifying relationships', 'Specialisation, generalisation and aggregation'],
        },
      ],
    },
    {
      title: 'Relational Model and Algebra',
      description: 'Relations, keys and constraints, and the formal query languages behind SQL.',
      topics: [
        {
          title: 'Relations, tuples and keys',
          description: 'A relation is a set of tuples over attribute domains; super keys identify tuples, candidate keys are minimal super keys, one is chosen as primary, and foreign keys reference them, with counting super keys a classic exam problem.',
          concepts: ['Degree, cardinality and domains', 'Super and candidate keys', 'Primary, alternate and foreign keys', 'Natural and surrogate keys'],
          quiz: [
            ['How does a candidate key differ from a super key?', 'A candidate key is minimal: no proper subset of it still identifies tuples.'],
            ['R(A, B, C, D) has A as its only candidate key. How many super keys are there?', '2^3 = 8.'],
            ['What is a surrogate key?', 'A system-generated identifier with no business meaning, such as an identity column.'],
          ],
          prereqs: ['Converting an ER diagram to tables'],
        },
        {
          title: 'Integrity constraints',
          description: 'Domain, NOT NULL, UNIQUE and CHECK constraints, entity integrity and referential integrity let the database reject bad data itself; foreign-key actions such as CASCADE and SET NULL decide what happens when a parent row changes.',
          concepts: ['Domain and CHECK constraints', 'Entity integrity', 'Referential integrity and FK actions', 'Deferrable constraints'],
          quiz: [
            ['What does entity integrity require?', 'Primary-key attributes are never NULL.'],
            ['What happens to child rows when a parent is deleted with ON DELETE CASCADE?', 'They are deleted too.'],
            ['When is a DEFERRABLE INITIALLY DEFERRED constraint checked in PostgreSQL?', 'At commit rather than after each statement.'],
          ],
          prereqs: ['Relations, tuples and keys'],
        },
        {
          title: 'Relational algebra operators',
          description: 'Selection, projection, union, set difference, Cartesian product and rename form a complete procedural query language; every SQL query compiles to a tree of these operators, which is what the optimiser rearranges.',
          concepts: ['Selection and projection', 'Union, difference and intersection', 'Cartesian product and rename', 'Union compatibility'],
          quiz: [
            ['Which relational algebra operators are fundamental?', 'Select, project, union, set difference, Cartesian product and rename.'],
            ['Express intersection with fundamental operators.', 'R ∩ S = R − (R − S).'],
            ['How many tuples are in R × S if |R| = m and |S| = n?', 'm × n.'],
          ],
          prereqs: ['Relations, tuples and keys'],
        },
        {
          title: 'Joins, division and relational calculus',
          description: 'Theta, equi, natural and outer joins are derived from product and selection, division answers for-all queries, and tuple and domain relational calculus express the same queries declaratively, which is where relational completeness comes from.',
          concepts: ['Theta, equi and natural joins', 'Outer joins in algebra', 'Division for for-all queries', 'Tuple and domain relational calculus'],
          quiz: [
            ['Which operator answers "students who took every course"?', 'Division (÷).'],
            ['What does a natural join become when the relations share no attributes?', 'A Cartesian product.'],
            ['What is an unsafe tuple calculus expression?', 'One that can produce infinitely many tuples, e.g. {t | ¬(t ∈ R)}.'],
          ],
          prereqs: ['Relational algebra operators'],
        },
      ],
    },
    {
      title: 'Functional Dependencies and Normalisation',
      description: 'Removing redundancy with functional dependencies and normal forms, and knowing when to stop.',
      topics: [
        {
          title: 'Functional dependencies and Armstrong\'s axioms',
          description: 'A functional dependency X → Y says equal X values force equal Y values; Armstrong\'s axioms derive every implied dependency, and the closure of a set of FDs is the basis for keys, normal forms and decompositions.',
          concepts: ['Trivial and non-trivial dependencies', 'Reflexivity, augmentation, transitivity', 'Union, decomposition, pseudotransitivity', 'Closure of a dependency set'],
          quiz: [
            ['What are Armstrong\'s three axioms?', 'Reflexivity, augmentation and transitivity.'],
            ['When is X → Y trivial?', 'When Y ⊆ X.'],
            ['Does AB → C imply A → C?', 'No; the reverse direction (A → C implies AB → C) holds by augmentation.'],
          ],
          prereqs: ['Relations, tuples and keys'],
        },
        {
          title: 'Attribute closure, candidate keys and canonical cover',
          description: 'Computing X+ tells whether X is a super key, attributes that never appear on a right-hand side must be in every key, and a canonical cover strips redundant dependencies and extraneous attributes before decomposition.',
          concepts: ['Attribute closure algorithm', 'Finding all candidate keys', 'Extraneous attributes', 'Computing a canonical cover'],
          quiz: [
            ['R(A, B, C, D) with A → B, B → C, C → D. What is the candidate key?', 'A, since A+ = ABCD.'],
            ['R(A, B, C, D) with AB → C, C → D, D → A. What are the candidate keys?', 'AB, BC and BD.'],
            ['What is a canonical cover?', 'A minimal equivalent set of FDs with no redundant dependencies or extraneous attributes.'],
          ],
          prereqs: ['Functional dependencies and Armstrong\'s axioms'],
        },
        {
          title: 'Anomalies, 1NF and 2NF',
          description: 'Redundant tables suffer insertion, update and deletion anomalies; 1NF requires atomic values, and 2NF removes partial dependencies of non-prime attributes on part of a composite candidate key.',
          concepts: ['Insertion, update and deletion anomalies', 'Atomic values in 1NF', 'Prime and non-prime attributes', 'Partial dependencies and 2NF'],
          quiz: [
            ['What is a partial dependency?', 'A non-prime attribute depending on a proper subset of a candidate key.'],
            ['Is a 1NF relation whose candidate keys are all single attributes always in 2NF?', 'Yes, no partial dependency is possible.'],
            ['Give an example of a deletion anomaly.', 'Deleting the last student enrolled in a course also deletes the course\'s instructor details.'],
          ],
          prereqs: ['Attribute closure, candidate keys and canonical cover'],
        },
        {
          title: '3NF and BCNF',
          description: '3NF allows X → A only if X is a super key or A is prime, removing transitive dependencies; BCNF requires every determinant to be a super key, which is stricter and sometimes cannot be reached without losing a dependency.',
          concepts: ['Transitive dependencies', 'Third normal form test', 'Boyce-Codd normal form test', '3NF that is not BCNF'],
          quiz: [
            ['What is the 3NF condition?', 'For every non-trivial FD X → A, X is a super key or A is a prime attribute.'],
            ['Can BCNF always be reached while preserving dependencies?', 'No; 3NF can always be reached losslessly with dependencies preserved, BCNF cannot.'],
            ['Is every relation with exactly two attributes in BCNF?', 'Yes.'],
          ],
          prereqs: ['Anomalies, 1NF and 2NF'],
        },
        {
          title: 'Lossless-join and dependency-preserving decomposition',
          description: 'A decomposition must be lossless so joins recreate exactly the original rows, and should preserve dependencies so each FD can be checked within one table; the binary lossless test and the 3NF synthesis algorithm are standard exam material.',
          concepts: ['Spurious tuples from lossy joins', 'Binary lossless-join test', 'Checking dependency preservation', '3NF synthesis and BCNF decomposition'],
          quiz: [
            ['When is decomposing R into R1 and R2 lossless?', 'When R1 ∩ R2 functionally determines R1 or R2 (is a super key of one of them).'],
            ['What does a lossy decomposition produce when joined back?', 'Spurious tuples that were not in the original relation.'],
            ['Why does dependency preservation matter?', 'Each FD can be enforced within a single table without joining.'],
          ],
          prereqs: ['3NF and BCNF'],
        },
        {
          title: 'Multivalued dependencies, 4NF, 5NF and denormalisation',
          description: 'Independent multivalued facts in one table cause redundancy that FDs miss, which 4NF removes, and 5NF handles join dependencies; real schemas sometimes denormalise deliberately for read speed and accept the update cost.',
          concepts: ['Multivalued dependencies', 'Fourth normal form', 'Join dependencies and 5NF', 'Deliberate denormalisation'],
          quiz: [
            ['Give an example of a multivalued dependency.', 'Employee ↠ Skill and Employee ↠ Language when skills and languages are independent.'],
            ['Is every 4NF relation in BCNF?', 'Yes.'],
            ['Why denormalise?', 'To avoid expensive joins on read-heavy paths, accepting redundancy that must be kept consistent.'],
          ],
          prereqs: ['Lossless-join and dependency-preserving decomposition'],
        },
      ],
    },
    {
      title: 'Transactions and Serializability',
      description: 'ACID, schedules, and the theory that defines a correct concurrent execution.',
      topics: [
        {
          title: 'ACID properties and transaction states',
          description: 'Atomicity, consistency, isolation and durability define a transaction, each backed by a different DBMS mechanism; a transaction moves through active, partially committed, committed, failed and aborted states.',
          concepts: ['Atomicity and durability mechanisms', 'Consistency as a shared duty', 'Isolation as apparent seriality', 'Transaction state diagram'],
          quiz: [
            ['Which component ensures atomicity?', 'The recovery manager, using undo information in the log.'],
            ['What state follows the last statement but precedes commit?', 'Partially committed.'],
            ['Who is responsible for consistency?', 'Both: the DBMS enforces declared constraints, and the application must write correct transactions.'],
          ],
          prereqs: ['DBMS architecture and components'],
        },
        {
          title: 'Schedules and conflict serializability',
          description: 'A schedule interleaves transaction operations; it is conflict serializable if swapping non-conflicting operations turns it into a serial one, which is tested by checking the precedence graph for cycles.',
          concepts: ['Serial and concurrent schedules', 'Conflicting operation pairs', 'Precedence graph test', 'Equivalent serial order by topological sort'],
          quiz: [
            ['When do two operations conflict?', 'They are in different transactions, access the same item and at least one is a write.'],
            ['How do you test for conflict serializability?', 'Build the precedence graph; the schedule is conflict serializable iff it is acyclic.'],
            ['How many serial schedules do n transactions have?', 'n!'],
          ],
          prereqs: ['ACID properties and transaction states'],
        },
        {
          title: 'View serializability',
          description: 'View serializability compares initial reads, reads-from relationships and final writes instead of conflicts; it admits more schedules than conflict serializability, the extra ones always contain blind writes, and testing it is NP-complete.',
          concepts: ['Initial reads and final writes', 'Reads-from relationships', 'Blind writes', 'Why testing is NP-complete'],
          quiz: [
            ['What three conditions define view equivalence?', 'Same initial reads, same reads-from relationships and same final writes for each item.'],
            ['What must a view- but not conflict-serializable schedule contain?', 'Blind writes: writes without a prior read of that item.'],
            ['How hard is testing view serializability?', 'NP-complete.'],
          ],
          prereqs: ['Schedules and conflict serializability'],
        },
        {
          title: 'Recoverable, cascadeless and strict schedules',
          description: 'Serializability is not enough if a transaction commits after reading data that is later rolled back; recoverable, cascadeless and strict schedules progressively restrict reads and writes of uncommitted data to keep aborts safe and cheap.',
          concepts: ['Recoverable schedules', 'Cascading rollbacks', 'Cascadeless schedules', 'Strict schedules'],
          quiz: [
            ['What makes a schedule recoverable?', 'If Tj reads a value written by Ti, then Ti commits before Tj commits.'],
            ['What is a cascading rollback?', 'One abort forcing other transactions that read its uncommitted data to abort too.'],
            ['How are strict, cascadeless and recoverable schedules related?', 'Strict ⊂ cascadeless ⊂ recoverable.'],
          ],
          prereqs: ['Schedules and conflict serializability'],
        },
      ],
    },
    {
      title: 'Concurrency Control and Isolation',
      description: 'Anomalies, isolation levels, and the locking, timestamp and MVCC protocols real engines use.',
      topics: [
        {
          title: 'Concurrency anomalies',
          description: 'Dirty reads, non-repeatable reads, phantoms, lost updates and write skew are the concrete ways concurrent transactions go wrong; naming them precisely is how isolation levels are defined and how interview answers are judged.',
          concepts: ['Dirty reads and dirty writes', 'Non-repeatable reads', 'Phantom reads', 'Lost updates and write skew'],
          quiz: [
            ['How does a non-repeatable read differ from a phantom?', 'A non-repeatable read sees a changed value in the same row; a phantom is a row appearing or vanishing when a query re-runs.'],
            ['Give an example of write skew.', 'Two doctors each check that the other is on call, then both go off call, leaving nobody.'],
            ['What is a lost update?', 'Two transactions read, modify and write the same value, and one overwrites the other\'s change.'],
          ],
          prereqs: ['Recoverable, cascadeless and strict schedules'],
        },
        {
          title: 'SQL isolation levels in PostgreSQL and MySQL',
          description: 'The standard defines Read Uncommitted, Read Committed, Repeatable Read and Serializable by the anomalies each forbids; PostgreSQL defaults to Read Committed and uses snapshot isolation and SSI, while InnoDB defaults to Repeatable Read with next-key locks.',
          concepts: ['Four standard isolation levels', 'Snapshot isolation', 'Serializable Snapshot Isolation', 'Next-key locking in InnoDB'],
          quiz: [
            ['What is PostgreSQL\'s default isolation level?', 'Read Committed.'],
            ['What is MySQL InnoDB\'s default isolation level?', 'Repeatable Read.'],
            ['How does PostgreSQL implement Serializable?', 'Serializable Snapshot Isolation: snapshot isolation plus detection of dangerous read-write dependencies, aborting one transaction.'],
          ],
          prereqs: ['Concurrency anomalies'],
        },
        {
          title: 'Two-phase locking',
          description: 'Shared and exclusive locks with a growing phase followed by a shrinking phase guarantee conflict serializability; strict and rigorous 2PL hold locks until commit to avoid cascading aborts, but no 2PL variant prevents deadlock.',
          concepts: ['Shared and exclusive lock compatibility', 'Growing and shrinking phases', 'Strict and rigorous 2PL', 'Lock upgrades and the lock point'],
          quiz: [
            ['What does basic 2PL guarantee?', 'Conflict serializability.'],
            ['Does 2PL prevent deadlocks?', 'No.'],
            ['How do strict and rigorous 2PL differ?', 'Strict holds exclusive locks until commit or abort; rigorous holds all locks until then.'],
          ],
          prereqs: ['Schedules and conflict serializability'],
        },
        {
          title: 'Multiple-granularity locking',
          description: 'Locks can be taken on a database, table, page or row; intention locks (IS, IX, SIX) on ancestors let a coarse lock request detect fine-grained conflicts cheaply, and engines trade granularity for overhead through lock escalation.',
          concepts: ['Granularity hierarchy', 'IS, IX and SIX intention locks', 'Lock escalation', 'PostgreSQL table lock modes'],
          quiz: [
            ['Why do intention locks exist?', 'So a table-level lock request can detect row-level locks without checking every row.'],
            ['What table lock is needed before an exclusive row lock?', 'IX (intention exclusive) on the table.'],
            ['Which lock do most forms of ALTER TABLE take in PostgreSQL?', 'ACCESS EXCLUSIVE, which blocks even reads of the table.'],
          ],
          prereqs: ['Two-phase locking'],
        },
        {
          title: 'Timestamp ordering and Thomas\'s write rule',
          description: 'Timestamp ordering serialises transactions by start timestamp, rejecting reads and writes that arrive too late instead of making them wait; it cannot deadlock, and Thomas\'s write rule skips obsolete writes rather than aborting.',
          concepts: ['Read and write timestamps per item', 'Read and write rejection rules', 'Thomas\'s write rule', 'Starvation under restarts'],
          quiz: [
            ['When is a read of Q by T rejected?', 'When TS(T) < W-timestamp(Q): a younger transaction has already written Q.'],
            ['What does Thomas\'s write rule do with an obsolete write?', 'Ignores it instead of rolling the transaction back.'],
            ['Can basic timestamp ordering deadlock?', 'No, transactions never wait; they are rolled back instead.'],
          ],
          prereqs: ['Two-phase locking'],
        },
        {
          title: 'MVCC in PostgreSQL and InnoDB',
          description: 'Multiversion concurrency control keeps old row versions so readers see a consistent snapshot without blocking writers; PostgreSQL stores versions in the table and needs VACUUM, while InnoDB rebuilds them from undo logs.',
          concepts: ['Snapshots and row visibility', 'xmin, xmax and dead tuples', 'VACUUM and wraparound', 'Undo logs and purge in InnoDB'],
          quiz: [
            ['What is the main benefit of MVCC?', 'Readers do not block writers and writers do not block readers.'],
            ['Where does PostgreSQL keep old row versions?', 'In the table heap as dead tuples, removed later by VACUUM.'],
            ['Where does InnoDB keep them?', 'In undo logs, used to reconstruct older versions for consistent reads.'],
          ],
          prereqs: ['SQL isolation levels in PostgreSQL and MySQL'],
        },
        {
          title: 'Deadlock handling in databases',
          description: 'Lock-based engines either prevent deadlock with timestamp schemes such as wait-die and wound-wait or detect cycles in a wait-for graph and abort a victim; applications reduce deadlocks with consistent access order, short transactions and retries.',
          concepts: ['Wait-die scheme', 'Wound-wait scheme', 'Wait-for graph detection and victims', 'Application-side retry on deadlock'],
          quiz: [
            ['Under wait-die, what happens when an older transaction requests a lock a younger one holds?', 'The older transaction waits.'],
            ['Under wound-wait, what happens in the same case?', 'The older transaction wounds (aborts) the younger one.'],
            ['What is PostgreSQL\'s default deadlock_timeout?', '1 second.'],
          ],
          prereqs: ['Two-phase locking', 'Timestamp ordering and Thomas\'s write rule'],
        },
      ],
    },
    {
      title: 'Recovery and Durability',
      description: 'Logging, checkpoints and recovery algorithms that let committed data survive crashes.',
      topics: [
        {
          title: 'Failure types and log-based recovery',
          description: 'Transaction failures, system crashes and media failures need different recovery; log records of old and new values allow undo and redo, and the buffer policy (steal or no-steal, force or no-force) decides which of the two is needed.',
          concepts: ['Transaction, system and media failures', 'Volatile, non-volatile and stable storage', 'Deferred versus immediate update', 'Steal and force buffer policies'],
          quiz: [
            ['How do deferred and immediate modification differ?', 'Deferred writes to the database only after commit (redo only); immediate may write before commit (undo and redo).'],
            ['What does a steal, no-force policy require at recovery?', 'Both undo (uncommitted pages may be on disk) and redo (committed pages may not be).'],
            ['What protects against media failure?', 'Backups and archived logs kept on separate stable storage.'],
          ],
          prereqs: ['ACID properties and transaction states'],
        },
        {
          title: 'Write-ahead logging',
          description: 'The WAL rule says a change\'s log record must reach stable storage before the changed page, and commit means the log is flushed; sequential log writes and group commit make durability cheap, as in PostgreSQL\'s WAL and InnoDB\'s redo log.',
          concepts: ['The write-ahead logging rule', 'Commit as a log flush', 'Group commit', 'Torn pages and full-page writes'],
          quiz: [
            ['What is the WAL rule?', 'A change\'s log record must be on stable storage before the modified page is written, and all of a transaction\'s log before it commits.'],
            ['Why is WAL faster than flushing data pages at commit?', 'Log writes are small and sequential; data pages are written later in the background.'],
            ['What protects PostgreSQL from torn pages?', 'full_page_writes: the first change to a page after a checkpoint logs the whole page.'],
          ],
          prereqs: ['Failure types and log-based recovery'],
        },
        {
          title: 'Checkpoints and ARIES recovery',
          description: 'Checkpoints bound how much log must be replayed after a crash; ARIES uses log sequence numbers, a dirty page table and a transaction table to recover in analysis, redo and undo passes, logging compensation records as it undoes.',
          concepts: ['Fuzzy checkpoints', 'LSNs and pageLSN', 'Analysis, redo and undo passes', 'Compensation log records'],
          quiz: [
            ['What are the three phases of ARIES?', 'Analysis, redo and undo.'],
            ['What does "repeating history" mean in ARIES?', 'Redo replays all logged updates, including those of losers, before undo rolls the losers back.'],
            ['Why are compensation log records written during undo?', 'So undo work is not repeated if the system crashes again during recovery.'],
          ],
          prereqs: ['Write-ahead logging'],
        },
        {
          title: 'Backups, point-in-time recovery and replication',
          description: 'Logical dumps and physical base backups protect against media loss and mistakes, archived WAL or binlogs enable point-in-time recovery, and streaming replication keeps standbys current, synchronously or asynchronously.',
          concepts: ['Logical versus physical backups', 'Point-in-time recovery', 'Streaming and logical replication', 'Synchronous and asynchronous replicas'],
          quiz: [
            ['What does point-in-time recovery need?', 'A base backup plus the archived WAL (or binlog) up to the target time.'],
            ['What is the risk of asynchronous replication at failover?', 'Recent commits not yet shipped to the replica are lost.'],
            ['How does a logical backup differ from a physical one?', 'A logical backup exports schema and data (pg_dump); a physical one copies the data files.'],
          ],
          prereqs: ['Checkpoints and ARIES recovery'],
        },
      ],
    },
    {
      title: 'Storage and Indexing',
      description: 'How rows sit on disk, how the buffer pool caches them, and the index structures that find them.',
      topics: [
        {
          title: 'Pages, records and heap files',
          description: 'Databases read and write fixed-size pages (8 KB in PostgreSQL, 16 KB in InnoDB) laid out as slotted pages of records; PostgreSQL keeps tables as unordered heaps with TOAST for large values, while InnoDB clusters rows by primary key.',
          concepts: ['Slotted page layout', 'Fixed and variable-length records', 'Heap files versus clustered tables', 'TOAST for large values'],
          quiz: [
            ['What are the default page sizes in PostgreSQL and InnoDB?', '8 KB and 16 KB.'],
            ['Why use slotted pages?', 'Line pointers let records move within a page without changing their external record id.'],
            ['How does PostgreSQL store a very large text value?', 'Out of line in a TOAST table, compressed when possible.'],
          ],
          prereqs: ['DBMS architecture and components'],
        },
        {
          title: 'Buffer pool management',
          description: 'The buffer manager caches pages in memory frames, pins pages in use and writes dirty pages back under WAL rules; replacement policies such as clock and InnoDB\'s midpoint LRU decide what survives large scans.',
          concepts: ['Frames, pins and dirty bits', 'Replacement policies for pages', 'Scan-resistant midpoint insertion', 'Double buffering with the OS cache'],
          quiz: [
            ['Why can a pinned page not be evicted?', 'A query is actively using it.'],
            ['Why do DBMSs manage their own buffer pool?', 'To control when pages are written (honouring WAL), pick replacement policies and prefetch based on plans.'],
            ['How does InnoDB stop a full scan from flushing hot pages?', 'New pages enter the old sublist and are promoted only if accessed again later.'],
          ],
          prereqs: ['Pages, records and heap files'],
        },
        {
          title: 'Index types: primary, clustered, secondary, dense and sparse',
          description: 'Indexes differ by whether they follow the file\'s physical order (primary or clustering) or not (secondary), and by whether they hold an entry per record (dense) or per block (sparse); InnoDB secondary indexes point to the primary key.',
          concepts: ['Primary and clustering indexes', 'Secondary indexes', 'Dense versus sparse indexes', 'Clustered and non-clustered tables'],
          quiz: [
            ['How do dense and sparse indexes differ?', 'Dense has an entry for every search-key value; sparse has entries for only some, e.g. one per block, and needs a sorted file.'],
            ['How many clustered indexes can a table have?', 'One, since rows can be physically ordered only one way.'],
            ['What does an InnoDB secondary index leaf store?', 'The indexed columns plus the primary key, used to find the row in the clustered index.'],
          ],
          prereqs: ['Pages, records and heap files'],
        },
        {
          title: 'B-trees and B+ trees',
          description: 'B+ trees keep keys sorted in shallow, balanced trees of page-sized nodes with data only in linked leaves, so lookups take a few page reads and range scans are sequential; order, height and split numericals are GATE staples.',
          concepts: ['B-tree versus B+ tree structure', 'Node order from page size', 'Insertion with node splits', 'Tree height and fanout'],
          quiz: [
            ['Why do databases prefer B+ trees over B-trees?', 'Internal nodes hold only keys, so fanout is higher and the tree shallower, and linked leaves make range scans sequential.'],
            ['Block 4096 B, key 8 B, child pointer 8 B: what is the internal node order p?', '256, the largest p with 8p + 8(p − 1) ≤ 4096.'],
            ['How many levels does a B+ tree with fanout 500 need for a billion keys?', '4, since 500^3 < 10^9 ≤ 500^4.'],
          ],
          prereqs: ['Index types: primary, clustered, secondary, dense and sparse'],
        },
        {
          title: 'Hash indexes: static, extendible and linear hashing',
          description: 'Hash indexes answer equality lookups in one or two page reads but cannot serve ranges; extendible hashing grows through a directory with global and local depths, and linear hashing splits buckets in round-robin order without one.',
          concepts: ['Static hashing and overflow chains', 'Extendible hashing directory', 'Global and local depth', 'Linear hashing splits'],
          quiz: [
            ['Why are hash indexes useless for range queries?', 'Hashing scatters adjacent keys across buckets, losing order.'],
            ['In extendible hashing, when does the directory double?', 'When a full bucket whose local depth equals the global depth must split.'],
            ['How does linear hashing grow?', 'It splits one bucket at a time in a fixed round-robin order, with no directory.'],
          ],
          prereqs: ['Index types: primary, clustered, secondary, dense and sparse'],
        },
        {
          title: 'Composite, covering and partial indexes',
          description: 'Multi-column B+ tree indexes follow the leftmost-prefix rule, covering indexes allow index-only scans, and partial and expression indexes target exactly the rows and expressions queries use; every extra index slows writes. Tuning practice is in track-advanced-sql.',
          concepts: ['Leftmost-prefix rule', 'Covering indexes and index-only scans', 'Partial and expression indexes', 'Write cost of indexes'],
          quiz: [
            ['Can an index on (a, b) serve WHERE b = 5 alone?', 'Usually not; B-tree lookups need the leading column, though skip scans can help when a has few distinct values.'],
            ['What is an index-only scan?', 'Answering a query from the index alone because it contains every column the query needs.'],
            ['Why does WHERE lower(email) = ... not use an index on email?', 'The index stores email, not lower(email); an expression index on lower(email) is needed.'],
          ],
          prereqs: ['B-trees and B+ trees'],
        },
        {
          title: 'LSM trees and column stores',
          description: 'Log-structured merge trees buffer writes in memory and flush sorted immutable files that are compacted later, favouring write-heavy loads (RocksDB, Cassandra); column stores lay out each column separately for compression and fast analytics.',
          concepts: ['Memtables and SSTables', 'Compaction strategies', 'Bloom filters on reads', 'Row stores versus column stores'],
          quiz: [
            ['Why are LSM trees fast for writes?', 'Writes go to memory and a sequential log, and reach disk in large sorted sequential flushes.'],
            ['What do Bloom filters do in an LSM tree?', 'Let reads skip SSTables that definitely do not contain the key.'],
            ['Why do column stores suit analytics?', 'Queries read only the columns they need, and similar values in a column compress well.'],
          ],
          prereqs: ['B-trees and B+ trees'],
        },
      ],
    },
    {
      title: 'Query Processing and Optimisation',
      description: 'From SQL text to an executed plan: operators, join algorithms, sorting and cost-based optimisation.',
      topics: [
        {
          title: 'Query processing pipeline',
          description: 'A query is parsed, checked against the catalog, rewritten (views expanded), optimised into a plan and executed by operators that pull tuples from their children; pipelining avoids writing intermediate results to disk.',
          concepts: ['Parsing and semantic analysis', 'Query rewriting and view expansion', 'Iterator (Volcano) execution model', 'Pipelining versus materialisation'],
          quiz: [
            ['What is the Volcano (iterator) model?', 'Each operator exposes next(), pulling one tuple at a time from its children.'],
            ['How do pipelining and materialisation differ?', 'Pipelining passes tuples straight to the next operator; materialisation stores intermediate results first.'],
            ['Where are views expanded in PostgreSQL?', 'In the rewriter, before planning.'],
          ],
          prereqs: ['Relational algebra operators'],
        },
        {
          title: 'Join algorithms and their costs',
          description: 'Nested-loop, block nested-loop, index nested-loop, sort-merge and hash joins suit different input sizes, indexes and orderings; their block-transfer cost formulas are textbook exam questions, and seeing them in EXPLAIN is covered in track-advanced-sql.',
          concepts: ['Nested-loop and block nested-loop joins', 'Index nested-loop join', 'Sort-merge join', 'Hash join and Grace partitioning'],
          quiz: [
            ['What is the worst-case block transfer count for block nested-loop join with outer r?', 'b_r × b_s + b_r.'],
            ['Which input should a hash join build its table on?', 'The smaller one, so the hash table fits in memory.'],
            ['When is index nested-loop join a good choice?', 'When the outer input is small and the inner has an index on the join key.'],
          ],
          prereqs: ['Query processing pipeline', 'B-trees and B+ trees'],
        },
        {
          title: 'External sorting',
          description: 'Sorting data larger than memory uses external merge sort: create sorted runs that fit in the buffer, then merge them in passes; it underlies ORDER BY, sort-merge joins, GROUP BY and index builds, and its pass count is a classic numerical.',
          concepts: ['Creating sorted runs', 'Multi-way merge passes', 'Counting passes and I/O cost', 'Spilling sorts to disk'],
          quiz: [
            ['With M buffer pages, how many runs does run creation produce for a relation of b blocks?', '⌈b / M⌉.'],
            ['How many runs can one merge pass combine?', 'M − 1, keeping one buffer page for output.'],
            ['How does PostgreSQL decide whether a sort spills to disk?', 'If the data exceeds work_mem it switches to an external merge sort using temporary files.'],
          ],
          prereqs: ['Query processing pipeline', 'Buffer pool management'],
        },
        {
          title: 'Cost-based query optimisation',
          description: 'The optimiser rewrites plans with algebraic equivalence rules, estimates result sizes from statistics such as histograms and most-common values, and searches join orders by dynamic programming, so bad estimates produce bad plans.',
          concepts: ['Equivalence rules and selection pushdown', 'Statistics, histograms and selectivity', 'Join order by dynamic programming', 'Genetic optimiser for many joins'],
          quiz: [
            ['Why push selections below joins?', 'They shrink the inputs early, cutting join cost.'],
            ['What does ANALYZE do in PostgreSQL?', 'Samples tables and updates planner statistics such as distinct counts, most-common values and histograms.'],
            ['What does PostgreSQL do for queries with very many joined tables?', 'Switches to the genetic query optimiser (GEQO) at geqo_threshold, 12 FROM items by default.'],
          ],
          prereqs: ['Join algorithms and their costs'],
        },
      ],
    },
    {
      title: 'Distributed and NoSQL Databases',
      description: 'What changes when data spans machines, and the non-relational stores built for that.',
      topics: [
        {
          title: 'Sharding and data distribution',
          description: 'Sharding spreads rows across servers by range, hash or directory on a shard key; the key choice decides hot spots, whether queries hit one shard or all, and how painful resharding and cross-shard transactions become.',
          concepts: ['Range, hash and directory sharding', 'Choosing a shard key', 'Hot spots and skew', 'Cross-shard queries and transactions'],
          quiz: [
            ['How does partitioning differ from sharding?', 'Partitioning splits a table within one database; sharding places partitions on separate servers.'],
            ['What goes wrong with range sharding on an auto-increment key?', 'All new writes land on the last shard, creating a hot spot.'],
            ['Why does hash sharding hurt range queries?', 'Adjacent keys are scattered, so a range query must ask every shard.'],
          ],
          prereqs: ['Backups, point-in-time recovery and replication', 'Hash indexes: static, extendible and linear hashing'],
        },
        {
          title: 'Replication, consistency and the CAP theorem',
          description: 'Leader-follower, multi-leader and leaderless replication trade write availability against conflicts and staleness; CAP says a partitioned system must give up consistency or availability, and PACELC adds the latency trade-off when there is no partition.',
          concepts: ['Leader-follower and multi-leader replication', 'Quorum reads and writes', 'CAP theorem stated precisely', 'PACELC and consistency models'],
          quiz: [
            ['What does the CAP theorem actually say?', 'During a network partition a distributed store must give up either consistency (linearizability) or availability.'],
            ['What quorum condition makes reads see the latest write?', 'R + W > N.'],
            ['What does PACELC add to CAP?', 'Else, without a partition, the trade-off is between latency and consistency.'],
          ],
          prereqs: ['Sharding and data distribution'],
        },
        {
          title: 'NoSQL data stores and BASE',
          description: 'Key-value, document, wide-column and graph stores relax joins, schemas or transactions to scale out or fit a data shape, favouring BASE semantics; their schemas are designed around access patterns rather than normalisation.',
          concepts: ['Key-value and document stores', 'Wide-column stores', 'BASE versus ACID', 'Designing for access patterns'],
          quiz: [
            ['What does BASE stand for?', 'Basically available, soft state, eventually consistent.'],
            ['Give an example of a wide-column store.', 'Apache Cassandra.'],
            ['How are NoSQL schemas usually designed?', 'Around the application\'s queries, often denormalising data to serve each access pattern in one read.'],
          ],
          prereqs: ['Replication, consistency and the CAP theorem'],
        },
      ],
    },
    {
      title: 'DBMS Interview Questions',
      description: 'The questions asked in almost every campus and product-company round, with the numericals to practise by hand.',
      style: 'reading',
      topics: [
        {
          title: 'ACID and how databases guarantee each property',
          description: 'Explain each ACID property with a bank-transfer example and name the mechanism behind it: undo logging for atomicity, constraints for consistency, locking or MVCC for isolation, and WAL with fsync for durability.',
          concepts: ['Mapping ACID to DBMS mechanisms', 'Bank transfer walk-through', 'Durability and fsync guarantees', 'ACID compared with BASE'],
          quiz: [
            ['Which mechanisms give atomicity and durability?', 'Undo information in the log and write-ahead logging flushed at commit.'],
            ['Which mechanism gives isolation?', 'Concurrency control: locking or MVCC at the chosen isolation level.'],
            ['A transfer debits one account and crashes before the credit. What does atomicity guarantee?', 'Recovery rolls back the debit, so neither change persists.'],
          ],
          prereqs: ['Write-ahead logging', 'MVCC in PostgreSQL and InnoDB'],
        },
        {
          title: 'Normalisation from 1NF to BCNF with examples',
          description: 'Normalise a realistic order or student table step by step, naming each partial and transitive dependency removed, show a 3NF table that is not in BCNF, and explain when a schema should stop at 3NF or be denormalised.',
          concepts: ['Normalising a table step by step', 'Spotting partial and transitive dependencies', '3NF versus BCNF example', 'When to stop normalising'],
          quiz: [
            ['What is a transitive dependency?', 'A non-prime attribute depending on another non-prime attribute, e.g. EmpId → DeptId → DeptName.'],
            ['Why is every BCNF relation also in 3NF?', 'BCNF requires every determinant to be a super key, which already satisfies the 3NF condition.'],
            ['What normal form do OLTP schemas usually target?', '3NF or BCNF.'],
          ],
          prereqs: ['Multivalued dependencies, 4NF, 5NF and denormalisation'],
        },
        {
          title: 'Isolation levels and read anomalies',
          description: 'Map each isolation level to the anomalies it allows, demonstrate them with two sessions, explain why snapshot isolation still permits write skew, and choose a level and locking strategy for a scenario such as booking seats.',
          concepts: ['Anomaly-to-level mapping', 'Two-session anomaly demos', 'Write skew under snapshot isolation', 'Choosing a level for a workload'],
          quiz: [
            ['Which level prevents dirty reads but allows non-repeatable reads?', 'Read Committed.'],
            ['Does snapshot isolation prevent write skew?', 'No; Serializable (such as PostgreSQL SSI) is needed.'],
            ['How do you prevent a lost update at Read Committed?', 'Use SELECT ... FOR UPDATE, an atomic UPDATE such as balance = balance − x, or an optimistic version check.'],
          ],
          prereqs: ['SQL isolation levels in PostgreSQL and MySQL'],
        },
        {
          title: 'Indexing: B+ trees, clustered indexes and when indexes hurt',
          description: 'Explain how a B+ tree lookup and range scan work, contrast clustered and non-clustered indexes, and say when an index will be ignored or will slow the system down through extra write and storage cost.',
          concepts: ['Explaining a B+ tree lookup', 'Clustered versus non-clustered answers', 'When the optimiser skips an index', 'Over-indexing costs'],
          quiz: [
            ['Why not index every column?', 'Each index slows inserts, updates and deletes and consumes storage and memory.'],
            ['Why might the optimiser ignore an index on a filter matching 60% of rows?', 'Low selectivity: a sequential scan is cheaper than that many random index lookups.'],
            ['What is the cost of a B+ tree lookup?', 'O(log n) with a large base, typically 3–4 page reads even for millions of rows.'],
          ],
          prereqs: ['Composite, covering and partial indexes'],
        },
        {
          title: 'Keys and constraints questions',
          description: 'Distinguish super, candidate, primary, alternate, composite and foreign keys, compare natural and surrogate keys, explain primary key versus unique constraint, and count super keys for a given relation.',
          concepts: ['Key definitions side by side', 'Natural versus surrogate key choice', 'Primary key versus unique constraint', 'Counting super keys'],
          quiz: [
            ['How does a primary key differ from a unique constraint?', 'A table has one primary key and it cannot be NULL; it can have many unique constraints, which allow NULLs in most databases.'],
            ['R(A, B, C) has candidate keys A and B. How many super keys are there?', '6: every subset containing A or B.'],
            ['Can a foreign key reference a column that is not the primary key?', 'Yes, any column set with a UNIQUE or PRIMARY KEY constraint.'],
          ],
          prereqs: ['Integrity constraints'],
        },
        {
          title: 'SQL vs NoSQL and CAP questions',
          description: 'Choose between a relational database and a NoSQL store for scenarios such as payments, product catalogues and activity feeds, explain CAP with a concrete partition, and describe how reads and writes scale in each.',
          concepts: ['Choosing SQL or NoSQL for a scenario', 'Explaining CAP with a partition', 'Scaling reads with replicas', 'Consistency guarantees in practice'],
          quiz: [
            ['When is a relational database the better choice?', 'When data is relational and needs multi-row transactions and ad hoc queries, e.g. payments and orders.'],
            ['How do you scale reads on PostgreSQL?', 'Read replicas plus caching; writes still go to the primary.'],
            ['Is CA a real option for a distributed database?', 'Not in practice: partitions happen, so the real choice during one is consistency or availability.'],
          ],
          prereqs: ['NoSQL data stores and BASE'],
        },
        {
          title: 'Serializability and recoverability numericals',
          description: 'Practise drawing precedence graphs, deciding conflict and view serializability, listing equivalent serial orders, and classifying schedules as recoverable, cascadeless or strict from their read, write and commit order.',
          concepts: ['Drawing precedence graphs by hand', 'Listing equivalent serial orders', 'Classifying schedules by recoverability', 'Checking schedules against 2PL'],
          quiz: [
            ['Is r1(A) w2(A) w1(A) conflict serializable?', 'No: r1(A) before w2(A) gives T1 → T2 and w2(A) before w1(A) gives T2 → T1, a cycle.'],
            ['A precedence graph has only the edges T1 → T2 and T3 → T2. Give the serial orders.', 'T1, T3, T2 or T3, T1, T2.'],
            ['Is w1(A) r2(A) c2 c1 recoverable?', 'No: T2 read T1\'s uncommitted write and committed before T1.'],
          ],
          prereqs: ['View serializability', 'Recoverable, cascadeless and strict schedules'],
        },
      ],
    },
  ],
})
