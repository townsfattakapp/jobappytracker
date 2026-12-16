import { CurriculumTrack } from '../../types';

export const trackdsaCurriculum: CurriculumTrack = {
  id: 'track-dsa',
  title: `DSA and Competitive Programming`,
  description: `Master Data Structures and Algorithms from basics to advanced competitive programming levels.`,
  prerequisites: [],
  levels: [
    {
      id: 'lvl-v4fpk3ghr',
      name: 'All Levels',
      categories: [
        {
          id: 'cat-wzog32ki1',
          title: `Programming Foundations`,
          modules: [
            {
              id: 'mod-33heupgyn',
              title: 'Concepts & Implementation',
              topics: [
                  {
                    id: 'top-iqlhbcdow',
                    title: `What is Data Structures and Algorithms?`,
                    subtopics: [
                      {
                      id: 'sub-5pblltarj',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-sgszgu6qx', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-xmbnrxbn6', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-funm0e4mn',
      title: `How do you approach a problem in a live coding round?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `Do not start typing immediately. Restate the problem, confirm the input limits and edge cases, explain a simple solution, improve it, then code it and test it on an example.`,
      detailedExplanation: `Interviewers grade the process as well as the result, so a reliable sequence helps. First restate the problem and ask about input size, value ranges, duplicates, empty input and the expected output format; the constraints tell you the complexity you need (about 10^8 simple operations per second is the usual estimate, so n = 10^5 rules out O(n²) but allows O(n log n)). Work through one small example by hand. State a brute-force approach with its time and space complexity, then look for repeated work you can remove with a better data structure, sorting, two pointers or precomputation. Agree on the approach with the interviewer before coding. Write clean code with meaningful names and small helper functions, explaining key decisions as you go. Finally, dry-run the code on the example and on edge cases, fix what you find, and restate the final complexity. If you get stuck, say what you are considering: interviewers can only give useful hints when they can follow your reasoning, and using a hint well is normal.`,
      interviewAnswer: `I first restate the problem and confirm constraints and edge cases, because the input size tells me what complexity I need. I describe a brute-force solution with its complexity, improve it by removing repeated work, and agree on the approach before coding. While coding I explain key decisions, and at the end I dry-run the code on a normal case and an edge case and state the final time and space complexity.`
  }
                      ]
                      }
                    ]
                  },
                  {
                    id: 'top-4ngjq9ix0',
                    title: `Why use Data Structures and Algorithms?`,
                    subtopics: [
                      {
                      id: 'sub-w8yr5o427',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-e0nmsv8y1', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-2ggkf8f9s', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-efcnd6xfu',
      title: `How do you decide which data structure to use for a problem?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `List the operations the problem performs most often, such as looking up a key, finding the minimum or inserting in the middle. Then pick the structure that makes those operations cheap.`,
      detailedExplanation: `Data structures trade the speed of one operation for another. An array gives O(1) access by index but O(n) insertion or deletion in the middle; a dynamic array (ArrayList, vector, Python list) adds amortised O(1) appends. A linked list inserts or deletes in O(1) once you hold the node, but finding a node is O(n). A hash map or hash set gives O(1) average insert, delete and lookup by key, with no ordering. A binary heap gives O(1) access to the minimum (or maximum) and O(log n) insertion and removal of that element. A balanced binary search tree (Java TreeMap, C++ std::map) keeps keys sorted with O(log n) insert, delete, lookup and floor or ceiling queries. Stacks and queues restrict access to one or both ends, each in O(1). To choose, write down the operations the algorithm performs, estimate how often each runs, and multiply: a loop that does n membership checks is O(n²) with a list scan but O(n) on average with a hash set.`,
      interviewAnswer: `I start from the operations the solution needs and how often each one runs. For fast membership or counts by key I use a hash map or set, for repeatedly taking the smallest or largest element a heap, and for sorted order or nearest-key queries a balanced BST like TreeMap. Then I state the resulting complexity, for example that replacing a list scan inside a loop with a hash set takes the solution from O(n²) to O(n) on average.`
  }
                      ]
                      }
                    ]
                  },
                  {
                    id: 'top-pwsa1hksp',
                    title: `History and Ecosystem`,
                    subtopics: [
                      {
                      id: 'sub-thajc0j5g',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-3nu97ea2k', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-v43ub5d6w', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-20d0xhrj2',
      title: `Which language should you use in coding interviews, and what must you know in it?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `Use the language you can write fastest without looking things up, usually Java, C++ or Python. Know its built-in lists, hash maps, sets, heaps, queues and sorting by heart.`,
      detailedExplanation: `Coding rounds usually let you choose the language, so pick the one you are most fluent in. Each mainstream choice has trade-offs. C++ is fast and its STL is rich (vector, unordered_map, map, set, priority_queue, deque), but you must avoid undefined behaviour, and priority_queue is a max-heap by default. Java is verbose but predictable: ArrayList, HashMap, HashSet, TreeMap, ArrayDeque and PriorityQueue (a min-heap by default) cover nearly every problem, and int silently overflows past about 2.1 × 10^9, so use long for large sums and products. Python is concise, with dict, set, list, collections.deque, collections.Counter and heapq (min-heap only), and its integers never overflow, but it runs slower and CPython's default recursion limit of 1000 frames breaks deep recursive DFS unless you raise it or iterate. Whatever you choose, practise sorting with a custom comparator, iterating over a map, using a heap with custom ordering and reading input quickly, so the language never slows down your thinking.`,
      interviewAnswer: `I use the language I am most fluent in, which for me is Java, and I know its collections well: HashMap and HashSet for O(1) average lookups, TreeMap when I need sorted keys or floor and ceiling queries, ArrayDeque for stacks and queues, and PriorityQueue with a custom comparator for heaps. I watch for int overflow and use long for sums and products that can exceed about 2 × 10^9.`
  }
                      ]
                      }
                    ]
                  },
                {
                  id: 'top-2fofb6p5i',
                  title: `Input/output`,
                  subtopics: [
                    {
                    id: 'sub-qnhshztlk',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-cvqqhhzt4', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-slvn8loci', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-jjhfitzyf',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-wuycw0oti', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-juylgqpal', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-p2ea85yqw',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-43j92z3jj', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-w4349lnn3',
                  title: `Variables and Data Types`,
                  subtopics: [
                    {
                    id: 'sub-h445vvxul',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-6o0kaki2f', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-p6ijnpea9', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-dqz0bacdy',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-gw0kor6ng', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-z5liqgzf6', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-oed0k6nkg',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-mm8nzmyjk', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-07hdzc60i',
                  title: `Operators and Conditions`,
                  subtopics: [
                    {
                    id: 'sub-86g5wisz9',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-8fcy0b8wb', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-1eyw41o8f', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-8una6q1dm',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-glasqok2e', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-lvvbexnt0', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-g8bn8tksb',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-9t2v8pq8i', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-nskpt506z',
                  title: `Loops and Nested Loops`,
                  subtopics: [
                    {
                    id: 'sub-2gdx2b6o2',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-opinzfl2u', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-gsr2jgqtt', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-f8tlyxvke',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-yzi4monpp', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-c74g142ka', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-jm3ykipo9',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ix7xfhn90', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-l4ycx3x03',
                  title: `Functions and Parameters`,
                  subtopics: [
                    {
                    id: 'sub-p96rb2kkm',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-6qeidaaqo', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-9xilyoy81', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-8hcr0esm6',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-rdjfqhilt', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-pqjies11c', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-p5dmruke9',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-5z6cke0oq', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-u239ul9uw',
                  title: `Return values`,
                  subtopics: [
                    {
                    id: 'sub-dji7rumo0',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-e89yxaho4', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-beus0vezq', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-js6fct741',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-iah2duu72', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-lphdmqudq', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-0ok1puaow',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-g7m7h3sa7', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-l39amw0rz',
                  title: `Arrays and Strings`,
                  subtopics: [
                    {
                    id: 'sub-0c8vfgscf',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-cnc7ajnft', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-y8i8pzsp1', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-7duxc501d',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-vycr4tzrl', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-c3q4tbaol', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-s3jca63xs',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-cpr8viff4', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-cwmwdhbek',
                  title: `Debugging and Dry runs`,
                  subtopics: [
                    {
                    id: 'sub-oy08521em',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-uhlctpoyl', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cbym9f5x4', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-9viam3awb',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-f6ijjvt4p', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-q2vrb1s5k', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-8o4x8uu34',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-e7tnq242m', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-iotbevblv',
                  title: `Edge cases`,
                  subtopics: [
                    {
                    id: 'sub-p6kzae032',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-49p2nl1tf', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-eq451eaxd', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-noys6fpqj',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-5z95mjv0h', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8tohpje54', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-9okwlcwvz',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-gdsax2kiu', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-ra81yga7f',
          title: `Complexity Analysis`,
          modules: [
            {
              id: 'mod-7nu3b9pbx',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-v544dvr22',
                  title: `Time Complexity`,
                  subtopics: [
                    {
                    id: 'sub-b7ue1tloh',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-5gkrualyy', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-5y2ccvhx6', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-p78ia6k6p',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-nv4412le6', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-d97gefk7j', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-qoda98o84',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-h6xx1mus1', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-efmzy7exy',
                  title: `Space Complexity`,
                  subtopics: [
                    {
                    id: 'sub-hfo8uzfp9',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-nmy42d3n6', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cgk8l26ad', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-dk3tzq0om',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-5n2f8q9fg', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-yv7ujcim5', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-xfwk7xu0h',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-flhuugd6q', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-kdbmzys6e',
                  title: `Big O, Omega, Theta`,
                  subtopics: [
                    {
                    id: 'sub-lxuwvhnuw',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-6f7xqzfab', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-x3qduzkty', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-za41079uy',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-2a1c481tq', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-t1c8fjbbz', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-8mmyn8ngk',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-s6d86ca2t', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-p96l3mvg6',
                  title: `Best/Average/Worst case`,
                  subtopics: [
                    {
                    id: 'sub-f81zjrmdx',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-l51bifzh8', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-93bpemnqt', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-cer1qnw2j',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-99x3khurk', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-zxgduz0bk', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-xhfa2dmdq',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-r60h5hluj', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-zzirxysqy',
                  title: `Loop analysis`,
                  subtopics: [
                    {
                    id: 'sub-6fvo7wwhh',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-c1jv3e73o', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hxtjtjwyk', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-92y3zpdjs',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-xlijy3b9e', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-wkq5v5xb0', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-fc7ogppsl',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-n35qys4dl', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-166wcqzj7',
                  title: `Recursion analysis`,
                  subtopics: [
                    {
                    id: 'sub-6yvmbfbeb',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ttuiky8z0', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-wcis0m6t8', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-pft9z4iff',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-xp8tkz287', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-6w15n15uf', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-2smfn68k4',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-gb0jbi5zi', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-yjp61cvqj',
                  title: `Recurrence relations`,
                  subtopics: [
                    {
                    id: 'sub-q0717rvgs',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-q08h4mgmx', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2zo97fj70', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-pzxp3msab',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-th12mu82l', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-da515iwjr', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-84ei5m2uu',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-n01742iq8', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-diy20x4my',
                  title: `Amortized analysis`,
                  subtopics: [
                    {
                    id: 'sub-92p05mqqi',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-hls162i9t', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-6l987wg9h', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-phgyh22qb',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-0cuuwvzzc', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-0ghdfn0qz', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-w4ueddf7s',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-p1kobnpa9', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-61551my6z',
          title: `Arrays`,
          modules: [
            {
              id: 'mod-po1w6zaio',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-uyfn2zc2g',
                  title: `Array representation`,
                  subtopics: [
                    {
                    id: 'sub-jv2446uwo',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-0e0i127aw', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-6lod57lgt', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-2bd9wqs7l',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-pgqq4y3d6', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-eykmepzlv', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-8gsep2lvd',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-jb438p41n', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-k8fu0j3s4',
                  title: `Indexing and Traversal`,
                  subtopics: [
                    {
                    id: 'sub-nweeva75c',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-xs40bukor', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2acr8jc00', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ju4lcgif2',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-47s4kae3d', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-z5j8jsakc', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-a0q3t5fx6',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-vtszbtk2e', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-s8an5rl4d',
                  title: `Insertion and Deletion`,
                  subtopics: [
                    {
                    id: 'sub-khdk1hefi',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-3lusf3e44', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-tdjcav084', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-cnrl4dkzv',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-mdx21tmoe', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-9udb3casx', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-zkpc9rdju',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-8b3fp4iaf', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-xlamfhep9',
                  title: `Searching and Min/Max`,
                  subtopics: [
                    {
                    id: 'sub-0uyl1qb26',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-7tg0sh1y2', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-w1snwftak', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-wysaenira',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-h54wdflnd', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ddw55mqff', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-xbs33zggv',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-0b42l037g', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-mx3i0b9vw',
                  title: `Frequency counting`,
                  subtopics: [
                    {
                    id: 'sub-i9n5xbs2a',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-uni8kidaf', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-fdqs9jnav', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-t0yiqpu3d',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-aa16vciim', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-avvfdb654', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-b89yegh2k',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-cjd7nb7zi', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-z2mkr3nge',
                  title: `Reversal and Rotation`,
                  subtopics: [
                    {
                    id: 'sub-ne6gwsr95',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-x2k7v4vrl', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-a1oxpcquw', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-jhsmv4q3d',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ss6nf6opx', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7lmtv6qyc', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-xazkeucxe',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-q0zfp0683', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ecyqd2uhk',
                  title: `Merging and Sorted arrays`,
                  subtopics: [
                    {
                    id: 'sub-5vdu2hhyp',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-kcoatl7u6', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-upip1o7ay', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-prlnas5rr',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-1r9k5i693', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hs265c9jf', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-lvliu489y',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-hfwjqu9wv', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-j7cdiuapl',
                  title: `Prefix/Suffix sums`,
                  subtopics: [
                    {
                    id: 'sub-ysqu5q9fy',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-k9ydsp37n', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-4cu95iimm', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-5mq425cj8',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-n6zwuqfek', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-mhpbdpvj0', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-r128cjsnm',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-m5ihwewd0', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-1bncbatug',
                  title: `Two pointers`,
                  subtopics: [
                    {
                    id: 'sub-7kj7snnd7',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-y9sapzey6', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7tdvp50b6', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-so0vr2lgx',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-kb9d6s2eo', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-nycvis5uq', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ewgq8bkf1',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-78xjecuws', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-g1sg88mte',
                  title: `Sliding window`,
                  subtopics: [
                    {
                    id: 'sub-wxqhsc1nj',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-dip3bkp6j', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-zswtbv5f4', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-u2cfcqal8',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ruocfbtt3', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-0w2dadpes', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-rx5k2g61j',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-zic78by5z', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-fn70ufb60',
                  title: `Kadane's algorithm`,
                  subtopics: [
                    {
                    id: 'sub-9z3v2notz',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-dule2rtmv', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8cackachu', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-v1hk61ozs',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-678y363z5', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-a362sp7hl', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-7y881wyn3',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-dfc7xpd9d', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-tv9nbhxsj',
          title: `Strings`,
          modules: [
            {
              id: 'mod-okb7zg2zz',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-4d9ptspnw',
                  title: `Character operations`,
                  subtopics: [
                    {
                    id: 'sub-k7enoqkw2',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-e3zwmkvk5', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cpc1myidp', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-2w653oqmj',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-35s3zhw5x', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-wj37ldka3', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-s413ctrr0',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-feg7wzqk4', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-niem0lilv',
                  title: `Traversal and Reversal`,
                  subtopics: [
                    {
                    id: 'sub-lvk9s9vor',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-9twr9rlrj', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-dw6ao0slw', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-onxp0zvk9',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-liklhad4f', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-4qww1pwo6', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-l9g1ieaw3',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-6y2o1o2mo', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-tl9ffe1h2',
                  title: `Palindrome and Anagrams`,
                  subtopics: [
                    {
                    id: 'sub-xnkjvr8yx',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-pwa6bxyc2', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-3rx4xtlh9', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-1fwtt9jqu',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-txpg2gdfo', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-rhf5oru3s', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-qy78p9s7w',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-wqly4faqi', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-us7595ded',
                  title: `Frequency maps`,
                  subtopics: [
                    {
                    id: 'sub-zgwmufzks',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-54zzmlnn6', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hyzygtqle', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-oc6343ako',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-a7yjz7j6q', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-tv59t75wp', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-gp7g6mq9n',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-gbtv0iz1o', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-m2uy66ykt',
                  title: `Substrings and Subsequences`,
                  subtopics: [
                    {
                    id: 'sub-hbypu049d',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-70twvs93x', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-vemx78dvw', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-uci1s9jdc',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-fs55yrkk2', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xm36oeahg', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-scwu5wh58',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-u9zcg2h0a', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-qipbyqi2i',
                  title: `Pattern matching`,
                  subtopics: [
                    {
                    id: 'sub-zrofz7141',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-bkeyiw325', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-z1962tknc', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-y0m34fi2f',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-2x19r6wyl', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-3g1lbf7eb', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-46q0buv1i',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-m7a7us9jb', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-h4xlpb5az',
                  title: `String hashing`,
                  subtopics: [
                    {
                    id: 'sub-32n4dbmvz',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-yihyv9877', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-iyr3vnrgi', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-82ew5x702',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-xf3h2bl6i', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2ggtvb71h', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-hi3sjk99m',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-aive8m1o3', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-flv12qjnu',
                  title: `Sliding window`,
                  subtopics: [
                    {
                    id: 'sub-6rsw3k1eb',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-yshwcy2rq', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-qwudvpdw4', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-lsj5xrodw',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-t5ack1klt', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-nhrth9lku', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-nyk26c9dx',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-5xjmdisn3', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-pg7yeugzm',
                  title: `Two pointers`,
                  subtopics: [
                    {
                    id: 'sub-20kujrqya',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-d5cxkj9pv', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8tzywvzyy', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-i5eshhu2v',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-9lb0c8uez', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-bk7q3zhj7', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-pn3a8f5sl',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-q4bl62fn1', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-mndas7r4z',
          title: `Hashing`,
          modules: [
            {
              id: 'mod-wwiva740d',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-xbz3ve8i8',
                  title: `Hash functions`,
                  subtopics: [
                    {
                    id: 'sub-pef2lciw6',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-pkpwkust4', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ypa5ayek9', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-rhyzrquc5',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-e96jsmk9b', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-0bakmxrct', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-1kszx2ue8',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-syfewfak5', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-8j8gabg9v',
                  title: `Hash tables`,
                  subtopics: [
                    {
                    id: 'sub-m08tlef0s',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-3bf48mw8t', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ronip51lj', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-llrnjlgs0',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-1feq0idv3', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-y0hky2dl3', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-1p1cew8an',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-rwq1a1nb6', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ypl0sl81k',
                  title: `Sets and Maps`,
                  subtopics: [
                    {
                    id: 'sub-ae7hxidl8',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-bzjr15qdy', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cwfwxze6v', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-xsryzvles',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-7x46h744g', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-tutd3zfug', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-pe6ejrg6g',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-guczr3xjq', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-e0i8xn04l',
                  title: `Collisions`,
                  subtopics: [
                    {
                    id: 'sub-gayhrh1o6',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-xcgn8bmur', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-s8uuu3o5o', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-prfhkd92p',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-nhz1jwimw', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-r0d6hx80s', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-bt08hh8qj',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-cjp6mc7n8', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-en143n53i',
                  title: `Frequency counting`,
                  subtopics: [
                    {
                    id: 'sub-gpa5kjobp',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-zah29whmr', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-y8oa4un1p', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-qehkht1qv',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ljrpbt577', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-waxtuvk45', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-z6pa2viba',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-bo4kchsfs', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-mstb31ewd',
                  title: `Duplicate detection`,
                  subtopics: [
                    {
                    id: 'sub-6ened67pp',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-nnp0j5rng', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-f56ohyxmo', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-8lxjmv4fo',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-9gc4hw09x', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-qwg6k79qe', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-v26mb1bzz',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-4056zzko3', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-hztojtuaa',
                  title: `Lookup optimization`,
                  subtopics: [
                    {
                    id: 'sub-5pen601nr',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-aeyj1ef4h', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-q3aykujec', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-da89ksof0',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-it9n23jja', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-b5idm5wlf', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-u8u60azut',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-mpqy66b7a', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-fpqdu48yk',
                  title: `Prefix-sum hashing`,
                  subtopics: [
                    {
                    id: 'sub-iqsffhy0p',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-8an32z2kd', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-zuezotf3s', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-422c2r5yt',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-vmwsdp0dg', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ie0mzm3aw', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-hhmqko3o9',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-dtenzw7er', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-6vcix0u68',
          title: `Sorting`,
          modules: [
            {
              id: 'mod-jzz0g26ij',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-84eayamds',
                  title: `Bubble Sort`,
                  subtopics: [
                    {
                    id: 'sub-0himgq2zt',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-bsxcgz9bw', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-jty160uf5', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-vf8vkr64w',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-cppf1qk6a', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ygngdsib8', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-36awmi5oz',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-kog1v5tks', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-bcrbbkdhc',
                  title: `Selection Sort`,
                  subtopics: [
                    {
                    id: 'sub-22ma78p8k',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ocdt5lett', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-07z66q8v0', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-hchiec01p',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-d2efttnr5', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-os60f9sfv', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-sw6f31gj7',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-qwsya38b0', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-zde3h6wsz',
                  title: `Insertion Sort`,
                  subtopics: [
                    {
                    id: 'sub-4fxbyf2wy',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-vszfzp4i2', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hz7nju02n', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-8p8lzui8v',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-5063mv172', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8qdacic5y', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-6czt5zbw4',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-abc4nx3ec', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-vty47nlk3',
                  title: `Merge Sort`,
                  subtopics: [
                    {
                    id: 'sub-r6eunw5rs',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-2j3d6ra44', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-bnwvwg1x6', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-wexnvdg3z',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-05j0tma99', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ws0ph9j56', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-7x0vj5ws0',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-emcmd3ppi', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-18cof0sdz',
                  title: `Quick Sort`,
                  subtopics: [
                    {
                    id: 'sub-nif7o0cvl',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-lmetecq7k', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-6fvzz1r36', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-c6b32b5gu',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-qch25sxqb', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-oqyt7bnpr', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-pzwhyxm3s',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-dbjnf8kvd', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-sx03hqu6q',
                  title: `Heap Sort`,
                  subtopics: [
                    {
                    id: 'sub-27xap5e3r',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ocwkq9rxr', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ytd2jjwfg', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-x9xhsh8ay',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-diay52i3o', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-fp3vt7v6b', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-oouc66pbh',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-9lgnobvhk', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-k80wcxbyp',
                  title: `Counting and Radix Sort`,
                  subtopics: [
                    {
                    id: 'sub-elsm5lfov',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-nkyzdkg9h', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-zwjneev7y', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-yjia07nfc',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-cqvvmmur5', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-j9ht4r8i2', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-cuyq1a3gg',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-8wtscigde', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-jmommv2fp',
                  title: `Stability and In-place`,
                  subtopics: [
                    {
                    id: 'sub-2kyxfa1n6',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-poo2nc5hk', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-0z6kjxu3t', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-qf3x9sl3k',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-t03hh4psy', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-if5wrblhi', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-q4p41ae08',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-gdet0rdsi', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-wl2izxn4f',
          title: `Searching`,
          modules: [
            {
              id: 'mod-wwkrmwy0s',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-4bay1z40f',
                  title: `Linear search`,
                  subtopics: [
                    {
                    id: 'sub-k47uukr7t',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ox2ttma2w', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-m60g06ngk', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-k6302c05q',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-26iadou7g', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-zkmhmephf', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-updv7dson',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-y46h8bs85', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-16fhv1si8',
                  title: `Binary search`,
                  subtopics: [
                    {
                    id: 'sub-nllaqbzxs',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ex81n1ebh', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-vqgllow63', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-zrjxy2e8z',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-3ldlx51y1', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-4u4tagq1j', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-lyq0r4156',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-mjfhbaq9x', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-5ibebjcts',
                  title: `Lower/Upper bound`,
                  subtopics: [
                    {
                    id: 'sub-aanwsaytz',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-qdjrz914g', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-rx481rvwc', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-wbcw16n0h',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-lsjw5bojh', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7cc9f84ff', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ts3pttjpx',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ul5n1gtgd', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-nnqrvvixu',
                  title: `First/Last occurrence`,
                  subtopics: [
                    {
                    id: 'sub-fmnfctpy8',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-45fjhu1pc', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2xjl5nax4', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-9byjxv1p4',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-fqlk9b88l', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-q5n7chv43', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-5mzy4ks61',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-u5ghaq4x5', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ulfe5zsy6',
                  title: `Rotated arrays`,
                  subtopics: [
                    {
                    id: 'sub-ty7artprm',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-3ov0vz926', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-3e1vdhn4i', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-54cchm3mu',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-4oqj2j62a', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cgo13pqaw', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-zjny0ywn0',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-r99q8a3rr', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-bru3wn76r',
                  title: `Binary search on answers`,
                  subtopics: [
                    {
                    id: 'sub-oiq11kh82',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-m860t5loz', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-aauaril77', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ka5jxy7kd',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-va8j236eo', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-rjbuyqos1', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-8pjry660m',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-payquedjw', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-iwxi23tnl',
                  title: `Monotonic predicates`,
                  subtopics: [
                    {
                    id: 'sub-1lyrwwxde',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-5iivhl7tz', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-oiieajt62', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-q0tp7z4lu',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-5tv0t50pr', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-95285twoo', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-1fok0tzst',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-2in2rhv7m', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-jmrlilwp8',
          title: `Linked Lists`,
          modules: [
            {
              id: 'mod-tikuuql5w',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-5lm2jboou',
                  title: `Singly linked lists`,
                  subtopics: [
                    {
                    id: 'sub-s4xhl0out',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-xveutadtc', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-j19ymz0q6', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-7gjdky8s8',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-mn1gkyyck', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-47fe936h2', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ie8inranr',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-k6txud88m', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-jl0awqskg',
                  title: `Doubly linked lists`,
                  subtopics: [
                    {
                    id: 'sub-hk729jr9m',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-tw2yg9xsl', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-bqnutb5wt', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-42dga2j5g',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-63x656v7q', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-jhpz9vav7', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-sejzkusky',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-neqwna93q', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-18kjrnbmk',
                  title: `Circular linked lists`,
                  subtopics: [
                    {
                    id: 'sub-v5z1lwlsd',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-irzmh7tvn', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-1nu94w25g', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ppa0cksxe',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-gt4frvntg', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2ye3lux10', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-eu0oee7r3',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-grf1n3ymt', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-w58g3f2aq',
                  title: `Traversal and Insertion`,
                  subtopics: [
                    {
                    id: 'sub-4mapk0pnl',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-h75owlak4', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-y71zlmxgq', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-7pb03fenz',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-fxqgzie4g', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-el5i97yll', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-vr6dlvk8y',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-o94vipk93', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-lwuc0yk69',
                  title: `Deletion and Reversal`,
                  subtopics: [
                    {
                    id: 'sub-950uy706m',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-pp2rtqkvy', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-gjuj2k5rc', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-sry9ailb6',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-048rqxmsp', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ryktjw0ie', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-1umzd6am0',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-bz2m19huv', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-5vngh4ykm',
                  title: `Cycle detection`,
                  subtopics: [
                    {
                    id: 'sub-0r4jerhrb',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-dw0qah32h', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-bpcvy9vdt', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ezxq41l9h',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-u81f7e3wq', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ihvdz1wmb', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-pmk13rfzv',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-voymqqpwx', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-s18vijdiq',
                  title: `Fast/slow pointers`,
                  subtopics: [
                    {
                    id: 'sub-wi75cl3qn',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-5lu9f25tj', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xlx0ltmag', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-o11o52rb5',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-a2yg5arnm', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8dm1fya06', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-xmjzf1h0g',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-g1t9jacjc', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-3w4ah92om',
                  title: `Merging and Sorting`,
                  subtopics: [
                    {
                    id: 'sub-r7a9509oe',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-giat71nfg', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-rwa6vmkad', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-4xvxc1z1p',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-2485lssye', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-nyf5bvo4t', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-t7b0t2r7s',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-inppftqce', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-qdtih77m1',
          title: `Stacks and Queues`,
          modules: [
            {
              id: 'mod-eyivrw5yi',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-0tsnav716',
                  title: `Stack operations`,
                  subtopics: [
                    {
                    id: 'sub-dfor0vo03',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-kca7f91li', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-6a91amqzm', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-g7ov5qffh',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-thccb0s46', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-e9rzk4gdc', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-4x70q9kif',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-lhasq84xk', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-kfymvzeb0',
                  title: `Queue operations`,
                  subtopics: [
                    {
                    id: 'sub-ryc0nphur',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-g57bi0heu', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-dszj86qlu', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-k6ddnc00v',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-wqiuj1eak', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-lkn5u9om1', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-3ps2u14aw',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-0u4ncggnm', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-io3w7ncy2',
                  title: `Circular queue`,
                  subtopics: [
                    {
                    id: 'sub-qa8ve3itn',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-mzlrn1qdd', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-744m0u8hi', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-3m64s36mk',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-yxhdv35n9', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-9uf2smj48', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-gg9cvqdad',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-6bvvxjya3', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-6r0w091qb',
                  title: `Deque`,
                  subtopics: [
                    {
                    id: 'sub-pxtvf3i01',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-it9e46sn6', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-qeejjc6jp', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-mumkz9ilb',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-akci11qxc', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-omrknz5fj', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ipra4kc25',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-fpdeob6lg', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-t047dbaol',
                  title: `Monotonic stack`,
                  subtopics: [
                    {
                    id: 'sub-yncw14lew',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-zwb6ngt3n', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-1qu292i8o', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-pdq6h5uqj',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-p0kg6z09s', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hpoj7lq8j', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-3algbr59h',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-4116w37n6', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-j9kj9cb1h',
                  title: `Monotonic queue`,
                  subtopics: [
                    {
                    id: 'sub-j0ptc5ctf',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-s5uo9ze8j', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-iackorqbo', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-joytvf67r',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-1r16xt8t7', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-gwkzdkd9e', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-4ulgh999j',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-l488eo79i', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-3kaffqlon',
                  title: `Next greater element`,
                  subtopics: [
                    {
                    id: 'sub-pr33h93j0',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-a1mlwa49w', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-15k8joiyu', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-qxprukwxp',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-dvceh0e4e', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-f930cl53o', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-1sid3j6z9',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-itygyvk5w', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-qseltg7ia',
                  title: `Balanced brackets`,
                  subtopics: [
                    {
                    id: 'sub-qoq458xbe',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-30ka11m4j', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-idz6v4elr', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ky7s9fe29',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-0rq7cg0rc', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cxw05w8sd', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-6tqf2ub4t',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-383ym7ky2', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-681mm9weq',
                  title: `Expression evaluation`,
                  subtopics: [
                    {
                    id: 'sub-doepiwry2',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-m0waniddo', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-d8ygb5dhk', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-3bbrl8o88',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-bllbvbdw5', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-0giydewe7', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ecbrdc9ub',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-wsc2fwffn', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-m6w5puhpr',
          title: `Recursion and Backtracking`,
          modules: [
            {
              id: 'mod-7vmkycfqk',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-o9i8dw1is',
                  title: `Call stack`,
                  subtopics: [
                    {
                    id: 'sub-br94zfb5r',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-nw12uca8f', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-djczwrbtw', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-tscn3ufw5',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-kyyiz438n', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-e3invq1cv', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-4nmxswlia',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-9tzcmjc18', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-s135dsj6j',
                  title: `Base cases`,
                  subtopics: [
                    {
                    id: 'sub-zhdrswlr1',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-u3zbshvld', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-spaxl7qqu', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-i9euohrx3',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-73hqylp92', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-42srimd14', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-vdg8xu0bw',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-rfeoq0znl', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-2xpykz4na',
                  title: `Recursion trees`,
                  subtopics: [
                    {
                    id: 'sub-yk9cyisc3',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-7zjxbzti7', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-wwy9ianev', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-y1cdjmx09',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-wjhkzwqys', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-jzthp94e1', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-n0wc6kt2f',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-jk94yhgno', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-couy8h4du',
                  title: `Subsets and Permutations`,
                  subtopics: [
                    {
                    id: 'sub-ez1sxpwlp',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-br7hg7fcl', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-34idp3odg', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-85tse8tgf',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-tkrt7g8wr', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cdkz9bcnp', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-1c7xsdlyq',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-gekdh4yd4', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ly0ruyyyt',
                  title: `Combinations`,
                  subtopics: [
                    {
                    id: 'sub-ynyh56mg0',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-yt6kvtt9n', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-w6l9xao9w', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-hgjmndspi',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-3xq4gszvz', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-mjwjjeoj3', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-brfawwfgh',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-matqlkfhx', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-t25dr64hz',
                  title: `N-Queens`,
                  subtopics: [
                    {
                    id: 'sub-di2w705cb',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ufux2r5zj', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-rm2od3e7c', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-zf8mu2nm7',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-h0aro58sy', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-61cofxpc3', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-9ya54kf55',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-dd52jc6ra', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ac17kcv20',
                  title: `Sudoku`,
                  subtopics: [
                    {
                    id: 'sub-rzxe6mo0c',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-nj5hn60br', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cv7r535uh', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ccr2cb93k',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-n5ki84oh6', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cvtpinxza', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-xitz2pah0',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-dyq20haqj', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-g4xdczexz',
                  title: `Constraint pruning`,
                  subtopics: [
                    {
                    id: 'sub-alz80vzep',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-zrpbo43cy', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-b5jaj5n86', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-402nby6xf',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-kstcbc2dr', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-p35ymq2ql', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-cnyn6tt2v',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-6apucqbv1', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-lc3l8dh37',
          title: `Trees`,
          modules: [
            {
              id: 'mod-gg4pf77g3',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-1x9jv8ajh',
                  title: `Binary trees`,
                  subtopics: [
                    {
                    id: 'sub-0p8905ctr',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-krwz6qe1x', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-pzvffgftt', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-oh4v31f1n',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-j9b2y8ve9', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-aehl350mp', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-3iz6rwwht',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-21xhc7xdw', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-7ps1rddd0',
                  title: `Traversals`,
                  subtopics: [
                    {
                    id: 'sub-oxd3ub6ym',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-0sbhxug9a', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-68uslhh8y', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-omfh0wf6t',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-qhisu8ija', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-81s6tf7eq', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-6d96fu388',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ixbsmpem1', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-e7qw5urz6',
                  title: `Height and Depth`,
                  subtopics: [
                    {
                    id: 'sub-9kpuob0as',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-bz96t4r3b', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-m82elbk3w', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-rvi323cuv',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-8c7j3o7gh', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ggoog9l0s', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-5woccpt1j',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-x7r2sz2p7', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-9b56m2nlu',
                  title: `Diameter and Views`,
                  subtopics: [
                    {
                    id: 'sub-f5xre1jvr',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-eddxk7e9w', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-y07nv3e6g', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-3jaulapcy',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ot77vvzxo', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-18y612gg7', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-0q6gm5mru',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-uk8iev68y', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-p0q1y80hj',
                  title: `Balanced trees`,
                  subtopics: [
                    {
                    id: 'sub-wsh70yyox',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-gzpfii9kn', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-3oadvnbb7', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-fljrn3odj',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-w4vey2fd7', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-3n9ueg7iv', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-0ku5ur0b2',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-3pji09tc0', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-hv7h4qrwj',
                  title: `Lowest common ancestor`,
                  subtopics: [
                    {
                    id: 'sub-90l2n123i',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-9dck1vyau', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-zlbj55390', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-9cg0tjqv2',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-rwm25yom8', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-nww6tuwng', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-awl1vmz6u',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-m6byn1zt6', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-twbp6aoya',
                  title: `Tree construction`,
                  subtopics: [
                    {
                    id: 'sub-1sffk9vqp',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ms2bh4jiw', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-qmc9g2bl5', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-y0f6yhi13',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-1vctphl3r', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-j4pie9arj', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-3jptt6dqj',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-o2mz8gpya', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-1pqhdh569',
                  title: `Serialization`,
                  subtopics: [
                    {
                    id: 'sub-r3japuksv',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-kdnux3ixl', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-94tfushtr', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-pkq74susp',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-hnxuh8ahy', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-bzav6377z', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-q8b18f1n1',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-46kjvs6h1', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ks1l9oo4n',
                  title: `Tree DP`,
                  subtopics: [
                    {
                    id: 'sub-ibyj72vz3',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-fugtgtdcj', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-19bvusyqc', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-8w5qfwgdn',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-q1rho0yxe', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-58hg8odws', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-uq13yzegj',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-dr1fjcnsh', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-yo3hg6but',
          title: `Binary Search Trees`,
          modules: [
            {
              id: 'mod-py4a88x1o',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-n5ddz3nv2',
                  title: `BST properties`,
                  subtopics: [
                    {
                    id: 'sub-ni5mi5a63',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-47k2p3lq5', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-x299aogay', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ron0gdsan',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-b09y4hfil', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-g3csus2rl', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-df8jft3bb',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ygvezjzt5', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-fgskyuzpo',
                  title: `Search and Validation`,
                  subtopics: [
                    {
                    id: 'sub-ops40ljcd',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-dmdv3dlbi', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-yu54gjs5f', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-n7jjry6p6',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-6z1i8d9gf', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-30r82nbrm', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-5d9fwd8d3',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-574bxr29p', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-c8o0voo9w',
                  title: `Insertion and Deletion`,
                  subtopics: [
                    {
                    id: 'sub-15nncb9e9',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-d1a4emu0h', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-e32xuqdcn', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-5l3jrxhsb',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-4djjcumke', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8h8jdlhkv', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ppma4bv2m',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ck66bfexp', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-wf3uc17mc',
                  title: `Predecessor/Successor`,
                  subtopics: [
                    {
                    id: 'sub-6e7g4l3wq',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-w2587sz0h', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hcbwcvgi3', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-vl1qqztt9',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-pitgwe1rl', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-pf6tj8ggt', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-l59taj0ll',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-rmdbvo3d2', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-wwdx1u5ys',
                  title: `Kth smallest`,
                  subtopics: [
                    {
                    id: 'sub-4o84pbrcw',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-n4f41sd56', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-p0mbawd0z', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ozt405d37',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-x3rd0h5x0', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-dapwrf1um', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-aj0pmfvaf',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-d00okmk46', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-b4iy313b2',
                  title: `Balanced BST concepts`,
                  subtopics: [
                    {
                    id: 'sub-nhlq99ezh',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-og8f1g559', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-dpsnh991e', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-03ksl82pb',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-g80ch7969', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-1c8wmbtoi', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-p1etkqhkl',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-vxf07cuj7', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-tuml13eyv',
          title: `Heaps and Priority Queues`,
          modules: [
            {
              id: 'mod-qyw9qqu86',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-gixlejfka',
                  title: `Min/max heaps`,
                  subtopics: [
                    {
                    id: 'sub-caerawrp9',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-tb9o5ywfa', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-tpchylce2', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ebcte285e',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-8of16f8zi', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-jvbq6fdzy', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-xbg7jj0t6',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-9ob2yl28y', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-vusz4d6vw',
                  title: `Heapify`,
                  subtopics: [
                    {
                    id: 'sub-pucdm5742',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-f29tl5xgt', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-4iwgbcokb', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-hgzp9ag06',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-bbtzcmhgy', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-6ntukgb12', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-gwj9ioxez',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-mfyokvqu0', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ibzf3xvbl',
                  title: `Heap sort`,
                  subtopics: [
                    {
                    id: 'sub-1csg0btmj',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-j7j0ay1zc', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8vo2m81zc', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-gakecrgjs',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ibquximq8', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-1ns8dtgxq', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-sz2uydd8l',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-q7yyxgpm0', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-lru2jtyw4',
                  title: `Top K`,
                  subtopics: [
                    {
                    id: 'sub-zcmbz7bxd',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-2vb0hnvwg', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-y6iiarzl7', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-tvuf17n88',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-wd6lqe1yl', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-volg7g3s3', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-0uzjhuz6h',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ejjrdwvrj', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-e8b7w9vmv',
                  title: `K-way merge`,
                  subtopics: [
                    {
                    id: 'sub-yet6ljb21',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-6jq2u070m', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-z8i78i3h7', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-4z5voj3hf',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-pqqcx118k', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7yx34s10q', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-dm9vu2ltm',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-66klfhj1e', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-zz00xiqy8',
                  title: `Median of streams`,
                  subtopics: [
                    {
                    id: 'sub-ia8w4za15',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-uvpvofapf', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-fkzkge31k', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-hwbhrztxl',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-blt7s23wk', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-t1a1w4d7z', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-csxo49fn3',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-bffiychaq', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-o85xu8zxw',
                  title: `Scheduling problems`,
                  subtopics: [
                    {
                    id: 'sub-l3m3lcyoo',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-qtc9u1kc7', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7hxolgeib', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-kmm045vjq',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-lcsjejfj3', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-g5lou6f8b', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-46kphsin4',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-fgh37t8d2', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-6d2prsxoj',
          title: `Tries`,
          modules: [
            {
              id: 'mod-e0s8oykvj',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-2cn40aw9j',
                  title: `Prefix trees`,
                  subtopics: [
                    {
                    id: 'sub-ch7q9pt35',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-i42lmt3vi', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-d4j0t8lms', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-dy7dmwj0m',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-x44apyqvv', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-35pcj0hb2', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-jh5wlrto2',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-yoqh7101u', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-65yjbigjl',
                  title: `Insertion and Search`,
                  subtopics: [
                    {
                    id: 'sub-6b3r4fnge',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-viumm5zjz', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cn0x8nji8', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ep7giqs0b',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-zquoe1uru', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-gn4kc3wmj', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-qd0efpng2',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-xr7fckpj8', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-v0sh1mxrs',
                  title: `Deletion`,
                  subtopics: [
                    {
                    id: 'sub-7z6s635r3',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-jyc34vr7m', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-9a8nyn95y', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ozbpgubmy',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-qwxtdwexd', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-nsom64m43', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-3yjmdbwu2',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-r0r670j9h', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-juj13c26x',
                  title: `Autocomplete`,
                  subtopics: [
                    {
                    id: 'sub-pe7rv7ct1',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ngplwele2', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-g5d0gukr1', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-znpq2om3x',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-vl6sjqrb6', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-4kafe7jhw', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-e8otxxk80',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-de0zevp0m', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-6mgy8b2zs',
                  title: `Prefix matching`,
                  subtopics: [
                    {
                    id: 'sub-k86rz63rc',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-aaapc01la', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-k0922hg0d', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-1b4p1wo82',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-hpsrhghxz', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ao8tb75a8', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-8zi5vt41h',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-bgp0vl88z', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-e1yipj6oy',
                  title: `Bitwise tries`,
                  subtopics: [
                    {
                    id: 'sub-dwv2qxp8f',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-wdn2du1tr', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-g5g5b8uz4', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-9vmv7fs78',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-8w2x2wt6k', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-v1mmlk5jd', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-4imsh8137',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-xno258f1w', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-axbp49f1h',
          title: `Graphs`,
          modules: [
            {
              id: 'mod-djlzgraia',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-pgeltfati',
                  title: `Graph representations`,
                  subtopics: [
                    {
                    id: 'sub-04h0zzfbz',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-lx4z3lma9', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hjnphsnfg', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ujwh08r5l',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-dv30oi0zj', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xipcc902m', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-inwz5y9c2',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-c5lqwlqj6', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-3dqy9rtnr',
                  title: `Directed/undirected graphs`,
                  subtopics: [
                    {
                    id: 'sub-0shb7ma3u',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-vg0gzdgmw', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-4pkmv6ogy', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-xcyoaplbo',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-y1s6erkiu', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-e86w6hpqn', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-jtg5w1zql',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-4c5gfzqka', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-q2zd5bei3',
                  title: `Weighted graphs`,
                  subtopics: [
                    {
                    id: 'sub-5f1rqfhs6',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-i09y5i10p', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ch9chsg1x', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-tg74bu92b',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-5ggzxbrf7', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-v01szvdd3', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-yvslfkam2',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-aouctg024', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-65ybo26iv',
                  title: `BFS and DFS`,
                  subtopics: [
                    {
                    id: 'sub-gcdykb3tc',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ueyf57sn5', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-mlv79fkd6', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-a23qqw01p',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-e3nir4ryj', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-a9i676fvr', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-3wgrkd5mm',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-3m1kqwfjz', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-f7sa1ffne',
                  title: `Connected components`,
                  subtopics: [
                    {
                    id: 'sub-ptuuaw0zb',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-xkth95u3x', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-q6nz3kmoi', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-r1ku82f1x',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-sen7d6yur', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-k2lfqpvzt', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-jxax25b3j',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-k9oam3cat', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-2dlc2j07e',
                  title: `Cycle detection`,
                  subtopics: [
                    {
                    id: 'sub-t98hkujii',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-qq76h4u1n', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-o3obnrxyp', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-50betfb1a',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-u1iw62c3h', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-o36sv8kdb', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-wfragpgje',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-8tj71chtp', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-64n0qjmeg',
                  title: `Bipartite graphs`,
                  subtopics: [
                    {
                    id: 'sub-agi17xhm2',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-yc9lf77tf', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-pqewdeb8y', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-o5r9xj8bf',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-4c2fqc6vv', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-v25tbx2zt', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ug2gz44pr',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-xpl3imno9', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-fl1rfzry1',
                  title: `Topological sorting`,
                  subtopics: [
                    {
                    id: 'sub-olyapex7t',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-wftai41l8', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-1pp5uah38', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-2s2uoloqg',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-qkd4vfgir', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-t4i5wjmir', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-fwl4rolxe',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-nr8tcqa79', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-tp6z30h6v',
                  title: `Union-find`,
                  subtopics: [
                    {
                    id: 'sub-205f0r9fq',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-g4w5blaoh', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hbkswo836', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-6ebchja8w',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-5njaev10q', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-v2c9hahb1', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-jcv3x9o8c',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-aj2jx8udb', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-8lmzxzwai',
                  title: `Shortest paths`,
                  subtopics: [
                    {
                    id: 'sub-r81gtls8n',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ktbkly3xo', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-4lq7521j4', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-tsqapywad',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ghi68x7gl', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ty6eoxkai', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-j3e0t16cu',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-2ujj5876n', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-1swvazgqr',
                  title: `Minimum spanning trees`,
                  subtopics: [
                    {
                    id: 'sub-zmx1ud388',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-4b9hizbby', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2djjfhlv7', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-gtyygkmy9',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-fn98qg5ik', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-n5xr4y1mk', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-4g9vfyj0l',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-1ep9nfcdr', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-n1dztt8z4',
                  title: `Bridges and articulation points`,
                  subtopics: [
                    {
                    id: 'sub-8cj04z54e',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ugzfh9ue3', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-m83cm7s6g', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-k95xlwtlo',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-qcuep0n88', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-v1wi2apty', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-e2wjyj5bg',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-tro9s3f99', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-m18xw8u0h',
          title: `Greedy Algorithms`,
          modules: [
            {
              id: 'mod-oc7v5c4th',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-cpbifbgde',
                  title: `Greedy choice property`,
                  subtopics: [
                    {
                    id: 'sub-mjrqhy8a1',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-siq7elx2r', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-l5i5id088', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ip605m85u',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-gbxh9vcyn', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-19hywg1nl', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-wms6buy7g',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-28o1i1msc', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-0q449h9cp',
                  title: `Interval scheduling`,
                  subtopics: [
                    {
                    id: 'sub-3q6bsgdw7',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-632xiryo5', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-du047l710', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-nm6eiki4w',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-pep9j811w', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-vjqtc979w', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-qmztz1b39',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-stctuhzkl', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-tocs933w9',
                  title: `Activity selection`,
                  subtopics: [
                    {
                    id: 'sub-9axbogv27',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-0w6u3qpjz', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7ghrcpgi0', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-r6qlu8cn8',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-qpd6ppcwm', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-f2d0eixs4', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-pe6051wpn',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-flqt98u5m', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-8qn58u2eu',
                  title: `Fractional knapsack`,
                  subtopics: [
                    {
                    id: 'sub-rq2lekhiw',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-7jzb6u66a', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-fg6yq5pur', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-v8r6laeam',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-p194sfe6f', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-uqsbd3tsx', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-c4x5piwkn',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-yhh36zhnh', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-qvjrssfuj',
                  title: `Huffman coding`,
                  subtopics: [
                    {
                    id: 'sub-g1y4y4poz',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-joclyzkpk', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-s018bkfji', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-p3nu3v5r2',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-50m9a5qfh', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-mt9aankf9', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-4gsxkp80l',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-5lfydiw9v', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-txr2o5i71',
                  title: `Jump problems`,
                  subtopics: [
                    {
                    id: 'sub-f5vci619f',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-rj17u914z', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-sjjno4yxz', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-x2coqy6dn',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-lz2l2w1a5', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7sakyp42m', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-7yzpf3o14',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-md3urec90', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-yta7eejvk',
                  title: `Proof techniques`,
                  subtopics: [
                    {
                    id: 'sub-1xoxq5ozf',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-a8fk9fgc6', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-h1b0qf80v', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-k7wajb24d',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-on74pnsel', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xpoug3pxs', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-d45nzlx98',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-iizr7pj0h', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-a0kciomga',
          title: `Dynamic Programming`,
          modules: [
            {
              id: 'mod-ofasajkjy',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-cmf829leh',
                  title: `Memoization and Tabulation`,
                  subtopics: [
                    {
                    id: 'sub-udgx4wf7o',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-8htcvh1zd', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-98c64cqs7', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-22g644lzq',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-n91hpkigv', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ato5dfzeh', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-g55u0t4mi',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-758itj8b7', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-0cnq393az',
                  title: `State design and Transitions`,
                  subtopics: [
                    {
                    id: 'sub-vi2u0uq7m',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-klfiekhhb', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-p9l7iuqsq', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-5e4xs52gu',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-gywwz58ca', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-k3f3ekz43', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-m0ja5l694',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ftevlr0as', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-y94j246hh',
                  title: `1D/2D DP`,
                  subtopics: [
                    {
                    id: 'sub-c2fknidkx',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-yxlczvvnx', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-36026oruy', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-x8wey13fg',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-e4wfsreyc', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-azn32potj', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-kwc4uzzjt',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-pob4dfkk0', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-1ooq8jrvx',
                  title: `Knapsack and Coin change`,
                  subtopics: [
                    {
                    id: 'sub-8plsp7vn5',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-rmzzfe87v', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-zcoh43oxl', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-rem2raqgr',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-gpzjlquz4', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-jwey8zfb4', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ld3vpm3qu',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-86056ggor', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-lxdjo8hwf',
                  title: `LIS and LCS`,
                  subtopics: [
                    {
                    id: 'sub-en814kqq4',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-fjts4j0vi', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-pmd3s7jh3', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ka07brei5',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-vuh7zrl3c', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-h5unqk6bn', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-mfdeyqogg',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-3zsa64ho7', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-iw8lkp80k',
                  title: `Edit distance`,
                  subtopics: [
                    {
                    id: 'sub-p544vgc6e',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-sqgc9pt2u', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ocx9sgcg2', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-guizlgjkf',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-sjdictjp8', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-kn8zv7j9c', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ebbob92ld',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-mxz7mdeus', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ezgcsn6rr',
                  title: `Grid and Interval DP`,
                  subtopics: [
                    {
                    id: 'sub-ypmxe812l',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-0oidinzfo', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cvkxk973o', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-j2xtose8k',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-sbi01r74q', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-0tfjoh8mk', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-gymtms94z',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-dc3ksx3i6', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-2e1sbtjiu',
                  title: `Tree and Bitmask DP`,
                  subtopics: [
                    {
                    id: 'sub-41e9d0lcb',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-wviwpttjo', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-k9b9jbjvb', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-g3045k7th',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-j85smut8c', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-bezgvsdzy', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-mo8nm6hac',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-1wz3f536w', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-rh9turwzn',
          title: `Bit Manipulation`,
          modules: [
            {
              id: 'mod-3dnbqljie',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-66wdta0jk',
                  title: `Binary representation`,
                  subtopics: [
                    {
                    id: 'sub-y4fk947xm',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-3f29c8qeu', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-jzmqs9b0p', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-jjf81a1lm',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-iaz9ydte6', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-gx6my78hr', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-zhfqo5rjp',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-5tgnpo5s0', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-lmpny68n1',
                  title: `Bitwise operators`,
                  subtopics: [
                    {
                    id: 'sub-4nijouhat',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-o8x83oojr', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-tp32zijq4', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-2z71dgikz',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-fpdirai3i', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-h0il4u7mj', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-i4nrqavjf',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-fuktjcd29', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-pvxxhb3y3',
                  title: `Masks`,
                  subtopics: [
                    {
                    id: 'sub-zcifa3zjt',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-mehd98hol', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-rayx5xxm2', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-6v7hfppak',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-mmmemckus', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7g3wfhppq', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-rahg6y6gr',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-bgh8v2ufh', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ytpfqed2q',
                  title: `Set/clear/toggle bits`,
                  subtopics: [
                    {
                    id: 'sub-wr8gx81o1',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-q1phuv4sr', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-phhzwx94g', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-lkyrfglrg',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-3utbjvlm1', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-vogbwsqi9', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-h312pj53x',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-a9h28et2d', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-emsbooczc',
                  title: `XOR patterns`,
                  subtopics: [
                    {
                    id: 'sub-pyxk81ccf',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-933abwqqx', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-29mopahb2', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-w0usauazs',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-1rtrwauox', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-mc95hng79', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-83da8ild5',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-0qvpthz9x', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-a2442tsu0',
                  title: `Subsets and Bit counting`,
                  subtopics: [
                    {
                    id: 'sub-vlff4ec49',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-jl05xezqt', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-95w38tk9l', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-iqq3q5se1',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-9zn4svyt1', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hhdymgohx', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-4d7sz370n',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-jslqtjomq', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-dhsvrj9ak',
          title: `Mathematics and Number Theory`,
          modules: [
            {
              id: 'mod-5lojp1h2t',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-hhfja155x',
                  title: `GCD and LCM`,
                  subtopics: [
                    {
                    id: 'sub-qahikyyvi',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-g1rbou4du', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-jn2asdcq5', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ikelbpeij',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-hcvd2zu1f', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-u24sf1mdh', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-wkc6ap87b',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-i8pegro4x', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-3xozpa5ih',
                  title: `Primes and Sieve`,
                  subtopics: [
                    {
                    id: 'sub-tnlm6fj6y',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-3no2szlmc', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-w3d09c9u3', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-yo7yytvwy',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-um1du831l', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-405dqwspn', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-t338rpu6u',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-8rtvn4v58', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-vwvsa2yvh',
                  title: `Modular arithmetic`,
                  subtopics: [
                    {
                    id: 'sub-3w1o5pboz',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-tjza0icgo', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-0c6skqdbh', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-f03i0rvbk',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-yuap5z7qe', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-9na7sz44r', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-vvt28vfdq',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-mikln37fe', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-05bjam0ru',
                  title: `Fast exponentiation`,
                  subtopics: [
                    {
                    id: 'sub-szptqork9',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-jvnr0y5xg', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-da4kpq5kz', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-t5cf2v32h',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-tmra5v7cc', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hjn8yxuj4', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-80j02er2t',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ona45bi19', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-f6veksn6h',
                  title: `Combinatorics`,
                  subtopics: [
                    {
                    id: 'sub-eirtpizos',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ubhezpcfp', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2ou8ojs38', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-79gye4tua',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-81ddlp68l', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-slrw7alkn', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-rdkgo6cyj',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-bdf2xftpp', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-pv7m4uqy6',
                  title: `Permutations and Combinations`,
                  subtopics: [
                    {
                    id: 'sub-osc59j4hw',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-t33tss7xo', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8esz2m123', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-uydkcjg4n',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-2ha03bv53', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-t46f5jt7i', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-3gi15364t',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-eighfgp5n', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-1uwdqcfth',
                  title: `Probability fundamentals`,
                  subtopics: [
                    {
                    id: 'sub-gf2fb3a95',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-x3gpff8rq', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7zy2fhgye', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-0ak17033m',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-aj98c7kak', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-u6pbj4d7y', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ogutestgy',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-34cvisb8g', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-4xiojrqjm',
          title: `Advanced Data Structures`,
          modules: [
            {
              id: 'mod-6zqblegj0',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-x0o41lc80',
                  title: `Segment trees`,
                  subtopics: [
                    {
                    id: 'sub-egdra4v9m',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-c64qnbq5t', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-n13jfjmpg', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-9ke2ce1i9',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-mjnsomaum', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ws0zoueam', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-t93i288ir',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-kj4z5iaek', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-y3z6dmn1b',
                  title: `Lazy propagation`,
                  subtopics: [
                    {
                    id: 'sub-s9x6gp9u4',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-70fmlr0hy', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-lgtl4pqvg', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-v5a2aonl5',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-sz47nva11', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-sg8uje9d9', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-4qzwzc2b6',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-vfbyqpmcd', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ehahipcni',
                  title: `Fenwick trees`,
                  subtopics: [
                    {
                    id: 'sub-elf9vvmy7',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-qg2tifsaw', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-g7xoabfzn', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-uj6bpp2s3',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-tpptqb619', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ahozqj61i', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-8uajl6dna',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-y4mk0usy2', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-j56z0w4fb',
                  title: `Sparse tables`,
                  subtopics: [
                    {
                    id: 'sub-cluerb4wx',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-nnq33we2d', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-qoeepc4r5', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-jvrgrqjfv',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-nj94df16t', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ns3a2pdfj', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-65m05xiy0',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ohx3d0ikp', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-qde9x7gmo',
                  title: `Advanced graph algorithms`,
                  subtopics: [
                    {
                    id: 'sub-ycynv8xe0',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-fgbbztdtj', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-mguy4z3ix', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-5p0l8yjky',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-bpi5wjobh', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-g7vw37i9y', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-21kgz226v',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-e7j652qxp', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-52xg6kuid',
                  title: `Advanced string matching`,
                  subtopics: [
                    {
                    id: 'sub-wt4bx57p2',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-whl3rc6uc', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-suqehyf3b', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-po6otx1gn',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-2qq6e65j3', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-6zf4mh08f', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-8weskrfqu',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-wo3f40qq5', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-882rb1olv',
                  title: `Sweep line`,
                  subtopics: [
                    {
                    id: 'sub-u3m5rsyaq',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-x846tk237', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-pn61j2zw9', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-nz4h7ga3f',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-387ljui8o', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-rkkukpna5', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-x6rx341le',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-andfv5snx', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-cq7736km4',
          title: `Interview Practice`,
          modules: [
            {
              id: 'mod-s8cabdooy',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-gqy6dh8cd',
                  title: `Pattern recognition`,
                  subtopics: [
                    {
                    id: 'sub-ha6yyjn75',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-mxhe0hh9c', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-dvg1stfo1', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-9j6wcrudr',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-kuyz233ev', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-232twwz2w', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-vepdu6ie6',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-jdkkq8xc8', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-q7ppeb5lb',
                  title: `Brute-force-to-optimized thinking`,
                  subtopics: [
                    {
                    id: 'sub-u0mkm80ql',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-0upvfig2y', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ta8mm4mp5', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-5ug3ezhmr',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-oav8a9yr5', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-rcy6zgvgq', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-97zib7cbf',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-9jf650pmi', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-dpalbjp1i',
                  title: `Dry runs`,
                  subtopics: [
                    {
                    id: 'sub-fyscaewdw',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-bcge674br', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-886z6cqxa', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-1nrofx8at',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-59iatpswe', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-a774mg5g7', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-p6i18d3gh',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-lg6hzu9yf', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-b06lmzdnr',
                  title: `Complexity explanation`,
                  subtopics: [
                    {
                    id: 'sub-5bzmepe4g',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-7xu6wz939', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-xgex44kgp', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-57l6laa8l',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-qu9fayvdk', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-nmcn89j3h', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-cqevq8e71',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-plb6yo2fc', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-0xu9cv7cm',
                  title: `Timed contests`,
                  subtopics: [
                    {
                    id: 'sub-kvh4qob6b',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-cbjhuiynp', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-z4sw8ricd', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-948rl7p69',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-mjzrxmpws', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ij1obguqv', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-4kxzi7o7r',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-bq2r5crdi', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-2s3bqkj4v',
                  title: `Mock interviews`,
                  subtopics: [
                    {
                    id: 'sub-3s67wqkep',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-khmv4skd5', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-5q5k2ierj', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ekt2wex09',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-gokwj408p', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-tcmwo00br', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-vzbjz0suh',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-u4cksxvlg', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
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
