import { defineTrack } from '../define'

export const softwareTesting = defineTrack({
  id: 'track-software-testing',
  title: 'Software Testing',
  description: 'Software testing for QA and SDET roles: testing fundamentals and the test pyramid, test design techniques, unit tests with test doubles, integration, contract and API testing, Selenium and Playwright automation, performance testing, test management, CI, TDD and BDD, with projects and interview preparation. Frontend component testing has its own track.',
  family: 'Computer Science',
  kind: 'domain',
  icon: '🧪',
  tags: ['testing', 'qa', 'sdet', 'test automation', 'selenium', 'playwright', 'api testing', 'rest assured', 'jmeter', 'k6', 'tdd', 'bdd'],
  languages: ['Java', 'TypeScript'],
  explainMode: 'concept',
  code: { label: 'Java or TypeScript test code', id: 'java', fixed: true },
  supports: { coding: true, project: true, practice: true },
  prerequisites: [],
  style: 'practice',
  categories: [
    {
      title: 'Testing Fundamentals',
      description: 'Why we test, the vocabulary interviewers expect, and where each kind of test belongs.',
      topics: [
        {
          title: 'Errors, defects and failures',
          description: 'A human error introduces a defect into code or a document, and executing that defect may cause a failure users see; the distinction explains why testing shows defects are present but never proves their absence, and why reviews catch defects before code runs.',
          concepts: ['Error, defect and failure chain', 'Root cause versus symptom', 'Cost of defects by phase', 'Testing versus debugging'],
          quiz: [
            ['What is the difference between a defect and a failure?', 'A defect is a flaw in code or another artefact; a failure is the wrong behaviour observed when that defect is executed.'],
            ['Is testing the same as debugging?', 'No. Testing finds failures; debugging locates and fixes the defect that causes them.'],
            ['Why are defects found in requirements cheaper to fix?', 'Less work has been built on top of them, so fewer artefacts have to change.'],
          ],
        },
        {
          title: 'The seven testing principles',
          description: 'The ISTQB principles interviewers quote: testing shows the presence of defects, exhaustive testing is impossible, early testing saves money, defects cluster, the pesticide paradox, testing is context dependent, and the absence-of-errors fallacy.',
          concepts: ['Exhaustive testing is impossible', 'Early testing saves cost', 'Defect clustering', 'Pesticide paradox', 'Absence-of-errors fallacy'],
          quiz: [
            ['What is the pesticide paradox?', 'Running the same tests repeatedly stops finding new defects, so tests must be reviewed and updated.'],
            ['What does defect clustering mean?', 'A small number of modules usually contain most of the defects.'],
            ['What is the absence-of-errors fallacy?', 'Finding and fixing many defects does not help if the system does not meet user needs.'],
          ],
          prereqs: ['Errors, defects and failures'],
        },
        {
          title: 'Verification, validation and the STLC',
          description: 'Verification asks "are we building the product right" against specifications, validation asks "are we building the right product" for users; the software testing life cycle runs requirement analysis, planning, test design, environment setup, execution and closure.',
          concepts: ['Verification versus validation', 'Static versus dynamic testing', 'STLC phases and deliverables', 'Test closure activities'],
          quiz: [
            ['Is a requirements review verification or validation?', 'Verification; user acceptance testing is an example of validation.'],
            ['Name the STLC phases in order.', 'Requirement analysis, test planning, test case development, test environment setup, test execution and test cycle closure.'],
          ],
          prereqs: ['The seven testing principles'],
        },
        {
          title: 'Test levels and test types',
          description: 'Unit, integration, system and acceptance levels differ in scope and owner; across them run test types: functional, non-functional (performance, security, usability), regression, and the smoke and sanity checks that gate a new build.',
          concepts: ['Unit, integration, system, acceptance levels', 'Alpha and beta testing', 'Functional versus non-functional testing', 'Regression testing versus retesting', 'Smoke versus sanity testing'],
          quiz: [
            ['What is the difference between smoke and sanity testing?', 'Smoke testing is a broad, shallow check that a build is stable enough to test; sanity testing is a narrow check that a specific change or fix works.'],
            ['Retesting versus regression testing?', 'Retesting confirms a specific defect is fixed; regression testing checks the change did not break existing behaviour.'],
            ['Where is alpha testing done?', 'At the developer\'s site by internal users or testers, before beta testing by real users in their own environment.'],
          ],
          prereqs: ['Verification, validation and the STLC'],
        },
        {
          title: 'The test pyramid and test strategy',
          description: 'Many fast unit tests, fewer integration tests and a thin layer of end-to-end tests keep a suite fast and trustworthy; why the inverted ice-cream cone of manual and UI tests is slow and flaky, and how to choose the level that should own a check.',
          concepts: ['Test pyramid layers', 'Ice-cream cone anti-pattern', 'Choosing the cheapest effective level', 'Risk-based test prioritisation'],
          quiz: [
            ['Why should most automated tests be unit tests?', 'They are fast, isolated and pinpoint failures, so they give quick, cheap feedback.'],
            ['What is the ice-cream cone anti-pattern?', 'A suite dominated by manual and UI tests with few unit tests, which makes it slow and brittle.'],
          ],
          prereqs: ['Test levels and test types'],
        },
      ],
    },
    {
      title: 'Test Design Techniques',
      description: 'Systematic ways to choose a small set of test cases that still finds defects.',
      topics: [
        {
          title: 'Black-box, white-box and experience-based testing',
          description: 'Black-box techniques derive tests from specifications, white-box techniques from code structure, and experience-based ones from tester knowledge: error guessing and exploratory sessions run against a charter and time box. Real suites combine all three.',
          concepts: ['Specification-based test design', 'Structure-based test design', 'Grey-box testing', 'Error guessing', 'Exploratory testing with charters'],
          quiz: [
            ['Is boundary value analysis black-box or white-box?', 'Black-box; it is derived from the specified input ranges, not the code.'],
            ['What is a test charter?', 'A short mission for an exploratory session: what to explore, with what resources, and what information to look for.'],
            ['Is exploratory testing the same as ad hoc testing?', 'No; it is structured by charters, time boxes and notes, whereas ad hoc testing is unplanned.'],
          ],
          prereqs: ['Test levels and test types'],
        },
        {
          title: 'Equivalence partitioning',
          description: 'Split each input into classes the system should treat the same (valid and invalid partitions) and test one value from each; an age field accepting 18 to 60 has partitions below 18, 18 to 60 and above 60, plus invalid types such as text.',
          concepts: ['Valid and invalid partitions', 'One representative per class', 'Partitioning outputs as well as inputs', 'One invalid value per test'],
          quiz: [
            ['How many partitions does a numeric field accepting 1 to 100 have at minimum?', 'Three: below 1, 1 to 100, and above 100.'],
            ['Why put only one invalid value in each test case?', 'If several invalid values are combined, the error from one can mask the others.'],
          ],
          prereqs: ['Black-box, white-box and experience-based testing'],
        },
        {
          title: 'Boundary value analysis',
          description: 'Defects gather at the edges of ranges because of off-by-one comparisons; for a range 18 to 60, two-value BVA tests 17, 18, 60 and 61, while three-value BVA adds 19 and 59. It is applied on top of equivalence partitions.',
          concepts: ['Off-by-one defects at edges', 'Two-value boundary analysis', 'Three-value boundary analysis', 'Boundaries of strings, dates and lists'],
          quiz: [
            ['Which values does two-value BVA pick for a field accepting 1 to 10?', '0, 1, 10 and 11.'],
            ['Why do boundaries attract defects?', 'Developers often use the wrong comparison operator, such as < instead of <=.'],
          ],
          prereqs: ['Equivalence partitioning'],
        },
        {
          title: 'Decision table testing',
          description: 'When outcomes depend on combinations of conditions (a discount if the user is a member and the order is above 1,000), a decision table lists each combination as a rule with its expected action; n binary conditions give 2^n rules before collapsing.',
          concepts: ['Conditions, actions and rules', 'Full versus collapsed tables', 'Deriving one test per rule', 'Spotting missing business rules'],
          quiz: [
            ['How many rules does a full table with 3 binary conditions have?', '8, since 2^3 = 8.'],
            ['When is a decision table the right technique?', 'When the expected result depends on combinations of several conditions.'],
          ],
          prereqs: ['Equivalence partitioning'],
        },
        {
          title: 'State transition testing',
          description: 'Systems whose response depends on history (a login that locks after three wrong passwords, an order moving from placed to shipped) are modelled as states, events and transitions; tests cover every valid transition and try invalid ones that must be rejected.',
          concepts: ['States, events and transitions', 'State transition tables', 'Valid and invalid transition coverage', 'Modelling an account lockout'],
          quiz: [
            ['What does 0-switch coverage mean?', 'Every valid single transition is exercised at least once.'],
            ['Give an invalid transition to test in an order workflow.', 'Trying to ship an order that has already been cancelled.'],
          ],
          prereqs: ['Black-box, white-box and experience-based testing'],
        },
        {
          title: 'Pairwise and combinatorial testing',
          description: 'Testing every combination of browser, OS, language and payment method explodes quickly; pairwise testing covers every pair of parameter values at least once, using orthogonal arrays or tools such as PICT, because most interaction defects involve two factors.',
          concepts: ['Combinatorial explosion', 'All-pairs coverage', 'Orthogonal arrays', 'Generating test sets with PICT'],
          quiz: [
            ['What does pairwise testing guarantee?', 'Every combination of values for any two parameters appears in at least one test.'],
            ['Three parameters with three values each: how many tests for all combinations, and the pairwise minimum?', '27 for all combinations; 9 for pairwise.'],
          ],
          prereqs: ['Decision table testing'],
        },
        {
          title: 'Statement, branch and condition coverage',
          description: 'White-box coverage measures which parts of the code ran: statement coverage counts executed statements, branch (decision) coverage needs every true and false outcome, and condition coverage each boolean sub-expression; full statement coverage does not imply full branch coverage.',
          concepts: ['Statement coverage', 'Branch or decision coverage', 'Condition and MC/DC coverage', 'Coverage as a gap finder'],
          quiz: [
            ['Why can 100% statement coverage miss a bug in an if with no else?', 'One test with the condition true runs every statement, but the false path is never tested.'],
            ['Does 100% branch coverage imply 100% statement coverage?', 'Yes; covering every branch outcome executes every reachable statement. The reverse is not true.'],
          ],
          prereqs: ['Black-box, white-box and experience-based testing'],
        },
      ],
    },
    {
      title: 'Unit Testing and Test Doubles',
      description: 'Fast, isolated tests at the bottom of the pyramid, shown in Java with JUnit 5 and Mockito.',
      topics: [
        {
          title: 'Anatomy of a good unit test',
          description: 'Arrange-act-assert structure, one behaviour per test, descriptive names, and the FIRST properties (fast, independent, repeatable, self-validating, timely); tests that follow them fail for one reason and read as documentation.',
          concepts: ['Arrange, act, assert', 'FIRST properties', 'Naming tests after behaviour', 'Testing behaviour, not implementation'],
          quiz: [
            ['What does the R in FIRST stand for?', 'Repeatable: the test gives the same result on every run in any environment.'],
            ['Why avoid asserting on private implementation details?', 'Refactoring would break the tests even though behaviour has not changed.'],
          ],
          prereqs: ['The test pyramid and test strategy'],
        },
        {
          title: 'JUnit 5 essentials',
          description: 'The JUnit Jupiter API: @Test, lifecycle hooks such as @BeforeEach and @AfterAll, assertThrows and assertAll, @ParameterizedTest with @CsvSource or @MethodSource, @Nested and @Tag, and running tests through Maven Surefire or Gradle.',
          concepts: ['Lifecycle annotations', 'assertThrows and assertAll', 'Parameterized tests with sources', 'Nested and tagged tests', 'Running tests with Maven Surefire'],
          quiz: [
            ['Which annotation runs before every test method in JUnit 5?', '@BeforeEach.'],
            ['How do you assert that code throws an exception?', 'assertThrows(ExpectedException.class, () -> code()), which also returns the exception for further checks.'],
            ['What must a @BeforeAll method be by default?', 'static, unless the class is annotated @TestInstance(Lifecycle.PER_CLASS).'],
          ],
          prereqs: ['Anatomy of a good unit test'],
        },
        {
          title: 'Test doubles: dummies, stubs, spies, mocks and fakes',
          description: 'Meszaros\'s taxonomy: dummies fill parameters, stubs return canned answers, spies record calls, mocks verify expected interactions, and fakes are lightweight working implementations such as an in-memory repository. The wrong choice couples tests to internals.',
          concepts: ['Stubs for indirect inputs', 'Mocks for verifying interactions', 'Spies that record calls', 'Fakes such as in-memory repositories', 'State versus interaction verification'],
          quiz: [
            ['What is the difference between a stub and a mock?', 'A stub supplies canned data to the code under test; a mock is checked afterwards for the calls it expected.'],
            ['Give an example of a fake.', 'An in-memory implementation of a repository interface used instead of a real database.'],
          ],
          prereqs: ['Anatomy of a good unit test'],
        },
        {
          title: 'Mocking with Mockito',
          description: 'Creating mocks with @Mock and @InjectMocks under MockitoExtension, stubbing with when().thenReturn() and thenThrow(), verifying calls with verify() and times(), capturing arguments with ArgumentCaptor, and the trap of over-mocking.',
          concepts: ['Mocks with MockitoExtension', 'Stubbing return values and exceptions', 'Verifying interactions and call counts', 'Argument matchers and captors', 'Over-mocking pitfalls'],
          quiz: [
            ['How do you check a method was called exactly twice?', 'verify(mock, times(2)).method(args).'],
            ['What does @InjectMocks do?', 'Creates the class under test and injects the @Mock fields into it.'],
            ['Can you mix a raw value and a matcher in one stubbed call?', 'No; if one argument uses a matcher, all must, for example eq(5) together with any().'],
          ],
          prereqs: ['Test doubles: dummies, stubs, spies, mocks and fakes', 'JUnit 5 essentials'],
        },
        {
          title: 'Designing code for testability',
          description: 'Code that creates its own dependencies, reads the system clock or calls static singletons is hard to test; constructor injection, small interfaces, an injected Clock and I/O kept at the edges create seams where test doubles can be substituted.',
          concepts: ['Constructor dependency injection', 'Seams for substitution', 'Injecting time and randomness', 'Pure core with I/O at edges'],
          quiz: [
            ['How do you test code that depends on today\'s date?', 'Inject a java.time.Clock, call LocalDate.now(clock), and pass Clock.fixed(...) in tests.'],
            ['Why are static singletons hard to test?', 'Callers cannot substitute a double, and shared state leaks between tests.'],
          ],
          prereqs: ['Test doubles: dummies, stubs, spies, mocks and fakes'],
        },
        {
          title: 'Code coverage and mutation testing',
          description: 'JaCoCo reports line and branch coverage from a test run, but coverage only shows code that executed; mutation testing with PIT changes the code (flips conditions, removes calls) and checks that some test fails, measuring how strong the assertions are.',
          concepts: ['Coverage reports with JaCoCo', 'Coverage thresholds in builds', 'Killed and surviving mutants', 'Mutation score as assertion strength'],
          quiz: [
            ['What does a surviving mutant tell you?', 'No test failed when the code was changed, so that behaviour is not really checked.'],
            ['Can a suite have 100% line coverage and still miss bugs?', 'Yes; tests can execute code without asserting on its results.'],
          ],
          prereqs: ['Statement, branch and condition coverage', 'JUnit 5 essentials'],
        },
      ],
    },
    {
      title: 'Integration and Contract Testing',
      description: 'Testing how components work together, against real dependencies or agreed contracts.',
      topics: [
        {
          title: 'Integration testing approaches',
          description: 'Big-bang integration combines everything at once and makes failures hard to localise; incremental top-down integration uses stubs for lower modules, bottom-up uses drivers for higher ones, and sandwich integration mixes both.',
          concepts: ['Big-bang integration', 'Top-down integration with stubs', 'Bottom-up integration with drivers', 'Sandwich or hybrid integration'],
          quiz: [
            ['What stands in for missing lower-level modules in top-down integration?', 'Stubs.'],
            ['What stands in for missing higher-level modules in bottom-up integration?', 'Drivers.'],
            ['Why is big-bang integration risky?', 'When everything is combined at once, a failure could come from any interface, so it is hard to localise.'],
          ],
          prereqs: ['Test levels and test types'],
        },
        {
          title: 'Testcontainers for real dependencies',
          description: 'Testcontainers starts disposable Docker containers (PostgreSQL, Kafka, Redis) from test code, so integration tests hit the real engine instead of an in-memory stand-in such as H2 whose SQL dialect differs; containers can be shared across tests for speed.',
          concepts: ['Database container per test suite', 'Dynamic ports and connection properties', 'Why H2 hides dialect bugs', 'Reusing containers for speed'],
          quiz: [
            ['What does Testcontainers need on the machine running the tests?', 'A Docker-compatible container runtime.'],
            ['Why prefer a real PostgreSQL container to H2?', 'H2 differs in SQL dialect and behaviour, so tests can pass while production queries fail.'],
          ],
          prereqs: ['Integration testing approaches'],
        },
        {
          title: 'Stubbing HTTP services with WireMock',
          description: 'WireMock runs a configurable HTTP server that returns canned responses for matched requests, letting you test a client against slow responses, 500 errors and malformed bodies that a third-party sandbox cannot produce on demand.',
          concepts: ['Request matching and canned responses', 'Simulating faults and delays', 'Verifying outbound requests', 'Recording and playback'],
          quiz: [
            ['Why stub a payment gateway in tests?', 'To get deterministic responses and to simulate errors and timeouts on demand.'],
            ['How do you simulate a slow dependency in WireMock?', 'Configure a fixed or random delay on the stubbed response.'],
          ],
          prereqs: ['Integration testing approaches'],
        },
        {
          title: 'Consumer-driven contract testing with Pact',
          description: 'The consumer\'s tests record the requests it makes and the responses it relies on in a pact file; the provider replays the pact against its real code in CI, so a breaking API change fails the provider build before deployment.',
          concepts: ['Consumer tests generate the pact', 'Provider verification', 'Pact Broker and can-i-deploy', 'Contract tests versus end-to-end tests'],
          quiz: [
            ['Who defines the contract in consumer-driven contract testing?', 'The consumer, through its tests; the provider verifies its code against it.'],
            ['What does can-i-deploy check?', 'Whether the version about to be deployed has successfully verified pacts with the versions of its partners in the target environment.'],
          ],
          prereqs: ['Stubbing HTTP services with WireMock'],
        },
      ],
    },
    {
      title: 'API Testing',
      description: 'Testing REST services directly. HTTP and REST design themselves are covered in the REST API track.',
      topics: [
        {
          title: 'What to verify in an API test',
          description: 'An API test checks status code, headers, response time and body content, plus the error paths: missing or invalid fields, wrong types, unauthenticated and forbidden callers, idempotency of PUT and DELETE, and pagination limits.',
          concepts: ['Status codes and headers', 'Response body assertions', 'Negative and boundary requests', 'Idempotency checks'],
          quiz: [
            ['What is the difference between 401 and 403?', '401 means the caller is not authenticated; 403 means it is authenticated but not allowed.'],
            ['Which HTTP methods are defined as idempotent?', 'GET, HEAD, OPTIONS, TRACE, PUT and DELETE; POST and PATCH are not guaranteed to be.'],
          ],
          prereqs: ['Boundary value analysis'],
        },
        {
          title: 'Postman collections and Newman',
          description: 'Organising requests into collections and folders, environment and collection variables, pre-request scripts that fetch tokens, pm.test assertions, data-driven runs from CSV or JSON, and running the same collection headless in CI with Newman.',
          concepts: ['Collections and environments', 'Pre-request scripts and variables', 'pm.test assertions', 'Data-driven collection runs', 'Headless runs with Newman'],
          quiz: [
            ['How do you run a Postman collection in CI?', 'Export it and run it with Newman, for example newman run collection.json -e env.json.'],
            ['Where do you keep a token so later requests can use it?', 'In an environment or collection variable set from a test or pre-request script.'],
          ],
          prereqs: ['What to verify in an API test'],
        },
        {
          title: 'API automation with REST Assured',
          description: 'REST Assured\'s given/when/then DSL in Java: request specifications, query and path parameters, extracting fields with JsonPath, Hamcrest matchers on the body, logging on failure, and serialising POJOs, all run under JUnit or TestNG.',
          concepts: ['Given, when, then request DSL', 'Request and response specifications', 'JsonPath extraction', 'Hamcrest body matchers', 'POJO serialisation'],
          quiz: [
            ['How do you assert that a JSON field equals a value?', 'then().body("field", equalTo(value)) with a Hamcrest matcher.'],
            ['What is a RequestSpecification used for?', 'Sharing the base URI, headers and authentication across many tests.'],
          ],
          prereqs: ['What to verify in an API test', 'JUnit 5 essentials'],
        },
        {
          title: 'Schema validation and authentication in API tests',
          description: 'JSON Schema validation catches missing or retyped fields across a whole response at once; tests also need authentication: API keys, basic auth, and OAuth 2.0 bearer tokens obtained via the client credentials grant before calling protected endpoints.',
          concepts: ['JSON Schema validation', 'Catching contract drift', 'Bearer tokens in tests', 'Client credentials token flow'],
          quiz: [
            ['What does a JSON Schema check catch that single-field assertions miss?', 'Type changes, missing required fields and unexpected structure anywhere in the payload.'],
            ['Which OAuth 2.0 grant suits machine-to-machine test clients?', 'The client credentials grant.'],
          ],
          prereqs: ['API automation with REST Assured'],
        },
      ],
    },
    {
      title: 'UI Automation with Selenium and Playwright',
      description: 'Browser automation that stays maintainable: locators, synchronisation, page objects and framework design.',
      topics: [
        {
          title: 'Selenium WebDriver architecture',
          description: 'Client bindings send W3C WebDriver commands over HTTP to a browser driver (chromedriver, geckodriver) that controls the browser; Selenium Manager, added in 4.6, resolves matching drivers automatically, and Grid spreads sessions across machines.',
          concepts: ['W3C WebDriver protocol', 'Browser drivers and Selenium Manager', 'Sessions and capabilities', 'Selenium Grid hub and nodes'],
          quiz: [
            ['Which protocol does Selenium 4 use to talk to browser drivers?', 'The W3C WebDriver protocol.'],
            ['What does Selenium Manager do?', 'Locates or downloads the driver (and, if needed, the browser) that matches your setup.'],
          ],
          prereqs: ['The test pyramid and test strategy'],
        },
        {
          title: 'Locator strategies',
          description: 'Choosing stable locators: ids and data-testid attributes first, CSS selectors next, XPath for text or ancestor navigation, and Playwright\'s role and label locators; absolute XPaths and generated class names break on every layout change.',
          concepts: ['ID and test-id attributes', 'CSS selectors', 'Relative XPath and axes', 'Role and label locators', 'Brittle locator anti-patterns'],
          quiz: [
            ['Why avoid an absolute XPath such as /html/body/div[2]/...?', 'Any change in the page structure breaks it.'],
            ['Which XPath finds a button by its text?', '//button[text()="Submit"] or //button[contains(., "Submit")].'],
            ['What does page.getByRole("button", { name: "Save" }) match?', 'An element exposed to assistive technology as a button whose accessible name is "Save".'],
          ],
          prereqs: ['Selenium WebDriver architecture'],
        },
        {
          title: 'Waits and synchronisation',
          description: 'Pages load asynchronously, so scripts must wait for conditions, not fixed time: Selenium implicit waits, explicit WebDriverWait with ExpectedConditions and fluent waits with polling, versus Playwright\'s built-in auto-waiting and web-first assertions.',
          concepts: ['Implicit waits and their limits', 'Explicit waits with ExpectedConditions', 'Fluent wait polling', 'Playwright auto-waiting', 'Why Thread.sleep fails'],
          quiz: [
            ['Why should implicit and explicit waits not be mixed?', 'The Selenium documentation warns it can cause unpredictable wait times.'],
            ['What does Playwright check before clicking an element?', 'That it is visible, stable, enabled and able to receive events.'],
            ['Why is Thread.sleep a bad wait?', 'It always waits the full time and still fails when the page is slower than expected.'],
          ],
          prereqs: ['Locator strategies'],
        },
        {
          title: 'Page Object Model',
          description: 'Each page or component becomes a class that owns its locators and exposes intent-level methods (loginAs, addToCart), so tests read as user journeys and a locator change is fixed in one place; assertions stay in the tests.',
          concepts: ['Page classes owning locators', 'Intent-level page methods', 'Component objects for shared widgets', 'Keeping assertions out of pages', 'Returning the next page object'],
          quiz: [
            ['What is the main benefit of the Page Object Model?', 'Locators and page interactions live in one place, so a UI change needs one fix and tests stay readable.'],
            ['Should page objects contain assertions?', 'Generally no; they expose state and actions, and the tests decide what to assert.'],
          ],
          prereqs: ['Locator strategies'],
        },
        {
          title: 'Playwright Test essentials',
          description: 'Playwright Test in TypeScript: an isolated browser context per test, fixtures for setup, auto-waiting locators, web-first expect assertions, storageState to reuse a login, projects for Chromium, Firefox and WebKit, and the trace viewer for failures.',
          concepts: ['Browser contexts and isolation', 'Fixtures and test hooks', 'Web-first expect assertions', 'Reusing login with storageState', 'Trace viewer debugging'],
          quiz: [
            ['What is a browser context?', 'An isolated, incognito-like session with its own cookies and storage inside one browser instance.'],
            ['How do you avoid logging in through the UI in every test?', 'Log in once in a setup project, save storageState to a file and load it in the test configuration.'],
            ['Which browser engines does Playwright drive?', 'Chromium, Firefox and WebKit.'],
          ],
          prereqs: ['Waits and synchronisation'],
        },
        {
          title: 'Frames, windows, alerts and uploads',
          description: 'The awkward cases in Selenium: switching into iframes and back, handling new tabs through window handles, accepting JavaScript alerts, uploading by sending a file path to an input, the Actions class for hover and drag, and JavascriptExecutor as a last resort.',
          concepts: ['Switching frames and windows', 'JavaScript alerts and prompts', 'File upload inputs', 'Actions class for hover and drag', 'JavascriptExecutor as a fallback'],
          quiz: [
            ['How do you interact with an element inside an iframe in Selenium?', 'Call driver.switchTo().frame(...) first, and switchTo().defaultContent() to return.'],
            ['How do you upload a file without the OS dialog?', 'Call sendKeys with the absolute file path on the input type="file" element.'],
          ],
          prereqs: ['Locator strategies'],
        },
        {
          title: 'Flaky UI tests: causes and fixes',
          description: 'A flaky test passes and fails on the same code; common causes are timing assumptions, shared test data, order dependence, animations, unstable environments and live third-party calls. Fix the cause, treat retries as a signal, and quarantine while fixing.',
          concepts: ['Timing and async races', 'Shared state and order dependence', 'Environment and network instability', 'Retries as a signal', 'Quarantining flaky tests'],
          quiz: [
            ['What is a flaky test?', 'One that gives different results on the same code with no change.'],
            ['Why are automatic retries risky?', 'They can hide real intermittent bugs and let flakiness grow unnoticed.'],
          ],
          prereqs: ['Waits and synchronisation'],
        },
        {
          title: 'Automation framework design',
          description: 'What "explain your framework" means: layers for drivers, page objects, test data and utilities; data-driven, keyword-driven and hybrid styles; TestNG or JUnit runners, per-environment config, parallel runs, logging, and Allure or Extent reports.',
          concepts: ['Framework layers and folder structure', 'Data-driven versus keyword-driven', 'TestNG suites, groups and DataProvider', 'Environment configuration files', 'Reporting with Allure or Extent', 'Thread-safe parallel execution'],
          quiz: [
            ['What does a TestNG DataProvider do?', 'Supplies rows of parameters so one test method runs once per row.'],
            ['Why use ThreadLocal<WebDriver> in a parallel framework?', 'Each thread gets its own driver instance, so parallel tests do not share a browser.'],
          ],
          prereqs: ['Page Object Model'],
        },
      ],
    },
    {
      title: 'Performance Testing',
      description: 'Measuring speed and stability under load with JMeter and k6.',
      topics: [
        {
          title: 'Load, stress, soak and spike testing',
          description: 'Load tests check behaviour at expected peak traffic, stress tests push past it to find the breaking point and how the system fails, soak (endurance) tests hold load for hours to expose leaks, and spike tests apply sudden jumps such as a sale opening.',
          concepts: ['Load testing at expected peak', 'Stress testing to breaking point', 'Soak testing for leaks', 'Spike and scalability tests'],
          quiz: [
            ['Which test type is best at finding a memory leak?', 'A soak (endurance) test run for hours at steady load.'],
            ['What is the goal of a stress test?', 'To find the breaking point and see how the system fails and recovers.'],
          ],
          prereqs: ['Test levels and test types'],
        },
        {
          title: 'Performance metrics and percentiles',
          description: 'Response time as percentiles (p50, p95, p99) rather than averages, throughput, error rate and server-side saturation, stated as a requirement such as "p95 under 300 ms at 500 rps"; Little\'s law links concurrency, throughput and response time.',
          concepts: ['Percentiles versus averages', 'Throughput and concurrency', 'Error rate under load', 'Little\'s law for concurrency', 'Correlating with server resources'],
          quiz: [
            ['Why report p95 or p99 instead of the average?', 'Averages hide the slow tail that many users actually experience.'],
            ['What does p95 = 300 ms mean?', '95% of requests completed in 300 ms or less.'],
            ['200 requests per second each take 0.5 s. How many are in flight on average?', '100, by Little\'s law (200 × 0.5).'],
          ],
          prereqs: ['Load, stress, soak and spike testing'],
        },
        {
          title: 'JMeter test plans',
          description: 'A JMeter plan uses thread groups for virtual users and ramp-up, HTTP samplers, config elements (CSV Data Set, HTTP Header Manager), extractors for correlation, assertions and timers; plans are built in the GUI but run in non-GUI mode for real load.',
          concepts: ['Thread groups and ramp-up', 'Samplers and config elements', 'Correlation with extractors', 'Timers and think time', 'Non-GUI runs and HTML reports'],
          quiz: [
            ['Why run JMeter in non-GUI mode for real load?', 'The GUI consumes resources and skews results; it is meant for building and debugging plans.'],
            ['What is correlation in a load script?', 'Extracting dynamic values such as session tokens from one response and passing them to later requests.'],
            ['Which command runs a plan headless and builds an HTML report?', 'jmeter -n -t plan.jmx -l results.jtl -e -o report/'],
          ],
          prereqs: ['Performance metrics and percentiles'],
        },
        {
          title: 'Load scripting with k6',
          description: 'k6 tests are JavaScript files run by a Go engine: virtual users and iterations, scenarios with executors such as ramping-vus and constant-arrival-rate, checks, and thresholds like p(95)<300 that fail the run with a non-zero exit code in CI.',
          concepts: ['VUs, iterations and stages', 'Scenarios and executors', 'Checks versus thresholds', 'Open versus closed workload models'],
          quiz: [
            ['What is the difference between a check and a threshold in k6?', 'A check records pass or fail without failing the run; a breached threshold fails the test.'],
            ['Which executor keeps a fixed arrival rate regardless of response time?', 'constant-arrival-rate.'],
          ],
          prereqs: ['Performance metrics and percentiles'],
        },
      ],
    },
    {
      title: 'Test Management and Defect Tracking',
      description: 'Planning, documenting and reporting testing the way service and product companies expect.',
      topics: [
        {
          title: 'Test plans and test strategy',
          description: 'A test strategy sets the organisation-wide approach; a test plan applies it to one project: scope and out of scope, approach, environments, entry and exit criteria, schedule, roles, risks and deliverables, as in the IEEE 829 template.',
          concepts: ['Test strategy versus test plan', 'Scope and approach sections', 'Entry and exit criteria', 'Test estimation and schedule', 'Suspension and resumption criteria'],
          quiz: [
            ['What is an exit criterion?', 'A condition that must hold to finish a test phase, such as planned tests executed and no open critical defects.'],
            ['Which standard defined the classic test plan template?', 'IEEE 829, since superseded by ISO/IEC/IEEE 29119-3.'],
          ],
          prereqs: ['Verification, validation and the STLC'],
        },
        {
          title: 'Writing test scenarios and test cases',
          description: 'A scenario names what to test (a user resets a password); test cases spell out how: id, preconditions, steps, data, expected result and priority. Good cases are independent and reviewable, and tools such as TestRail, Zephyr or Xray track execution.',
          concepts: ['Scenario versus test case', 'Test case fields', 'Positive and negative cases', 'Test case management tools'],
          quiz: [
            ['What is the difference between a test scenario and a test case?', 'A scenario is a high-level thing to test; a test case gives specific steps, data and an expected result.'],
            ['Why must every test case have an expected result?', 'Without one, the tester cannot decide objectively whether it passed.'],
          ],
          prereqs: ['Equivalence partitioning'],
        },
        {
          title: 'Bug life cycle and severity versus priority',
          description: 'A defect moves through New, Assigned, Open, Fixed, Retest, Closed or Reopened, with Rejected, Duplicate and Deferred exits; severity is the technical impact, priority the business urgency of fixing it, and the two can disagree.',
          concepts: ['Defect states and transitions', 'Rejected, duplicate and deferred bugs', 'Severity as impact', 'Priority as urgency', 'Defect triage meetings'],
          quiz: [
            ['Give a high-priority, low-severity bug.', 'The company name misspelt on the home page.'],
            ['Give a high-severity, low-priority bug.', 'A crash in a rarely used feature or an old browser that very few customers use.'],
            ['Who usually decides priority?', 'The product owner or business stakeholders, often in triage with QA and development.'],
          ],
          prereqs: ['Test levels and test types'],
        },
        {
          title: 'Writing a good bug report',
          description: 'A report developers can act on: a specific title, environment and build, numbered steps to reproduce, expected versus actual results, severity, and evidence such as screenshots, logs and HAR files; vague reports bounce back as "cannot reproduce".',
          concepts: ['Minimal reproducible steps', 'Expected versus actual result', 'Environment and build details', 'Attaching logs and evidence'],
          quiz: [
            ['What is the most important part of a bug report?', 'Clear, minimal steps to reproduce, with expected and actual results.'],
            ['What is a HAR file useful for?', 'It captures the browser\'s network requests and responses for the failing flow.'],
          ],
          prereqs: ['Bug life cycle and severity versus priority'],
        },
        {
          title: 'Traceability and test metrics',
          description: 'A requirements traceability matrix maps each requirement to its test cases and defects, exposing untested requirements and the impact of a change; test reports add execution progress, pass rate, defect density, defect leakage and open defects by severity.',
          concepts: ['Requirements traceability matrix', 'Forward and backward traceability', 'Defect leakage', 'Test summary reports'],
          quiz: [
            ['What does an RTM reveal?', 'Requirements with no tests, and which tests and defects relate to each requirement.'],
            ['What does defect leakage measure?', 'Defects that escaped a test phase and were found later, such as in UAT or production, usually as a percentage.'],
          ],
          prereqs: ['Writing test scenarios and test cases'],
        },
      ],
    },
    {
      title: 'CI, TDD and BDD',
      description: 'Making tests part of how code is written and shipped. Pipeline mechanics are covered in the CI/CD track.',
      topics: [
        {
          title: 'Running tests in CI pipelines',
          description: 'Unit tests on every commit, API and integration suites on merge, a smoke subset after each deploy and full regression nightly; parallel shards, JUnit XML reports, headless browsers, failure artifacts, and a red build when tests fail.',
          concepts: ['Which suites run at which stage', 'Sharding and parallel runs', 'JUnit XML and published reports', 'Headless browsers in CI', 'Screenshots and traces as artifacts'],
          quiz: [
            ['Why run only a smoke suite right after deployment?', 'It quickly confirms the deploy is healthy without waiting for the full regression run.'],
            ['Which report format do most CI servers read for test results?', 'JUnit XML.'],
          ],
          prereqs: ['The test pyramid and test strategy'],
        },
        {
          title: 'Test-driven development',
          description: 'Write a failing test, write the minimum code to pass it, then refactor with the tests as a safety net; the red-green-refactor loop drives small, testable interfaces, and interviewers often ask you to TDD a kata such as a string calculator.',
          concepts: ['Red, green, refactor', 'Triangulation with examples', 'Inside-out versus outside-in TDD', 'When TDD is a poor fit'],
          quiz: [
            ['What are the three steps of TDD?', 'Red (write a failing test), green (make it pass simply), refactor (clean up while tests stay green).'],
            ['Why write the test before the code?', 'It defines the behaviour first, proves the test can fail, and pushes the design towards testability.'],
          ],
          prereqs: ['Anatomy of a good unit test'],
        },
        {
          title: 'BDD with Gherkin and Cucumber',
          description: 'Behaviour-driven development starts from examples agreed by business, dev and QA (the three amigos), written in Gherkin: Feature, Scenario, Given-When-Then, Background, Scenario Outline with Examples, and tags, bound to code by Cucumber step definitions.',
          concepts: ['Three amigos conversations', 'Given, When, Then steps', 'Scenario Outline and Examples', 'Step definitions and Cucumber Expressions', 'Declarative versus imperative scenarios'],
          quiz: [
            ['What does a Scenario Outline do?', 'Runs the same scenario once for each row of its Examples table.'],
            ['What does {int} in a Cucumber Expression do?', 'Matches an integer in the step text and passes it to the step definition as a parameter.'],
            ['Why avoid click-level detail in Gherkin steps?', 'Steps tied to UI clicks break with UI changes and stop being readable by the business.'],
          ],
          prereqs: ['Test-driven development'],
        },
        {
          title: 'Shift-left and shift-right testing',
          description: 'Shift left moves testing earlier: requirement reviews, static analysis, unit and contract tests on pull requests. Shift right tests safely in production: canary releases, feature flags, synthetic checks and real-user monitoring that catch what pre-release testing missed.',
          concepts: ['Static analysis and early reviews', 'Quality gates on pull requests', 'Testing in production safely', 'Synthetic and real-user monitoring'],
          quiz: [
            ['Give two shift-left practices.', 'Reviewing requirements for testability, and running unit tests and static analysis on every pull request.'],
            ['What is synthetic monitoring?', 'Scripted checks that run key user journeys against production on a schedule.'],
          ],
          prereqs: ['Running tests in CI pipelines'],
        },
      ],
    },
    {
      title: 'Projects',
      description: 'Portfolio projects that show an interviewer you can build and run a real test suite.',
      style: 'project',
      topics: [
        {
          title: 'Project: REST Assured API test suite',
          description: 'Build a Maven project that tests a public practice API such as Restful-Booker: token setup, create-read-update-delete flows, negative cases, JSON Schema checks, per-environment config, and an Allure report produced by a GitHub Actions run on every push.',
          concepts: ['Set up Maven, JUnit and REST Assured', 'Write CRUD and negative tests', 'Add schema validation', 'Run in CI and publish reports'],
          quiz: [
            ['How will the suite get a fresh token?', 'A setup method calls the auth endpoint and stores the token in a shared request specification.'],
            ['Why keep base URLs in configuration rather than code?', 'So the same suite runs unchanged against different environments.'],
          ],
        },
        {
          title: 'Project: Playwright end-to-end suite with page objects',
          description: 'Automate a demo shop such as saucedemo.com with Playwright and TypeScript: page objects, login reused through storageState, data-driven checkout tests, runs on three browser engines, traces on failure, and sharded runs in CI.',
          concepts: ['Model pages as classes', 'Reuse authenticated state', 'Data-driven checkout tests', 'Cross-browser CI with traces'],
          quiz: [
            ['How does the suite avoid logging in through the UI for every test?', 'A setup project logs in once and saves storageState for the other tests.'],
            ['What do you inspect first when a CI run fails?', 'The trace and screenshot captured for the failed test.'],
          ],
        },
        {
          title: 'Project: Selenium and TestNG hybrid framework',
          description: 'Build a Java framework from scratch: a ThreadLocal driver factory, page objects, test data from JSON or Excel through a DataProvider, environment config, screenshots on failure via listeners, parallel runs from testng.xml, and an HTML report.',
          concepts: ['Driver factory with ThreadLocal', 'Data-driven tests from files', 'Listeners for failure screenshots', 'Parallel suite configuration'],
          quiz: [
            ['Which TestNG feature captures a screenshot when a test fails?', 'A listener implementing ITestListener.onTestFailure.'],
            ['How do you run test classes in parallel in TestNG?', 'Set parallel="classes" and a thread-count in testng.xml.'],
          ],
        },
        {
          title: 'Project: k6 load test with CI thresholds',
          description: 'Write a k6 script for a sample API covering login, search and checkout with a realistic traffic mix, ramping and constant-arrival-rate scenarios, thresholds on p95 latency and error rate, and a pipeline job that fails when a threshold is breached.',
          concepts: ['Model journeys and traffic mix', 'Configure scenarios and stages', 'Set latency and error thresholds', 'Gate the pipeline on results'],
          quiz: [
            ['Which threshold fails the run if more than 1% of requests fail?', 'http_req_failed: ["rate<0.01"].'],
            ['Why not load test a shared staging environment during working hours?', 'It disrupts other teams, and their activity skews your results.'],
          ],
        },
      ],
    },
    {
      title: 'SDET Interview Preparation',
      description: 'The questions QA and SDET candidates face at service and product companies.',
      style: 'reading',
      topics: [
        {
          title: 'Manual testing interview questions',
          description: 'The questions every QA fresher faces: STLC versus SDLC, severity versus priority, smoke versus sanity, writing test cases for a login page or a lift on the spot, verification versus validation, and how you would test with no written requirements.',
          concepts: ['Definition questions with examples', 'Writing test cases on the spot', 'Testing without written requirements', 'Explaining your defect workflow'],
          quiz: [
            ['How would you test with no written requirements?', 'Explore the product, talk to developers and users, compare similar products, and write down assumptions to confirm.'],
            ['Name test areas for a login page.', 'Valid and invalid credentials, empty fields, lockout, password masking, session timeout, injection attempts and keyboard and screen-reader use.'],
          ],
          prereqs: ['Bug life cycle and severity versus priority'],
        },
        {
          title: 'Automation framework interview questions',
          description: 'Explaining your framework layer by layer, choosing locators, handling waits and dynamic elements, parallel runs, Selenium versus Playwright trade-offs, a flaky test you fixed, and how your suite runs in CI and reports results.',
          concepts: ['Explaining your framework clearly', 'Selenium versus Playwright trade-offs', 'Dynamic element questions', 'Stories about fixing flakiness'],
          quiz: [
            ['findElement versus findElements when nothing matches?', 'findElement throws NoSuchElementException; findElements returns an empty list.'],
            ['What causes StaleElementReferenceException?', 'The element was removed or re-rendered in the DOM after you located it.'],
          ],
          prereqs: ['Automation framework design'],
        },
        {
          title: 'API and performance testing interview questions',
          description: 'PUT versus PATCH, status code families, how you would test an endpoint end to end, chaining requests, contract tests versus API tests, load versus stress, percentiles, and reading a JMeter or k6 result to locate a bottleneck.',
          concepts: ['HTTP method and status questions', 'Designing API test coverage', 'Load test design questions', 'Interpreting load test results'],
          quiz: [
            ['PUT versus PATCH?', 'PUT replaces the whole resource and is idempotent; PATCH applies a partial update.'],
            ['Latency rises sharply under load while CPU stays low. Where do you look?', 'At waits: connection and thread pools, locks, the database and slow downstream calls.'],
          ],
          prereqs: ['Load scripting with k6'],
        },
        {
          title: 'SDET coding round preparation',
          description: 'SDET coding rounds favour strings, arrays, hash maps and Java collections: reverse words, find duplicates, count characters, validate brackets; then write unit tests for your own solution and spot the bug in a short test someone else wrote.',
          concepts: ['String and array problems', 'Java collections in practice', 'Testing your own solution', 'Reviewing test code for bugs'],
          quiz: [
            ['Which Java collection finds duplicates in one pass?', 'A HashSet: add() returns false when the element is already present.'],
            ['Which data structure validates balanced brackets?', 'A stack.'],
          ],
          prereqs: ['Anatomy of a good unit test'],
        },
      ],
    },
  ],
})
