import { CurriculumTrack } from '../../types';

export const tracklldCurriculum: CurriculumTrack = {
  id: 'track-lld',
  title: `Low-Level System Design (LLD)`,
  description: `Master object-oriented design and design patterns.`,
  prerequisites: [],
  levels: [
    {
      id: 'lvl-on5lqs3la',
      name: 'All Levels',
      categories: [
        {
          id: 'cat-wogj89h9y',
          title: `OOD Fundamentals`,
          modules: [
            {
              id: 'mod-80wqjyloq',
              title: 'Concepts & Implementation',
              topics: [
                  {
                    id: 'top-i9fapfcy3',
                    title: `What is Low-Level Design?`,
                    subtopics: [
                      {
                      id: 'sub-yq0a4urnm',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-y2h5voota', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-3ou06up8x', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-afg6bxyd9',
      title: `What is the difference between low-level design and high-level design?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `High-level design decides the big pieces of a system: which services, databases, caches and queues exist and how they communicate. Low-level design zooms into one piece and decides its classes, methods and how objects work together in code.`,
      detailedExplanation: `High-level design (HLD) works with components spread across machines: services, databases, caches, queues, load balancers and CDNs, with concerns such as scalability, availability, consistency, latency and capacity. Its output is an architecture diagram, APIs and data flows. Low-level design (LLD), often called object-oriented design in interviews, works inside one service or application: the classes and interfaces, their attributes and methods, relationships such as composition and inheritance, how objects collaborate in each use case, error handling, and sometimes thread safety. Its output is a class diagram, method signatures and often runnable code. Typical LLD questions include a parking lot, elevator, Splitwise, library management, vending machine, rate limiter or in-memory cache, and they are judged on clear responsibilities, extensibility (can a new vehicle type or payment mode be added without rewriting existing classes?), sensible use of SOLID principles and design patterns, and correct handling of edge cases. The two connect: an HLD might contain a notification service, and the LLD of that service defines its channels, templates and retry logic.`,
      interviewAnswer: `HLD decides the system's components and how they interact across machines, such as services, databases, caches and queues, with a focus on scale, availability and consistency. LLD designs the inside of one component: the classes, interfaces, relationships and method-level behaviour, with a focus on clear responsibilities, extensibility and correctness. For example, HLD places a notification service in the architecture, and LLD defines its Channel interface, its implementations and its retry logic.`
  }
                      ]
                      }
                    ]
                  },
                  {
                    id: 'top-ehc4p1y5s',
                    title: `Why use Low-Level Design?`,
                    subtopics: [
                      {
                      id: 'sub-ns0259s3u',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-55rqqa6mx', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-nr95s1fx6', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-yewz94c3a',
      title: `How do you approach a machine-coding round?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `You get a problem such as building a simple Splitwise or parking lot, and you must write working, well-organised code in about two hours. Get the main features running first, keep classes small and separate, and leave time to demo and explain.`,
      detailedExplanation: `A machine-coding round gives you a written problem statement with several features, often a cut-down version of a real product (expense sharing, a parking lot, snake and ladder, a rate limiter, a cab-booking service), and typically 90 minutes to 2 hours to implement it in your own IDE. Storage is usually in memory, and input comes from method calls, a simple console driver or test cases. Spend the first 10–15 minutes reading carefully, listing entities and operations, and noting assumptions. Then set up a small layered structure: models for entities, repository interfaces with in-memory implementations, services holding the business rules, and a thin driver or controller. Build the must-have features end to end before adding optional ones, and keep the code in a runnable state as you go. Evaluators look at whether it runs and handles the given cases, separation of concerns, naming and readability, extensibility (often tested by an extra requirement at the end), sensible handling of invalid input and errors, and sometimes concurrency or unit tests. Code that runs with three features beats elegant code with none, but code that puts everything in one class rarely passes.`,
      interviewAnswer: `I spend the first few minutes clarifying requirements and listing the entities and operations, then set up models, repository interfaces with in-memory implementations, services for the business rules, and a thin driver. I get the core use cases working end to end first, then add optional features, keeping each class focused so a new requirement means adding code rather than rewriting it. I leave time at the end to run through the scenarios, handle invalid input and explain my design choices.`
  }
                      ]
                      }
                    ]
                  },
                  {
                    id: 'top-x228ovlke',
                    title: `History and Ecosystem`,
                    subtopics: [
                      {
                      id: 'sub-awa8oes48',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-na7imx8ll', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-hrui00lym', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-5e89wqpgj',
      title: `What steps do you follow to solve a low-level design problem?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `First pin down exactly what the system must do. Then pick out the main objects, decide what each one is responsible for and how they connect, and check the design by walking through a real scenario step by step.`,
      detailedExplanation: `A reliable sequence: (1) Clarify requirements and scope: the actors, the core use cases, and what is explicitly out of scope; write them down. (2) Identify entities from the nouns in the requirements and give each one clear responsibilities and data, avoiding god classes that do everything. (3) Define relationships: composition versus association, inheritance only for genuine is-a relationships, and interfaces where behaviour varies or will be extended (payment methods, pricing rules, notification channels). (4) Sketch a class diagram with key attributes and method signatures, using enums for fixed sets of values such as statuses and types. (5) Walk through each main use case as a sequence of method calls; this reveals missing methods, wrong data ownership and awkward dependencies. (6) Apply design patterns only where a requirement calls for them, such as Strategy for interchangeable algorithms, State for lifecycle-dependent behaviour, Observer for notifications or Factory for creation logic. (7) Handle edge cases and concurrency: invalid input, failure paths, and shared resources that two users might claim at the same time. (8) If time allows, write the core classes and a driver. Explain trade-offs as you go, since interviewers grade your reasoning as much as the final diagram.`,
      interviewAnswer: `I start by clarifying the actors, the core use cases and what is out of scope. Then I identify the main entities and their responsibilities, define relationships and put interfaces where behaviour can vary, and sketch the class diagram with key methods. I validate it by walking through the main use cases, add patterns only where a requirement needs them, and handle edge cases and concurrency, such as two users booking the same resource.`
  }
                      ]
                      }
                    ]
                  },
                {
                  id: 'top-91iumffwd',
                  title: `OOP principles`,
                  subtopics: [
                    {
                    id: 'sub-w2fbhcxpr',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-eawf2mylf', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-5nk8hghyu', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-n6mxe7l0z',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-voa6vbgz7', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-0q64pd0hn', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-e0jp0lu10',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ukcer6h8r', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-8r55679fl',
                  title: `SOLID`,
                  subtopics: [
                    {
                    id: 'sub-p13l70o84',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-qzmawkza4', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-dq47r2quq', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-f6ao2u433',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-rs7u0bi07', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-mw1ic2q23', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-qmqml5by5',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-3ur00o3gy', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-dr7nkhs58',
                  title: `UML class diagrams`,
                  subtopics: [
                    {
                    id: 'sub-luognryrq',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-toye7q7t6', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-25bvhnz91', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-rq2i4jqcm',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-m9mef41e3', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ipdiv6ja9', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-l3rw3esfu',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-gds06bzc4', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-7u6b4cinu',
                  title: `Sequence diagrams`,
                  subtopics: [
                    {
                    id: 'sub-iaa55bb0v',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-cj5w0vu78', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8myjpvbgm', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-q69kidhda',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-jtqmi3b2m', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ysl2ho0oh', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ibvt5ytpi',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-zjx97if5p', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-xfpju1ak9',
                  title: `State diagrams`,
                  subtopics: [
                    {
                    id: 'sub-ywzn7up8h',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-htj6a9bzx', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-pr346r8hq', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-6akzs5rjn',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-o55q41e3i', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-opjtpom1c', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-jn6em45jx',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-u4zicerha', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-mwkg89llb',
          title: `Architecture`,
          modules: [
            {
              id: 'mod-505rv4p3z',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-yqted40np',
                  title: `Interfaces`,
                  subtopics: [
                    {
                    id: 'sub-ps29utgew',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-s3gixovyb', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ohcn2ih38', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-hdu1m4cqb',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-6aen7tsu6', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-y9hy0wcm4', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-opsb43xyh',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-bt9ltx7m8', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-gjsp28vwn',
                  title: `Composition`,
                  subtopics: [
                    {
                    id: 'sub-0n5gz0pvj',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-c1s4sthxq', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-68ngoef8e', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-wm37its51',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-3kv84tm6a', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-6yzb0zj72', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-hcfymr5gw',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-u7c6wyqk0', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-wbt61hmbr',
                  title: `Cohesion and coupling`,
                  subtopics: [
                    {
                    id: 'sub-m4e8yny24',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-jtpzcfs19', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-vz13a7f5x', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-b16z7ruv0',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-p11mi7i9f', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-q1tl3ggh7', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-jis6dn9d9',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-88qpkaatf', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-nnkzt3ax2',
                  title: `Domain modeling`,
                  subtopics: [
                    {
                    id: 'sub-cbujw5h9f',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-syet0sdug', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-zwt67sp36', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-r1ta8ns0a',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-mq6yi0cov', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-qme8332md', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-j5rw6gneh',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-8z0sz9d7l', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-3nic5ea5f',
                  title: `Object responsibilities`,
                  subtopics: [
                    {
                    id: 'sub-vr0sohl69',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-i52zdxa5v', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-w7041u752', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-51k8ul8ax',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-cxj301f5b', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-pr915f9t7', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-l3j24dpnk',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-3cce5iym2', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-p5ou3diii',
          title: `Design Patterns`,
          modules: [
            {
              id: 'mod-v0iz1v9go',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-jyuy9g48h',
                  title: `Creational design patterns`,
                  subtopics: [
                    {
                    id: 'sub-68x5b3kar',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-l02rhzly8', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7zd3ckkrz', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-sd5tc7fpx',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-49rncqorx', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-z23sahn8d', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-hvl7o6di8',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-mbhcw46hl', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ilz5s63ka',
                  title: `Structural design patterns`,
                  subtopics: [
                    {
                    id: 'sub-hxbu6hb0o',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-a4946imt0', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ink5s9tpq', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-grgju2eo0',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-tbz6kuu9y', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-kxkgcohjt', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-g4tdfrqii',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-qft9yo4ks', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-lhyswaa31',
                  title: `Behavioral design patterns`,
                  subtopics: [
                    {
                    id: 'sub-7bpxaon6y',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-00ij38v3d', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-vegd01k0n', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-s2g8d1gfi',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-0l7g0vp67', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-v658w8w58', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-hx6almmlq',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-6w9sf6f27', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-9e8lxbhz7',
          title: `Advanced Concepts`,
          modules: [
            {
              id: 'mod-71e1cahuc',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-5ptne80le',
                  title: `Error handling`,
                  subtopics: [
                    {
                    id: 'sub-ex2wo3y0s',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-pj5fcn2ih', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ie9p4pl5g', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-2wwid8pjz',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-d1crfdrk2', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-4mzcyq74x', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-7eztqbw18',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-p7ccf403h', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-htpwfec23',
                  title: `State machines`,
                  subtopics: [
                    {
                    id: 'sub-72t570qko',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-d1j6l1dum', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-i2t23830g', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-8hli9xf7z',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-pkynsywft', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-dl7b9ifex', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-41bcrp8b1',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-emlg5lste', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-qaa8eb1ex',
                  title: `Concurrency`,
                  subtopics: [
                    {
                    id: 'sub-yndwijv1i',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-mrqno4l48', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-v3sujxqy5', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-d4w4v7kac',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-plm46x8k0', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ncztken3h', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-178r88vz1',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-d477thuy6', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-g4qm3k7if',
                  title: `Thread safety`,
                  subtopics: [
                    {
                    id: 'sub-y28p8yxu8',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-kniizixnn', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-sliy7zw6f', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-w65s9igl7',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-580iu1le8', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xfbrkkuco', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-95twfhob2',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-5lofwpkzs', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-rvhbauflp',
                  title: `Clean architecture`,
                  subtopics: [
                    {
                    id: 'sub-6jsuz3edg',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-0kkbxfy90', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-lozdx8dwz', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-2dzkehp7o',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-x2o6ij7l9', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xb79iwxy7', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-cya0udzsa',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ymw2o5td6', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-piyttm5sj',
                  title: `Testability`,
                  subtopics: [
                    {
                    id: 'sub-5aeic1ore',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-rsqcmlxui', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-77fr6x6j4', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-hxbo72nlg',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-1ltkdhhlz', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-u5qodvg29', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-gx1k6nwxk',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-gwtxppa9p', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-vpy11lxaj',
          title: `Case Studies Part 1`,
          modules: [
            {
              id: 'mod-u9fzp43xa',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-sogjharu8',
                  title: `Parking lot design`,
                  subtopics: [
                    {
                    id: 'sub-htutlyrp2',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-nz5fhomn5', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-v6qf50nzb', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-9ls19wov8',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-2kgqgu6ap', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-vyntwace8', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-3qm55kl3r',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-cciub3r5l', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-pq797xa2v',
                  title: `Elevator design`,
                  subtopics: [
                    {
                    id: 'sub-r65d26svp',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-32xt6qrn6', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-49qsw2nas', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-laeo7a2vy',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-kc17956r3', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xnc30x4tk', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-15tqmqvpt',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-fedx9rduk', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-5p8i4ke9e',
                  title: `Library management design`,
                  subtopics: [
                    {
                    id: 'sub-f67ejisgg',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ngwhwy05r', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-k1wc2l71s', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-7dnbbr8kq',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-2jazzunpf', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-te8xgq27v', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-mt4zk2ha1',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-5ob7pw91i', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ioyktm7c5',
                  title: `Vending machine design`,
                  subtopics: [
                    {
                    id: 'sub-7fqjee6r0',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-g6r2wupd2', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-pbo100yq2', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-kzp5ov7qm',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-v61ix2ryi', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xhfx5qv6z', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-bjhy80aqt',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-h2hlyxsnq', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-3cay59hnd',
                  title: `Splitwise design`,
                  subtopics: [
                    {
                    id: 'sub-f3zuw4lr5',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-3107xksm3', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-1gg0r1xtz', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-uvorxtov1',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-knsnvp4h8', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-89bqp7vei', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-qtijje6js',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-tigdhjt44', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-80pq0o5kq',
          title: `Case Studies Part 2`,
          modules: [
            {
              id: 'mod-9y930ulio',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-i0j2icybv',
                  title: `Rate limiter design`,
                  subtopics: [
                    {
                    id: 'sub-azxhu4p8k',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-6l6986l7f', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-jdnwz7d9c', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-q7caqcrsi',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-1liawm81j', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-nt4chvq4o', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-te2k3oqob',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-zj48fck71', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-hb35w5nnu',
                  title: `Logging framework design`,
                  subtopics: [
                    {
                    id: 'sub-f1wrcdiel',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-g2ag0tixu', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-mqxeleq6e', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-34jb1veu6',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-orpcu32fs', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-1saq4ass9', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-xa0vukkcv',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-vvo26j79z', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-k0guf6k5e',
                  title: `Cache design`,
                  subtopics: [
                    {
                    id: 'sub-g1m82lxag',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-dku10wliz', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-za0wm2v0h', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ppejbnpt8',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-4jdqaxt2h', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-konb2rdde', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-n1zfmhg85',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-crsvsemqj', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-9fx62j35n',
                  title: `Booking system design`,
                  subtopics: [
                    {
                    id: 'sub-7bpj1odvn',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-dyxjbhesi', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7l9oisl5m', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-d0mktafxh',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-bfjvf5s3x', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-u3gyiftlo', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-6xim9o1ta',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-k1k508h5h', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-pxnvv1ydp',
                  title: `Inventory management design`,
                  subtopics: [
                    {
                    id: 'sub-x0aj6w9sq',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-2zhmo1xby', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-bbim7t2dv', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-a5iwpj1ne',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-lhxhryeew', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-45kyepvqw', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-9b29iyitr',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-h5qslqi6e', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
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
