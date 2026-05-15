import type { QuestionPool } from "./types";

export const questions: QuestionPool = {
  // Poland — Unit testing frameworks
  "616": [
    {
      q: "Which is true about xUnit.net test isolation?",
      a: [
        "All tests in a class share a single instance reused across the entire suite",
        "Static state is automatically reset between methods by the framework's runner",
        "Tests share the same fixture by default unless [Collection] is applied explicitly",
        "A new test class instance is created per test method, isolating instance state",
      ],
      correct: 3,
    },
    {
      q: "In Jest, beforeAll runs:",
      a: [
        "Once before all tests in its scope, sharing setup across the contained tests",
        "Before each test inside the surrounding describe block, like beforeEach does",
        "After all tests, behaving as a teardown rather than a setup phase by default",
        "Only on the first failure, used to capture diagnostic state for the failed test",
      ],
      correct: 0,
    },
    {
      q: "What does the NUnit [TestCase] attribute primarily enable?",
      a: [
        "Skipping individual tests dynamically based on environment-specific conditions",
        "Snapshot output capture comparing this run's output against a previous baseline",
        "Asynchronous setup that runs before the test method and awaits before assertions",
        "Parameterized tests with inline data rows declared directly on the test method",
      ],
      correct: 3,
    },
    {
      q: "A unit test that depends on the system clock should:",
      a: [
        "Freeze the OS time using a library like libfaketime so every call into the OS reports the fixed value",
        "Set a single fixed time in a beforeAll hook and rely on it across every test in the file's scope",
        "Inject a clock abstraction into the system under test and control time deterministically per test",
        "Use a virtual scheduler that fast-forwards timers but reads the real system time for date arithmetic",
      ],
      correct: 2,
    },
    {
      q: "Which is NOT a typical xUnit lifecycle replacement for NUnit's SetUp/TearDown?",
      a: [
        "Constructor for setup — runs per test method because xUnit creates a fresh instance",
        "IDisposable.Dispose for teardown — runs after each test on the disposable instance",
        "IClassFixture<T> for shared context — runs setup once across the whole test class",
        "[BeforeAll] attribute — does not exist; xUnit uses class fixtures or constructors",
      ],
      correct: 3,
    },
    {
      q: "Mocha differs from Jest primarily in that Mocha:",
      a: [
        "Delegates assertion and mocking libraries to the user's choice (e.g., Chai, Sinon)",
        "Includes assertion, mocking, and snapshot tooling by default in the core package",
        "Cannot run TypeScript code, requiring a separate compilation step before any run",
        "Forbids async tests, demanding that every test return synchronously to the runner",
      ],
      correct: 0,
    },
    {
      q: "Theory vs. Fact in xUnit:",
      a: [
        "Fact is asynchronous by default; Theory must be marked sync explicitly per case",
        "Fact runs once with no parameters; Theory runs with multiple inlined data rows",
        "Fact uses BDD-style describe blocks; Theory uses TDD-style classic assertions",
        "Theory is only for integration tests; Fact is reserved for pure unit-level tests",
      ],
      correct: 1,
    },
    {
      q: "Test discovery typically depends on:",
      a: [
        "TLS version negotiated between the runner and the test host during process startup",
        "The order of git commits, with the most recent commit's tests discovered first",
        "Operating system locale, with English-locale machines discovering more test cases",
        "Filenames or attributes/annotations defined by the framework's discovery rules",
      ],
      correct: 3,
    },
    {
      q: "Parallel test execution in Jest by default:",
      a: [
        "Runs all files in one worker process, sharing memory and state across every file",
        "Runs every individual test in a separate OS process for maximum isolation always",
        "Spawns worker processes per file, but tests within a single file run serially",
        "Disables parallelism entirely by default, requiring an explicit flag to enable it",
      ],
      correct: 2,
    },
    {
      q: "Which is a sign that a unit test has become an integration test?",
      a: [
        "It uses the Arrange-Act-Assert pattern, which is standard for both kinds of tests",
        "It uses a fake clock, which is a common technique within pure unit-level tests",
        "It hits the real database or a real HTTP endpoint rather than a test double",
        "It runs in under one millisecond, which is the speed expected of unit tests usually",
      ],
      correct: 2,
    },
  ],

  // Portugal — Integration testing strategies and environment setup
  "620": [
    {
      q: "Testcontainers provides:",
      a: [
        "An in-memory clone of every supported database with full dialect compatibility",
        "A mock framework for stubbing out HTTP calls during integration test execution",
        "A hosted SaaS test environment that the tests connect to from the CI runner pool",
        "Disposable real services in containers managed directly by the test code itself",
      ],
      correct: 3,
    },
    {
      q: "Which is the strongest argument for using a real database in integration tests?",
      a: [
        "Speed — real databases are typically faster than in-memory alternatives in CI",
        "Avoids the need for any mocks elsewhere in the test suite of the project at all",
        "Catches dialect-specific behavior, migrations, and constraint violations early",
        "Removes the need for unit tests because integration tests cover all behaviour fully",
      ],
      correct: 2,
    },
    {
      q: "Sharing one database across parallel tests is risky because:",
      a: [
        "Database schemas are encrypted by default and tests cannot read them in parallel",
        "Connection pools are hard-limited to one, so parallel tests block each other always",
        "Test data interference causes flaky failures unless tests strictly isolate state",
        "Migrations run too quickly during startup and leave the schema in a partial state",
      ],
      correct: 2,
    },
    {
      q: "An effective state reset strategy between integration tests is:",
      a: [
        "Drop and recreate the entire database between every test method run by the suite",
        "Wrap each test in a transaction rolled back at teardown, where the framework allows it",
        "Manually delete rows by primary key in test code at the end of every individual test",
        "Stop and start the container per test, ensuring a perfectly clean state every time",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical integration test concern?",
      a: [
        "Configuration wiring — ensuring DI registrations and config keys produce a working app",
        "Migrations — verifying that schema changes apply cleanly and are backwards compatible",
        "Cross-service contracts — verifying that service A and service B agree on request shapes",
        "Render performance of UI components under load and across different viewport sizes",
      ],
      correct: 3,
    },
    {
      q: "WireMock is commonly used to:",
      a: [
        "Replace TLS certificates with self-signed ones during test execution in CI runners",
        "Generate database fixtures from a YAML description of the desired initial state",
        "Mock HTTP services with stubbed responses for use in integration test scenarios",
        "Profile CPU usage of the application under test during integration-level runs",
      ],
      correct: 2,
    },
    {
      q: "Why are 'integration tests on the deployed staging environment' fragile?",
      a: [
        "They require admin rights on staging, which not every engineer is granted in policy",
        "Shared environment state, concurrent traffic, and slow rollouts make them flaky",
        "Staging environments cannot run HTTPS, breaking any test that asserts secure endpoints",
        "Logs are unavailable on staging, so test failures cannot be diagnosed after the fact",
      ],
      correct: 1,
    },
    {
      q: "Seeding test data via API vs. direct DB insertion trades:",
      a: [
        "Memory for CPU — API seeding uses more memory while DB inserts use more CPU cycles",
        "Speed for cost — API calls are cheaper per row when run against a managed database",
        "Accuracy for speed — API is realistic but slower than inserting rows into tables directly",
        "Trace IDs for logs — API seeding produces trace IDs while direct DB inserts only logs",
      ],
      correct: 2,
    },
    {
      q: "An integration test that fails only in CI is most likely:",
      a: [
        "Caused by a difference in the operating system kernel version between dev and CI",
        "Hitting a memory leak that is unique to the CI runner's specific operating system",
        "Suffering from environment differences (timing, parallelism, env vars, file system)",
        "Caused only by the time zone setting on the CI machine (rarely the actual root cause)",
      ],
      correct: 2,
    },
    {
      q: "What does the 'test pyramid' suggest for integration tests?",
      a: [
        "Have many integration tests and very few unit tests at the base of the pyramid shape",
        "Have a moderate number compared to many unit tests and few end-to-end tests above",
        "Have no integration tests at all and rely on contract tests between every service",
        "Have only integration tests, replacing unit and end-to-end tiers with one middle tier",
      ],
      correct: 1,
    },
  ],

  // Romania — End-to-end testing with Cypress or Playwright
  "642": [
    {
      q: "Which is a key architectural difference between Cypress and Playwright?",
      a: [
        "Playwright runs inside the browser process; Cypress drives the browser from outside the page",
        "Cypress runs in the browser process; Playwright drives browsers out-of-process via DevTools",
        "Both run only in headless Chromium, with no support for other browser engines at all",
        "Cypress supports only Firefox; Playwright supports only Chromium-based browsers in CI",
      ],
      correct: 1,
    },
    {
      q: "A flaky E2E test that depends on element visibility timing is best fixed by:",
      a: [
        "Adding an explicit wait with a configured maximum (e.g., wait up to 10s for the element) before assertions",
        "Using auto-waiting locators tied to a stable assertion about the element's visible state in the DOM",
        "Configuring the runner to retry the failed test up to three times so transient timing issues are absorbed",
        "Polling a custom isVisible helper in a tight loop with a small sleep between checks until the element appears",
      ],
      correct: 1,
    },
    {
      q: "Playwright traces are most useful for:",
      a: [
        "Post-mortem debugging of failed runs with DOM snapshots, network logs, and console output",
        "Live profiling of production traffic in real time to identify expensive client-side actions",
        "Stress testing the application by replaying recorded traces at higher concurrency than normal",
        "Mutation testing of the front-end source by varying the recorded interactions over each run",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a typical reason to mock the network in E2E tests?",
      a: [
        "Isolating UI behavior from third-party flakiness that the team cannot control directly",
        "Counting mocked-network E2E runs toward the unit-test coverage target reported in CI",
        "Speeding up tests by avoiding slow real network calls during local and CI runs alike",
        "Forcing specific error responses that are difficult to reproduce against real backends",
      ],
      correct: 1,
    },
    {
      q: "The Page Object pattern in E2E helps by:",
      a: [
        "Caching DOM nodes globally so that subsequent test steps run faster on every machine",
        "Encapsulating selectors and actions in one place for stability and reuse across tests",
        "Disabling assertions in shared steps so multiple tests can reuse the same page method",
        "Replacing fixtures with page objects that contain both data setup and UI interactions",
      ],
      correct: 1,
    },
    {
      q: "Cypress historically struggled with which scenario?",
      a: [
        "Using JSON-based fixtures loaded via the standard cy.fixture command in any test scenario",
        "Capturing screenshots of failed assertions during a test run on a continuous integration host",
        "Running inside CI environments that lack a display server, even with headless mode enabled",
        "Visiting two different origins within the same test (limited cross-origin support pre-v12)",
      ],
      correct: 3,
    },
    {
      q: "Parallelizing E2E tests across machines requires:",
      a: [
        "Test isolation, balanced shards, and orchestration of unique data per worker process",
        "A single shared browser instance per run, reused across every test file in the suite",
        "Sequential execution within each file, since parallelism on E2E is inherently unsafe",
        "Disabling video recording so that each runner has enough CPU to handle the test load",
      ],
      correct: 0,
    },
    {
      q: "Authentication setup in E2E is best handled by:",
      a: [
        "Logging in via the actual login UI before every single test in the entire suite to be realistic",
        "Reusing pre-saved storage state or cookies seeded programmatically before each test starts",
        "Skipping authentication entirely by mocking the auth layer at the network level in every test",
        "Sharing one logged-in session across all tests with no isolation between concurrent workers",
      ],
      correct: 1,
    },
    {
      q: "Which selector is most resilient to UI refactors?",
      a: [
        "Role-based locator or an explicit data-testid attribute set by the component the test exercises",
        "A CSS path like 'body > div:nth-child(3) > span' generated from the browser devtools inspector",
        "Auto-generated class names emitted by CSS modules and hashed at each build of the application",
        "Inline style attribute selectors targeting the colors set by the active design-system theme",
      ],
      correct: 0,
    },
    {
      q: "Visual regression testing complements E2E by:",
      a: [
        "Asserting pixel-level differences against approved baseline screenshots for each scenario",
        "Mocking the network layer to ensure deterministic responses across test runs in CI environments",
        "Replacing accessibility checks by visually inspecting whether the rendered page looks correct",
        "Increasing log volume so that engineers have more information when triaging test failures",
      ],
      correct: 0,
    },
  ],

  // Serbia — Contract testing with Pact
  "688": [
    {
      q: "Pact is primarily a tool for:",
      a: [
        "Provider-driven schema validation where the provider publishes contracts for consumers to fetch",
        "Mutation testing where the test runner mutates code and checks whether tests catch the changes",
        "Consumer-driven contract testing where the consumer defines expectations the provider must meet",
        "Performance testing where the contract describes throughput and latency targets for endpoints",
      ],
      correct: 2,
    },
    {
      q: "The Pact broker's role is to:",
      a: [
        "Share pacts, track verification results, and gate deploys via the can-i-deploy query interface",
        "Run end-to-end browser tests against a deployed staging environment on a defined schedule",
        "Generate Software Bills of Materials (SBOMs) for each microservice that depends on the broker",
        "Mock real services in production traffic so consumers can be released ahead of their providers",
      ],
      correct: 0,
    },
    {
      q: "What is the most common misuse of Pact?",
      a: [
        "Testing internal microservice APIs between known consumers and providers in one organization",
        "Treating it as full functional or schema testing for unrelated or external untrusted consumers",
        "Storing generated pacts in a broker so multiple teams can collaborate on verification workflows",
        "Running provider verification builds that consume pacts published by every active consumer",
      ],
      correct: 1,
    },
    {
      q: "Why are pacts NOT a substitute for end-to-end tests?",
      a: [
        "They are too slow to run as part of a normal CI build for any non-trivial set of consumers",
        "They only verify contract-level expectations between two services, not full user-facing flows",
        "They run only in production environments, making them unsafe for pre-release verification",
        "They require browser drivers that are difficult to install on the average CI runner image",
      ],
      correct: 1,
    },
    {
      q: "Provider states in Pact let the provider:",
      a: [
        "Generate consumer code automatically from the pact file at the time of provider verification",
        "Set up the necessary data so a defined interaction in the pact can be verified successfully",
        "Change the published contract automatically when the provider's API surface evolves over time",
        "Skip verification of certain interactions when the provider believes they are no longer relevant",
      ],
      correct: 1,
    },
    {
      q: "Bidirectional contracts (e.g., Pactflow) differ in that:",
      a: [
        "Pacts are not used at all; consumers and providers interact only via direct schema negotiation",
        "Only the provider publishes its OpenAPI specification, while the consumer publishes nothing at all",
        "Verification runs entirely inside the consumer's CI pipeline rather than the provider's pipeline",
        "Both consumer and provider publish artifacts compared by the broker without runtime verification",
      ],
      correct: 3,
    },
    {
      q: "Pact matching rules help by:",
      a: [
        "Encrypting pact payloads so that competitors cannot read internal contract definitions on disk",
        "Replacing the broker entirely with a peer-to-peer pact-sharing protocol between teams over git",
        "Allowing flexible matching on values (types, regex, equality) instead of exact byte-level data",
        "Generating reference documentation automatically from contracts for external developer portals",
      ],
      correct: 2,
    },
    {
      q: "Which is NOT a typical Pact workflow step?",
      a: [
        "Database schema migration is performed by the broker as part of every pact publication event",
        "Pact file is published to the broker so the provider's pipeline can later consume it for verification",
        "Provider verifies that the pact's interactions match its real behavior in a verification test run",
        "Consumer writes a pact during its own tests, capturing the interactions it expects from a provider",
      ],
      correct: 0,
    },
    {
      q: "Why include consumer version tags when publishing pacts?",
      a: [
        "To compress the pact payload on disk so the broker stores fewer bytes for the same number of pacts",
        "To track which consumer versions a provider must support and to enable can-i-deploy queries",
        "To rotate authentication tokens used by the broker against the consumer's source control hosting",
        "To replace end-to-end tests entirely, since version tags carry enough information about behavior",
      ],
      correct: 1,
    },
    {
      q: "If a provider changes a response field that no consumer uses, contract tests should:",
      a: [
        "Pass, because consumer-driven contracts only assert observed expectations from each consumer",
        "Always fail, since any change to the provider's response is a breaking change by definition",
        "Pass only when end-to-end tests against the deployed staging environment are also green at the time",
        "Pass only on Mondays during a defined release window declared in the team's deployment policy",
      ],
      correct: 0,
    },
  ],

  // Slovakia — Mocking, stubbing, and test doubles
  "703": [
    {
      q: "A stub provides:",
      a: [
        "A simplified working implementation suitable for tests but not for production deployment",
        "Verification that calls were made in a specific order during the test under examination",
        "Canned answers to calls made during the test, with no built-in interaction verification",
        "A randomized value drawn from a configured generator at the moment the test method runs",
      ],
      correct: 2,
    },
    {
      q: "Which test double primarily VERIFIES interactions made against it?",
      a: [
        "Mock — sets expectations about which calls should occur and verifies them at the end of the test",
        "Stub — supplies canned answers to calls without verifying that the calls were made in any order",
        "Dummy — a placeholder passed where an argument is required but never actually used at all",
        "Fake — a simplified working implementation that behaves close enough to the real dependency",
      ],
      correct: 0,
    },
    {
      q: "A fake is best described as:",
      a: [
        "An object that records calls only, exposing them via getters for the test to assert against later",
        "A simplified working implementation (e.g., in-memory repository) unsuitable for production use",
        "A placeholder passed where an argument is required but never actually called during the test",
        "A wrapper that delays calls to a real dependency to simulate latency in the system under test",
      ],
      correct: 1,
    },
    {
      q: "Over-mocking commonly leads to:",
      a: [
        "Tests that pass even when behavior changes incorrectly because mocks aren't updated to match real APIs",
        "Faster tests with no downsides whatsoever, since mocks are always cheaper than real dependencies",
        "Better integration coverage because every dependency is exercised via its mocked interface in tests",
        "Removal of test flakiness entirely because mocks eliminate any unpredictable real-world behavior",
      ],
      correct: 0,
    },
    {
      q: "Spies typically:",
      a: [
        "Replace the original function entirely, returning a default value for every call regardless of input",
        "Mutate the state of the system under test randomly to provoke edge cases during the assertion phase",
        "Generate code at test-time that wraps the original implementation in a class-based decorator pattern",
        "Record information about calls (arguments, count) while still calling through (or replacing)",
      ],
      correct: 3,
    },
    {
      q: "Which is a strong reason to prefer a fake over a mock?",
      a: [
        "Fakes encode realistic behavior, making tests less coupled to implementation details of collaborators",
        "Fakes are uniformly faster than mocks across every mocking framework and test runner combination",
        "Fakes never require any setup, while mocks always require call-by-call configuration in each test",
        "Fakes are framework-free, while mocks always pull in a specific test-double library by definition",
      ],
      correct: 0,
    },
    {
      q: "Mocking a static method or sealed class typically requires:",
      a: [
        "Built-in language features only — no extra tooling is required for the common .NET or Java case",
        "Reflection alone — every mocking framework can intercept static methods via standard reflection",
        "Disabling the JIT compiler during test execution to allow the mock to intercept the static call",
        "A library that uses runtime weaving or special abstractions (e.g., Microsoft.Fakes, PowerMock)",
      ],
      correct: 3,
    },
    {
      q: "Which is NOT a smell of test doubles?",
      a: [
        "Mocking an interface defined in your own codebase at a clear boundary between collaborators",
        "Mocking value objects (numbers, strings, dates) instead of using real instances of those types",
        "Asserting that a method was called exactly N times across many tests, locking implementation choice",
        "Mocks set up with long chains of returnsThis-style calls that obscure the test's actual intent",
      ],
      correct: 0,
    },
    {
      q: "Strict vs. loose mocks differ in that strict mocks:",
      a: [
        "Throw on any unexpected call, forcing the test to enumerate every interaction with the dependency",
        "Accept any call and return defaults, behaving like a stub if no expectation has been configured",
        "Run only asynchronously and require the test to await every interaction with the mocked object",
        "Are deprecated everywhere in modern mocking libraries because they cause excessive test brittleness",
      ],
      correct: 0,
    },
    {
      q: "London-school TDD emphasizes mocks because:",
      a: [
        "It uses property-based testing rather than example-based testing, which mocks support natively",
        "It avoids any external dependencies, including any test doubles at all, focusing on pure functions",
        "It tests interactions and collaboration between objects, exercising message-passing as the unit",
        "It bans stubs entirely, allowing only mocks that verify call patterns rather than returned values",
      ],
      correct: 2,
    },
  ],

  // Slovenia — Code coverage metrics and enforcement
  "705": [
    {
      q: "Branch coverage is stronger than line coverage because:",
      a: [
        "It requires each branch (e.g., both true and false sides of an if) to be executed at least once",
        "It counts the number of source files exercised rather than the number of lines executed",
        "It checks only the exception paths of the code, ignoring the happy paths during test runs",
        "It includes runtime profiling data captured at execution time, which line coverage does not",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about 100% line coverage?",
      a: [
        "It can be reached with no meaningful assertions, simply by executing every line at least once",
        "It guarantees all bugs are caught by the test suite, regardless of assertion strength used",
        "It does not imply that branch coverage is also 100%, since one line can contain many branches",
        "It is rarely cost-effective everywhere, especially for trivial getters or generated code paths",
      ],
      correct: 1,
    },
    {
      q: "MC/DC coverage is required in:",
      a: [
        "Web frontend applications, where the FAA mandates this coverage level for every release deployed",
        "ETL pipelines, where data-flow correctness is critical and the MC/DC standard applies by default",
        "Mobile games, since their reliability requirements exceed those of mainstream consumer software",
        "Safety-critical software such as avionics (DO-178C Level A) and other high-assurance systems",
      ],
      correct: 3,
    },
    {
      q: "Enforcing a coverage threshold in CI is most useful when:",
      a: [
        "Used as the sole signal of test quality, since coverage numbers capture all relevant aspects",
        "Set to 100% always so that no code is ever merged without complete coverage of every line",
        "Combined with code review and mutation testing for assertion quality across the changed code",
        "Disabled in production branches so that release pipelines are never blocked by coverage drops",
      ],
      correct: 2,
    },
    {
      q: "Coverage is misleading on:",
      a: [
        "Generated code, getters/setters, and auto-mapped DTOs that execute trivially without logic to break",
        "Algorithms with branches, where exercising each path is exactly what coverage is designed to detect",
        "Business logic, where high coverage strongly correlates with adequate testing of the logic itself",
        "Unit-tested utilities, where coverage is generally a good proxy for how thoroughly they are tested",
      ],
      correct: 0,
    },
    {
      q: "Which tool maps to which ecosystem?",
      a: [
        "Istanbul targets .NET via the dotnet-istanbul tool; Coverlet targets JavaScript projects via npm",
        "Coverlet targets .NET via the dotnet test integration; Istanbul targets JavaScript via nyc and Jest",
        "Coverlet targets Python via the pytest-coverlet plugin; Istanbul targets Java via the Maven runner",
        "Istanbul targets JavaScript via nyc; Coverlet targets Ruby via the bundler-coverlet adapter",
      ],
      correct: 1,
    },
    {
      q: "Function coverage indicates:",
      a: [
        "How many lines were executed inside each function during the run, normalized per function",
        "How many functions were invoked at least once during the run, regardless of internal coverage",
        "How many branches were taken in each function during the run, summed across the codebase",
        "Whether each return value was checked by the calling test code via an assertion afterward",
      ],
      correct: 1,
    },
    {
      q: "Coverage gates that decrease over time often indicate:",
      a: [
        "New code added without commensurate tests, gradually diluting the overall coverage ratio",
        "Healthy test removal, since redundant tests are being cleaned up as the codebase matures",
        "Compiler upgrades that affect how the coverage tool instruments the code at build time",
        "Operating system updates that change how the coverage tool reports per-file metric data",
      ],
      correct: 0,
    },
    {
      q: "When is excluding code from coverage appropriate?",
      a: [
        "For legacy modules with strong production telemetry, where coverage gates would only block new work",
        "For thin wrappers around third-party SDKs, where coverage targets duplicate vendor-side test suites",
        "For complex branching code paths whose tests would be expensive relative to their failure cost",
        "For generated code and trivial pass-throughs explicitly annotated and reviewed during code review",
      ],
      correct: 3,
    },
    {
      q: "Which complements coverage best to assess test quality?",
      a: [
        "Property-based testing — exercises the system under randomized inputs constrained by stated invariants",
        "Contract testing — verifies that consumer and provider agree on the shape of cross-service interactions",
        "Mutation testing — applies small semantic edits and reports which mutants the existing tests catch",
        "Fuzz testing — feeds malformed and structured inputs to surface crashes and undefined edge cases",
      ],
      correct: 2,
    },
  ],

  // Spain — Mutation testing fundamentals
  "724": [
    {
      q: "A 'surviving mutant' indicates:",
      a: [
        "A passing build with no other meaning attached to the term in the testing literature commonly",
        "A failing CI run caused by a flaky test that needs investigation before merging the change set",
        "A code change that no test in the suite could detect, signaling a possible gap in assertions",
        "A coverage drop caused by refactoring that removed lines without removing corresponding tests",
      ],
      correct: 2,
    },
    {
      q: "Stryker and PIT are mutation testing tools for which ecosystems respectively?",
      a: [
        "Stryker for JavaScript and .NET via sibling projects; PIT for the JVM via the pitest plugin",
        "Stryker for Python via the pytest-stryker package; PIT for Ruby via the rspec-pit gem",
        "Stryker for Go via go-stryker; PIT for Rust via the cargo-pit Cargo subcommand for mutation",
        "Stryker for the JVM via the Maven plugin; PIT for .NET via the dotnet-pit CLI extension",
      ],
      correct: 0,
    },
    {
      q: "Equivalent mutants are problematic because:",
      a: [
        "They behave the same as the original code, so no test can ever distinguish them from the original",
        "They crash the JVM during the mutation run, which prevents the rest of the suite from completing",
        "They double the reported coverage number for the file in question, distorting the metric badly",
        "They are detected automatically by all modern mutation tools, leaving no manual triage needed",
      ],
      correct: 0,
    },
    {
      q: "Mutation score is calculated as:",
      a: [
        "Total tests divided by Total mutants, expressing how many tests exist per generated mutant",
        "Branch coverage divided by line coverage, capturing the relative strength of the two metrics",
        "Survived mutants divided by Killed mutants, expressed as a ratio between the two categories",
        "Killed mutants divided by Total non-equivalent mutants, expressed as a percentage usually",
      ],
      correct: 3,
    },
    {
      q: "Mutation testing is slow because:",
      a: [
        "Tests are rerun against many mutated versions of the code, multiplying the test-suite runtime",
        "It requires GPU acceleration for the AST-level rewriting and analysis of the source code",
        "It needs an LLM to generate meaningful mutations from the source code's semantic structure",
        "It compiles to WebAssembly under the hood, which adds significant startup overhead per run",
      ],
      correct: 0,
    },
    {
      q: "Which optimization speeds up mutation runs?",
      a: [
        "Running every test against every mutant to ensure complete coverage of the mutation matrix",
        "Targeting only the tests that cover the mutated line, using coverage data captured up front",
        "Removing all assertions from the test suite so each test runs to completion much faster",
        "Increasing log verbosity during mutation runs so problems are surfaced earlier in the build",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical mutation operator?",
      a: [
        "Replace + with - in arithmetic expressions to test whether assertions detect the sign change",
        "Replace > with >= in comparisons to test whether boundary-condition assertions detect off-by-one",
        "Remove a return statement to test whether tests detect the missing value at the call site",
        "Re-order import statements at the top of a file, which never changes any runtime behavior at all",
      ],
      correct: 3,
    },
    {
      q: "Why does mutation testing reveal weak tests that high coverage hides?",
      a: [
        "It measures branch entropy, a statistical property of the source that coverage does not capture",
        "It executes code under modified semantics, so weak assertions that still pass under bad logic surface",
        "It uses fuzzing internally to generate random inputs that line coverage does not stress at all",
        "It rewrites tests automatically to make them stricter, surfacing weak assertions during the rewrite",
      ],
      correct: 1,
    },
    {
      q: "A reasonable rollout plan for mutation testing is:",
      a: [
        "Never run it because mutation testing is purely academic and does not surface real test issues",
        "Run on every commit against the full suite, blocking merges whenever the mutation score drops",
        "Run on the full codebase nightly initially, then scope per-PR runs to only the changed files",
        "Run only on the main branch at the moment of each release tag being created during deploy",
      ],
      correct: 2,
    },
    {
      q: "Mutation testing complements coverage by:",
      a: [
        "Measuring assertion strength rather than mere execution, which is what coverage measures alone",
        "Replacing it entirely, since mutation testing already implies that coverage has been measured",
        "Generating fixtures automatically that the team can adopt to fill gaps the mutations exposed",
        "Auto-fixing bugs the mutation run uncovered, eliminating the need for engineers to act on them",
      ],
      correct: 0,
    },
  ],

  // Sweden — Performance testing with JMeter or k6
  "752": [
    {
      q: "k6 scripts are typically authored in:",
      a: [
        "Groovy, executed by the k6 runner via an embedded JVM scripting bridge built into the binary",
        "YAML scenario files that the k6 runner parses into HTTP requests and assertions at startup",
        "Lua, executed by an embedded interpreter that the k6 runner loads from the scripts directory",
        "JavaScript, executed by k6's embedded Go runtime that exposes a sandboxed Node-like API",
      ],
      correct: 3,
    },
    {
      q: "JMeter's thread group represents:",
      a: [
        "OS-level threads only, with a one-to-one mapping between JMeter threads and OS threads",
        "Load balancers placed in front of the system under test during the JMeter execution window",
        "Test fixtures shared across the test plan, similar to before-all blocks in unit test frameworks",
        "Virtual users executing the test plan, where each thread simulates one concurrent user",
      ],
      correct: 3,
    },
    {
      q: "Which metric is most useful for tail-latency SLOs?",
      a: [
        "p50 — the median latency, which describes typical experience but hides tail behavior badly",
        "Mean — the arithmetic average of latency samples, which is sensitive to outliers and skewed data",
        "p99 or p99.9 — describes the slowest few percent of requests, capturing tail latency directly",
        "RPS — requests per second, a throughput measure rather than a latency measure of user experience",
      ],
      correct: 2,
    },
    {
      q: "Why is open vs. closed workload modeling important?",
      a: [
        "Open workloads ignore latency entirely and focus exclusively on the throughput dimension only",
        "Open workloads use fewer CPU cores on the load generator than closed workloads typically do",
        "Closed workloads measure error rate better than open workloads, which only measure latency",
        "Closed (think-time plus fixed VUs) underestimates queueing; open (arrival rate) is more realistic",
      ],
      correct: 3,
    },
    {
      q: "Generating load from a single machine often:",
      a: [
        "Works fine at any scale, since modern hardware can generate arbitrary amounts of traffic easily",
        "Has no effect on results because the load generator is decoupled from the system under test",
        "Saturates the load generator before the system under test, distorting the measured results",
        "Is required for accurate results, since multi-machine generators introduce coordination noise",
      ],
      correct: 2,
    },
    {
      q: "Which is NOT a typical perf test smell?",
      a: [
        "Ignoring warm-up effects, allowing JIT and cache warm-up to skew the early portion of metrics",
        "Using realistic data shapes, sizes, and cardinality that reflect production traffic patterns truly",
        "Recording only the p99 latency and ignoring p50, mean, and throughput in the published report",
        "Including JIT and cache warm-up in steady-state metrics rather than discarding the warm-up window",
      ],
      correct: 1,
    },
    {
      q: "k6 'thresholds' allow you to:",
      a: [
        "Tune the garbage collector of the application under test by changing thresholds at runtime",
        "Auto-scale the system under test based on observed load during the running k6 test execution",
        "Fail the test based on metric criteria (e.g., p95 below 500 ms) defined at the script level",
        "Skip the warm-up phase of the test when thresholds are satisfied during the initial seconds",
      ],
      correct: 2,
    },
    {
      q: "Coordinated omission is the problem where:",
      a: [
        "Tests forget to start during the configured window, leaving the system under test unobserved",
        "Servers retry too aggressively, which inflates the recorded throughput beyond actual real values",
        "Load generators skip recording slow responses or pause requests, hiding tail latency systematically",
        "Log entries are lost during the test run, causing post-mortem analysis to miss key data points",
      ],
      correct: 2,
    },
    {
      q: "Why should perf tests run in CI?",
      a: [
        "Because perf tests are cheap to run in CI, with negligible cost compared to standard test suites",
        "To replace unit tests, since perf tests cover correctness as well as performance characteristics",
        "To catch performance regressions on a baseline workload before release, not after deployment",
        "Because perf tests do not need representative data and can run anywhere with minimal setup",
      ],
      correct: 2,
    },
    {
      q: "The latency vs. throughput trade-off typically appears as:",
      a: [
        "Throughput is independent of concurrency, depending only on the speed of individual requests",
        "They are completely unrelated — latency and throughput vary independently of each other always",
        "Latency always decreases as throughput increases because higher throughput implies better tuning",
        "Higher concurrency increases throughput up to a point but also increases queueing latency observed",
      ],
      correct: 3,
    },
  ],

  // Switzerland — Load and stress testing approaches
  "756": [
    {
      q: "Stress testing aims to:",
      a: [
        "Verify expected peak behavior under the designed capacity that the system was built to handle",
        "Test how the system behaves when no load is applied, isolating idle resource consumption baseline",
        "Measure deployment speed of the application from build to live across the release pipeline",
        "Find the breaking points of the system beyond its designed capacity, exploring failure modes",
      ],
      correct: 3,
    },
    {
      q: "Soak tests primarily detect:",
      a: [
        "CPU usage bursts of short duration that would not appear in a one-hour load test of similar mix",
        "TLS rekeying overhead between client and server, which only matters under sustained connections",
        "Memory leaks, resource exhaustion, and slow degradation that only show after prolonged load runs",
        "Cold-start latency from the first few requests after a deployment, before any caches have warmed",
      ],
      correct: 2,
    },
    {
      q: "A spike test verifies that:",
      a: [
        "Long sustained load is healthy across all subsystems for many hours without any degradation",
        "The system handles sudden bursts of load and recovers gracefully when the burst subsides again",
        "Average load across an entire day is acceptable for capacity planning over multiple quarters",
        "The network between the client and server is stable, with no packet loss or jitter observable",
      ],
      correct: 1,
    },
    {
      q: "Which is the appropriate next step if a load test shows queueing under target load?",
      a: [
        "Increase test duration to confirm whether the queueing persists or eventually drains down to zero",
        "Profile the bottlenecks (DB, locks, threads) and address them before scaling the system out further",
        "Lower the load applied by the test until the queueing disappears, then publish the lower number",
        "Disable monitoring during the test so the system runs without the overhead of metric collection",
      ],
      correct: 1,
    },
    {
      q: "Capacity planning best uses which test?",
      a: [
        "Load test at and below target with a realistic mix, plus stress tests to discover available headroom",
        "Stress test only, since headroom analysis depends entirely on finding the breaking point of the system",
        "Soak test only, since long-duration testing is the only way to discover the true production capacity",
        "Smoke test, since it verifies that the system runs at all before any further testing is performed on it",
      ],
      correct: 0,
    },
    {
      q: "Synthetic data in load tests is risky when:",
      a: [
        "It is anonymized to remove personally identifiable information, which never affects test fidelity",
        "It is generated lazily during the test rather than pre-generated before the test run begins",
        "Its distribution differs significantly from production (e.g., cardinality, payload sizes, fan-out)",
        "It is reused across multiple test runs, which usually improves repeatability of measured results",
      ],
      correct: 2,
    },
    {
      q: "Which combination is essential for trustworthy load tests?",
      a: [
        "Skipping observability instrumentation so that monitoring overhead does not distort the measurements",
        "Maximum CPU on the load generator only, with no concern for the system under test's configuration",
        "Removing rate limits during the test so that the generator can reach its theoretical maximum output",
        "Production-like topology, network conditions, data volume, and concurrency model used in production",
      ],
      correct: 3,
    },
    {
      q: "Saturation in the USE method refers to:",
      a: [
        "Queueing or backlog on a resource, indicating that demand exceeds the rate of service available",
        "Idle resources that the system has not yet allocated to handle the current incoming traffic load",
        "Test errors emitted during the load test run, which the USE method tracks under the errors signal",
        "Latency variance across the population of requests observed during the test's measurement window",
      ],
      correct: 0,
    },
    {
      q: "Recovery testing after stress checks:",
      a: [
        "Garbage collection has run to completion at least once during the recovery measurement window",
        "Application logs are erased automatically once the recovery procedure completes successfully",
        "The system returns to nominal state without manual intervention once the stressor is removed",
        "Database migrations have applied cleanly during recovery, leaving the schema in a working state",
      ],
      correct: 2,
    },
    {
      q: "Which is NOT a valid stop condition for a stress run?",
      a: [
        "Error rate exceeds a threshold defined ahead of time as the safety boundary for the experiment",
        "Latency p99 exceeds a threshold defined ahead of time as the user-experience boundary observed",
        "Resource saturation is reached on a critical component such as CPU, memory, or thread pool exhaustion",
        "All instances respond within target, since the stress run should continue past the target levels",
      ],
      correct: 3,
    },
  ],

  // Ukraine — Benchmarking .NET and JS code performance
  "804": [
    {
      q: "Why use BenchmarkDotNet instead of a hand-rolled Stopwatch loop?",
      a: [
        "It handles warm-up, JIT effects, GC isolation, and statistical analysis automatically for you",
        "It is uniformly faster than Stopwatch across every microbenchmark scenario commonly written",
        "It runs only in Release configuration, which is itself sufficient to produce reliable results",
        "It supports only older versions of .NET, which makes it easier to use on legacy applications",
      ],
      correct: 0,
    },
    {
      q: "A common JavaScript micro-benchmark pitfall is:",
      a: [
        "ECMAScript specification changes mid-run that alter the semantics of the code being benchmarked",
        "Lack of timer precision below one minute, which forces benchmarks to run for hours each time",
        "V8 inlining and dead-code elimination optimizing the benchmark body away when its result is unused",
        "TLS handshake overhead between the benchmark host and the JIT, which adds noise to each iteration",
      ],
      correct: 2,
    },
    {
      q: "BenchmarkDotNet's [MemoryDiagnoser] reports:",
      a: [
        "Disk I/O performed by the process during the benchmark, including any incidental file activity",
        "CPU branch prediction misses observed during the benchmark, broken down per branch in source",
        "Allocations and GC counts per benchmark method, useful for finding hidden allocation hot spots",
        "Network latency between the benchmark host and any remote dependency the benchmark touches",
      ],
      correct: 2,
    },
    {
      q: "Which is FALSE about micro-benchmarks?",
      a: [
        "They benefit from statistical rigor, with proper interval estimation rather than single-run timings",
        "They isolate small hotspots and let engineers compare alternatives at the level of single methods",
        "They are sensitive to JIT and inlining decisions, which is why warm-up and isolation matter so much",
        "They reflect real-world end-to-end performance, capturing both algorithmic and system-level effects",
      ],
      correct: 3,
    },
    {
      q: "To prevent dead-code elimination of the benchmark body, you should:",
      a: [
        "Set the thread priority of the benchmark process to high, which prevents the JIT from rewriting code",
        "Increase iteration count, since the JIT will eventually stop eliminating code on long-running paths",
        "Run the benchmark in Debug mode, which disables most optimizations including dead-code elimination",
        "Return or consume the result, e.g., assign it to a static field or use the framework's consumer API",
      ],
      correct: 3,
    },
    {
      q: "Tiered compilation can skew benchmarks because:",
      a: [
        "It runs only on Linux hosts, which makes Windows-based benchmark results impossible to compare",
        "It disables the garbage collector while the higher tier compiles, distorting allocation measurements",
        "It compresses the benchmark output stream, which can drop sample data during long benchmark runs",
        "Hot methods are re-JITted at higher optimization levels mid-run, changing measured throughput abruptly",
      ],
      correct: 3,
    },
    {
      q: "Running benchmarks under Debug configuration is wrong because:",
      a: [
        "Debug omits optimizations and inserts diagnostic checks, making results unrepresentative of real builds",
        "Debug runs faster than Release because it skips some compilation steps that Release performs each run",
        "Debug uses different memory addresses for compiled code, which biases CPU cache behavior consistently",
        "Debug disables threading entirely, which prevents the benchmark from exercising any concurrent paths",
      ],
      correct: 0,
    },
    {
      q: "Which is the best practice for comparing two implementations?",
      a: [
        "A one-off run on the developer's local machine, since that environment is the most familiar one",
        "Disable garbage collection entirely during the comparison so allocation behavior is identical between",
        "Use only the mean of a single run, since the mean is the most representative summary statistic",
        "Multiple runs on the same hardware with statistical comparison and tight environmental control",
      ],
      correct: 3,
    },
    {
      q: "node --prof helps by:",
      a: [
        "Generating a Software Bill of Materials (SBOM) for the dependencies the benchmark process loads",
        "Replacing the heap allocator with one optimized for benchmark workloads on the current process",
        "Disabling the JIT during the benchmark so that interpretation overhead can be measured directly",
        "Producing V8 CPU profiles that can be analyzed afterward using the node --prof-process subcommand",
      ],
      correct: 3,
    },
    {
      q: "Which environmental factor most distorts benchmark results across runs?",
      a: [
        "User locale settings on the host, which affect date formatting but not measured execution timings",
        "Background CPU activity and thermal throttling on the host where the benchmark is being executed",
        "TLS protocol version in use for unrelated network traffic on the host during the benchmark window",
        "JSON parser implementation chosen by the operating system for system utilities running concurrently",
      ],
      correct: 1,
    },
  ],

  // Vatican City — Snapshot testing
  "336": [
    {
      q: "Snapshot tests fail when:",
      a: [
        "TypeScript type definitions change between the current run and the run that produced the baseline",
        "The component fails to render due to a runtime error during the test execution in any environment",
        "There is no network access available to the test runner during the snapshot comparison step at all",
        "The current serialized output differs from a previously saved baseline stored in the repository",
      ],
      correct: 3,
    },
    {
      q: "A common smell with snapshot tests is:",
      a: [
        "Auto-updating snapshots in bulk without inspecting the changes, hiding regressions in the diff noise",
        "Reviewing diffs carefully when a snapshot fails, then accepting or rejecting the change explicitly",
        "Pairing them with assertion-based tests that verify specific behaviors alongside the snapshot output",
        "Limiting them to small leaf components so the snapshot size remains manageable and reviewable",
      ],
      correct: 0,
    },
    {
      q: "Inline snapshots improve over file snapshots by:",
      a: [
        "Eliminating false positives entirely because inline snapshots are immune to environmental drift",
        "Compressing more efficiently on disk than file-based snapshots stored under a __snapshots__ folder",
        "Avoiding the need for any serializers, since inline snapshots embed the raw object reference itself",
        "Making the expected output visible alongside the test code, so reviewers see it during code review",
      ],
      correct: 3,
    },
    {
      q: "Snapshot tests are LEAST useful for:",
      a: [
        "Detecting unintended markup changes in rendered components when paired with code-review discipline",
        "Validating business rules with many branches, where assertion-based tests are far more appropriate",
        "Catching regressions in stable UI elements whose serialized representation should rarely change",
        "Locking down stable serialization formats for data interchange or API responses across versions",
      ],
      correct: 1,
    },
    {
      q: "To stabilize snapshots that contain dynamic data, you should:",
      a: [
        "Disable snapshots entirely on tests that touch any source of dynamic data, since they are unstable",
        "Stub or normalize values such as dates, IDs, and random tokens before serialization to the snapshot",
        "Always re-record the snapshot on every run, which obviously defeats the purpose of having one at all",
        "Use random seeds chosen at test time, which ensures the snapshot differs predictably across runs",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about snapshot testing?",
      a: [
        "It captures rendered output and stores it for comparison against future runs of the same test method",
        "It enforces behavior the same way explicit unit assertions do, with equivalent precision and intent",
        "It needs review discipline because the diff is the only thing standing between regression and merge",
        "It can grow large quickly if used to cover entire pages or large component trees without much care",
      ],
      correct: 1,
    },
    {
      q: "Snapshot tests differ from visual regression tests in that:",
      a: [
        "They cannot fail under any circumstance, since the serialization step is deterministic by design",
        "They render the page at a higher DPI than visual regression tests do for sharper image comparisons",
        "They diff serialized markup or DOM, not rendered pixels of the page produced by the browser engine",
        "They use OCR to compare rendered text rather than comparing the textual content of the rendered HTML",
      ],
      correct: 2,
    },
    {
      q: "Why limit snapshot size?",
      a: [
        "Coverage tools require small snapshots in order to attribute coverage to individual source files",
        "Large snapshots cost more memory at runtime in the application that the snapshot was captured from",
        "Smaller snapshots run noticeably faster on every test runner because of reduced serialization cost",
        "Large snapshots are harder to review and produce noisy diffs that obscure small meaningful changes",
      ],
      correct: 3,
    },
    {
      q: "A snapshot of an API response shape is useful when:",
      a: [
        "You want to detect any unintended schema drift in the API response between releases of the service",
        "You want to assert business rules embedded in the response, which the snapshot does not actually verify",
        "You don't have unit tests at all, in which case the snapshot serves as the only line of defense at run",
        "You can't write tests with fixtures, since snapshots replace the need for fixture management entirely",
      ],
      correct: 0,
    },
    {
      q: "Treating snapshots as 'the test' problem typically means:",
      a: [
        "Tests pass but no real behavioral assertion is encoded — the snapshot just locks current output exactly",
        "Tests fail whenever the cache is warm, requiring a fresh run before assertions evaluate correctly again",
        "Tests run in parallel and produce non-deterministic snapshot order, which breaks comparison across runs",
        "Tests need TypeScript types to be present, which the snapshot serializer cannot infer at runtime alone",
      ],
      correct: 0,
    },
  ],

  // San Marino — Accessibility (a11y) testing and tooling
  "674": [
    {
      q: "Which is the most accurate statement about automated accessibility tools?",
      a: [
        "They catch every WCAG issue automatically, eliminating the need for any manual accessibility testing",
        "They catch a subset (often estimated at 30-40%); manual testing with assistive tech is still required",
        "They fully replace manual testing once integrated into the CI pipeline of the front-end project",
        "They only flag visual contrast issues and ignore every other accessibility category in the standard",
      ],
      correct: 1,
    },
    {
      q: "axe-core integrates well with:",
      a: [
        "Only browser extensions, with no programmatic API available for any test runner or CI environment",
        "Playwright, Cypress, and Jest as a library that runs WCAG rules against the DOM during tests",
        "Only Google Lighthouse, with no library form available for inclusion in any other test framework",
        "Only mobile applications via a native bridge, with no support for any browser-based test runner",
      ],
      correct: 1,
    },
    {
      q: "Color contrast must be measured between:",
      a: [
        "Borders and shadows, which determine the visual hierarchy of the element in the rendered layout",
        "Foreground text and the immediate background it sits on, including any visible overlays in between",
        "Page background and the body background only, ignoring any nested element backgrounds in between",
        "Body text and headings, comparing relative font sizes rather than relative luminance of the colors",
      ],
      correct: 1,
    },
    {
      q: "An icon-only button without an accessible name is:",
      a: [
        "Acceptable when styled clearly with a recognizable shape that conveys the action visually to the user",
        "A WCAG name/role/value failure that prevents assistive tech from announcing the button's purpose",
        "Acceptable with only a tooltip on hover, which screen readers automatically read when focus arrives",
        "Acceptable if it is focusable via the keyboard, which suffices for assistive technology support",
      ],
      correct: 1,
    },
    {
      q: "Which keyboard test is essential for accessibility?",
      a: [
        "Tab triggers haptic feedback on the user's input device to indicate a successful focus change event",
        "Tab disables tooltips on hover so that they don't interfere with the keyboard-navigated focus flow",
        "Tab order is logical, every interactive element is reachable, and focus is visible at each stop",
        "Tab fires a window resize event so that responsive layouts re-flow during keyboard-only navigation",
      ],
      correct: 2,
    },
    {
      q: "ARIA's first rule is:",
      a: [
        "Use ARIA whenever possible, since explicit ARIA attributes are always more accessible than HTML",
        "Always add role=button to anything that responds to clicks, regardless of the underlying element",
        "Prefer native HTML elements; only add ARIA when no native element offers the needed semantics",
        "Never use semantic HTML, since ARIA can replace every semantic element with explicit role markup",
      ],
      correct: 2,
    },
    {
      q: "Which is NOT a typical screen reader used for testing?",
      a: [
        "NVDA — free Windows screen reader widely used by end-users and by accessibility test teams",
        "AccessKit — a cross-platform accessibility library that exposes UI trees to assistive tools",
        "JAWS — long-running commercial Windows screen reader, often required for enterprise testing",
        "VoiceOver — built-in macOS and iOS screen reader, the default on Apple platforms for testing",
      ],
      correct: 1,
    },
    {
      q: "WCAG AA contrast ratio for normal-sized text is at least:",
      a: [
        "2:1 — the contrast threshold for decorative typography that need not meet WCAG conformance",
        "4.5:1 — the AA minimum required for normal-sized body text under the WCAG specification",
        "3:1 — the AA minimum for large text and graphical components in the same specification",
        "7:1 — the AAA target for normal-sized text in the enhanced level of the same specification",
      ],
      correct: 1,
    },
    {
      q: "Live regions (aria-live) are useful for:",
      a: [
        "Animating decorative page elements with smooth transitions controlled by JavaScript event listeners",
        "Hiding content from screen readers so that decorative regions do not produce announcement noise",
        "Announcing dynamic content updates without moving keyboard focus away from the user's current position",
        "Disabling keyboard support for a region temporarily during a long-running synchronous operation",
      ],
      correct: 2,
    },
    {
      q: "Skipping heading levels (e.g., jumping from h1 directly to h4) is:",
      a: [
        "Discouraged because it harms navigation for assistive technology that relies on the heading outline",
        "Recommended for achieving visual spacing without adding intermediate semantic heading elements",
        "Required by WCAG AA, since skipped headings are how screen-reader users can move quickly through pages",
        "Equivalent to using a skip-link to bypass content, with no impact on screen-reader navigation at all",
      ],
      correct: 0,
    },
  ],

  // United Kingdom — Security/penetration testing basics
  "826": [
    {
      q: "Which is the typical first phase of a penetration test?",
      a: [
        "Exploitation — actively running exploits against discovered services to gain initial access",
        "Reporting — documenting findings and recommending mitigations for the customer's engineering team",
        "Reconnaissance — gathering information about the target via passive and active sources before exploits",
        "Eradication — removing attacker artifacts from compromised systems after incident response work",
      ],
      correct: 2,
    },
    {
      q: "DAST vs. SAST primarily differs because:",
      a: [
        "DAST tests running applications from outside; SAST analyzes source code or binaries statically",
        "DAST runs at compile time only, while SAST runs against the deployed application in production",
        "SAST runs in production with elevated privileges, while DAST runs only inside developer machines",
        "They produce identical findings on every codebase, just under different terminology in the report",
      ],
      correct: 0,
    },
    {
      q: "The OWASP Testing Guide is best described as:",
      a: [
        "A regulation imposed by governments worldwide on every software vendor releasing public products",
        "An intrusion detection rule set distributed by OWASP for use with common open-source IDS engines",
        "An automated scanner shipped by OWASP that performs the prescribed testing steps without operators",
        "A reference methodology for application security testing that practitioners use as a structured guide",
      ],
      correct: 3,
    },
    {
      q: "Rules of engagement in a pen test define:",
      a: [
        "Programming languages required for any custom payloads developed during the engagement window",
        "Encryption cipher suites that the testers must use during all of their network traffic and tooling",
        "Scope, timing, allowed techniques, and contact paths agreed between testers and the customer org",
        "Default user passwords that the testers will use first when attempting to authenticate to systems",
      ],
      correct: 2,
    },
    {
      q: "Black-box vs. gray-box testing differs in that gray-box testing:",
      a: [
        "Has no internal information at all, since gray-box and black-box are synonyms in this context",
        "Has full source code access for the testers, making it indistinguishable from white-box testing",
        "Provides limited internal information (e.g., credentials, architecture diagrams) to focus efforts",
        "Skips reconnaissance entirely because the partial knowledge already supplied by the customer covers it",
      ],
      correct: 2,
    },
    {
      q: "Which class of issue is usually MISSED by purely automated scanners?",
      a: [
        "Reflected XSS on common parameters, which automated scanners detect reliably with their crawlers",
        "Default credentials left enabled on management consoles, which scanners check by attempting login",
        "Missing TLS configuration on public endpoints, which any TLS scanner can identify in seconds easily",
        "Business-logic flaws like authorization bypass via workflow ordering that scanners cannot reason about",
      ],
      correct: 3,
    },
    {
      q: "A red team engagement differs from a pen test by:",
      a: [
        "Being shorter in duration and scoped to a single endpoint rather than the entire estate at once",
        "Being broader and objective-focused (e.g., reach crown jewels) while emulating real adversaries",
        "Skipping the reporting phase entirely, since the engagement itself produces all the value needed",
        "Not testing detection capabilities, since detection is the responsibility of the blue team only",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about responsible disclosure?",
      a: [
        "It gives the vendor time to patch the vulnerability before public details are released to the world",
        "It uses coordinated timelines so the vendor and the researcher agree on the public release schedule",
        "It often follows a defined policy published by the vendor describing how researchers should engage",
        "It is identical to full disclosure on day zero, with the vulnerability released the moment it is found",
      ],
      correct: 3,
    },
    {
      q: "Which Burp Suite tool intercepts and modifies HTTP traffic in real time?",
      a: [
        "Intruder — performs automated parameter-fuzzing attacks against discovered endpoints in the target",
        "Scanner — runs automated vulnerability detection against a configured scope and produces a report",
        "Proxy — sits between the browser and the target, intercepting and allowing manual modification of traffic",
        "Repeater — sends individual requests repeatedly with manual tweaks, but does not intercept new traffic",
      ],
      correct: 2,
    },
    {
      q: "Post-exploitation in a pen test typically focuses on:",
      a: [
        "Generating a Software Bill of Materials (SBOM) for the compromised systems to share with the customer",
        "Establishing persistence and privilege escalation to evaluate the blast radius of the initial breach",
        "Filing tickets in the customer's issue tracker so engineering teams know about the discovered issues",
        "Validating TLS certificate chains on the customer's public-facing endpoints, which is reconnaissance work",
      ],
      correct: 1,
    },
  ],

  // Morocco — TDD vs. BDD
  "504": [
    {
      q: "TDD's core cycle is:",
      a: [
        "Red-Green-Refactor — write a failing test, make it pass minimally, then clean up the code",
        "Plan-Build-Deploy — write a short plan, build the change in one step, then ship to production",
        "Write-Test-Repeat — write some code, run the tests, then add more code until the feature is done",
        "Spec-Mock-Verify — specify the collaborators, mock them in a test, then verify the interactions",
      ],
      correct: 0,
    },
    {
      q: "BDD scenarios use which structured format?",
      a: [
        "Setup-Run-Teardown — three lifecycle blocks expressed as keywords inside each scenario file",
        "Plan-Execute-Verify — three phases expressed as section headings inside each scenario",
        "Arrange-Act-Assert — three sections written as keywords at the start of each scenario step",
        "Given-When-Then — three keywords expressing context, action, and expected outcome",
      ],
      correct: 3,
    },
    {
      q: "Which best distinguishes TDD from BDD?",
      a: [
        "TDD uses outside-in design starting from acceptance tests; BDD uses inside-out from unit-level tests",
        "TDD relies on mocks at every boundary while BDD requires the system to be tested without any doubles",
        "TDD enforces 100% branch coverage by convention; BDD enforces 100% scenario coverage by convention",
        "TDD focuses on developer-level tests; BDD emphasizes shared behavior specs co-authored with stakeholders",
      ],
      correct: 3,
    },
    {
      q: "A common failure mode of BDD is:",
      a: [
        "It cannot use Gherkin syntax, since BDD is incompatible with the Given-When-Then format historically",
        "Scenarios become brittle UI scripts that duplicate end-to-end tests and lock the implementation in",
        "It runs only headless because Gherkin step definitions cannot drive interactive browser sessions easily",
        "It requires snapshot tests for every scenario, which forces extra tooling beyond the BDD framework alone",
      ],
      correct: 1,
    },
    {
      q: "Refactor in TDD means:",
      a: [
        "Improving the code's internal design while keeping all tests green during and after the changes",
        "Rewriting the failing test until it passes, even when the production code itself is left untouched",
        "Adding new tests for new behaviors that the current code does not yet implement at any level",
        "Removing assertions from existing tests to make them faster while still appearing in coverage reports",
      ],
      correct: 0,
    },
    {
      q: "Which tool is most strongly associated with BDD in the .NET ecosystem?",
      a: [
        "Moq — a popular mocking library, useful in unit tests but not a BDD framework in any sense",
        "SpecFlow / Reqnroll — the long-running Gherkin BDD framework on .NET, recently forked into Reqnroll",
        "FluentAssertions — an assertion library that improves test readability but is not a BDD framework",
        "NSubstitute — another popular mocking library on .NET, not specifically a BDD or Gherkin tool",
      ],
      correct: 1,
    },
    {
      q: "Gherkin is:",
      a: [
        "A domain-specific language for describing behavior in plain text using Given/When/Then steps",
        "A test runner that executes BDD scenarios written in a separate domain-specific language layer",
        "A static analyzer that inspects code for BDD-style patterns and recommends scenario coverage",
        "A mocking library specifically designed for stubbing out collaborators referenced in BDD steps",
      ],
      correct: 0,
    },
    {
      q: "TDD encourages emergent design through:",
      a: [
        "Writing the simplest test that fails, then writing the minimal code to make it pass, then refactoring",
        "Drawing up-front architecture diagrams that the developer follows as they implement each new feature",
        "Avoiding refactoring entirely so that the production code remains stable across the entire iteration",
        "Maximizing test parameters via combinatorial generators to force the design through brute exploration",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a recommended use of BDD?",
      a: [
        "Capturing acceptance criteria collaboratively with product, QA, and engineering during the design phase",
        "Defining executable specifications that double as documentation of the system's intended behavior",
        "Aligning developers and product on behavior using a shared, plain-language description of features",
        "Driving low-level method tests in Gherkin syntax so every internal helper has a Given-When-Then file",
      ],
      correct: 3,
    },
    {
      q: "A failing test in TDD is valuable because:",
      a: [
        "It bypasses CI gates that would otherwise prevent the new behavior from being merged to main quickly",
        "It increases the line-coverage number, which is the primary objective of any TDD development cycle",
        "It confirms that the test can detect the absence of the desired behavior, validating the test itself",
        "It signals an opportunity to refactor the production code before any new behavior has been added",
      ],
      correct: 2,
    },
  ],

  // Tunisia — CI test automation and parallel test execution
  "788": [
    {
      q: "Quarantining a flaky test means:",
      a: [
        "Deleting it from the repository so it can never run again in any future pipeline execution",
        "Marking it non-blocking while it is investigated and fixed, isolating its instability from CI signal",
        "Running it 100 times per pipeline to surface the flake more often during normal CI executions",
        "Pinning it to one specific runner so that environment differences cannot trigger the flake again",
      ],
      correct: 1,
    },
    {
      q: "Test sharding distributes tests by:",
      a: [
        "Random sleep times inserted before each test to spread work across parallel workers stochastically",
        "Filename hash or recorded test duration to balance worker load across parallel CI workers",
        "User-assigned tags only, with no automatic balancing across workers based on actual durations",
        "Browser version on the worker, with each browser getting a distinct subset of the test suite assigned",
      ],
      correct: 1,
    },
    {
      q: "Caching dependencies in CI primarily reduces:",
      a: [
        "Restore and install time per pipeline run by reusing previously downloaded dependency packages",
        "Disk usage on the runners by sharing a single cache directory across multiple pipeline workspaces",
        "Network egress out of the runner pool, which is rarely the dominant cost in modern CI environments",
        "Build artifact size of the produced binaries, which depends on compilation rather than dependencies",
      ],
      correct: 0,
    },
    {
      q: "Fail-fast in pipelines means:",
      a: [
        "Retrying tests forever until they pass, which prevents the pipeline from ever reporting failures",
        "Crashing the runner intentionally to ensure that subsequent stages cannot consume any resources",
        "Skipping artifact uploads on failure so the storage system is not polluted by failed build outputs",
        "Stopping later stages once an early stage fails so the team saves time and gets feedback sooner",
      ],
      correct: 3,
    },
    {
      q: "Tests that pass locally but fail in CI most commonly fail due to:",
      a: [
        "OS, environment variables, parallelism, time zone, or file system case sensitivity differences",
        "Slower CPUs in the CI environment that simply cannot keep up with the local developer hardware",
        "Encrypted disks in CI that introduce I/O latency variance unobserved on the developer's machine",
        "TLS configuration errors only, since the CI environment uses a different certificate trust store",
      ],
      correct: 0,
    },
    {
      q: "JUnit-style XML output is useful because:",
      a: [
        "Most CI systems and test reporters parse it natively for displaying test results and trends over time",
        "It compresses to a smaller file size than other output formats commonly used by test runners today",
        "It is required by Git for tracking test results across commits in the version control history",
        "It is encrypted by default, which protects test-result metadata from leaking out of the CI runner pool",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a good reason to retry tests automatically?",
      a: [
        "A known transient network blip that recent CI improvements have not yet completely mitigated upstream",
        "To complete release pipelines on schedule for time-sensitive deploys with operator approval and review",
        "To keep the green-build streak intact on the engineering team's dashboard during high-traffic weeks",
        "To handle external sandbox throttling where the third-party service legitimately returns rate-limit errors",
      ],
      correct: 2,
    },
    {
      q: "When running tests in parallel, shared global state requires:",
      a: [
        "Removing all assertions about shared state, since assertions become unreliable under any parallelism",
        "Sequential execution always, since parallel tests cannot be made safe by any isolation technique at all",
        "Isolation per worker (unique database schemas, listening ports, temp directories, cache namespaces)",
        "A single-threaded test framework, even though every modern framework supports parallel execution natively",
      ],
      correct: 2,
    },
    {
      q: "Selective testing in CI runs:",
      a: [
        "Only the tests impacted by code changes for faster feedback, while keeping a nightly full-suite run",
        "Random tests chosen by the runner each pipeline so the team gets a sample of coverage on each merge",
        "Tests written within the last week so the most recent additions are validated more thoroughly than older ones",
        "Tests sorted alphabetically by name so that the order of test execution is fully deterministic in CI",
      ],
      correct: 0,
    },
    {
      q: "Publishing test results and trends helps because:",
      a: [
        "Teams can spot regressions, flaky patterns, and slow tests over time to prioritize fixes effectively",
        "It reduces the overall compile time of the repository by surfacing slow tests that should be skipped",
        "It improves application runtime speed because the published trends feed into the JIT compiler's heuristics",
        "It removes the need for code review entirely once the test results show a green status on every change",
      ],
      correct: 0,
    },
  ],
};
