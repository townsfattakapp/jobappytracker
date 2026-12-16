import { CurriculumTrack } from '../../types';

export const trackjavaCurriculum: CurriculumTrack = {
  id: 'track-java',
  title: `Core Java, OOP and Collections`,
  description: `Master Java programming language.`,
  prerequisites: [],
  levels: [
    {
      id: 'lvl-ivho4n8kg',
      name: 'All Levels',
      categories: [
        {
          id: 'cat-k1bauoz6z',
          title: `Basics`,
          modules: [
            {
              id: 'mod-ng717sk8e',
              title: 'Concepts & Implementation',
              topics: [
                  {
                    id: 'top-mumieec3m',
                    title: `What is Java?`,
                    subtopics: [
                      {
                      id: 'sub-43pn4obfc',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-61hg0qbbf', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-3fzwacf2l', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-abi4zh5zb',
      title: `What is Java, and what are its main features?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `Java is an object-oriented programming language whose code is compiled into bytecode that runs on the Java Virtual Machine (JVM). Because a JVM exists for every major operating system, the same compiled program runs on Windows, Linux and macOS.`,
      detailedExplanation: `Java was released by Sun Microsystems in 1996; Oracle acquired Sun in 2010, and OpenJDK is the open-source reference implementation. The features usually listed in interviews follow from its design. It is platform independent: javac compiles source into bytecode, and any JVM can run it. It is object-oriented, though not purely, because the eight primitive types are not objects. It is statically and strongly typed, so many errors are caught at compile time. Memory is managed by a garbage collector and there is no pointer arithmetic, which removes whole classes of memory bugs common in C and C++. Checked exceptions force callers to handle or declare certain errors, threads and concurrency utilities are part of the standard library, and the JIT compiler turns frequently executed bytecode into native machine code, which gives good performance in long-running servers. In industry Java is mostly used for backend services (usually with Spring Boot), enterprise and banking systems, Android apps alongside Kotlin, and JVM-based infrastructure such as Apache Kafka and Elasticsearch.`,
      interviewAnswer: `Java is a statically typed, object-oriented language that compiles to bytecode and runs on the JVM, so compiled programs are platform independent. Its key features are automatic garbage collection with no pointer arithmetic, a strong type system, built-in multithreading, and JIT compilation that gives near-native performance for long-running services. It is widely used for Spring Boot backends, enterprise systems and Android.`
  }
                      ]
                      }
                    ]
                  },
                  {
                    id: 'top-ccs77tlsj',
                    title: `Why use Java?`,
                    subtopics: [
                      {
                      id: 'sub-hummmg8z4',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-mwz3ecd2g', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-ncaxshiiv', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-0mfk6xhsg',
      title: `How is Java different from C++?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `Both are object-oriented, but Java manages memory for you with a garbage collector, has no pointer arithmetic and runs on a virtual machine. C++ compiles straight to machine code and gives you manual control over memory.`,
      detailedExplanation: `C++ source is compiled directly to native machine code for one platform, while Java is compiled to bytecode that the JVM interprets and JIT-compiles, so the same .class files run anywhere a JVM exists. C++ has pointers, pointer arithmetic and manual memory management with new and delete (or RAII and smart pointers); Java has references only, no pointer arithmetic, and a garbage collector that frees unreachable objects. C++ supports multiple inheritance of classes, while a Java class extends exactly one class and implements any number of interfaces. C++ allows operator overloading, compile-time templates, global functions and destructors; Java has no user-defined operator overloading, implements generics by type erasure, requires all code to live in classes, and has no destructors (try-with-resources handles cleanup). Java always passes arguments by value, passing object references by value, while C++ also supports true pass-by-reference. In practice C++ is preferred where control over memory and latency matters, such as game engines and systems software, and Java for large server applications where safety, tooling and libraries matter more.`,
      interviewAnswer: `C++ compiles to native code for one platform, while Java compiles to bytecode that runs on any JVM. C++ gives manual memory control with pointers, while Java has references without pointer arithmetic and reclaims memory with a garbage collector. C++ allows multiple inheritance of classes and operator overloading; Java allows one superclass plus many interfaces and no user-defined operator overloading. So C++ suits systems and latency-critical code, and Java suits large, long-running server applications.`
  }
                      ]
                      }
                    ]
                  },
                  {
                    id: 'top-45hw2jw5e',
                    title: `History and Ecosystem`,
                    subtopics: [
                      {
                      id: 'sub-0k26qry9g',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-84khhju1n', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-ihqv32h7m', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-nl4q0t8sf',
      title: `What changed in Java 8, and what have later LTS releases added?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `Java 8 added lambdas and streams, which changed how everyday Java code is written. Later long-term support releases (11, 17, 21 and 25) added features such as var, records, text blocks, pattern matching and virtual threads.`,
      detailedExplanation: `Java 8 (March 2014) introduced lambda expressions, functional interfaces and method references, the Stream API, default and static methods in interfaces, Optional, the java.time date and time API and CompletableFuture, and replaced PermGen with Metaspace. Since Java 9 (September 2017) a feature release has shipped every six months, and some are designated long-term support (LTS) releases that vendors patch for years. Java 9 added the module system and JShell, and Java 10 added var for local variables. Java 11 (2018, LTS) standardised the java.net.http HttpClient, added String methods such as isBlank, strip, lines and repeat, and lets you run a single source file directly with java Hello.java. Between 11 and 17, switch expressions (14), text blocks (15), records and pattern matching for instanceof (16) became standard, and Java 17 (2021, LTS) finalised sealed classes. Java 21 (2023, LTS) added virtual threads, pattern matching for switch, record patterns and sequenced collections. Java 25, released in September 2025, is the newest LTS. Interviewers commonly ask about Java 8 features and what moving to a newer LTS would bring.`,
      interviewAnswer: `Java 8 was the big shift: lambdas, functional interfaces, streams, Optional, default methods and the java.time API. Java 11 added the standard HttpClient and new String methods, Java 17 brought records, sealed classes, text blocks and switch expressions together in an LTS, and Java 21 added virtual threads and pattern matching for switch with record patterns. Since feature releases now come every six months, I target LTS versions for production.`
  }
                      ]
                      }
                    ]
                  },
                {
                  id: 'top-agq8s2r88',
                  title: `Java installation`,
                  subtopics: [
                    {
                    id: 'sub-echnfecio',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-dt2cy0cqb', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-16r93x0iu', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-w7gbbfn73',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-353l47t39', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-bmy5wyzlz', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-moz2knz96',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-fk5sixefe', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-rb1xp6smh',
                  title: `JDK, JRE, JVM`,
                  subtopics: [
                    {
                    id: 'sub-t3hhit9ig',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-rhx590xkd', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7skxdn7zh', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-fo9rbz26c',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ccttmpbj5', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-he6orko52', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-amgqqoml9',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-8i2rlzn5l', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-erqdi964f',
                  title: `Compilation`,
                  subtopics: [
                    {
                    id: 'sub-g2h5a8z68',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-4h0las68c', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-khgd5l9ni', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-4oz4qepe1',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-h5t4tssm4', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2avzti76i', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-k9rjbalmc',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-p97jghbt0', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-remtijmy8',
                  title: `Syntax`,
                  subtopics: [
                    {
                    id: 'sub-a6ftr003g',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-8c5bye91j', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-gsnq913ff', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-qkwhpx9mt',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-8zoi4i3rc', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-nlhnr4iot', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-4pvqv6k69',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-hhlnp9rfu', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-njvk8o6s0',
                  title: `Variables and types`,
                  subtopics: [
                    {
                    id: 'sub-wt2e9mcxx',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-5h4h5hvf2', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-70z8zh5qm', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-doh1r6j89',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-oggulpl34', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-qnnlfzeqw', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-kysq0hstu',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-bnlg13orp', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-26djbn27n',
                  title: `Operators`,
                  subtopics: [
                    {
                    id: 'sub-u3i4tdibd',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-uqol05acx', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-9k12c8g10', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-22wl0c5xz',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-0oxx46vvg', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-3l7b2p85p', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-8b9r2zbrd',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-zv0q3dq0i', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-u2qjraiub',
                  title: `Control flow`,
                  subtopics: [
                    {
                    id: 'sub-btzk08mno',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-7jg42hn24', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-jntwu86y8', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-xspjyklu5',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-o64k1ut4h', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-rvvgpq35w', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-46z3kloju',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-qbq56z971', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-dskbkbqqt',
          title: `Core Programming`,
          modules: [
            {
              id: 'mod-m7nbuc5h9',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-czhg4jtnv',
                  title: `Methods`,
                  subtopics: [
                    {
                    id: 'sub-3fbgw9u1h',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-61c379npc', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-3h1x86537', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-kpo4oyhya',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-8e9drdtki', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-90sujx14h', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-drp6750by',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-sc6z877ll', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-iibcj3zp3',
                  title: `Arrays`,
                  subtopics: [
                    {
                    id: 'sub-7zb8b27zj',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-3h81c7usy', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-1cjllamey', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-v6waqb1qs',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-zg4ysqycu', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-98rlaf4gr', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-z0lj3swvo',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-p0k4dobaz', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-uv3vhkqzj',
                  title: `Strings`,
                  subtopics: [
                    {
                    id: 'sub-2mugv5a8f',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-b8p5qf57i', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-izp65ic2z', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-m0eh54wo9',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-gtfwvjnin', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-59az9utkz', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-zzdz8ofot',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-w3kse0pal', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-14nzzs9jq',
                  title: `StringBuilder`,
                  subtopics: [
                    {
                    id: 'sub-i8recs9ux',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-b0uc3bmwj', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-p41fyit77', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-7icaiu5kn',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-7c88rrt9c', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-1quzw9cdz', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-4jlncxyhn',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-wqm9knuze', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-e1sceqht9',
                  title: `Exceptions`,
                  subtopics: [
                    {
                    id: 'sub-6ad5ueti6',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-771lvd9th', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-u5ev4x4lu', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ifc1p0ptl',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-axhczepty', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-3sc51xtne', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-oh6j1j8bn',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-mkd2o4u7n', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-4lkasuv8y',
                  title: `Error handling`,
                  subtopics: [
                    {
                    id: 'sub-anbim6bfe',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-y75jdtmit', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-25b65eouk', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-sppmn6bum',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-j42h81i23', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2wb0xwnv0', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-1mlv6r1x8',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-vc1688em4', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-cu4xc22ss',
          title: `OOP Fundamentals`,
          modules: [
            {
              id: 'mod-evz5p1ygy',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-gcs0t56a9',
                  title: `Classes and Objects`,
                  subtopics: [
                    {
                    id: 'sub-4r06xq9hu',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-mxrn9tlaj', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-vh8ictzg5', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-4sk3b230g',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-r9w5b31lc', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xtv276zm1', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-zgkpb65zn',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-er5kz1fgm', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-e1p2nipru',
                  title: `Constructors`,
                  subtopics: [
                    {
                    id: 'sub-n4jupi8os',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-0ceial66c', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-n8up1xtlo', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-gt02401ie',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-lamcn92t8', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-4u29s9bzc', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-51i282df3',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-28afru8zr', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-f9hubabk4',
                  title: `Access modifiers`,
                  subtopics: [
                    {
                    id: 'sub-43uilnioa',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-s4zfg7tty', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-jz6tj3z7k', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-twiooy86l',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-m7grr9vl3', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-i0qifm9bu', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-nixuqqbnf',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-aonwyjmov', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-9pc8uu9ng',
                  title: `Encapsulation`,
                  subtopics: [
                    {
                    id: 'sub-ka5xg1l3a',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-0fbhzqgel', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-6ul0ysuyj', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-6y3iz6vir',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-9fr12q0o7', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-zmcyknsu9', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-kpyofih4f',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-rd18dxyg2', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-a23ha5tzz',
                  title: `Inheritance`,
                  subtopics: [
                    {
                    id: 'sub-t7h78bs26',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-js1eeu8te', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-l38uz9gx5', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ymjba93uk',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ts94oip6l', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-vqf1ghhlc', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-qbpa6v3yo',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-0qvxz5zh9', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-jvcp5sbt6',
                  title: `Polymorphism`,
                  subtopics: [
                    {
                    id: 'sub-3os1k0ylb',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-m2itq767b', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-g2ptinywl', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-hscz59iea',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-dn6andtme', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-5d1tfk42m', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-32piho746',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-2qnimo1vh', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-763o35qxh',
                  title: `Abstraction`,
                  subtopics: [
                    {
                    id: 'sub-uzdbf3zmz',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-17ly0jt70', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ujq6b9xxx', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-xwpd5wj93',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-rum9cat4e', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hj6svw09i', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-rgyb2qfwf',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-vrafni0bd', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-8iip02szv',
                  title: `Interfaces`,
                  subtopics: [
                    {
                    id: 'sub-fxu3pwlob',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ifvmcyvsd', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-9r2qpyix2', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-eeb7r7hgz',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-a6c1d5e8p', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-zz0apptre', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-08dfs58vy',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ejg0h4293', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-n06x48oz0',
                  title: `Abstract classes`,
                  subtopics: [
                    {
                    id: 'sub-6hy628kcc',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-062noyuxf', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xzl14dt1v', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-zxeim7bd7',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-pdf5bha22', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-mncesmxwa', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-08bj6f463',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-0dzh64493', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-0r90wjrcx',
                  title: `Composition`,
                  subtopics: [
                    {
                    id: 'sub-qk7u5jb8y',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-xdrsnizpe', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-s7096nqh4', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-j5dq81s0l',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-msh4hm8e7', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-35i0r5e62', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-2zwgnd11h',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-aits77q4x', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-ffnru2uv1',
          title: `Project Structure`,
          modules: [
            {
              id: 'mod-b71a7ac3j',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-4s7v474pl',
                  title: `Packages`,
                  subtopics: [
                    {
                    id: 'sub-5i8qldv9g',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-vj5n86uov', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-1y0rb612w', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-yv6dqy5se',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-setbiiviw', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-zbhtc2r2c', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-5jcy86fdr',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-vxfvf44en', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-hui3ai41m',
                  title: `Modules`,
                  subtopics: [
                    {
                    id: 'sub-5nejpbz2q',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ao1w8cx5y', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7zorzrbsl', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-9za50ilbv',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-n96chuloo', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7wzncls8j', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-6f1guukz3',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-xr8g4ewof', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-me2a7avh7',
                  title: `Java project organization`,
                  subtopics: [
                    {
                    id: 'sub-d87i90zjr',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-onaihpzt2', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2sgnmjh13', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-6irs34usq',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-i2janke1l', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-k6mecm0yn', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-g7cel6l10',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-57d5g3pz7', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-4gnw88u5i',
                  title: `Generics`,
                  subtopics: [
                    {
                    id: 'sub-z8pwdgc2f',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-xh2bzil6d', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-4z0f3yklz', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-5s5i1hf17',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-o6arv88jd', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-pygqza3pn', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-odljrc2s1',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-cw26lb1zp', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-hgt5hlj7h',
                  title: `Type safety`,
                  subtopics: [
                    {
                    id: 'sub-diwccamxt',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-upfkdddg8', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-5k1ycjjss', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-cn9hst2jh',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-7jxpr8lm3', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-atdrea19k', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-te4mmvv4v',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-4het12vwk', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-uctny4id4',
          title: `Collections Framework`,
          modules: [
            {
              id: 'mod-qadpjkn0t',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-wgrzcjahy',
                  title: `Collections overview`,
                  subtopics: [
                    {
                    id: 'sub-dqp15vm85',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-8ypqxoq54', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-wind45t30', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-obrvu2vji',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-mqxmn45of', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-uvl90e078', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ege3ak31s',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-2ej7mftpq', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-e1i9egl9t',
                  title: `List`,
                  subtopics: [
                    {
                    id: 'sub-wpidtpilr',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-avojl1w6j', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-g48mpyn07', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-a8akfsa1c',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-tpvt9f8w3', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-tdzh599l1', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-j2a9grgj5',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-jmghf76mg', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-0fgfei3j9',
                  title: `Set`,
                  subtopics: [
                    {
                    id: 'sub-01cmr7pa6',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-jhv1ppy9b', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-tdtox82vu', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-zkyky3lue',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-zuadm6c2w', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-m8zm5h7g4', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-x7wv7k5on',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-w09y88o8g', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-gleaql3ao',
                  title: `Map`,
                  subtopics: [
                    {
                    id: 'sub-esd42v3id',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-bghne83b0', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-t1quzmivi', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-iy6dz791p',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-kyw7f985g', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-o4xk34oa5', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-zqpudrr2e',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-28f5f9m43', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-gtv4nalzg',
                  title: `Queue and Deque`,
                  subtopics: [
                    {
                    id: 'sub-y4df987kp',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-r3zphl457', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-z8ax9sonb', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ryn1fjcxm',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-w7bfdkjy8', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-646gndn2a', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-4rkxlc5bn',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-h3vsxzvm0', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-nb42n47wq',
                  title: `ArrayList and LinkedList`,
                  subtopics: [
                    {
                    id: 'sub-icyunynoo',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-azpak0d7k', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-nbz33hq37', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-golg13ue2',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-tx7ilbxja', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-jck40i1tu', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ngzty7m5f',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ffro8gkjm', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-nluxypvpx',
                  title: `HashSet and TreeSet`,
                  subtopics: [
                    {
                    id: 'sub-1jm9g8wb9',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-n22c50qlq', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-tj1fkimy2', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-aume164y5',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-maodhx296', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-v7qifzukw', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-yl54cvs0w',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-tnqv5fqt9', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-lvpctrhs4',
                  title: `HashMap and TreeMap`,
                  subtopics: [
                    {
                    id: 'sub-5y9t2z3k9',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-1k41q5anm', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hrmsfzkq2', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-8escgcpwz',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-revogfc34', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-y8ayavmd5', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-e5gpkc0kn',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-wzfkegdxw', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-2oqz5j404',
                  title: `equals and hashCode`,
                  subtopics: [
                    {
                    id: 'sub-fku97yt67',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-n5pkisklu', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-aoxirpon2', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-7p91fto8o',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ikiekwuj9', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-soo0dfsi3', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-rr92xz0l6',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-hv96r4117', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-lgcmk1gd8',
                  title: `Comparable and Comparator`,
                  subtopics: [
                    {
                    id: 'sub-pypwvey3e',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-n06hs4e0t', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-haacownyx', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-01rmr4bj4',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-w5i8hev3d', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-1kf321g4s', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-jjoxvwmg9',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-vot589zt0', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-zjkkkb4yz',
          title: `Advanced Features`,
          modules: [
            {
              id: 'mod-dv6a5jub7',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-d8f6c9sqp',
                  title: `Lambdas`,
                  subtopics: [
                    {
                    id: 'sub-f8uko3rxq',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-kfn1ynihl', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-4rajr8egq', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-f5euez24v',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-y6ca63oi2', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-domt3aw5j', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-g34936qyb',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-lmhm1qo3g', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-6o5oj08gl',
                  title: `Functional interfaces`,
                  subtopics: [
                    {
                    id: 'sub-owkcfe27b',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-q3sezfu7w', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-d64ux8834', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-hxr88piii',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-7bg3pemum', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-y9j085ubv', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-olha7owt0',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-wmxdkdkar', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-x242xoobc',
                  title: `Streams`,
                  subtopics: [
                    {
                    id: 'sub-jfzuv46oo',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-w101tw4dy', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2ubdnmv6y', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ofpdykvso',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-fz3reifq6', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-q67abnrxe', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ryyewmwdq',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ql4utma9a', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-hiwm99x67',
                  title: `Optional`,
                  subtopics: [
                    {
                    id: 'sub-gv6sdd6si',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-wf0pk7o3q', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-v8bewp0oi', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-qkwwgaluw',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-1pnjfog85', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-bpssb3dqa', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-3ro35yx6v',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-dav2l372s', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ytgb0yevk',
                  title: `File I/O`,
                  subtopics: [
                    {
                    id: 'sub-3s8hs8ke5',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-0lx4bft34', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-wf2fq9y5p', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-t2plfwd5g',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-mwso4x323', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-exg1lr6yg', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ppm7ar7kn',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-cjwxhbggh', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-knnp024fd',
                  title: `NIO`,
                  subtopics: [
                    {
                    id: 'sub-kyp47jv6e',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-qxasmk0yl', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-fgxry1u9e', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-0wrhgj9c2',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-yvoo6m4x7', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-si1ju5jln', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-exm84b9a2',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-3gpwnembr', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-syfbf1m63',
                  title: `Serialization`,
                  subtopics: [
                    {
                    id: 'sub-ah9blmiy5',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-75dde23z4', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-1w1fjp5df', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-8t7whmioi',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-x17ivbwbk', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-93clev4t7', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ob03f6323',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-8toa49i1j', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-wbt04fgb1',
                  title: `Date/time APIs`,
                  subtopics: [
                    {
                    id: 'sub-1of3b6uv5',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-wd5pkjf6o', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hy8e4qp16', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-fpslfha8f',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-8rnf14p2y', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cu5k5hx3w', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-v9h7aeu1k',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-zl299cdfy', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-h9ipqu68i',
          title: `Concurrency`,
          modules: [
            {
              id: 'mod-eadt3r9hk',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-x9e07x6qz',
                  title: `Threads`,
                  subtopics: [
                    {
                    id: 'sub-vvxro5jnr',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-i5a5x7exo', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ob20nm9h0', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-z8adnt0et',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-0ckf1a0kf', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-13ggh3n4f', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ifwn5mtkm',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-mjp03swdh', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-0lujoj6zw',
                  title: `Synchronization`,
                  subtopics: [
                    {
                    id: 'sub-v3komltwx',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-6q57z2evn', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cow8dzrzc', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-z6bfq3ce0',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-4apda9vvn', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-5iav7s85p', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-444j5cn3z',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-mjxwrbl8y', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-f0mzr2sfz',
                  title: `Locks`,
                  subtopics: [
                    {
                    id: 'sub-pdc023bci',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-p8ti1t0h1', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-c12qaxj29', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-v6oovrwaw',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-9kl7c8h6e', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-k55fe38e1', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-v5f78d9xk',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-upf74tkbp', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-3z5fpx56s',
                  title: `Executors`,
                  subtopics: [
                    {
                    id: 'sub-3ygl69d7k',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-hxp08jsy2', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xxytar027', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-7uirii2w2',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-o8ufy2w14', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-qfmo8zidf', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-xzbuydz7c',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ozip9005b', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-sbsitnif1',
                  title: `Futures`,
                  subtopics: [
                    {
                    id: 'sub-kbgafl5kg',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-cybe6v4zp', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-nf0s5hdr2', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-p1tbnxjd8',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-9el3l6grw', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-686o9qig5', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-vxbxbjswj',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ywg082co7', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-1sqny3euu',
                  title: `CompletableFuture`,
                  subtopics: [
                    {
                    id: 'sub-dmgnzjsa0',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-0dymjirtr', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-f39apbl76', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-hv4rwi2ob',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-8xboito8g', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-bn880ggwt', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-nvcnhp37d',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-7fvsj8snk', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-r0ottzfvr',
          title: `Architecture`,
          modules: [
            {
              id: 'mod-8d1f83kr6',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-n0e764uip',
                  title: `JVM memory`,
                  subtopics: [
                    {
                    id: 'sub-is1nild72',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-v7z9suykn', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-9utxw2cj5', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-560d8rzn5',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-2da3cgl52', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-gf2vg5h7e', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-kpw8af8b6',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-cj3444tg5', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-69g6d31aw',
                  title: `Garbage collection`,
                  subtopics: [
                    {
                    id: 'sub-8b18uwurn',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-4j7hictda', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xacjnivzx', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-k9bh4z8zf',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-gsi2fd3jg', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-gyoxe36tw', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-9w5r2dywv',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-hhpkpu2cz', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-b5538e8nu',
                  title: `Performance`,
                  subtopics: [
                    {
                    id: 'sub-bfikxc8p6',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-luuqqw4di', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-tx55bbqrg', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-b3tltzat1',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-z234wmj72', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-fb9tzdw96', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-kho32p7az',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-i2sw70q6w', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-gritawo4r',
                  title: `Maven`,
                  subtopics: [
                    {
                    id: 'sub-0gdf3bnct',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-m4m7efom7', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7lgooh7qd', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-q0wjol9s7',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ge9plzc0u', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-zr8itwyb4', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-95azii3g8',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-n0l0dxa55', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-vwqncikoq',
                  title: `Gradle`,
                  subtopics: [
                    {
                    id: 'sub-g3vrk64z0',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ye1egqrrr', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-lomsp1sk8', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-wizckcm3h',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ou30o2iqx', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-yva7t4kej', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-rq3xv79vz',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-5cvw5vbvp', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ke18mcy5y',
                  title: `Testing and debugging`,
                  subtopics: [
                    {
                    id: 'sub-afaihinbp',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-bm59etie5', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-r6eexc178', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ovj4nfwjh',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-jf5dyosy2', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-5pwqebgcf', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-t1pgmhfm2',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-2ixib5fdk', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-xhol6ym6h',
                  title: `JDBC`,
                  subtopics: [
                    {
                    id: 'sub-6bnc3g5wm',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-fp4smx1x2', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-iox0s0ozu', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-oletvwix6',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-dlt3mi9m9', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-a3fhcdj6r', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-9ag3y7owu',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-mzzu8fzbf', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-gp56igxal',
                  title: `SOLID principles`,
                  subtopics: [
                    {
                    id: 'sub-ifduuln4m',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ol8ax46g2', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-erpegnz93', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-72z9i3gp9',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-k2b9e4ev2', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-lt2klbqb3', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-3aprxktnf',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-e69088phy', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-2trvclxbn',
                  title: `Design patterns`,
                  subtopics: [
                    {
                    id: 'sub-9qo61ygn1',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-v5hdaeo8d', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-txou5dozg', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-hlj5qqqgw',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-bcchvy5s8', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-vqvmxrobo', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-7bqs0xur2',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-smgkodadb', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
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
