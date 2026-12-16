import { CurriculumTrack } from '../../types';

export const trackcsCurriculum: CurriculumTrack = {
  id: 'track-cs',
  title: `CS Fundamentals`,
  description: `Master OS, DBMS, and Networking.`,
  prerequisites: [],
  levels: [
    {
      id: 'lvl-y91hfonr1',
      name: 'All Levels',
      categories: [
        {
          id: 'cat-0w1mzi111',
          title: `Operating Systems - Processes`,
          modules: [
            {
              id: 'mod-uwtyf3eum',
              title: 'Concepts & Implementation',
              topics: [
                  {
                    id: 'top-amenzhymu',
                    title: `What is Computer Science?`,
                    subtopics: [
                      {
                      id: 'sub-djonr9nec',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-6ofmnic90', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-3csmft3kj', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-27gvszed4',
      title: `How should you structure an answer to a CS fundamentals question?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `Start with a one-line definition, then explain how it works, then say why it matters, and end with a real example. Short, layered answers let the interviewer decide how deep to go.`,
      detailedExplanation: `In campus and early-career interviews, CS fundamentals usually means operating systems, DBMS, computer networks and object-oriented programming, sometimes with computer architecture or compilers. Online assessments test them as MCQs, often small numericals such as average waiting time under round robin, page faults under FIFO or LRU, or subnet calculations. In live interviews the questions are short but expand through follow-ups: "What is virtual memory?" leads to paging, page faults and thrashing; "What is an index?" leads to B+ trees and when an index is not used. A layered answer works well: (1) a precise one-line definition; (2) the mechanism, meaning how it actually works; (3) why it exists or what it trades off; (4) an example from a real system or your own project. Use the correct terms (process control block, page table, three-way handshake), say when you are unsure instead of guessing, and expect the interviewer to connect topics, such as how a database relies on the OS page cache or how a web server handles many sockets. Standard references are Operating System Concepts by Silberschatz, Galvin and Gagne, Database System Concepts by Silberschatz, Korth and Sudarshan, and Computer Networking: A Top-Down Approach by Kurose and Ross.`,
      interviewAnswer: `Asked what virtual memory is, I would say: virtual memory gives each process its own large, private address space, which the OS maps onto physical RAM through page tables while the MMU translates addresses. When a process touches a page that is not in RAM, a page fault loads it from disk, so programs can use more memory than is physically present and processes stay isolated. The cost is that excessive paging causes thrashing, which is why a machine with too little RAM slows down sharply.`
  }
                      ]
                      }
                    ]
                  },
                  {
                    id: 'top-wvd2qssz8',
                    title: `Why use Computer Science?`,
                    subtopics: [
                      {
                      id: 'sub-poyep3mn7',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-77ie7vye9', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-rjxje0na2', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-rrnl9lixm',
      title: `What happens when you type a URL into a browser and press Enter?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `The browser finds the server's IP address using DNS, opens a secure connection to it and asks for the page with an HTTP request. The server sends back HTML, and the browser fetches the remaining files and draws the page.`,
      detailedExplanation: `(1) The browser parses the URL into scheme, host, port and path, and switches to HTTPS if the site is known to use HSTS. (2) DNS: it checks its own cache, then the operating system's resolver (hosts file and cache), which asks a recursive resolver, usually run by the ISP or a public DNS service; on a cache miss the resolver queries a root server, then the TLD server (for .com), then the domain's authoritative server, and returns the IP address with a TTL. (3) Connection: the browser opens a TCP connection to port 443 with the three-way handshake (SYN, SYN-ACK, ACK), then performs a TLS handshake in which the server presents its certificate, the browser verifies it against trusted certificate authorities, and both sides agree on session keys; HTTP/3 instead runs over QUIC on UDP and combines transport and TLS setup. (4) The browser sends an HTTP GET request with headers such as Host, cookies and Accept. (5) On the server side, the request may pass through a CDN, a load balancer and a reverse proxy before reaching an application server, which may query caches and databases and returns a response with a status code, headers and an HTML body. (6) The browser parses the HTML into the DOM and the CSS into the CSSOM, requests further resources such as stylesheets, scripts and images, runs JavaScript, builds the render tree, computes layout and paints the page. Interviewers often stop you at one step and go deeper, for example into DNS caching, the TCP handshake or certificate validation.`,
      interviewAnswer: `The browser parses the URL and resolves the domain through DNS, checking local caches first and then a recursive resolver that walks the root, TLD and authoritative servers. It opens a TCP connection with the three-way handshake and a TLS handshake to verify the certificate and agree on keys, then sends an HTTP GET request. The request may pass through a CDN, load balancer and application servers before the HTML comes back, and the browser builds the DOM and CSSOM, fetches the remaining assets, runs JavaScript, and lays out and paints the page.`
  }
                      ]
                      }
                    ]
                  },
                  {
                    id: 'top-4t0a4acw5',
                    title: `History and Ecosystem`,
                    subtopics: [
                      {
                      id: 'sub-9qf1xy8b3',
                      title: 'Theory & Fundamentals',
                      tasks: [
                        { id: 'tsk-3xd6qiv78', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                        { id: 'tsk-51x57siyi', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                      ],
                      questions: [
  {
      id: 'q-rf4538v52',
      title: `What happens when you compile and run a C program?`,
      difficulty: 'Beginner',
      type: 'Conceptual',
      estDurationMinutes: 15,
      beginnerExplanation: `A compiler turns your source code into machine instructions, and a linker joins them with library code into an executable file. When you run it, the operating system creates a process, loads the program into memory and lets the CPU execute its instructions.`,
      detailedExplanation: `Building: the preprocessor expands #include directives and macros; the compiler translates each source file into assembly and the assembler turns that into an object file of machine code for the target CPU; the linker combines the object files with libraries, resolving symbol references, into an executable (ELF on Linux, PE on Windows). Static linking copies library code into the executable, while dynamic linking leaves references to shared libraries (.so or .dll) that are resolved at load time. Running: the shell calls fork() to create a child process, and the child calls exec() on the executable; the kernel sets up a new virtual address space, maps the program's code (text) and initialised data, provides a zero-filled BSS segment for uninitialised globals, and creates the stack, and the dynamic loader maps the shared libraries. Execution starts at the entry point, which runs C runtime startup code that calls main. The process's memory layout is text, data, BSS, a heap that grows as malloc requests memory, and a stack of function frames holding local variables and return addresses. The scheduler shares CPU time between processes through context switches, and whenever the program needs I/O, more memory or another process, it makes a system call such as read, write or mmap, which switches the CPU into kernel mode. When main returns, exit() flushes buffers, the kernel frees the process's resources, and the parent collects the exit status with wait().`,
      interviewAnswer: `The preprocessor, compiler and assembler turn each source file into an object file, and the linker combines them with libraries into an executable, with shared libraries linked dynamically at load time. To run it, the shell forks a child process that execs the program; the kernel sets up a virtual address space with text, data, BSS, heap and stack, and execution starts in the C runtime, which calls main. While it runs, the scheduler time-slices it with other processes, and all I/O goes through system calls into the kernel.`
  }
                      ]
                      }
                    ]
                  },
                {
                  id: 'top-du2pm1hgl',
                  title: `Processes`,
                  subtopics: [
                    {
                    id: 'sub-s5e64rxgo',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-0lkp0idds', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2lzik1vxm', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-7jbktqm9f',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-cz1wsu72k', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2vakhh2zi', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-a3ajujbqe',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-x2xar3yqa', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-p64mp1m3t',
                  title: `Threads`,
                  subtopics: [
                    {
                    id: 'sub-hfmjepc8s',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-31l6744fs', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-1nscvf31j', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-avzgn2610',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-baww7quf0', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ft83qki15', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-l31l9b61o',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-t7jchtkr9', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-vf17epzk2',
                  title: `Scheduling`,
                  subtopics: [
                    {
                    id: 'sub-dcgvjjch4',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-u2x5zcsck', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-v66u7d8li', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-nnrszgdrc',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-j7lxqr0wz', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-jemsy1srq', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-x7z8ze4ok',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-jhbapqzoj', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-jpzvybq10',
                  title: `Synchronization`,
                  subtopics: [
                    {
                    id: 'sub-siltxzkw7',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-dbdj6c4js', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2o9mf7jxz', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-yh4g4o6m6',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-mlmsd5u7c', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-5ybdrsd6c', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-aa30a3bqi',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-dvko6y9wt', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-2r2aseq4s',
                  title: `Deadlocks`,
                  subtopics: [
                    {
                    id: 'sub-tahj0t7yt',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-oo40rncnf', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-kxkxwzd1y', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-124hkp4eu',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-kapchraoc', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-0a5ukl32r', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-bmvmu5lj4',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-oe6mv5bph', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-hi3k31t6f',
          title: `Operating Systems - Storage`,
          modules: [
            {
              id: 'mod-pnx8ukqv0',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-ii51yciqv',
                  title: `Memory`,
                  subtopics: [
                    {
                    id: 'sub-d9cfg9wv9',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-fe2nvydwx', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-9c4979x3m', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-tmci3weuh',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-kaz9akszk', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-7wm0x5yvm', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-de40ic4n3',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-xbmv1ss20', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-s0lb2x7tq',
                  title: `Virtual memory`,
                  subtopics: [
                    {
                    id: 'sub-iopupqwsb',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-od81e85be', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-5qhd805rc', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-mbt2daqdp',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-yg1tgwboq', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8qrskrq07', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-a2t017pz7',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-gym3r3ho1', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-xze9ot2wq',
                  title: `Paging`,
                  subtopics: [
                    {
                    id: 'sub-9oopoiw38',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-2z9epdjhj', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cqvpyv7j4', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-rfj80l3p2',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ehwzhygls', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cgl8ii1yk', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-oqvbq14d0',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-aeutop253', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-paopds9oe',
                  title: `Filesystems`,
                  subtopics: [
                    {
                    id: 'sub-4l60jthlk',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-qo8upbv0v', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-etogvvvfa', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-eqm1yi4y1',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-10m14e19j', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-jsonq997p', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-dupy6d4j8',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ulbohb4rs', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-siktpj26x',
                  title: `I/O`,
                  subtopics: [
                    {
                    id: 'sub-b6v9ppjty',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-kngjmeoyz', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-oqc7iugs8', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-8qcwwqq5x',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-8k2sv0b1r', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-4yl4ve4h8', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-hbiea61n8',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-3a8eabnrp', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-btlwua0l4',
                  title: `System calls`,
                  subtopics: [
                    {
                    id: 'sub-khr1untau',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-dk1u8sob9', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-n8uaatqr3', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-8e63w0052',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-shpgdcxx6', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ggp1zx497', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-nqjd230gu',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-euvjzgtul', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-dwqn2a91s',
          title: `Computer Networks - Basics`,
          modules: [
            {
              id: 'mod-kg53u075q',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-bip8l0l18',
                  title: `OSI model`,
                  subtopics: [
                    {
                    id: 'sub-1ruhvrax1',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-tvz0gs0xu', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-fi2hhk1m1', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ],
                    questions: [
{
    id: 'q-ghtuwxpdj',
    title: `What is the Internet?`,
    difficulty: 'Intermediate',
    type: 'Conceptual',
    estDurationMinutes: 15,
    beginnerExplanation: `The Internet is a global network of interconnected computer networks that communicate using standardized protocols.`,
    detailedExplanation: `At its core, the Internet is a massive distributed network infrastructure. It uses the TCP/IP protocol suite to link billions of devices worldwide. It consists of physical hardware (cables, routers, switches) and logical protocols (IP addresses, routing tables) that allow data packets to be transmitted from any source node to any destination node.`,
    interviewAnswer: `The Internet is a globally connected network system that uses the TCP/IP protocol suite to transmit data between devices. It is a network of networks, linking private, public, academic, business, and government networks through electronic, wireless, and optical networking technologies.`
  },
{
    id: 'q-2ivo263gg',
    title: `How does the Internet work?`,
    difficulty: 'Intermediate',
    type: 'Conceptual',
    estDurationMinutes: 15,
    beginnerExplanation: `Data is broken into tiny pieces called packets and sent through cables and routers until it reaches its destination.`,
    detailedExplanation: `When data is sent over the Internet, it is broken down into small packets by the TCP protocol. Each packet is labeled with the source and destination IP addresses. Routers read these IP addresses and forward the packets along the most efficient path. Once all packets arrive, TCP reassembles them into the original data.`,
    interviewAnswer: `The Internet works through a combination of packet switching and the TCP/IP protocol suite. Data is divided into packets, each stamped with source and destination IP addresses. Routers on the network inspect these packets and forward them closer to their destination. Upon arrival, the packets are reassembled.`
  },
{
    id: 'q-zwvtrm7ox',
    title: `What is an IP address?`,
    difficulty: 'Intermediate',
    type: 'Conceptual',
    estDurationMinutes: 15,
    beginnerExplanation: `An IP address is like a home address for your computer on the Internet.`,
    detailedExplanation: `An Internet Protocol (IP) address is a numerical label assigned to each device connected to a computer network that uses the IP for communication. It serves two main functions: host or network interface identification and location addressing.`,
    interviewAnswer: `An IP address is a unique identifier for a device on a network. It operates at the Network Layer (Layer 3) of the OSI model and is used for routing packets from source to destination. There are two versions in use: IPv4 (32-bit) and IPv6 (128-bit).`
  },
{
    id: 'q-omw7nf5ak',
    title: `What is TCP/IP?`,
    difficulty: 'Intermediate',
    type: 'Conceptual',
    estDurationMinutes: 15,
    beginnerExplanation: `TCP/IP is the language computers use to talk to each other on the Internet.`,
    detailedExplanation: `Transmission Control Protocol/Internet Protocol is the foundational suite of communication protocols used to interconnect network devices. TCP provides reliable, ordered, and error-checked delivery of a stream of octets, while IP handles the addressing and routing of packets.`,
    interviewAnswer: `TCP/IP is the foundational communication protocol suite of the Internet. IP is responsible for routing and addressing packets across networks, while TCP ensures reliable, ordered, and error-checked delivery of those packets through mechanisms like the three-way handshake, sequence numbers, and acknowledgments.`
  },
{
    id: 'q-f76d9rd61',
    title: `What is DNS?`,
    difficulty: 'Intermediate',
    type: 'Conceptual',
    estDurationMinutes: 15,
    beginnerExplanation: `DNS is the phonebook of the Internet. It translates human-readable domain names into IP addresses.`,
    detailedExplanation: `The Domain Name System (DNS) is a hierarchical and distributed naming system. When you type a URL, the browser queries a DNS resolver, which recursively queries Root, TLD, and Authoritative Name Servers to resolve the domain name into an IP address.`,
    interviewAnswer: `DNS stands for Domain Name System. It resolves human-readable domain names (like google.com) into machine-readable IP addresses. The resolution process involves querying a recursive resolver, which interacts with root servers, Top-Level Domain (TLD) servers, and authoritative name servers to find the corresponding IP.`
  },
{
    id: 'q-rjq1mpq3r',
    title: `What is the TCP three-way handshake?`,
    difficulty: 'Intermediate',
    type: 'Conceptual',
    estDurationMinutes: 15,
    beginnerExplanation: `It is a greeting process where two computers establish a connection before sending data: "Hello?", "I hear you, hello back!", "Got it, let's talk!".`,
    detailedExplanation: `The TCP 3-way handshake is used to establish a reliable connection. Step 1: SYN (Client sends a SYN sequence number). Step 2: SYN-ACK (Server acknowledges the SYN and sends its own SYN). Step 3: ACK (Client acknowledges the server's SYN).`,
    interviewAnswer: `The TCP three-way handshake is the process used to establish a TCP connection. The client sends a SYN packet to initiate the connection. The server responds with a SYN-ACK packet to acknowledge the request. Finally, the client sends an ACK packet back to the server, establishing a reliable, full-duplex connection.`
  }
                    ]
                  },
{
                    id: 'sub-dtdnswj5f',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-qlvxpj6pd', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-gka9jg9b9', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-oafdnitln',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-z1smmkt5w', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-u828kilsv',
                  title: `TCP/IP`,
                  subtopics: [
                    {
                    id: 'sub-w3dk3ukby',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-c8p7k7im5', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-q2m17cars', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-5yas011pw',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-2pzax65sg', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-n5d6vmhma', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-24fxhdggt',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-b0b3vhz8i', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-efiockm3p',
                  title: `IP addressing`,
                  subtopics: [
                    {
                    id: 'sub-9o8i75yjl',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ypu1738xb', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ccjuzrkm3', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-dai2u8npj',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-1cej5j6cx', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ykyoxc3ps', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-udxb909ye',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-h84ujbpxn', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-tfui3y0f2',
                  title: `Routing`,
                  subtopics: [
                    {
                    id: 'sub-d0akd96cz',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-81of8esed', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ubyvatko9', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-v6bv6ip0e',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-i4jbc88ec', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-9gwo4ydmb', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-hr3njh01e',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-6pl4jrkcu', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-2y6bst2v4',
                  title: `TCP`,
                  subtopics: [
                    {
                    id: 'sub-brw65i0th',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-pfunkgmq1', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-rq3ylc5as', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-n0644gbr5',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-zyeo6wnm7', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-d0v0jr54s', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-cw40lkp0t',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-b5g99pp6q', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-1o580uere',
                  title: `UDP`,
                  subtopics: [
                    {
                    id: 'sub-jzeg4wnix',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-xkwvldbyb', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-mx2dz3307', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-koi78m4ab',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-e10ngoojw', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-3fdhisd7m', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-hmaacx31i',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-zx7du2ids', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-rnp22nzs2',
          title: `Computer Networks - Web`,
          modules: [
            {
              id: 'mod-ruxwgbb7a',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-ywp4obmbi',
                  title: `DNS`,
                  subtopics: [
                    {
                    id: 'sub-7g67cmue1',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-wwz86ftu3', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-qwbot23w5', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-jjlegaqun',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-x4kyekhv9', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-dq7gspvsa', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-x8j5hg9bd',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-jli7v2zvm', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-xd6vuqhmm',
                  title: `HTTP`,
                  subtopics: [
                    {
                    id: 'sub-i6mcv834n',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-aouvzzkp2', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ilgrmubxl', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-e7k5p3cdi',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ah72aj5jx', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-aiiqz1zmm', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-rp0g454sa',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-3gkeeeuxf', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-dyoee80sv',
                  title: `HTTPS`,
                  subtopics: [
                    {
                    id: 'sub-05eehg5lh',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-d0yc7yzv9', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-s9tzwtxwe', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-mzrz8759x',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-mrm9th700', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-icp7v5kc8', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-x7tlj1tt5',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-lo6i045wu', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-anx41j5ut',
                  title: `TLS`,
                  subtopics: [
                    {
                    id: 'sub-533x10ss7',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-hlhkfl15j', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-k5k752bh7', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-4yswq3ejh',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ibycpkabv', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-k1mjnpqr3', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-zad4x5dmf',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-yq0wp6e20', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-qjfs0pafz',
                  title: `Sockets`,
                  subtopics: [
                    {
                    id: 'sub-ujw885onn',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-zf80wtv8x', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-z40g0hz86', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-g7eroc1rh',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-tka4k522s', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-u8m3y7sq7', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-ytimhoyxr',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-fm0zzsegj', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-fb5843kyv',
                  title: `Latency`,
                  subtopics: [
                    {
                    id: 'sub-s6ah8mv55',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-rajmcujo', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-gc7spmehy', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-v32rvc2z6',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-z3f38lcqy', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-namjceeqd', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-rcw3rnqlk',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-uys6nm6ok', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-7ujv172i8',
                  title: `Congestion`,
                  subtopics: [
                    {
                    id: 'sub-az94yazzm',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-1e7ru34re', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-s4rzpursq', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-1lbec896w',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-5nyvxinlo', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-igiinxn5s', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-rsxwzpoqw',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-wzt6zp5ig', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-432d3kt9d',
                  title: `Network debugging`,
                  subtopics: [
                    {
                    id: 'sub-pxwt04lpc',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-91vnb4q1p', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-3s8yxpoug', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-ud2d089gk',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-z7gbkj8qm', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-587fpou7e', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-az9sozk0c',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-yoc0nc24i', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-nyca7etrg',
          title: `DBMS Internals`,
          modules: [
            {
              id: 'mod-bovmbga9f',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-nyyxch9kx',
                  title: `Storage engines`,
                  subtopics: [
                    {
                    id: 'sub-6jc6mw4sl',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-0qvtvrx2b', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-qmid75z0a', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-k8zdtgz1p',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-h4yshv7g7', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-v1j0k0l6k', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-dzmfpqua0',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-dc2ei3y6p', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-2q7j58d29',
                  title: `Indexes`,
                  subtopics: [
                    {
                    id: 'sub-d3quwalli',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-kl5fu9kw2', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-rxiztdih7', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-r8v72rx8o',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-loh9de3jn', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-k3dg546gh', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-tpezyaxcn',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-77bkcdnq2', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-th9pnydfy',
                  title: `Transactions`,
                  subtopics: [
                    {
                    id: 'sub-casx5g4ny',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-xtkoi5hvp', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-j3pvvt51l', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-izlwu5zpi',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-1xw0daj5j', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-o7o5ryrrm', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-n09mpchyz',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-kdnmqbapg', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-829xydqof',
                  title: `Isolation`,
                  subtopics: [
                    {
                    id: 'sub-0c1dukva2',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-5npndagpj', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-k05asd1q1', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-cmx6ddgz5',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-zcqdmhmxp', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-18fk2wwod', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-96daulvi2',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-7vt8y1a6w', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-hgcou8dbt',
                  title: `Locking`,
                  subtopics: [
                    {
                    id: 'sub-0w36pkfas',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-m9nyjk6aq', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-h7e05latl', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-skx91ks6j',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-bpqx22aal', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-t2ubo0bqk', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-erc82ddej',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-veg8pgucd', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-iqwduq8xg',
                  title: `Concurrency`,
                  subtopics: [
                    {
                    id: 'sub-5fuy750i8',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-u9b5sakw5', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-kgk4q3ufq', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-o81qa38nm',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ec227dl95', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ij1w3vpnk', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-6lh22uhrn',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-0342330tx', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-vb30qfq99',
                  title: `Recovery`,
                  subtopics: [
                    {
                    id: 'sub-mbujfg0xq',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-rlbdxlomp', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-u9kbyaowk', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-aqz8zwp6m',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-kl1l0ft72', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-6tr50fb8w', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-16mvnkljh',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-xlaif9a42', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-gag832hv6',
                  title: `Query execution`,
                  subtopics: [
                    {
                    id: 'sub-ffbazp2wr',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-hjujjwwmt', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-hsos773bh', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-c58rlhoty',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-f0xpjxju4', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-yvc0bd4gz', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-klptsuzv7',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-ncbo2qkyj', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-zh4621wjb',
          title: `Computer Architecture`,
          modules: [
            {
              id: 'mod-7lahbws7i',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-vrk05nymu',
                  title: `CPU`,
                  subtopics: [
                    {
                    id: 'sub-h1s32vtdx',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-zcu7ibb8p', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-gfvfjtfbi', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-a3mmhde7s',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-3fnml37hg', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-sbywfp8d6', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-eyunefemi',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-h1leh8sr5', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-4j497s6mv',
                  title: `Registers`,
                  subtopics: [
                    {
                    id: 'sub-xiap669hl',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-umts01pfp', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-6vp49tdwm', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-25gess4ro',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-96kwx2oe1', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ypz0gqh55', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-yt4crtara',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-8w3vrc78i', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-fnls3tnlj',
                  title: `Instructions`,
                  subtopics: [
                    {
                    id: 'sub-0egbjt26o',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-qby45u890', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-ksljoi6t1', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-6e65uocmn',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-0i5xweo99', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-p1ni3e3rb', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-fzwbr8lp8',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-9xbjlyhja', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-ehyhx2bis',
                  title: `Memory hierarchy`,
                  subtopics: [
                    {
                    id: 'sub-drn6ybxgz',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-nke0ui0j8', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-huezzdt16', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-c9vx89gqn',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-678z4u463', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-8yrd8os3o', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-6tmhgpf5i',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-mcalknkwu', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-p96zjudfc',
                  title: `Caches`,
                  subtopics: [
                    {
                    id: 'sub-05udjb90j',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-cuqi8qkb1', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-alnyaylzc', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-rw8t3m5or',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-cqe60jw4f', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-2a58zgj4h', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-6ntm19gea',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-bxxjizk6e', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-kvzia5poa',
                  title: `Parallelism`,
                  subtopics: [
                    {
                    id: 'sub-bblqjsjhn',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-9uc3uzyzg', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-paemfprky', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-nwd1agmfw',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-drh1qt1sl', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-734nxbo8w', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-iqodyo88z',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-gz0ahn3gm', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-jy9m9bi7g',
                  title: `Performance`,
                  subtopics: [
                    {
                    id: 'sub-5tzmp9vve',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-ic7kapmcn', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-jk5wx6vo0', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-tifskdo4d',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-ry9alj1nm', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-lcuy5xe31', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-1vd7cdwts',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-8grjm3sbf', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                }
              ]
            }
          ]
        },
{
          id: 'cat-j8t71j020',
          title: `Other Foundations`,
          modules: [
            {
              id: 'mod-5s3wv670c',
              title: 'Concepts & Implementation',
              topics: [
                {
                  id: 'top-io7hdn0h6',
                  title: `Compilers`,
                  subtopics: [
                    {
                    id: 'sub-9v0u9cugm',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-jan5rxm9q', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-9l1enu6td', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-4mh2ixlds',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-umxwjrkk0', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-yaetkzt1n', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-supkw5qcp',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-qqlkcxaq7', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-8ieo7s19l',
                  title: `Interpreters`,
                  subtopics: [
                    {
                    id: 'sub-hj2ahy5v6',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-xxw8opxaj', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-cctql2kyw', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-c45fbl5xo',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-07p7uty08', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-w90cmcgai', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-7wxpo70f4',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-obngnjlg1', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-607wawoao',
                  title: `Cryptography fundamentals`,
                  subtopics: [
                    {
                    id: 'sub-j4xindafg',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-hz9eh8lau', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-p06b2dzkf', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-xutdfdahs',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-1m8f6hv0q', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-34chltm2p', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-zremm708e',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-wy6ww4ftt', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-f4qefrukv',
                  title: `Security`,
                  subtopics: [
                    {
                    id: 'sub-ya9ksv1vl',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-rguefxgn3', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-eb4kuc6os', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-zf6pndfnr',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-32k1ww5ew', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-g3xntvnnl', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-57quoo5ui',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-mzg5ao2k5', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
                    ]
                  }
                  ]
                },
{
                  id: 'top-60c7pupsb',
                  title: `Practical debugging`,
                  subtopics: [
                    {
                    id: 'sub-8w09cv1kv',
                    title: 'Theory & Fundamentals',
                    tasks: [
                      { id: 'tsk-mnpdj3y8r', title: 'Learn Concept', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-c3g6nya9h', title: 'Review Notes', type: 'Revision', estDurationMinutes: 15 }
                    ]
                  },
{
                    id: 'sub-4xgajx0kp',
                    title: 'Implementation & Examples',
                    tasks: [
                      { id: 'tsk-utjssomx7', title: 'Study Examples', type: 'Concept', estDurationMinutes: 30 },
                      { id: 'tsk-npvhlg5vr', title: 'Write Code Snippets', type: 'Practice', estDurationMinutes: 45 }
                    ]
                  },
{
                    id: 'sub-4m17czpro',
                    title: 'Practice & Edge Cases',
                    tasks: [
                      { id: 'tsk-hes2rt0a7', title: 'Solve Problems', type: 'Practice', estDurationMinutes: 60 }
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
