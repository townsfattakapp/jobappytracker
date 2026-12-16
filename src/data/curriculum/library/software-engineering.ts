import { defineTrack } from '../define'

export const softwareEngineering = defineTrack({
  id: 'track-software-engineering',
  title: 'Software Engineering',
  description: 'Software engineering as campus exams test it and teams practise it: SDLC models, Scrum and Kanban, requirements, estimation with story points, function points and COCOMO, design principles, UML, Git workflows and code review, quality metrics, maintenance and refactoring, documentation and risk management.',
  family: 'Computer Science',
  kind: 'domain',
  icon: '🏗️',
  tags: ['software engineering', 'sdlc', 'agile', 'scrum', 'kanban', 'requirements', 'estimation', 'cocomo', 'uml', 'design principles', 'git', 'campus placements'],
  languages: [],
  explainMode: 'cs',
  code: { label: 'pseudo-code, or short C-style snippets only where they help', id: 'cpp', fixed: true },
  supports: { design: true, practice: true },
  prerequisites: [],
  style: 'practice',
  categories: [
    {
      title: 'Software Process and SDLC Models',
      description: 'How software is built in phases, and the classic models that organise those phases.',
      topics: [
        {
          title: 'Software engineering and the SDLC',
          description: 'Software engineering applies disciplined, measurable methods to building and maintaining software because ad hoc coding failed at scale (the "software crisis"); the SDLC phases are requirements, design, implementation, testing, deployment and maintenance.',
          concepts: ['The software crisis', 'Characteristics of software', 'SDLC phases and outputs', 'Process, methods and tools'],
          quiz: [
            ['List the typical SDLC phases.', 'Requirements analysis, design, implementation, testing, deployment and maintenance.'],
            ['Why does software not wear out like hardware?', 'It has no physical wear; it deteriorates as changes introduce defects and complexity.'],
            ['What were the symptoms of the software crisis?', 'Projects late and over budget, unreliable software, and code that was hard to maintain.'],
          ],
        },
        {
          title: 'Waterfall model',
          description: 'Phases run strictly in sequence, each producing signed-off documents before the next begins; it suits stable, well-understood requirements and regulated projects, but working software and feedback arrive late and requirement changes are expensive.',
          concepts: ['Sequential phases and sign-offs', 'Document-driven development', 'Where waterfall fits', 'Late feedback and change cost'],
          quiz: [
            ['When is the waterfall model a reasonable choice?', 'When requirements are well understood and stable, as in some fixed-scope or regulated projects.'],
            ['What is the main weakness of waterfall?', 'Working software and user feedback arrive late, so requirement changes are costly.'],
          ],
          prereqs: ['Software engineering and the SDLC'],
        },
        {
          title: 'V-model',
          description: 'An extension of waterfall where each development phase has a matching test level: requirements to acceptance testing, system design to system testing, architecture to integration testing and module design to unit testing, with test planning done early.',
          concepts: ['Verification and validation arms', 'Phase-to-test-level mapping', 'Early test planning', 'Limits of the V-model'],
          quiz: [
            ['Which test level pairs with requirements analysis in the V-model?', 'Acceptance testing.'],
            ['Which test level pairs with module (detailed) design?', 'Unit testing.'],
          ],
          prereqs: ['Waterfall model'],
        },
        {
          title: 'Prototyping, incremental and iterative models',
          description: 'Prototyping builds a throwaway or evolutionary model to clarify unclear requirements; incremental delivery ships the system in usable slices, and iterative development refines the whole product over repeated cycles. Most modern processes blend the last two.',
          concepts: ['Throwaway versus evolutionary prototypes', 'Incremental delivery', 'Iterative refinement', 'RAD model'],
          quiz: [
            ['When is prototyping most useful?', 'When requirements, especially the user interface, are unclear and users need something to react to.'],
            ['Incremental versus iterative?', 'Incremental adds finished pieces one at a time; iterative revisits and improves the whole product each cycle.'],
          ],
          prereqs: ['Waterfall model'],
        },
        {
          title: 'Spiral model',
          description: 'Boehm\'s risk-driven model repeats four activities in each loop: determine objectives, identify and resolve risks (often with prototypes), develop and test, and plan the next iteration; it suits large, high-risk projects but needs risk-analysis expertise.',
          concepts: ['Four quadrants per loop', 'Risk analysis each iteration', 'Spiral as a meta-model', 'Cost of the spiral approach'],
          quiz: [
            ['Who proposed the spiral model, and what drives it?', 'Barry Boehm; it is driven by risk analysis.'],
            ['Why is the spiral model called a meta-model?', 'Its loops can contain other models, such as waterfall steps or prototyping.'],
          ],
          prereqs: ['Prototyping, incremental and iterative models'],
        },
        {
          title: 'Choosing an SDLC model',
          description: 'Comparing models on requirement stability, risk, customer involvement, team experience and delivery pressure: waterfall for fixed scope, V-model for heavily verified systems, spiral for high risk, incremental or agile for changing requirements.',
          concepts: ['Requirement stability as deciding factor', 'Risk and criticality', 'Customer involvement needs', 'Comparing models in a table'],
          quiz: [
            ['Which kind of model suits frequently changing requirements?', 'An iterative, incremental or agile model.'],
            ['Which model puts explicit risk analysis at its centre?', 'The spiral model.'],
          ],
          prereqs: ['V-model', 'Spiral model'],
        },
      ],
    },
    {
      title: 'Agile, Scrum and Kanban',
      description: 'Agile values and the two frameworks most Indian product and service teams actually run.',
      topics: [
        {
          title: 'The Agile Manifesto and principles',
          description: 'The 2001 manifesto values individuals and interactions, working software, customer collaboration and responding to change over processes and tools, comprehensive documentation, contract negotiation and following a plan, backed by twelve principles.',
          concepts: ['Four manifesto values', 'Twelve agile principles', 'Agile versus plan-driven development', 'Common misreadings of agile'],
          quiz: [
            ['Does the Agile Manifesto say documentation is unnecessary?', 'No; it values working software more than comprehensive documentation, while still valuing documentation.'],
            ['How many principles back the manifesto?', 'Twelve.'],
          ],
          prereqs: ['Prototyping, incremental and iterative models'],
        },
        {
          title: 'Scrum roles, events and artifacts',
          description: 'Scrum has three accountabilities (Product Owner, Scrum Master, Developers), five events (the Sprint, Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective) and three artifacts (Product Backlog, Sprint Backlog, Increment) with their commitments.',
          concepts: ['Product Owner, Scrum Master, Developers', 'The five Scrum events', 'Backlogs and the Increment', 'Product Goal, Sprint Goal, Definition of Done'],
          quiz: [
            ['What is the maximum length of a Sprint?', 'One month.'],
            ['How long is the Daily Scrum?', '15 minutes.'],
            ['Which commitment belongs to the Increment?', 'The Definition of Done.'],
          ],
          prereqs: ['The Agile Manifesto and principles'],
        },
        {
          title: 'Running Scrum in practice',
          description: 'What a sprint looks like on a real team: backlog refinement, planning against capacity, stand-ups that surface blockers, burndown charts, a review that demos to stakeholders, and a retrospective that produces one or two concrete improvements.',
          concepts: ['Backlog refinement sessions', 'Sprint planning with capacity', 'Burndown and burnup charts', 'Retrospective formats and actions', 'Scrum anti-patterns'],
          quiz: [
            ['What does a sprint burndown chart show?', 'The work remaining in the sprint plotted against time.'],
            ['Who can cancel a Sprint?', 'Only the Product Owner, when the Sprint Goal becomes obsolete.'],
          ],
          prereqs: ['Scrum roles, events and artifacts'],
        },
        {
          title: 'Kanban and flow',
          description: 'Kanban visualises work on a board, limits work in progress per column and manages flow with cycle time and throughput; it has no fixed iterations or prescribed roles, which suits support and operations teams with unpredictable incoming work.',
          concepts: ['Visualising work on a board', 'Work-in-progress limits', 'Cycle time and lead time', 'Cumulative flow diagrams', 'Scrum versus Kanban'],
          quiz: [
            ['Why limit work in progress?', 'Fewer items in progress shortens cycle time and exposes bottlenecks.'],
            ['Lead time versus cycle time?', 'Lead time runs from the request to delivery; cycle time from when work starts to delivery.'],
          ],
          prereqs: ['The Agile Manifesto and principles'],
        },
        {
          title: 'Extreme Programming practices',
          description: 'XP pushes engineering practices to the extreme: pair programming, test-first development, continuous integration, small releases, collective code ownership, simple design, refactoring and a sustainable pace; many survive in teams that call themselves Scrum.',
          concepts: ['Pair programming', 'Test-first development', 'Collective code ownership', 'Small releases and sustainable pace'],
          quiz: [
            ['Name three XP practices.', 'Any three of pair programming, test-driven development, continuous integration, small releases, refactoring and simple design.'],
            ['Who created Extreme Programming?', 'Kent Beck.'],
          ],
          prereqs: ['The Agile Manifesto and principles'],
        },
      ],
    },
    {
      title: 'Requirements Engineering',
      description: 'Finding out what to build, writing it down so it can be verified, and deciding what comes first.',
      topics: [
        {
          title: 'The requirements engineering process',
          description: 'Requirements work runs through a feasibility study, elicitation, analysis and negotiation, specification, validation and ongoing management of change; many project failures trace back to requirements that were missing, ambiguous or never agreed.',
          concepts: ['Feasibility study', 'Elicitation, analysis and specification', 'Requirements validation', 'Requirements change management'],
          quiz: [
            ['What are the main requirements engineering activities?', 'Elicitation, analysis, specification, validation and management.'],
            ['What does a feasibility study check?', 'Whether the system is technically, economically and operationally viable before committing to it.'],
          ],
          prereqs: ['Software engineering and the SDLC'],
        },
        {
          title: 'Functional and non-functional requirements',
          description: 'Functional requirements state what the system does (generate an invoice); non-functional ones state how well: performance, availability, security, usability, maintainability. NFRs must be measurable, such as "p95 under 200 ms", or they cannot be tested.',
          concepts: ['Functional requirement statements', 'Quality attribute requirements', 'Making NFRs measurable', 'Constraints and domain requirements'],
          quiz: [
            ['Is "95% of requests must complete within 2 seconds" functional or non-functional?', 'Non-functional (performance).'],
            ['Why is "the system should be fast" a poor requirement?', 'It is not measurable, so it cannot be verified.'],
          ],
          prereqs: ['The requirements engineering process'],
        },
        {
          title: 'Elicitation techniques',
          description: 'Interviews, questionnaires, workshops (JAD), observation, document analysis, prototyping and scenarios each surface different information; stakeholders often cannot state tacit needs, so analysts combine several techniques.',
          concepts: ['Stakeholder interviews', 'Workshops and JAD sessions', 'Observation and ethnography', 'Prototypes for elicitation'],
          quiz: [
            ['Which technique uncovers tacit knowledge users cannot put into words?', 'Observing users doing their actual work.'],
            ['What is a JAD session?', 'A Joint Application Development workshop where users and developers define requirements together.'],
          ],
          prereqs: ['The requirements engineering process'],
        },
        {
          title: 'The SRS document',
          description: 'A software requirements specification records agreed requirements; IEEE 830 lists qualities such as correct, unambiguous, complete, consistent, ranked, verifiable, modifiable and traceable, and a structure of introduction, overall description and specific requirements.',
          concepts: ['IEEE 830 SRS structure', 'Qualities of a good SRS', 'Ambiguity in natural language', 'Tracing requirements to design and tests'],
          quiz: [
            ['Name four characteristics of a good SRS.', 'Any four of correct, unambiguous, complete, consistent, ranked, verifiable, modifiable and traceable.'],
            ['Should an SRS describe how the system is designed?', 'No; it states what is required and leaves design decisions to design documents.'],
          ],
          prereqs: ['Functional and non-functional requirements'],
        },
        {
          title: 'User stories and acceptance criteria',
          description: 'Agile teams write "As a <role>, I want <goal>, so that <benefit>" stories checked against INVEST, split large epics by workflow or data, and attach acceptance criteria, often in Given-When-Then form, that define when one story is complete.',
          concepts: ['Story template and the 3 Cs', 'INVEST criteria', 'Splitting epics into stories', 'Given-When-Then acceptance criteria', 'Acceptance criteria versus Definition of Done'],
          quiz: [
            ['What does INVEST stand for?', 'Independent, Negotiable, Valuable, Estimable, Small, Testable.'],
            ['How do acceptance criteria differ from the Definition of Done?', 'Acceptance criteria are specific to one story; the Definition of Done applies to every item.'],
            ['What are the 3 Cs of a user story?', 'Card, Conversation, Confirmation.'],
          ],
          prereqs: ['Functional and non-functional requirements'],
        },
        {
          title: 'Prioritising requirements',
          description: 'Not everything fits in a release: MoSCoW sorts requirements into Must, Should, Could and Won\'t have this time; the Kano model separates basic, performance and delight features; value-versus-effort grids help product owners order a backlog.',
          concepts: ['MoSCoW prioritisation', 'Kano model categories', 'Value versus effort ranking', 'Handling conflicting stakeholders'],
          quiz: [
            ['What does the W in MoSCoW mean?', 'Won\'t have this time.'],
            ['In the Kano model, what is a basic (must-be) feature?', 'One users expect: its absence causes dissatisfaction, but its presence adds little satisfaction.'],
          ],
          prereqs: ['User stories and acceptance criteria'],
        },
      ],
    },
    {
      title: 'Estimation and Planning',
      description: 'Sizing work and scheduling it, including the numericals campus exams set.',
      topics: [
        {
          title: 'Size metrics: LOC and function points',
          description: 'Lines of code is easy to count but language-dependent and known only late; function points measure delivered functionality from five components (external inputs, outputs, inquiries, internal logical files, external interface files) adjusted by 14 characteristics.',
          concepts: ['Lines of code and its problems', 'Five function point components', 'Unadjusted function points', 'Value adjustment factor'],
          quiz: [
            ['How is the value adjustment factor computed?', 'VAF = 0.65 + 0.01 × the sum of 14 general system characteristic ratings, each rated 0 to 5.'],
            ['What is the range of the VAF?', '0.65 to 1.35.'],
            ['Why prefer function points to LOC for early estimates?', 'They can be counted from requirements and do not depend on the programming language.'],
          ],
          prereqs: ['Functional and non-functional requirements'],
        },
        {
          title: 'COCOMO model',
          description: 'Boehm\'s Constructive Cost Model estimates effort as E = a(KLOC)^b person-months and duration as D = c(E)^d months, with coefficients for organic, semi-detached and embedded projects; intermediate COCOMO scales effort by a factor derived from 15 cost drivers.',
          concepts: ['Organic, semi-detached and embedded modes', 'Basic COCOMO effort and time', 'Intermediate COCOMO cost drivers', 'Average staffing from effort', 'COCOMO II at a glance'],
          quiz: [
            ['What are the basic COCOMO coefficients for an organic project?', 'a = 2.4, b = 1.05, c = 2.5, d = 0.38.'],
            ['Estimate effort for a 10 KLOC organic project.', 'E = 2.4 × 10^1.05 ≈ 26.9 person-months.'],
            ['How do you get the average team size?', 'Effort divided by development time (E / D).'],
          ],
          prereqs: ['Size metrics: LOC and function points'],
        },
        {
          title: 'Story points, planning poker and velocity',
          description: 'Agile teams estimate relative size in story points, often on a Fibonacci-like scale, reach consensus with planning poker, and forecast with velocity, the points completed per sprint; points are a team planning tool, not a productivity score.',
          concepts: ['Relative sizing with story points', 'Planning poker rounds', 'Velocity-based forecasting', 'Velocity misused as a target', 'T-shirt sizing'],
          quiz: [
            ['Why does planning poker reveal cards at the same time?', 'To avoid anchoring on the first estimate spoken aloud.'],
            ['Can you compare velocity between two teams?', 'No; each team calibrates its points differently.'],
            ['A team averages 30 points per sprint. How long for a 150-point backlog?', 'About 5 sprints.'],
          ],
          prereqs: ['User stories and acceptance criteria'],
        },
        {
          title: 'Scheduling with PERT and the critical path',
          description: 'Tasks form a dependency network; the critical path is the longest path through it and sets the minimum project duration, its tasks have zero slack, and PERT estimates each task as (optimistic + 4 × most likely + pessimistic) / 6.',
          concepts: ['Work breakdown structure', 'Activity networks and dependencies', 'Critical path and slack', 'PERT three-point estimates', 'Gantt charts'],
          quiz: [
            ['PERT expected time for O = 2, M = 4, P = 12 days?', '(2 + 16 + 12) / 6 = 5 days.'],
            ['What happens if a task on the critical path slips by a day?', 'The project finishes a day later unless time is recovered elsewhere on the path.'],
            ['What is slack (float)?', 'How long a task can be delayed without delaying the project.'],
          ],
          prereqs: ['Software engineering and the SDLC'],
        },
      ],
    },
    {
      title: 'Design Principles',
      description: 'Principles that keep a design easy to change. Applying them in object-oriented design rounds is practised in the LLD track.',
      topics: [
        {
          title: 'Modularity and abstraction',
          description: 'Dividing a system into modules with clear interfaces and hidden internals (Parnas\'s information hiding) lets teams change one part without understanding the whole; abstraction and decomposition are the tools, and module boundaries follow likely changes.',
          concepts: ['Information hiding', 'Abstraction and decomposition', 'Interfaces as contracts', 'Top-down versus bottom-up design'],
          quiz: [
            ['What is information hiding?', 'Each module hides a design decision that is likely to change behind a stable interface.'],
            ['Who introduced information hiding as a criterion for decomposition?', 'David Parnas, in 1972.'],
          ],
          prereqs: ['Software engineering and the SDLC'],
        },
        {
          title: 'Coupling and cohesion',
          description: 'Good modules have high cohesion (everything inside serves one purpose) and low coupling (few, simple dependencies); the classic scales rank cohesion from coincidental up to functional and coupling from data, the best, down to content, the worst.',
          concepts: ['Types of cohesion', 'Types of coupling', 'High cohesion with low coupling', 'Spotting tightly coupled modules'],
          quiz: [
            ['Order cohesion types from worst to best.', 'Coincidental, logical, temporal, procedural, communicational, sequential, functional.'],
            ['Order coupling types from best to worst.', 'Data, stamp, control, external, common, content.'],
            ['What is control coupling?', 'One module passes a flag that decides what the other module does.'],
          ],
          prereqs: ['Modularity and abstraction'],
        },
        {
          title: 'SOLID principles',
          description: 'Single responsibility, open-closed, Liskov substitution, interface segregation and dependency inversion, each tied to the smell it prevents: god classes, switches that grow with every feature, subclasses that break callers, fat interfaces and hard-wired dependencies.',
          concepts: ['Single responsibility principle', 'Open-closed principle', 'Liskov substitution principle', 'Interface segregation principle', 'Dependency inversion principle'],
          quiz: [
            ['What does the Liskov substitution principle require?', 'Objects of a subtype must work wherever the base type is expected without breaking correctness.'],
            ['What does dependency inversion say?', 'High-level and low-level modules should both depend on abstractions, not on each other\'s concrete classes.'],
            ['Why does Square extending Rectangle often violate LSP?', 'Callers expect to set width and height independently, which a Square cannot honour.'],
          ],
          prereqs: ['Coupling and cohesion'],
        },
        {
          title: 'DRY, KISS and YAGNI',
          description: 'Don\'t repeat yourself (one authoritative place for each piece of knowledge), keep it simple, and you aren\'t gonna need it (do not build for imagined futures); when they conflict, and why premature abstraction costs as much as duplication.',
          concepts: ['DRY as single source of knowledge', 'KISS and accidental complexity', 'YAGNI and speculative generality', 'Rule of three before abstracting'],
          quiz: [
            ['Is all duplicated code a DRY violation?', 'No; DRY is about duplicated knowledge. Similar-looking code that changes for different reasons can stay separate.'],
            ['What does YAGNI warn against?', 'Building features or abstractions for needs that have not arisen yet.'],
          ],
          prereqs: ['Modularity and abstraction'],
        },
        {
          title: 'Architectural styles',
          description: 'Layered (n-tier), client-server, MVC, pipe-and-filter, event-driven and microservice architectures compared on coupling, deployability and team fit; the choice shapes every later design decision. Distributed system design is covered in the HLD track.',
          concepts: ['Layered architecture', 'Model-View-Controller pattern', 'Pipe-and-filter style', 'Event-driven architecture', 'Monolith versus microservices'],
          quiz: [
            ['What does each part of MVC do?', 'The model holds data and rules, the view renders it, and the controller handles input and updates the model.'],
            ['Name a drawback of microservices compared with a monolith.', 'Operational and debugging complexity: network calls, distributed data and many deployments.'],
          ],
          prereqs: ['Coupling and cohesion'],
        },
      ],
    },
    {
      title: 'UML and Design Modelling',
      description: 'Diagrams that communicate requirements and designs, as exams and design reviews use them.',
      style: 'design',
      topics: [
        {
          title: 'UML diagram types',
          description: 'UML 2 has structural diagrams (class, object, component, deployment, package) and behavioural ones (use case, activity, state machine, and interaction diagrams such as sequence and communication); knowing which diagram answers which question is a common exam item.',
          concepts: ['Structural versus behavioural diagrams', 'Choosing a diagram for a question', 'Component and deployment diagrams', 'UML as communication, not ceremony'],
          quiz: [
            ['Is a sequence diagram structural or behavioural?', 'Behavioural; it is an interaction diagram.'],
            ['Which diagram shows how software maps onto hardware nodes?', 'The deployment diagram.'],
          ],
          prereqs: ['Modularity and abstraction'],
        },
        {
          title: 'Use case diagrams and descriptions',
          description: 'Actors, use cases and the system boundary, include and extend relationships and generalisation, plus the written use case (preconditions, main flow, alternate flows) that carries most of the actual requirements detail.',
          concepts: ['Actors and system boundary', 'Include versus extend', 'Writing main and alternate flows', 'Use cases for an ATM'],
          quiz: [
            ['What is the difference between include and extend?', 'Include is a sub-behaviour that is always performed; extend adds optional behaviour under a condition.'],
            ['Can an external payment gateway be an actor?', 'Yes; actors can be external systems as well as people.'],
          ],
          prereqs: ['UML diagram types'],
        },
        {
          title: 'Class, sequence and activity diagrams',
          description: 'Reading and drawing the three diagrams used most: class diagrams with association, aggregation, composition and inheritance; sequence diagrams with lifelines and messages; activity diagrams with decisions, forks and swimlanes. The LLD track drills them further.',
          concepts: ['Association, aggregation and composition', 'Multiplicity notation', 'Lifelines and synchronous messages', 'Forks, joins and swimlanes'],
          quiz: [
            ['Aggregation versus composition?', 'In composition the whole owns the part\'s lifetime (filled diamond); in aggregation parts can exist independently (hollow diamond).'],
            ['What does a fork bar in an activity diagram mean?', 'The flow splits into activities that run concurrently.'],
          ],
          prereqs: ['UML diagram types'],
        },
        {
          title: 'Data flow diagrams and structure charts',
          description: 'Structured analysis models a system as processes, data flows, data stores and external entities, levelled from the context diagram down to detailed DFDs that must balance; structure charts then map the processes onto a module hierarchy.',
          concepts: ['DFD symbols and rules', 'Context diagram and levelling', 'Balancing between DFD levels', 'Structure charts from DFDs', 'Data dictionary'],
          quiz: [
            ['What does a context diagram show?', 'The whole system as a single process with its external entities and data flows; many textbooks call it the level-0 DFD.'],
            ['What does balancing a DFD mean?', 'The inputs and outputs of a process match those of its decomposition at the next level.'],
            ['Can data flow directly between two data stores?', 'No; it must pass through a process.'],
          ],
          prereqs: ['Modularity and abstraction'],
        },
      ],
    },
    {
      title: 'Version Control and Collaboration',
      description: 'How teams share code safely: Git workflows, review and configuration management.',
      topics: [
        {
          title: 'Git for teams: branches, merges and rebases',
          description: 'Commits as snapshots, branches as movable pointers, merge commits versus fast-forwards, rebasing to linearise history (never on shared branches), resolving conflicts, and atomic commits whose messages explain why.',
          concepts: ['Commits, branches and HEAD', 'Merge versus rebase', 'Resolving merge conflicts', 'Atomic commits and good messages'],
          quiz: [
            ['Why not rebase a branch others have already pulled?', 'Rebasing rewrites commit ids, so collaborators\' history diverges from the rewritten branch.'],
            ['What is a fast-forward merge?', 'When the target branch has no new commits, Git just moves its pointer forward without a merge commit.'],
          ],
        },
        {
          title: 'Branching strategies and trunk-based development',
          description: 'Git Flow keeps long-lived develop and release branches for versioned releases; GitHub Flow uses short feature branches off main; trunk-based development merges into main at least daily behind feature flags, keeping merges small and enabling continuous delivery.',
          concepts: ['Git Flow branches', 'GitHub Flow', 'Trunk-based development', 'Feature flags for unfinished work', 'Release branches and hotfixes'],
          quiz: [
            ['What problem do long-lived feature branches cause?', 'Large, risky merges and late discovery of integration conflicts.'],
            ['How does trunk-based development ship unfinished features safely?', 'Small changes merge to main behind feature flags that keep them switched off.'],
          ],
          prereqs: ['Git for teams: branches, merges and rebases'],
        },
        {
          title: 'Pull requests and code review',
          description: 'Small, focused pull requests with a clear description get faster, better reviews; reviewers check correctness, design, tests and readability and leave specific, kind comments, while CI automates formatting and lint checks so humans focus on logic.',
          concepts: ['Keeping pull requests small', 'What reviewers check', 'Writing constructive review comments', 'Automating style checks', 'Branch protection and required reviews'],
          quiz: [
            ['Why keep pull requests small?', 'They are reviewed faster and more thoroughly, and problems are easier to spot and revert.'],
            ['What should automation handle instead of reviewers?', 'Formatting, linting, tests and other mechanical checks.'],
          ],
          prereqs: ['Git for teams: branches, merges and rebases'],
        },
        {
          title: 'Software configuration management',
          description: 'SCM controls change to every work product: identifying configuration items, baselines, version control, formal change control through a change control board, status accounting and audits, so any release can be rebuilt and explained.',
          concepts: ['Configuration items and baselines', 'Change control board', 'Status accounting and audits', 'Reproducible release builds'],
          quiz: [
            ['What is a baseline?', 'A formally reviewed and agreed version of work products that changes only through change control.'],
            ['What does a change control board do?', 'Evaluates proposed changes to baselined items and approves or rejects them.'],
          ],
          prereqs: ['Git for teams: branches, merges and rebases'],
        },
      ],
    },
    {
      title: 'Software Quality and Metrics',
      description: 'What quality means, how organisations assure it, and the metrics exams ask you to compute.',
      topics: [
        {
          title: 'Software quality models',
          description: 'Quality is more than "no bugs": the 2011 edition of ISO/IEC 25010 lists functional suitability, performance efficiency, compatibility, usability, reliability, security, maintainability and portability; McCall\'s older model groups factors into operation, revision and transition.',
          concepts: ['ISO/IEC 25010 characteristics', 'McCall\'s quality factors', 'Internal versus external quality', 'Quality attributes as trade-offs'],
          quiz: [
            ['What are McCall\'s three perspectives?', 'Product operation, product revision and product transition.'],
            ['Give a trade-off between two quality attributes.', 'Extra security checks and encryption can reduce performance or usability.'],
          ],
          prereqs: ['Functional and non-functional requirements'],
        },
        {
          title: 'Quality assurance and process maturity',
          description: 'QA improves the process to prevent defects while QC examines the product to find them; reviews, walkthroughs and inspections find defects cheaply, and CMMI maturity levels and ISO 9001 certify process capability, often cited by IT services firms.',
          concepts: ['QA versus QC', 'Walkthroughs, inspections and reviews', 'CMMI maturity levels', 'ISO 9001 for software organisations'],
          quiz: [
            ['QA versus QC in one line?', 'QA is process-oriented and prevents defects; QC is product-oriented and detects them.'],
            ['List the CMMI maturity levels.', '1 Initial, 2 Managed, 3 Defined, 4 Quantitatively Managed, 5 Optimizing.'],
            ['What was level 2 called in the original SW-CMM?', 'Repeatable.'],
          ],
          prereqs: ['Software quality models'],
        },
        {
          title: 'Cyclomatic complexity',
          description: 'McCabe\'s metric counts linearly independent paths through a control-flow graph: V(G) = E − N + 2P, or decision points + 1, or the number of regions in a planar graph; it gives the number of basis path tests and flags functions to simplify.',
          concepts: ['Control flow graphs', 'Three ways to compute V(G)', 'Basis path testing', 'Complexity thresholds in linters'],
          quiz: [
            ['A flow graph has 9 edges and 7 nodes. What is V(G)?', '9 − 7 + 2 = 4.'],
            ['A function has three simple if statements and one while loop. What is its cyclomatic complexity?', '5: four decision points + 1.'],
            ['What does V(G) tell a tester?', 'The number of linearly independent paths, which is the number of basis path test cases needed.'],
          ],
          prereqs: ['Modularity and abstraction'],
        },
        {
          title: 'Defect and Halstead metrics',
          description: 'Common measures and their formulas: defect density (defects per KLOC or function point), defect removal efficiency, code churn, and Halstead\'s operator and operand counts giving length N = N1 + N2, vocabulary n = n1 + n2 and volume V = N log2 n.',
          concepts: ['Defect density', 'Defect removal efficiency', 'Halstead length, vocabulary and volume', 'Process, product and project metrics', 'Goodhart\'s law and metric gaming'],
          quiz: [
            ['30 defects in a 15 KLOC module. What is the defect density?', '2 defects per KLOC.'],
            ['How is defect removal efficiency computed?', 'Defects found before release ÷ (defects found before release + defects found after release) × 100.'],
            ['What is Halstead vocabulary?', 'n = n1 + n2: distinct operators plus distinct operands.'],
          ],
          prereqs: ['Cyclomatic complexity'],
        },
        {
          title: 'Reliability and availability measures',
          description: 'MTTF is the mean time to failure, MTTR the mean time to repair, and MTBF = MTTF + MTTR in the classic textbook definition; availability = MTTF / (MTTF + MTTR), and reliability growth models track how failure rates fall as defects are fixed.',
          concepts: ['MTTF, MTTR and MTBF', 'Availability formula', 'Probability of failure on demand', 'Reliability growth models'],
          quiz: [
            ['MTTF is 98 hours and MTTR is 2 hours. What is the availability?', '98 / (98 + 2) = 98%.'],
            ['Is reliability the same as availability?', 'No; reliability is the probability of failure-free operation over time, availability the fraction of time the system is usable.'],
          ],
          prereqs: ['Software quality models'],
        },
      ],
    },
    {
      title: 'Maintenance, Refactoring and Documentation',
      description: 'Keeping software healthy after release, and writing down what the next engineer needs to know.',
      topics: [
        {
          title: 'Types of software maintenance',
          description: 'Corrective maintenance fixes defects, adaptive keeps up with a changing environment (a new OS or regulation), perfective adds or improves features and preventive reduces future problems; over a system\'s life, maintenance usually costs more than initial development.',
          concepts: ['Corrective, adaptive, perfective, preventive', 'Lehman\'s laws of evolution', 'Maintenance cost factors', 'Impact analysis before change'],
          quiz: [
            ['Updating an app for a new Android API level is which type of maintenance?', 'Adaptive.'],
            ['What does Lehman\'s law of continuing change state?', 'A system used in the real world must be continually adapted, or it becomes progressively less satisfactory.'],
          ],
          prereqs: ['Software engineering and the SDLC'],
        },
        {
          title: 'Code smells and refactoring',
          description: 'Refactoring changes structure without changing behaviour, in small steps protected by tests; Fowler\'s catalogue pairs smells (long method, large class, duplicated code, feature envy, primitive obsession) with fixes such as extract method, move method and replace conditional with polymorphism.',
          concepts: ['Refactoring under test protection', 'Common code smells', 'Extract and move refactorings', 'Replace conditional with polymorphism'],
          quiz: [
            ['What is feature envy?', 'A method that uses another class\'s data more than its own, suggesting it belongs in that class.'],
            ['Does refactoring change behaviour?', 'No; it changes internal structure while keeping observable behaviour the same.'],
          ],
          prereqs: ['Types of software maintenance', 'Coupling and cohesion'],
        },
        {
          title: 'Technical debt',
          description: 'Shortcuts taken to ship sooner accrue "interest" as slower future change; Ward Cunningham\'s metaphor, Fowler\'s quadrant of deliberate or inadvertent and reckless or prudent debt, and how teams make debt visible and pay it down within normal sprints.',
          concepts: ['The debt metaphor and interest', 'Technical debt quadrant', 'Making debt visible in the backlog', 'Paying down debt incrementally'],
          quiz: [
            ['Who coined the term technical debt?', 'Ward Cunningham.'],
            ['Give an example of prudent, deliberate debt.', 'Shipping a simpler design to meet a launch date, knowing it must be revisited, and recording the follow-up work.'],
          ],
          prereqs: ['Code smells and refactoring'],
        },
        {
          title: 'Legacy code and re-engineering',
          description: 'Working with code that has no tests: characterisation tests that pin current behaviour, finding seams, the strangler fig pattern for replacing a system piece by piece, and the textbook terms reverse engineering, restructuring and forward engineering.',
          concepts: ['Characterisation tests', 'Strangler fig migration', 'Reverse engineering', 'Re-engineering process steps'],
          quiz: [
            ['What is a characterisation test?', 'A test that records what existing code actually does, so later changes can be checked against it.'],
            ['How does the strangler fig pattern work?', 'New code takes over features one at a time behind a routing layer until the old system can be removed.'],
          ],
          prereqs: ['Code smells and refactoring'],
        },
        {
          title: 'READMEs, API docs and code comments',
          description: 'Documentation for different readers: a README that gets a newcomer running, API reference generated from code (Javadoc, OpenAPI), comments that explain why rather than what, and runbooks for operators; out-of-date docs mislead more than missing ones.',
          concepts: ['README essentials', 'Generated API reference', 'Comments that explain why', 'Docs as code in the repository'],
          quiz: [
            ['What must a README answer first?', 'What the project is, and how to install, run and test it.'],
            ['What should a code comment explain?', 'Why the code does something non-obvious, not what each line does.'],
          ],
        },
        {
          title: 'Architecture decision records',
          description: 'An ADR is a short, numbered document recording one significant decision: its context, the decision, its status and consequences; stored in the repository, ADRs explain why the system looks as it does, and are superseded rather than edited.',
          concepts: ['ADR context, decision, consequences', 'When a decision deserves an ADR', 'Superseding instead of editing', 'Design docs and RFCs'],
          quiz: [
            ['What sections does a typical ADR have?', 'Title, status, context, decision and consequences.'],
            ['What happens to an ADR when the decision changes?', 'A new ADR supersedes it and the old one is marked superseded, keeping the history.'],
          ],
          prereqs: ['READMEs, API docs and code comments'],
        },
      ],
    },
    {
      title: 'Risk and Project Management',
      description: 'Planning, tracking and protecting a software project.',
      topics: [
        {
          title: 'Software project management fundamentals',
          description: 'The four Ps (people, product, process, project), the manager\'s job of balancing scope, time and cost, team structures from chief programmer teams to self-organising agile teams, and Brooks\'s law on adding people late.',
          concepts: ['The four Ps', 'Scope, time and cost triangle', 'Team structures', 'Brooks\'s law'],
          quiz: [
            ['What are the four Ps of software project management?', 'People, product, process and project.'],
            ['What does Brooks\'s law say?', 'Adding people to a late software project makes it later.'],
            ['Scope grows but the deadline is fixed. What has to give?', 'Cost (more people or overtime), quality, or the scope itself must be renegotiated.'],
          ],
          prereqs: ['Software engineering and the SDLC'],
        },
        {
          title: 'Risk management',
          description: 'Identifying project, technical and business risks, analysing each by probability and impact (risk exposure = probability × loss), planning avoidance, mitigation, transfer or acceptance, and monitoring through a risk register; Pressman calls the plan RMMM.',
          concepts: ['Project, technical and business risks', 'Risk exposure calculation', 'Risk response strategies', 'Risk register and RMMM plan'],
          quiz: [
            ['A risk has 30% probability and would cost ₹10 lakh. What is its exposure?', '₹3 lakh.'],
            ['What does RMMM stand for?', 'Risk Mitigation, Monitoring and Management.'],
            ['Give a mitigation for the risk of a key developer leaving.', 'Pair programming, documentation and cross-training so knowledge is shared.'],
          ],
          prereqs: ['Software project management fundamentals'],
        },
        {
          title: 'Tracking projects with earned value',
          description: 'Earned value management compares planned value, earned value (the budgeted cost of work actually done) and actual cost; SPI = EV / PV and CPI = EV / AC show whether a project is behind schedule or over budget, and help forecast the final cost.',
          concepts: ['Planned value, earned value, actual cost', 'Schedule and cost variance', 'SPI and CPI', 'Forecasting cost at completion'],
          quiz: [
            ['EV = 40, PV = 50, AC = 45. Ahead of or behind schedule?', 'Behind: SPI = 40 / 50 = 0.8, which is below 1.'],
            ['What does a CPI below 1 mean?', 'The work completed has cost more than was budgeted for it.'],
            ['What is schedule variance?', 'SV = EV − PV; a negative value means behind schedule.'],
          ],
          prereqs: ['Software project management fundamentals'],
        },
      ],
    },
    {
      title: 'Campus and Interview Preparation',
      description: 'The software engineering questions placement tests, written exams and interviews keep asking.',
      style: 'reading',
      topics: [
        {
          title: 'SDLC and process interview questions',
          description: 'Questions placement tests and interviews repeat: compare waterfall, V, spiral and agile models, pick one for a scenario, explain Scrum roles and events, and describe how your own college or internship project moved from requirements to release.',
          concepts: ['Model comparison answers', 'Scenario-based model selection', 'Scrum terminology questions', 'Describing your project\'s process'],
          quiz: [
            ['A bank needs a system with fixed, regulated requirements. Which model?', 'Waterfall or V-model, since requirements are stable and verification must be documented.'],
            ['A startup is unsure what users want. Which model?', 'An agile, iterative approach with frequent releases and user feedback.'],
          ],
          prereqs: ['Choosing an SDLC model', 'Scrum roles, events and artifacts'],
        },
        {
          title: 'Requirements and estimation interview questions',
          description: 'Turning a vague ask into requirements on the spot, separating functional from non-functional needs, writing a user story with acceptance criteria, and explaining how your team estimated work and what happened when an estimate was wrong.',
          concepts: ['Clarifying vague requirements aloud', 'Writing a story under time pressure', 'Explaining estimation approaches', 'Handling missed estimates'],
          quiz: [
            ['Write a user story for resetting a password.', 'As a registered user, I want to reset my password by email so that I can regain access if I forget it.'],
            ['Your estimate was badly wrong. What do you say?', 'Raise it early, explain the cause, re-plan scope or dates with the team, and adjust future estimates.'],
          ],
          prereqs: ['User stories and acceptance criteria', 'Story points, planning poker and velocity'],
        },
        {
          title: 'Software engineering numericals',
          description: 'Worked practice of the calculations exams set: basic COCOMO effort, time and staffing, function points with the value adjustment factor, cyclomatic complexity from code or a flow graph, PERT estimates, risk exposure and availability.',
          concepts: ['COCOMO effort and duration problems', 'Function point counting problems', 'Cyclomatic complexity from code', 'PERT and risk exposure problems'],
          quiz: [
            ['UFP = 200 and the 14 ratings sum to 42. What is FP?', 'VAF = 0.65 + 0.42 = 1.07, so FP = 200 × 1.07 = 214.'],
            ['A planar flow graph has 4 regions. What is its cyclomatic complexity?', '4.'],
          ],
          prereqs: ['COCOMO model', 'Cyclomatic complexity'],
        },
        {
          title: 'Design principle and code quality questions',
          description: 'Explaining SOLID with a small example of your own, coupling and cohesion types, DRY versus premature abstraction, what makes code maintainable, how you review code, and how you would refactor a function that has grown too long.',
          concepts: ['Explaining SOLID with examples', 'Maintainability talking points', 'Refactoring a long method aloud', 'Code review experience answers'],
          quiz: [
            ['Give a one-line example of the single responsibility principle.', 'An Invoice class should not also send emails; move sending to a separate notifier class.'],
            ['How would you make legacy code safe to change?', 'Add characterisation tests around it first, then refactor in small steps.'],
          ],
          prereqs: ['SOLID principles', 'Legacy code and re-engineering'],
        },
      ],
    },
  ],
})
