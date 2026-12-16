import { CurriculumTrack } from '../../types';

export const trackreactCurriculum: CurriculumTrack = {
  id: 'track-react',
  title: `React and Next.js`,
  description: `Master frontend development.`,
  prerequisites: [],
  levels: [
    {
      id: 'lvl-nmcmfvrgv',
      name: 'All Levels',
      categories: [
        {
          id: 'cat-s1jsyaghu',
          title: `Web Fundamentals`,
          modules: [
            {
              id: 'mod-ux0f29mom',
              title: 'Concepts & Implementation',
              topics: [
                  {
                    id: 'top-oeo40vwwp',
                    title: `What is React?`,
                    subtopics: [
                      {
                      id: 'sub-5dnovykbj',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-ebimxkwwx', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-4mj3asj57', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-wp8bxf490',
      title: `What is React, and what does it mean that it is declarative?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `React is a JavaScript library for building user interfaces out of reusable pieces called components. Instead of changing the page by hand, you describe what it should look like for the current data, and React updates the screen when the data changes.`,
      detailedExplanation: `React was created at Facebook and open-sourced in 2013. With plain DOM code you write imperative steps: find an element, change its text, add a class, remove a node, and keep all of it in sync with your data by hand. In React you write components, functions that take props and return a description of the UI, usually written in JSX. When a component's state or props change, React calls it again to get the new description, compares it with the previous one, and applies only the necessary changes to the real DOM. The UI becomes a function of state: the same state renders the same output, which makes behaviour easier to predict and test. Data flows one way, from parent to child through props, and children request changes by calling callbacks passed down to them. React itself covers only the view layer; routing, data fetching and server rendering come from libraries or from frameworks such as Next.js, and the same component model is used for mobile apps through React Native.`,
      interviewAnswer: `React is a JavaScript library for building user interfaces from components. It is declarative: a component returns what the UI should look like for its current props and state, and when that state changes React re-renders the component, compares the result with the previous output and updates only the parts of the DOM that changed. Data flows one way through props, which keeps updates predictable, and because React handles only the view layer, frameworks like Next.js add routing and server rendering.`
  }
                      ]
                      }
                    ]
                  },
                  {
                    id: 'top-ym2qo8wr8',
                    title: `Why use React?`,
                    subtopics: [
                      {
                      id: 'sub-8737ywgr3',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-75i4zzlhj', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-mouzczvov', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-w88pg8q3a',
      title: `How would you set up a new React project today?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `Use a tool that sets everything up for you. For a full web app with routing and server rendering, start with a framework like Next.js; for a simple client-side app, start with Vite and its React template.`,
      detailedExplanation: `A React project needs more than the react package: JSX (and TypeScript, if used) must be compiled to JavaScript, modules must be bundled for the browser, and development needs a fast dev server with hot reloading. The React documentation recommends starting new apps with a framework that also provides routing, data fetching and server rendering, such as Next.js (npx create-next-app@latest) or React Router in framework mode. For a client-side single-page app, or when adding React to an existing setup, a build tool such as Vite (npm create vite@latest with the React template) gives a dev server and optimised production builds with little configuration. Create React App, the old default, was deprecated in February 2025 and should not be used for new projects. Most teams also add TypeScript, ESLint with the React hooks rules, and a formatter. Know the difference between the development server (unminified, with extra checks and warnings) and a production build (minified, optimised bundles), and measure performance only on the production build.`,
      interviewAnswer: `For a production web app I would start with Next.js, because it adds routing, server rendering and data fetching on top of React, which is what the React docs now recommend. For a purely client-side app or a small internal tool I would use Vite with the React and TypeScript template. Create React App is deprecated, so I would not use it for anything new, and I would set up ESLint with the hooks rules from the start.`
  }
                      ]
                      }
                    ]
                  },
                  {
                    id: 'top-9gf8ett6j',
                    title: `History and Ecosystem`,
                    subtopics: [
                      {
                      id: 'sub-zagzr9vri',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-tpvt5uo4x', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-u31uxa381', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-4t7w87o7y',
      title: `What changed in React 18 and React 19?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `React 18 changed how updates are scheduled, so React can batch more updates together and keep the page responsive during heavy rendering. React 19 added built-in tools for forms and async actions, and made Server Components stable.`,
      detailedExplanation: `Hooks arrived in React 16.8 (2019) and let function components hold state and side effects, which is why modern code rarely uses classes. React 17 (2020) added no major developer-facing features but introduced the new JSX transform, so files no longer need to import React to use JSX, and attached event handlers to the root container instead of document. React 18 (March 2022) introduced the createRoot API and concurrent rendering: React can prepare a render, interrupt it for more urgent updates, and resume later. Features built on this include useTransition and useDeferredValue, automatic batching of state updates everywhere (including promises and timeouts), and streaming server rendering with Suspense. React 19 (December 2024) added Actions, async functions used in transitions and form actions that track pending state and errors, with the hooks useActionState and useOptimistic and useFormStatus from react-dom; the use API for reading promises and context during render; ref as a regular prop for function components; rendering title, meta and link tags from components; and stable Server Components and Server Functions, which frameworks such as Next.js build on. React 19 also removed legacy APIs such as ReactDOM.render and string refs.`,
      interviewAnswer: `React 18 introduced createRoot and concurrent rendering, which lets React interrupt and prioritise renders; that powers useTransition, useDeferredValue, automatic batching of all state updates and streaming server rendering with Suspense. React 19 added Actions for async form handling with useActionState and useOptimistic, the use API for reading promises and context, ref as a normal prop, and stable Server Components. It also removed legacy APIs like ReactDOM.render.`
  }
                      ]
                      }
                    ]
                  },
                {
                  id: 'top-gwmzdfbyw',
                  title: `HTML`,
                  subtopics: [
                    {
                    id: 'sub-3rad55np5',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-9xcfhctj1', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cjzbvm7uf', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-7bg5bojnl',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-9vszivb4a', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-v9zumugy9', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-l8vkurkj0',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-e3q3e2x13', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-vmu8kk8gq',
                  title: `CSS`,
                  subtopics: [
                    {
                    id: 'sub-f75goaw71',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-pzz700eg9', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-k5jb3k5ac', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-khoa7jjq0',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-moutrsbhl', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cof6nbya4', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-tmlhb2cob',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-aaay8h49e', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-s7rk7e1k7',
                  title: `Responsive design`,
                  subtopics: [
                    {
                    id: 'sub-y9xrr3ut4',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-syq2ycdez', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-pqpzitox9', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-0nxlvsebm',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-9d20o7yuq', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-gsvreu3z1', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-21la0lga9',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-xlba7eq2d', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-nzj2ewumb',
                  title: `Accessibility`,
                  subtopics: [
                    {
                    id: 'sub-owvkpivjl',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-4q3gi3z24', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-zpgphgbw9', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-vmqlkoabm',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-j9tdopj6o', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-bft0lccoo', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-9cw2ypupi',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-8xje8j3m0', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-ksl2hp5n5',
          title: `React Basics`,
          modules: [
            {
              id: 'mod-rycdfwv7w',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-of0bk3you',
                  title: `JSX`,
                  subtopics: [
                    {
                    id: 'sub-8d1ovogqs',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-iaumqkgyr', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ne8djfevc', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ca5slxjuc',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-q33n616hr', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-92hdyrubu', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-kww8tbfma',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-cafsmm1vv', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-smge3r2g0',
                  title: `Components`,
                  subtopics: [
                    {
                    id: 'sub-ttodnspec',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-87ouo6vke', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-acce73uzt', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-zg0sb5hp8',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-5ngoqc67z', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-25lmswjwh', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-xbkisyv77',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ffibwxb1a', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-2kynrlkvy',
                  title: `Props`,
                  subtopics: [
                    {
                    id: 'sub-uvxp8vseu',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ucu6l7jff', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-axb8rm9sd', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-80sqgzyh4',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-kjdgjl2n9', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-fdetair1l', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-bhdqse0n5',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-58et0y0ho', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ruq39ie6d',
                  title: `Rendering`,
                  subtopics: [
                    {
                    id: 'sub-687b584ah',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-faw1bdmz9', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-56fzepubo', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-apfw0hxoh',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-hfakciisi', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-qqaubwjy2', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-bki54tx86',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-cbfyxvc4n', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-m8vcse1fr',
                  title: `State`,
                  subtopics: [
                    {
                    id: 'sub-qkgtj9u89',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-0ny0oqr88', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-tg51iooo5', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-tux7g1rig',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-0kdm6s66g', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-gv9ust5yx', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-erc4w3kuw',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ddqc7ldw2', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-2azuma650',
                  title: `Events`,
                  subtopics: [
                    {
                    id: 'sub-pmto0erch',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-yw9co8ozx', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-wp8oxr7oc', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-voyxksnqc',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-zswbm10tv', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-vk8923cdu', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-afhzy0y2h',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ueyvu407z', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-b1eso1gux',
                  title: `Lists`,
                  subtopics: [
                    {
                    id: 'sub-wzhu81515',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-mxx756pov', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-4v8fff89x', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-am2s9286i',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ngv2isla8', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-sqayaqlzx', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-wrvtkmapx',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-eyv2j762u', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-udzemxyk0',
                  title: `Conditional rendering`,
                  subtopics: [
                    {
                    id: 'sub-xi0jtphx3',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ihmczgvlp', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-uvbzlycxy', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-w8ussxmrk',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-phq4rwg8z', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-fwzo6l3gc', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-t37cjb42u',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-p0dp4f631', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-wtrpr5mtw',
                  title: `Forms`,
                  subtopics: [
                    {
                    id: 'sub-j3tbdtdsp',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-qi67x3i5p', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-e5bt6944y', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-sp36plodk',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-7vdrcopdb', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-nbujwjsi0', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-onuh1du87',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-w9xk0kl22', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-douzyv1un',
                  title: `Validation`,
                  subtopics: [
                    {
                    id: 'sub-noswp0p0a',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-dmpkif4fy', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-5ervakf0o', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ifb9c5bv5',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-9bkhw3wei', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-9ntm4kg1c', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-fump76aib',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-mzyfyscio', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-ctsdy3ox9',
          title: `Hooks and State`,
          modules: [
            {
              id: 'mod-cmoatgz5c',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-gwvimd13x',
                  title: `useState`,
                  subtopics: [
                    {
                    id: 'sub-sgdwwdhd2',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-vswfx5oi1', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ye0dlvm1s', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-rb90esmxr',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-73n3hd245', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-0m126wlfi', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-0zaw8ofmk',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-yyy0136mf', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-nsh5igbnx',
                  title: `useEffect`,
                  subtopics: [
                    {
                    id: 'sub-485pj4rb4',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-m7jaato4d', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cp4eyj593', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-2p5d66em4',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-stsxw3qzi', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-dndi7f1dk', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-3jrz476yl',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-bj6z4t0el', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-zu3ap1icn',
                  title: `useRef`,
                  subtopics: [
                    {
                    id: 'sub-l1sszfsc6',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-vkvfyzugd', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-wl12d5aii', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-1fd4ah4o9',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-1ntam0a7o', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-p2myy9y6n', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-pza9qf79k',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-xo6zvm5jk', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-dkcr926dk',
                  title: `Context API`,
                  subtopics: [
                    {
                    id: 'sub-9jcyrhrl3',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ffpdupkp6', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-x5hfwkjig', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-wpnn3mgt2',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-5wvst5n2c', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-08dbzk274', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-6h73obiyf',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-9hmx2c6ia', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-6vify5k0i',
                  title: `Custom hooks`,
                  subtopics: [
                    {
                    id: 'sub-mydpueuxj',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-r6xgqb3jx', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-0m63hgwxr', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-z1w7ztn13',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ta1fcrx27', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-s9cxog832', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-iuihbqw3q',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-gh4hmtnzs', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-cevq559hu',
                  title: `Component composition`,
                  subtopics: [
                    {
                    id: 'sub-1bq30q6cn',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-z454s753z', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-a5s8mdq95', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-jfm9wdhj6',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-aj3bu4ng4', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-tcgiva8ch', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-hej875s32',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ql6tkgxkn', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-v170bis5e',
                  title: `State management`,
                  subtopics: [
                    {
                    id: 'sub-siz9029rv',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-r2wap5ti3', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-v5o8r0otx', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-qw7ekwcrc',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-f2pghxokf', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-9089g94a2', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-twvxps4ny',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-e4sdwc6cx', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-u4lpuf33r',
                  title: `Server-state caching`,
                  subtopics: [
                    {
                    id: 'sub-uo7646bmp',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-yqbxfklrx', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-g57qnh1vz', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-xetb9qa2c',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-z8hqvdpmb', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-c3xj9im0f', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ovaoaw11d',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-cliqo8p0z', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-5skfyqtjr',
          title: `Advanced React`,
          modules: [
            {
              id: 'mod-nlnzx8ja2',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-36qvg57np',
                  title: `Routing and navigation`,
                  subtopics: [
                    {
                    id: 'sub-xnsaac9wo',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-l8526vwhf', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-j7x5dzmlg', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-2lo7xmr5x',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-pe5vhta1r', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2qi8xjxa7', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-10wyopaou',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-j4ui12crr', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-24mwb30qb',
                  title: `Data fetching`,
                  subtopics: [
                    {
                    id: 'sub-h2l4qnk6y',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-qksc4lscv', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-owzj1izeb', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-6k0zu3c0o',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-mrlfoaadu', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-be5vpyr8c', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ptvywdp5w',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ubawfd2jw', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-san6eqvkx',
                  title: `React rendering`,
                  subtopics: [
                    {
                    id: 'sub-bpxxoamgz',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-bzhyca53v', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-wf76i5lqy', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-l80u0uit3',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-72n42hnb7', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-0ljy159zs', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-dxfq13up5',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-k4f0okrn3', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-m6es1op4a',
                  title: `Reconciliation`,
                  subtopics: [
                    {
                    id: 'sub-aocj0u0le',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-q34cl3dys', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-kpy41r38m', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-60tyr037l',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-h6grzcyff', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8go5txmtk', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-0yzz0d3dr',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-gefxxf3tx', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-stl68e3f4',
                  title: `Performance`,
                  subtopics: [
                    {
                    id: 'sub-erujinaus',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-x7p5elxxx', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ppefiwroz', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-4gxuwlcqf',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-8s4c781xv', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xu52cr40t', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-43kj2mraq',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-4hpbr7nni', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-mvdoob7rq',
                  title: `Testing`,
                  subtopics: [
                    {
                    id: 'sub-o2jaqflko',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-9nj2mdzbq', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2w14v12y6', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-x83jbg353',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-c701fpza4', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-dv843mwxt', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ofh82tvoe',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ls6cpx5wf', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-8fbewvm1v',
                  title: `Error boundaries`,
                  subtopics: [
                    {
                    id: 'sub-5xoxrwlm2',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-5j26pk7n2', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-b20bmttwf', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-9ds0knuzy',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-w46ae7pl9', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-q9d4360g9', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-iv8jmojvo',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-yaopxshyu', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-v04mrgo53',
          title: `Next.js Fundamentals`,
          modules: [
            {
              id: 'mod-m4ohmahu7',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-oblk0o8y2',
                  title: `App Router`,
                  subtopics: [
                    {
                    id: 'sub-o698wovv3',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-g06gikxo6', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-mc6iy582u', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ep7a2093w',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ib26238z6', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-udpaja9mw', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-4f9f1ul02',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-2uvxcvgq5', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-9bjfeq0b8',
                  title: `Routing conventions`,
                  subtopics: [
                    {
                    id: 'sub-9kkr9w6qq',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-c6abszius', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-bnjei2zii', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-1mhep6f07',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-v8ei2s3za', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xmaiypzz6', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-3tj8o5jyo',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-xgpnkzck6', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-k9kjk5dif',
                  title: `Server Components`,
                  subtopics: [
                    {
                    id: 'sub-4fzq7b8wp',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-9ccvos9bu', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-sqjuchanl', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-qi3e2df5b',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-s6y8iynse', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-t03v5abl5', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-0m6cm8ci1',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-7f6hjkrek', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-4b1i21vo7',
                  title: `Client Components`,
                  subtopics: [
                    {
                    id: 'sub-e19bwnsbr',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-3u6zs8d2d', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-itrap2kyb', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-tlv89nobm',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-qpi28jxil', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-qjyjbgjgl', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-spt0pcaah',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-yocb8pnav', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-rt6tfso37',
                  title: `Layouts`,
                  subtopics: [
                    {
                    id: 'sub-1ucirexkn',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-4r3cj41zb', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-as6uwk7a9', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-vgkhnc3g6',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-1h955v35n', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-72glc09tc', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-w8ebk5ixt',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-zatfmhw2n', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-7cp8akgnc',
                  title: `Loading states`,
                  subtopics: [
                    {
                    id: 'sub-bsw1k4qmt',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-cbelaf78g', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-e3ilxdhkd', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-exks28his',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-70u1mi536', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cly35d05z', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-4bdg7g6k2',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-yuikp6wie', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-6vdx5zcu6',
                  title: `Error handling`,
                  subtopics: [
                    {
                    id: 'sub-dzmhvzmur',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-rloflq9f6', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-a2cmmtl3j', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-9jvzf6hc9',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-tyhs88q6c', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-vmjjxl8mh', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-1n0opv6gk',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-i6jm7wf8z', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-cngsu4gr5',
          title: `Next.js Advanced`,
          modules: [
            {
              id: 'mod-67gkua03y',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-z1km77lsv',
                  title: `Route handlers`,
                  subtopics: [
                    {
                    id: 'sub-roerdvkik',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-snhi2epni', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-zoy78jxl6', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-noukyhorl',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-zkgg0fyrs', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2he1induv', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-3g4l162dl',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-hzfi26fgd', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-oq0whudpe',
                  title: `Server actions`,
                  subtopics: [
                    {
                    id: 'sub-88gi374f6',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-vf68w2ova', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-35y5cob1o', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-wxl71bkbx',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-1p7uo78ry', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-fpsu5l46g', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-p2lzc2k8d',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-izmbjcl7g', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-qeibejxfk',
                  title: `Data access`,
                  subtopics: [
                    {
                    id: 'sub-uy1f0iexl',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-uo3z8q5fi', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-upktfdvdo', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-0nuuh4vdu',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-vdte33tx1', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-15y1h86un', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-lh6kn8dqj',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-7ex6p1gs4', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ho6c3yg80',
                  title: `Caching`,
                  subtopics: [
                    {
                    id: 'sub-f4nox5qey',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-rehc6krea', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-qowl759tu', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-uziqbcllj',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-9zitcrkcb', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-60ktx1ll0', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-xup4j0tfk',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-h8kq8lptq', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-nxiny6rlc',
                  title: `Revalidation`,
                  subtopics: [
                    {
                    id: 'sub-a9vfwyiqa',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-sveyc6dum', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-6o15e89ib', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-m967zsnc5',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-5i6alf5c0', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-t1givcjc6', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-h553em55n',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-w2p8q37bz', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-bao49ddrd',
                  title: `Rendering strategies`,
                  subtopics: [
                    {
                    id: 'sub-edz7rwgqv',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-qjvmx8h8p', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-v04fh2kjj', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-amsc5xcit',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-aiykwrqh6', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-pc9nmonz8', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-s12o8jxb5',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-k7fqwvuo8', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ooe8j2j6v',
                  title: `Authentication`,
                  subtopics: [
                    {
                    id: 'sub-h8pimxk9l',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-5es8j55wq', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-glxdu9vmg', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-7jthlsh5r',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-woxea6km2', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ephspvdvd', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-dmozl506n',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-dlp750pvb', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-zu23i6a16',
                  title: `Authorization`,
                  subtopics: [
                    {
                    id: 'sub-62nulqvch',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-rwb29xz2u', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-yk3rrght1', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-u1aj4w5nb',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-wgq6ptuc2', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-exoombxq3', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-qi676fere',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-p0qvq7hm6', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-gq50jumrw',
                  title: `Database integration`,
                  subtopics: [
                    {
                    id: 'sub-xthszulvm',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-tuaoath2f', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-bcxetzf55', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-65cehdbik',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-sgfm6kbel', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-lf8puat21', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-vnapa6umi',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-gwtzqzdml', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-m4fpunme3',
          title: `Production`,
          modules: [
            {
              id: 'mod-go6v46ntn',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-9xt7aiv96',
                  title: `SEO`,
                  subtopics: [
                    {
                    id: 'sub-vj24v5pmh',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-93g1cgsv1', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-h0iahmftd', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-mqek7e5kg',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-4yqbuoc4u', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-wio4vqsfk', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-d4horunc1',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-9eycnikur', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-lm78jxg3t',
                  title: `Metadata`,
                  subtopics: [
                    {
                    id: 'sub-2pl0nq8pl',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-gz6ft9j5u', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-1ncp16c1b', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-1tdro61o9',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-5cf1adr0j', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-b6y0h3r9d', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-twj7jpnkd',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-dqz0if1ox', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-x0lxp9vdn',
                  title: `Images`,
                  subtopics: [
                    {
                    id: 'sub-ew1dgevhp',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-bsqgdhuih', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-l18herefq', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-i7oja8rmo',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-d0jebzvvc', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-6a8hvu9kb', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-9q51ng2hd',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-sou6ux6gb', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-hh8841aal',
                  title: `Performance`,
                  subtopics: [
                    {
                    id: 'sub-c12kq11w4',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-6qddztdzu', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-o6h0cw4hi', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-babhakpa9',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-wqsq3ifex', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-dn840abyk', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-y0n4se86l',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-armckgwu4', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-awxozvqkk',
                  title: `Deployment`,
                  subtopics: [
                    {
                    id: 'sub-a6ftq9fas',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-0em6eo4wf', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-aobjrusa4', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-po42lo74n',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-gdyhnzeti', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ixupwd688', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-gklojv422',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-4fi54x186', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-gcpo8yvxm',
                  title: `Observability`,
                  subtopics: [
                    {
                    id: 'sub-4nj1yzzkm',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-6hhqr6pa9', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-jfn1zkx0s', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-trind0rcb',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-4xk8fygfx', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-g6bgoztvn', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ksr78akdy',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-f1nuvdols', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-oy6dm7k6v',
                  title: `Security`,
                  subtopics: [
                    {
                    id: 'sub-07uo3nwxo',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-lvsliztir', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-gmpsy1y38', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-cbhu0jugs',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-z010sej4x', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-42aedhvxr', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-eh6744bkd',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-gnzsfs2vd', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-x47hpyhs0',
                  title: `Production-grade projects`,
                  subtopics: [
                    {
                    id: 'sub-zh1pjjznu',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-z3kqjnt18', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-9a0naon67', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-wpe033l7j',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-hvshey80g', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-qp711f75p', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-tczpg693i',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-30iq4cyzr', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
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
