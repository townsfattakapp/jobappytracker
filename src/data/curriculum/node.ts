import { CurriculumTrack } from '../../types';

export const tracknodeCurriculum: CurriculumTrack = {
  id: 'track-node',
  title: `Node.js and Backend Development`,
  description: `Master backend development with Node.`,
  prerequisites: [],
  levels: [
    {
      id: 'lvl-6qyvvgw8x',
      name: 'All Levels',
      categories: [
        {
          id: 'cat-g5si6yz6d',
          title: `Backend Basics`,
          modules: [
            {
              id: 'mod-h3980mdly',
              title: 'Concepts & Implementation',
              topics: [
                  {
                    id: 'top-x37l606ti',
                    title: `What is Node.js?`,
                    subtopics: [
                      {
                      id: 'sub-0i30701kd',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-4pqh2bdrm', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-scj4iuhos', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-603w8rnt0',
      title: `What is Node.js, and how is it different from JavaScript in the browser?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `Node.js is a program that runs JavaScript on a computer or server instead of inside a web page. It uses the same V8 engine as Chrome, but swaps browser features like the page and its buttons for server features like files, network sockets and processes.`,
      detailedExplanation: `Node.js, first released by Ryan Dahl in 2009, embeds Google's V8 JavaScript engine and adds libuv for asynchronous I/O plus a standard library of built-in modules. The language is the same as in the browser, but the host environment differs. Browsers provide the DOM, window, document, localStorage and other user-facing APIs, and sandbox code away from the file system. Node has none of those; instead it provides process (arguments, environment variables, exit codes, signals), Buffer for binary data, and modules such as fs, path, http, net, crypto, child_process and worker_threads, with access to the machine's files and network under the permissions of the user running it. Node supports both CommonJS (require) and ES modules (import). Recent versions also include many web-standard APIs, such as fetch, URL, AbortController, Web Streams and structuredClone, so some code runs unchanged in both places. Timers exist in both, but Node's setTimeout returns a Timeout object rather than a number, and its event loop has its own phases.`,
      interviewAnswer: `Node.js is a JavaScript runtime built on Chrome's V8 engine and libuv, used to run JavaScript on servers and in command-line tools. Unlike the browser it has no DOM or window; instead it exposes process, Buffer and built-in modules like fs, http and crypto with direct access to files and the network. Its non-blocking, event-driven I/O suits APIs and real-time services that spend most of their time waiting on databases and other services.`
  }
                      ]
                      }
                    ]
                  },
                  {
                    id: 'top-uagee2am8',
                    title: `Why use Node.js?`,
                    subtopics: [
                      {
                      id: 'sub-wmw870c0o',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-8u1kht1x6', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-4v8j5162x', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-0o06b3a2n',
      title: `How do you build an HTTP server in Node.js without Express?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `Node has a built-in http module. You call http.createServer with a function that receives each request and a response object, write the response, and call listen on a port.`,
      detailedExplanation: `http.createServer((req, res) => { ... }) creates a server whose callback runs once per request, and server.listen(3000) starts accepting connections. req is an http.IncomingMessage: it exposes req.method, req.url and req.headers, and the body arrives as a readable stream, so you collect the chunks (for example with for await (const chunk of req)) and then parse them, such as with JSON.parse after checking the Content-Type and enforcing a size limit. res is an http.ServerResponse: set the status and headers with res.writeHead, or with res.statusCode and res.setHeader, then send the body with res.end. Routing is up to you, typically by switching on req.method and the pathname from new URL(req.url, 'http://localhost'). Errors thrown inside an async handler are not turned into responses for you, so you must catch them and send a 500. Frameworks such as Express and Fastify add exactly the parts you would otherwise write by hand: a router with path parameters, middleware chains, body parsing, centralised error handling and helpers like res.json; Fastify also adds schema-based validation and fast serialisation.`,
      interviewAnswer: `I would use http.createServer with a handler that receives an IncomingMessage and a ServerResponse, route on req.method and the parsed URL pathname, read the body by collecting the request stream and parsing JSON with a size limit, and reply with res.writeHead and res.end. That is enough for a tiny service, but Express or Fastify give me routing with parameters, middleware, body parsing and centralised error handling, which I would otherwise have to rebuild.`
  }
                      ]
                      }
                    ]
                  },
                  {
                    id: 'top-wq9igozqi',
                    title: `History and Ecosystem`,
                    subtopics: [
                      {
                      id: 'sub-1q118sph7',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-ttednn23s', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-2vct8k4sj', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-imq1o2qd8',
      title: `Which Node.js version should a production service run, and how do you keep it consistent?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `Use a Long-Term Support (LTS) version, because it receives bug fixes and security patches for a long time. Write the version down in the project so every developer, CI job and server uses the same one.`,
      detailedExplanation: `Each new Node.js major version starts as a Current release. Historically, even-numbered majors (18, 20, 22, 24) were promoted to Long-Term Support, first as Active LTS and then Maintenance LTS, and received fixes for about 30 months in total, while odd-numbered majors never became LTS. Production services should run an LTS line and move to a newer one before end-of-life, which is listed on nodejs.org; an end-of-life version gets no more security patches. To keep the version consistent, record it in .nvmrc (read by nvm and fnm), in the engines field of package.json, and in the Docker base image tag, for example node:24-slim. For dependencies, commit package-lock.json and use npm ci in CI and Docker builds: it installs exactly the locked versions and fails if the lockfile and package.json disagree. Recent Node versions also replace some tooling: node --watch restarts the process on file changes, --env-file loads a .env file, and node:test provides a built-in test runner.`,
      interviewAnswer: `I run production on an LTS release line, because it gets security and bug fixes for a long period, and I plan upgrades before its end-of-life date. I pin the version in .nvmrc, the engines field and the Docker base image so local, CI and production match, and I commit package-lock.json and install with npm ci so builds are reproducible.`
  }
                      ]
                      }
                    ]
                  },
                {
                  id: 'top-20nr3aoma',
                  title: `Backend architecture`,
                  subtopics: [
                    {
                    id: 'sub-j14fqbwcd',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-037mbi8o8', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-5822te7wz', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-zp469cb7o',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-s0eruhm5z', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-b9jl2u4c7', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-58ua69dfu',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-9e7f0bdvs', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-f2a0hvgzf',
                  title: `HTTP fundamentals`,
                  subtopics: [
                    {
                    id: 'sub-4ldxmvnm7',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-i57qyl4lq', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-pzq1ld3k9', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-86iipbdu2',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-2v2wzseiv', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-a0jpaylxo', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-b6arvgztn',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-1z5nm7yrv', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-mteipt3cy',
                  title: `Node.js runtime`,
                  subtopics: [
                    {
                    id: 'sub-j6sljevnl',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-aotdflovo', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hi5euos0b', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ydnt2svoc',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-kjns7bkla', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-tgdmj0su7', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-a6ui8myoj',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ud6flb8ep', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-fdc8x9l73',
                  title: `Modules and npm`,
                  subtopics: [
                    {
                    id: 'sub-65gisb286',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-el3fxlm0e', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-nk0lycy8k', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-9mmtbe0v6',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-03me0c9yy', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-yc98eqp0a', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ur5x0ck0e',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ri3vuqva1', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-k1aekj8e5',
          title: `Node Core`,
          modules: [
            {
              id: 'mod-omx476fr1',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-4qgc6i1fr',
                  title: `Event loop`,
                  subtopics: [
                    {
                    id: 'sub-o180g2sn4',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-bv1c48ur1', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-w2lixgibp', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-a5lrt4i9k',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ytgxpdptk', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-g13uc1i7s', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-16rn8508u',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-7ch999ze4', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-r391r2nfy',
                  title: `Asynchronous I/O`,
                  subtopics: [
                    {
                    id: 'sub-6ku61esth',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-qblgo3705', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-a266reol4', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-c2c6m7vov',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-180fydspb', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-eknf54tqt', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-129p0raln',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-7xjw9p6q4', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-t02gr8zav',
                  title: `Streams`,
                  subtopics: [
                    {
                    id: 'sub-4x4e2ou6g',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-19p96qi0r', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-87qnwmiby', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-wwurwlz3z',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-qbn72yx8l', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-5lofoxhik', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-8onej9wwv',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-zgi5vs2mv', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-xt5sco8nz',
                  title: `Buffers`,
                  subtopics: [
                    {
                    id: 'sub-u0ivtb991',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-iutjkoaiq', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ghdpzpo63', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-el5wk9z8n',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-abtysfma6', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-0wh4palp0', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-askv00uu3',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-alq0djcoa', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-4zj8i5i91',
          title: `Express APIs`,
          modules: [
            {
              id: 'mod-qltdm57rg',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-36fha1q9o',
                  title: `Express/Fastify`,
                  subtopics: [
                    {
                    id: 'sub-363v8jzao',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-c769qnnc2', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-l2yby8it5', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-zufg3s8ux',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-2mozifooa', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-6mworrjt8', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-mf0xkvnab',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-lgowp47s4', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-lv3dda04t',
                  title: `Routing`,
                  subtopics: [
                    {
                    id: 'sub-n3xnhun0q',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-y4v3prkkb', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-dns6anx67', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-yykerlkpl',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-tscyyh496', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8tio55i4g', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-u51p39aca',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-2429kbn3u', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-rbrpq0mdh',
                  title: `Middleware`,
                  subtopics: [
                    {
                    id: 'sub-7piazonnf',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-slli5ms00', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-mkiijqw5q', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-l0sz1i7d3',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-2790ose2g', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ua5bre172', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-zithbbfb3',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-nt4lsg2x5', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-qtu3vtxwy',
                  title: `Request validation`,
                  subtopics: [
                    {
                    id: 'sub-pjeqwfpt8',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-bbhigrd0u', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xmn6n2wx8', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-7b788ke89',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-bjpd5pqiq', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-pkm1nfs2w', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-en8teg1a8',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-olq0disvh', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-8j3gjh8al',
                  title: `Error handling`,
                  subtopics: [
                    {
                    id: 'sub-l7h8wk89j',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-l03icutyo', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-4i3t6kj6k', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-52vh0xn81',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-6c6idc4qq', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-mc7v9mzvm', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-lp8c6ihxo',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-linb1p6pp', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-neeifqq7q',
                  title: `Logging`,
                  subtopics: [
                    {
                    id: 'sub-ufqz6pg1c',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-db1pds4kg', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-61obptlh1', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-7hvh4tf04',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-v39rmf270', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-91dm592k4', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-v3ho1i5y8',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-5e91w0bpy', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-7eatz85sy',
                  title: `REST APIs`,
                  subtopics: [
                    {
                    id: 'sub-reomx04xj',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-jyoyilrqq', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8vq4u8vfn', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-1k08m0nya',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-00o2tgl9q', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-eb5532vbm', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-1iiqzbz35',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-nefrrtvfa', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-a8phezdiu',
                  title: `Pagination`,
                  subtopics: [
                    {
                    id: 'sub-tvjk0996l',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-a6jsq7oey', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ki3d3pgtj', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-rwhsblr3n',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-mwwf679vi', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-mt2aizf92', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-euadgskeb',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-g5rbx2mxv', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-qbsufk1k6',
                  title: `Filtering`,
                  subtopics: [
                    {
                    id: 'sub-f36nup2py',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-2yuqfm3qa', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-to8e02j81', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-f7e09m93d',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-0v6lixr3x', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-o895ycneh', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-u1xle4fdo',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-f5oyvbiwq', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-522h3omg3',
                  title: `Versioning`,
                  subtopics: [
                    {
                    id: 'sub-uc36jit6l',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-iircbeoz3', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8nzmixc76', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-te2opd0wz',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-vcscmbn5d', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-rc4rp0r8p', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-o2405uycu',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-dct0911j5', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-26pob9tiq',
          title: `Data and Security`,
          modules: [
            {
              id: 'mod-sallys388',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-wdfjfk5yt',
                  title: `SQL integration`,
                  subtopics: [
                    {
                    id: 'sub-qfpvs87pm',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-mgfjtsx5d', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-21y2x8sr4', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-8e7uakkff',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-8cuk64zvi', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-tx3akwweb', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-lqkie98dd',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-1rrgnme17', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-0bdp41k41',
                  title: `Transactions`,
                  subtopics: [
                    {
                    id: 'sub-h4ui6fcc0',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-atqc8vszo', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7okl9xhz7', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-f4ugmprro',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-tncd2twhy', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-9w8oiz3li', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-d9yw0pdpl',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-8uk42rcgq', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-497f33b6w',
                  title: `Data access`,
                  subtopics: [
                    {
                    id: 'sub-25hlb2s9x',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-t8w2e4dub', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-f9y57jt20', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-4doj8gaq1',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-pe43cajju', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-r7np2s3uk', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-1bxtrsfdf',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-n3t2rfcmi', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-bausid5b5',
                  title: `Authentication`,
                  subtopics: [
                    {
                    id: 'sub-gasehf0hr',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-dl4wztowx', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2gbt42n5v', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-j1tvw1it6',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-0lvhotbhk', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-g82x5lz1f', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-mkxnghx27',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-1vxfo0ufz', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-0qsuawqik',
                  title: `Authorization`,
                  subtopics: [
                    {
                    id: 'sub-mbvx0lzh7',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-rl8quy7v2', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-jfmufssdn', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-82fe0p392',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ct1chr2rk', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8ew7tiv8k', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-y5qdg68qp',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-bzdi2para', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-6nt9uygqu',
                  title: `Sessions`,
                  subtopics: [
                    {
                    id: 'sub-76151rre3',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-9owvi8cp3', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-fyl9p95vb', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-k58816os2',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-fqh8co2d3', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8wplkfgxo', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-4af86oiiy',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-nf7i8wuuk', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-l2c9jbp5w',
                  title: `JWT`,
                  subtopics: [
                    {
                    id: 'sub-mq4bhl033',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-0hbp2nvdr', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-gizv3a5sb', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-yqd0l7fz0',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-rxyqwhk3b', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-dqq5mbcvz', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-fwi8tegvr',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-uqfenl0lo', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-8azcclt8s',
                  title: `OAuth`,
                  subtopics: [
                    {
                    id: 'sub-7wwgqpo9k',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-gszj3ho7h', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-joriz2ran', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-qn8flfn0f',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-mys7g3i0t', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ge54pm1wg', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ajtdidbkp',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-wur98j6te', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-uikrf7tr3',
                  title: `Password hashing`,
                  subtopics: [
                    {
                    id: 'sub-9wndua29z',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-u498mev2e', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-v99ri2h3w', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-s51icbvrt',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-76uke9mvl', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xql7eyl12', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-x0pf09s9p',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-6zqntfgmk', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-yx73h7xn2',
                  title: `Secret management`,
                  subtopics: [
                    {
                    id: 'sub-2s86wgv9q',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-1czx69ovk', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-wm8m0lwld', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-01193k4dz',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-oitrwslsc', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-zd2hy4xdt', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-pbhmbqbcs',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-oumaw261g', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-cmykeokxl',
          title: `Advanced Features`,
          modules: [
            {
              id: 'mod-fz2txv1cl',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-hjg1w0hh7',
                  title: `Uploads`,
                  subtopics: [
                    {
                    id: 'sub-2t2tbcvcl',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-bnr5vg1r2', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-76xye6gti', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-xqgi4ary8',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-wqowyv1it', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xyot15k0n', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-moiwhcaul',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-p5izt8g7n', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-uwisqxt3v',
                  title: `Object storage`,
                  subtopics: [
                    {
                    id: 'sub-8lmwle2rl',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-5vw1enk4z', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8kfq2yh8n', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-j8rx68egd',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-8wanalgjn', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ktpx44qx0', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-uv3r0q4i5',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ptnuwpt4l', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ly1yr959y',
                  title: `Email`,
                  subtopics: [
                    {
                    id: 'sub-rsq0beyyl',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ss7t8da4b', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-238ndxj90', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-1daw85a74',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-zmmn1tjda', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xm3ov2hpf', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-6odymntvo',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-u6a69ncju', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-vud6wzxzo',
                  title: `Notifications`,
                  subtopics: [
                    {
                    id: 'sub-treex14x1',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-wnde7eg9k', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ol87a208f', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-urnb79o42',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ui2altgaz', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-9lxyj35ng', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-phexfyu01',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-e66k9j9os', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-uvbuau672',
                  title: `Redis`,
                  subtopics: [
                    {
                    id: 'sub-q9t3k8ebj',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-3wy0oc1oh', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8x3s3bbiu', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-mxp8985ni',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-55k6s7w9m', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-64pykh6y0', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-yl60ai37v',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-444rojrwc', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-lrp6s9a9x',
                  title: `Caching`,
                  subtopics: [
                    {
                    id: 'sub-4nej2vc3m',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-l88cs8lli', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-o2iug02hs', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-nkifex4mh',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-pvkvnovx9', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ht3ezdf8p', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-tbh014yun',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-fi547aooa', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-wftekaa0o',
                  title: `Queues`,
                  subtopics: [
                    {
                    id: 'sub-n7sek642j',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-rs2jtsirw', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-a9k20uqed', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-zh4ybegor',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-2s6dk9396', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-w58droca6', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-sxr3064a2',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ie3rjua3r', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-dc0a9s3qq',
                  title: `Background jobs`,
                  subtopics: [
                    {
                    id: 'sub-4re3drgvj',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-klrjixyh5', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-87f4j4aj9', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-3anveianb',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-dgnuc12ia', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-6rrufawmi', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-dsrurbnzm',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-3xfzlzh73', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-a723wl7pv',
                  title: `WebSockets`,
                  subtopics: [
                    {
                    id: 'sub-emazxy18i',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-vl8gp5mke', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-u6inuww23', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-x5owmk5wq',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-lkkauqk0p', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-1j3z1tb2z', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-angb9u5un',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-tc7q7o37q', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-44r2bfk3x',
                  title: `Real-time systems`,
                  subtopics: [
                    {
                    id: 'sub-273z5mnxb',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-0dabh4tb3', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-wh3xpd3ib', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-5yk1dub84',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-s9qso4hg1', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-k15r83rzw', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-togdb1bs1',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-n48cahk5q', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-odilsk6ko',
          title: `Architecture`,
          modules: [
            {
              id: 'mod-d2m2wx038',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-xnj4gpkbk',
                  title: `Rate limiting`,
                  subtopics: [
                    {
                    id: 'sub-203hm6kuk',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-us1az6m4j', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-wz8pvh6ip', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-d186yv2wv',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-c79bupvh2', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-b24ttfqtb', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ckz6zbhzn',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-3ppwvf3cl', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-j05a6zonr',
                  title: `API security`,
                  subtopics: [
                    {
                    id: 'sub-7pwlrx8yy',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-hp89zh8tp', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-t0m4nas0a', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-rppggwinu',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ebzf44pma', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-560nesxf1', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-0w75irkkw',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-a9akaf9rq', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-f1crb04lw',
                  title: `Abuse prevention`,
                  subtopics: [
                    {
                    id: 'sub-rriwuchgc',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-9upuwl5dq', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-zkixoidxt', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-pycys6dlw',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ru4r59d10', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-0wcszot4z', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-xxnqrv9dq',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ffrspiw09', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-w7yh2ga8g',
                  title: `Testing`,
                  subtopics: [
                    {
                    id: 'sub-mjl6upfyb',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-qpf9mtudv', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-h59h5duqd', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ikn5tpbek',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-qjbfv6jjb', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-786nxg7v1', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-dz4073830',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-5eis8ar6r', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-vffxt8x90',
                  title: `Documentation`,
                  subtopics: [
                    {
                    id: 'sub-ovxspjnll',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-xhxbhd6sj', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-0bzlzwgn8', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-3bhkutr85',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ix329yc3v', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ghbyo2we8', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-8ewfbcfur',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-52z3qrcba', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ceizl5hdy',
                  title: `Debugging`,
                  subtopics: [
                    {
                    id: 'sub-sdybgh1vq',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-uq1via39f', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-g94okr05x', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-3tpe0zk62',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-zd3s1rs4k', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7lht54kbe', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-joo24vv6m',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-qs9yww74f', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-gphrbkaws',
                  title: `Modular monoliths`,
                  subtopics: [
                    {
                    id: 'sub-43dkf60oc',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-y6h5rjevd', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-a81iwoz1r', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-zdt80lw1g',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-3pngp0ik5', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-qemnfk3sc', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-a2ft6125c',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-bwx4p3809', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-1ci2wix0f',
                  title: `Microservices`,
                  subtopics: [
                    {
                    id: 'sub-739r47kx8',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-0e0l55gej', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cyvvqt7r4', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-dm5zqlih7',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-1qwvee53g', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-nvk9svi0d', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-00rx9gzow',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-082kj2m6p', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ys3wvn9m2',
                  title: `Messaging`,
                  subtopics: [
                    {
                    id: 'sub-dnmcwcis2',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-nlzo7uejd', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-lkvdnee6j', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-cwuwkqefx',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-xi827g1rv', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ebx6asuhl', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-08rnivsqv',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-uh21qvu8s', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-310c2luxn',
          title: `Production`,
          modules: [
            {
              id: 'mod-mvayvgqkl',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-bru21heuz',
                  title: `Reliability`,
                  subtopics: [
                    {
                    id: 'sub-yali1pyuq',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-aual2wgop', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-q28lnmp6i', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-gde0fdgqn',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-4zk31u6y3', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-bodn2zjwm', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-0r7c982fj',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-uqh09ssce', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ctuvb3c3s',
                  title: `Scalability`,
                  subtopics: [
                    {
                    id: 'sub-vlacornpc',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-azcl3ahxt', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-rb6pu467a', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-6endh0wig',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-1qx5y9it9', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-kwmrhhf38', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-cokqcbjss',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-zhloy457l', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-4b82jjl7w',
                  title: `Performance`,
                  subtopics: [
                    {
                    id: 'sub-2vasxprgv',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-q3mp2s7j7', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-1u6ausy0h', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-0qy7j6ndd',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-81orvts4a', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-tbms17d0i', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-5k6a5ts70',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-0sopx6i51', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-w9kj0eecs',
                  title: `Docker`,
                  subtopics: [
                    {
                    id: 'sub-1t7i4vukl',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-9twulbr2r', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-vgs4c3n28', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ele56hcak',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-j16vt9jsd', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-m7142b00f', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-icpxwv32a',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-wwvnd2nsp', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ddew0ezsa',
                  title: `CI/CD`,
                  subtopics: [
                    {
                    id: 'sub-w0h8e921r',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-jg5zrgy0o', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-pyv7a90br', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-f4f0nr8th',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-7qyxk237i', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8jructxo5', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-i5192geg1',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-au9yfz33c', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-modwnsai8',
                  title: `Production deployment`,
                  subtopics: [
                    {
                    id: 'sub-tiggrz579',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-1km299dcq', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-86xvp6dg3', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ysvyjb524',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-n8xq97u3x', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-wbz0jzufy', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-42yyi6gh1',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-40nqfin45', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-l6t2vdhht',
                  title: `End-to-end backend projects`,
                  subtopics: [
                    {
                    id: 'sub-zwcpire22',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ayo84bshx', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-uw7qu6p7i', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-nh5dtf130',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-br3dvv61m', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-u1kr72zhi', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ytvepjt8l',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-5ba07ad5x', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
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
