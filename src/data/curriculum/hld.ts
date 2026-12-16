import { CurriculumTrack } from '../../types';

export const trackhldCurriculum: CurriculumTrack = {
  id: 'track-hld',
  title: `High-Level System Design (HLD)`,
  description: `Master scalable system architectures.`,
  prerequisites: [],
  levels: [
    {
      id: 'lvl-n8bh0t90h',
      name: 'All Levels',
      categories: [
        {
          id: 'cat-1h2zsbqej',
          title: `Fundamentals`,
          modules: [
            {
              id: 'mod-ra4wcy3xk',
              title: 'Concepts & Implementation',
              topics: [
                  {
                    id: 'top-zdo0scej2',
                    title: `What is System Design?`,
                    subtopics: [
                      {
                      id: 'sub-o7or8o82c',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-7mwcpc27u', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-cpilwyoen', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-ht19u0zay',
      title: `How do you approach a system design interview question?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `Treat it as a conversation about building a real product. First agree on what the system must do and how big it is, then sketch the main pieces, and finally discuss where it could break and how you would fix it.`,
      detailedExplanation: `System design rounds are open-ended, usually 45–60 minutes, and are scored on reasoning rather than on a fixed answer. A structure that works: (1) Requirements, about five minutes: the core features in and out of scope, and non-functional goals such as expected users, read/write ratio, latency targets, availability and consistency needs. (2) Estimation: rough QPS, storage and bandwidth, which tells you whether one database is enough or you need caching, replication or sharding. (3) API and data model: the main endpoints or events, and the entities, keys and access patterns that drive the choice of storage. (4) High-level design: draw clients, load balancers, services, databases, caches and queues, and walk one request through it. (5) Deep dive: pick the hardest parts, such as feed generation, a hot key or exactly-once payments, and compare alternatives and their trade-offs. (6) Wrap-up: bottlenecks, failure modes, monitoring and what would change at ten times the scale. Interviewers look for clarifying questions, sensible numbers, justified trade-offs (consistency versus availability, push versus pull, SQL versus NoSQL), awareness of failure, and clear communication. Let the interviewer steer the deep dive, and keep the diagram updated as you talk.`,
      interviewAnswer: `I start by clarifying functional requirements and scale, then make a quick estimate of traffic and storage so the design is sized correctly. Next I define the core APIs and data model, draw a high-level architecture and walk one request through it. I then go deep on the hardest component, compare alternatives with their trade-offs, and finish with bottlenecks, failure handling and how the design would change at ten times the load.`
  }
                      ]
                      }
                    ]
                  },
                  {
                    id: 'top-b60fbdsir',
                    title: `Why use System Design?`,
                    subtopics: [
                      {
                      id: 'sub-1jyvnnxuh',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-gwu2eco5p', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-06nvtus0s', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-bd9bghfpf',
      title: `Which latency numbers should you know, and how do they shape a design?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `Different kinds of storage and networks differ in speed by factors of thousands. Reading memory takes nanoseconds, reading an SSD takes microseconds, and a round trip across the world takes around a tenth of a second, so designs keep hot data in memory and avoid unnecessary network hops.`,
      detailedExplanation: `The commonly quoted figures, popularised by Jeff Dean and Peter Norvig, are approximate and vary by hardware; what matters is their order of magnitude. A CPU L1 cache hit takes about 1 ns and a main-memory reference about 100 ns. A random 4 KB read from an SSD takes from tens of microseconds to about 150 µs, while a spinning-disk seek costs about 10 ms. Reading 1 MB sequentially is fastest from memory, slower from SSD and slowest from a spinning disk. A network round trip inside one data centre is around 0.5 ms; between continents it is commonly 100 ms or more, because light in optical fibre covers only about 200 km per millisecond. These numbers drive design. An in-memory cache in the same data centre typically answers within about a millisecond including the network hop, while a database query that has to read from disk can take several milliseconds or more. A page that makes 30 sequential service calls spends much of its latency budget on round trips, so calls should be batched or made in parallel. Users far from the servers pay the long round trip on every request, and TCP and TLS handshakes multiply it, which is why connection reuse, CDNs and regional deployments matter.`,
      interviewAnswer: `I keep a few orders of magnitude in mind: about 100 ns for a memory read, tens to hundreds of microseconds for an SSD read, about half a millisecond for a round trip inside a data centre, and 100 ms or more across continents. That tells me to serve hot data from memory, to batch or parallelise service calls instead of chaining them, and to put content close to users with a CDN or regional deployments when they are far away.`
  }
                      ]
                      }
                    ]
                  },
                  {
                    id: 'top-5lnfng6v6',
                    title: `History and Ecosystem`,
                    subtopics: [
                      {
                      id: 'sub-hbr9dfnpc',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-78omc3si2', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-pmx8gm3no', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-ogbl81lug',
      title: `When would you choose microservices over a monolith?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `A monolith is one application deployed as a single unit; microservices split it into many small services that talk over the network. Microservices help large teams work and deploy independently, but they add a lot of complexity, so small teams usually start with a monolith.`,
      detailedExplanation: `A monolith runs all features in one deployable unit, usually with one database. It is simple to develop, test, debug and deploy, and in-process calls and local transactions are fast and consistent; a modular monolith keeps clear internal module boundaries so it can be split later. Its problems appear with size: every change redeploys everything, a memory leak or CPU spike in one feature affects all of them, the whole application scales as one unit, and many teams editing one codebase slow each other down. Microservices split the system along business capabilities (orders, payments, catalogue), each owning its data and deployed independently, which lets teams release on their own schedule, scale busy services separately and contain some failures. The costs are real: calls become network calls that need timeouts, retries and idempotency; there are no cross-service transactions, so consistency needs sagas or events; you need service discovery, an API gateway, distributed tracing and a pipeline per service; and reporting across services gets harder. If services share a database or must be deployed together, you have a distributed monolith with the costs of both styles. Choose microservices when team count, release frequency or very different scaling needs justify the operational cost, and draw boundaries around business domains rather than technical layers.`,
      interviewAnswer: `For a new product or a small team I would start with a modular monolith, because it is simpler to build, test and deploy and gives local transactions. I would move to microservices when many teams need to deploy independently or parts of the system have very different scaling or reliability needs. I would split along business domains with each service owning its data, and accept the costs: network failures, eventual consistency through sagas or events, and the need for tracing and per-service pipelines.`
  }
                      ]
                      }
                    ]
                  },
                {
                  id: 'top-fa0zf6mo7',
                  title: `Requirements and capacity estimation`,
                  subtopics: [
                    {
                    id: 'sub-febvyebrc',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-axc220kt1', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ic56a06ui', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-grz1e0be5',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ozzm6z7ha', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-x9fa54bz0', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-5hs87a1wt',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-f80ml0jqm', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-8ygjol5hw',
                  title: `Networking`,
                  subtopics: [
                    {
                    id: 'sub-2n0835dpj',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-wwl225kzk', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-43un3iyge', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-hn3i8wsfq',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-o76nsmzr7', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-6hwtij60x', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-e5b4nguz3',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-yslgax190', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-r0pmgws4l',
                  title: `DNS`,
                  subtopics: [
                    {
                    id: 'sub-4u31g41vx',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-2u8wnyqko', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ua4eu77im', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-xhxcrt38s',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ifysvudu0', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-39z6cgk2d', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-h6jpj8sih',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-mfqvan34g', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-uf4ovyxbm',
                  title: `HTTP`,
                  subtopics: [
                    {
                    id: 'sub-x4iyw2zja',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-8fpmk1uqg', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-gto79c9j1', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-8ujkbafy7',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-gt39xecm6', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-u4dkzmiat', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-53aff9jcw',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-h5r2owu2x', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-nmullo94k',
                  title: `Reverse proxies`,
                  subtopics: [
                    {
                    id: 'sub-77zkcf6tr',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-9edaqizao', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-nhtnj5qq3', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-s33uzohhj',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ymvjvjf39', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-679prf5x7', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-q1wiu5cs9',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-dv00e9uzi', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-rc4c0acvv',
                  title: `Load balancing`,
                  subtopics: [
                    {
                    id: 'sub-bwzqlegzb',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-mpb8rfhmq', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-3fzh0o494', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-cc1lgii1b',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-4ew4x5kn8', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-nsryr1xo1', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-v0u572d1l',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-exby22xlk', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-hzfjyvs0x',
                  title: `CDNs`,
                  subtopics: [
                    {
                    id: 'sub-c2gxobxlv',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ae1v4w1rt', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-iu8yc2vgf', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-5gea28dfo',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-3el14po9n', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-75c7ki1hu', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-0gj4e9ztd',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-icmeshgu3', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-8syxxh38d',
          title: `Data and Storage`,
          modules: [
            {
              id: 'mod-myxc3zvjw',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-5epciajma',
                  title: `Caching`,
                  subtopics: [
                    {
                    id: 'sub-pldwwyo2s',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-t5jaa63ym', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-jy1iz2c2v', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-6zlo2ahzw',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-fm7gcxj0w', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-3nlnf5ukz', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-amvwq20em',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-wtt286tlv', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-luxxerldw',
                  title: `Cache invalidation`,
                  subtopics: [
                    {
                    id: 'sub-4wmiyqaen',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-onlnrlpp3', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-qt8ajlqy6', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-tsubk02n1',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-0gzhwxu1s', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ly8nryyaf', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-waqvikbh1',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-xmkt1xs0u', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-xh1les8uj',
                  title: `SQL/NoSQL selection`,
                  subtopics: [
                    {
                    id: 'sub-6rc1xxtj0',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-1kctwi8rf', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ierbbgq3i', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-2q00rr818',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-1wmv8xkbl', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-uluqrm4xe', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-po5n55m3s',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-j6olddxjj', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-w5psthzil',
                  title: `Data modeling`,
                  subtopics: [
                    {
                    id: 'sub-qdj3xgnf7',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-6eptxui6l', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-go9fsn8tl', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ku9386i0w',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-axkh86xos', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-thu4iudjl', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-noh34kzc6',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-k0x46ko6m', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-lw06fh72a',
                  title: `Replication`,
                  subtopics: [
                    {
                    id: 'sub-y00gw8war',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-nb1nsn8t9', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ehkdfelt1', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-i30kgq9yg',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-9vu8ed33k', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8e9pmu1ke', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-1q4zx2xr4',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-fuh0qcp96', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-oe6o0q2l6',
                  title: `Partitioning`,
                  subtopics: [
                    {
                    id: 'sub-2203jug30',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-fbwixdbhv', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-i733j9nq8', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-yb6kixqzu',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-5bh2r269y', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ptitsb9ax', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-3h9jm1ccx',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-gtujcrtjy', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-9nab8koi4',
                  title: `Sharding`,
                  subtopics: [
                    {
                    id: 'sub-36y1s1y3r',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-gjdkfuwaz', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hrdu89850', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-vgzbh5b4u',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-1ag30vk5e', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xojx2go5c', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-s1wc81mso',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-hh5tj2hck', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-obfwkqx99',
          title: `Architecture Concepts`,
          modules: [
            {
              id: 'mod-sy0z9cd3q',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-s0i5gmfqf',
                  title: `Consistency`,
                  subtopics: [
                    {
                    id: 'sub-wiz7jpo29',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-lpeze3vin', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-j31qh1vum', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-nl8vih556',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-8z85ozs3z', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-r9wd51d75', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ybb2ox38u',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-or15y9rj6', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-4z0x6w9ew',
                  title: `Availability`,
                  subtopics: [
                    {
                    id: 'sub-ttncb5gx0',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-eiso2s2fp', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-rfm1pinuk', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-kkbcdr93h',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-e2bzd1z5q', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2l0r5e593', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ziihcipga',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-cmhma6wrv', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-qk7ie07oi',
                  title: `CAP tradeoffs`,
                  subtopics: [
                    {
                    id: 'sub-pploje77w',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-lf5nmshez', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7pgtlmm1f', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-9rwak7t9c',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-asz7121qd', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hujt4l854', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ujlybbm5f',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-8pwj5u3em', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-v2tmehgvp',
                  title: `Queues`,
                  subtopics: [
                    {
                    id: 'sub-xq54fjczc',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-rdx0989mj', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-m2dfanrzm', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-c3vsjru3o',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-j2z7foh2v', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-chidyx41w', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-hsv63jcx3',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-apvlqcdne', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-y599soams',
                  title: `Pub/sub`,
                  subtopics: [
                    {
                    id: 'sub-9wm1mznr9',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-udxtam03d', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-et379a46i', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ucdva23d4',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-cc36pvss6', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-fg68ykn40', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-qzgqx7oj9',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-jg72d66pb', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-umq7vqysu',
                  title: `Event-driven systems`,
                  subtopics: [
                    {
                    id: 'sub-4m9737qz9',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-x8kyq6ca2', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-khav7hczx', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-3zbbrhckb',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-9hzr9g6sg', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-6xhayjasq', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-odftcp10o',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-iajk8gksk', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-hdumflod4',
                  title: `Object storage`,
                  subtopics: [
                    {
                    id: 'sub-zzxi869gz',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-zi7wkw894', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-brlp96cuw', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-d9blpcsdz',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-p31fy5ulj', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-o754tnzra', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-075fodipc',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-gnwqoctyh', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-4ee85thx2',
                  title: `Search`,
                  subtopics: [
                    {
                    id: 'sub-ytbzfepry',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-hrqwbqdua', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7241e19dd', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-gjljujsdz',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-318ec066c', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hoz9bb9ov', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-3yl9bi5y6',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-56xowivph', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-hss67xm30',
          title: `Reliability`,
          modules: [
            {
              id: 'mod-7kpakrzf1',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-m9d7a57rm',
                  title: `Authentication`,
                  subtopics: [
                    {
                    id: 'sub-chqouf5d0',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-lujhbjou3', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-swzu2agvt', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-v7h4q3wu1',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-h5oy6kid1', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hnlsgazg6', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-x2msyu0r2',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-yfbi0wuwf', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-0nz9t5rqc',
                  title: `Authorization`,
                  subtopics: [
                    {
                    id: 'sub-nwb4ho45h',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-vsswk2vq7', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-qo9z21m41', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-77vrk8zhi',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-svw33aga1', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-07jbeyyg4', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-kug40p3c2',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-crsg1tgbu', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-9khvo0ndq',
                  title: `Rate limiting`,
                  subtopics: [
                    {
                    id: 'sub-1dzyybx64',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-qhl6fb9sm', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-9028vsnf0', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-46mb537sn',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-esjd9mfby', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-77w5qz9ki', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-bk1xd3ds6',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-m9mtrqpyu', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-xs0zhdr50',
                  title: `Observability`,
                  subtopics: [
                    {
                    id: 'sub-jt00oi6n4',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-y6z5h5q2e', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-mt8h5qpij', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-0sdsr63f5',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-0kqtunzj8', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-f6z00dhz4', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-wav2wfqb6',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-y2lcn51m0', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-y012xa5t0',
                  title: `Reliability`,
                  subtopics: [
                    {
                    id: 'sub-5u24hdrks',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-reju3a4go', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-pbjuwyowa', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-4j9zqgohn',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-qfhunyxq2', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-c48itj1ws', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-i3naezhc9',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-tfz7ltqum', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-r9uit47nr',
                  title: `Failure recovery`,
                  subtopics: [
                    {
                    id: 'sub-vuc8sfzvc',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-emcmh0f6s', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-uz8hubjix', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-zl9hbb8m7',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-awb0xgw8d', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-r7u8qyrui', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ud0tz2fr8',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-139vf70hw', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-z8wz4gdgu',
                  title: `Multi-region systems`,
                  subtopics: [
                    {
                    id: 'sub-basz5lwen',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-pp5ukekar', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-zyvckhicm', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-gkapvf38z',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-823nsfqrc', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-lo0occuvs', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-qwvgnhtxw',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-tz8ic6cl5', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-yd4c13xnx',
                  title: `Scalability`,
                  subtopics: [
                    {
                    id: 'sub-xuxmbov1y',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-s85rwhzdz', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-67f6sqaiu', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-zt5ktc3r6',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-eo7wgjczm', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-3sdwgvppf', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-aknto36uj',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-rmwym2g87', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-922yjz22k',
                  title: `Performance`,
                  subtopics: [
                    {
                    id: 'sub-b4dzk4o5q',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-vrqwbgsnd', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-oaw623rkg', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-d9kba8l6t',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ybbnwvlws', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-so53dxefq', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-xgkk4bcnb',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-516y9cjge', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-j1yzwos1l',
                  title: `Cost optimization`,
                  subtopics: [
                    {
                    id: 'sub-lwkev4vt4',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-abm5wyyor', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hm4so1o7k', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-2mif6i0zo',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-389atz9r0', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-v123064nb', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-n4yruu3sx',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-4mmomxz6o', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-mxmt4hrdy',
          title: `Case Studies Part 1`,
          modules: [
            {
              id: 'mod-clu6bkf7w',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-4yzsabhr9',
                  title: `URL shortener design`,
                  subtopics: [
                    {
                    id: 'sub-ikl8ylkm9',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-4sz1m2y6d', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-vk7jvv139', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-qmafgi9mi',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-tm32n0t6r', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ji9dhr786', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-mmdhzmhtl',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-q27jblny8', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-zdhsmzd8a',
                  title: `Chat application design`,
                  subtopics: [
                    {
                    id: 'sub-tr55z7zf9',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-x60djg0f1', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-w1zv00ryg', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-6c1157wc2',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-b207od8di', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-98064kzdc', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-fzreazl5s',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-5l3zzkr3j', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-43inzkhap',
                  title: `News feed design`,
                  subtopics: [
                    {
                    id: 'sub-kgo79x22c',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-c8odlizbo', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8iji2qkvu', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-oo2qvoq28',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-6460d9l82', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7mu8oic9q', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-up9jcpdlw',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-03zd7f9fj', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-bd56nddrk',
                  title: `Notification system design`,
                  subtopics: [
                    {
                    id: 'sub-5l08v2gd5',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ls5j57y79', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-oltqga85b', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-2bbs8akz4',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-xqqkvq0bt', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7ekhlz1xc', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-1l9dntvk5',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-olf6k4zkc', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-0x5sy8wgr',
          title: `Case Studies Part 2`,
          modules: [
            {
              id: 'mod-drwvl354y',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-91vj91mek',
                  title: `E-commerce design`,
                  subtopics: [
                    {
                    id: 'sub-k2r1k1spx',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-rco0j6nyq', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-zdkejvuhc', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-sha89zcw0',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-q520obasn', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-odfyyhfau', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-yjpu5irdu',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-8rloszo3u', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-wud1nt1ar',
                  title: `Food delivery design`,
                  subtopics: [
                    {
                    id: 'sub-mhezx9609',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-egrzdo7t8', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-97eus1w8y', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-zbzoh7mrm',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-xoscfkpxj', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-tjdbb9z6k', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-iv64wqk66',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-pxv2u7ir6', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-y2obaupoh',
                  title: `Video streaming design`,
                  subtopics: [
                    {
                    id: 'sub-txk47a6w4',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-kggjmze2s', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-s6y2vxt08', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-sjrr8i29n',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-65ftwzxjb', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-zg3rc98un', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-khprztu23',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-zx03qeuii', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-4alhl69k8',
                  title: `Payment system design`,
                  subtopics: [
                    {
                    id: 'sub-2tzqqapv9',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-dtjudytya', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-jttwtmzr5', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-edm0bbq7f',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-q21uu9zq8', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ia71z5vhz', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-fhvlbym8j',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-hireiivv4', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
