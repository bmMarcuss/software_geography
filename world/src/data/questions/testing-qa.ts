import type { QuestionPool } from "./types";

export const questions: QuestionPool = {
  // Poland — Unit testing frameworks
  "616": [
    {
      q: "Which is true about xUnit.net test isolation?",
      a: [
        "All tests share a single class instance",
        "A new test class instance is created per test method",
        "Tests share the same fixture by default",
        "Static state is automatically reset",
      ],
      correct: 1,
    },
    {
      q: "In Jest, beforeAll runs:",
      a: [
        "Before each test in a describe",
        "Once before all tests in its scope",
        "After all tests",
        "Only on the first failure",
      ],
      correct: 1,
    },
    {
      q: "What does the NUnit [TestCase] attribute primarily enable?",
      a: [
        "Skipping tests",
        "Parameterized tests with inline data",
        "Asynchronous setup",
        "Snapshot output capture",
      ],
      correct: 1,
    },
    {
      q: "A unit test that depends on the system clock should:",
      a: [
        "Sleep for the duration",
        "Inject a clock abstraction and control time deterministically",
        "Skip on weekends",
        "Use the OS time directly to be realistic",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical xUnit lifecycle replacement for SetUp/TearDown?",
      a: [
        "Constructor for setup",
        "IDisposable.Dispose for teardown",
        "[BeforeAll] attribute",
        "IClassFixture for shared context",
      ],
      correct: 2,
    },
    {
      q: "Mocha differs from Jest primarily in that Mocha:",
      a: [
        "Includes assertion, mocking, and snapshot tooling by default",
        "Delegates assertion and mocking libraries to user choice",
        "Cannot run TypeScript",
        "Forbids async tests",
      ],
      correct: 1,
    },
    {
      q: "Theory vs. Fact in xUnit:",
      a: [
        "Fact runs once; Theory runs with multiple inlined data rows",
        "Fact is async; Theory is sync",
        "Fact uses BDD, Theory uses TDD",
        "Theory is for integration only",
      ],
      correct: 0,
    },
    {
      q: "Test discovery typically depends on:",
      a: [
        "Filenames or attributes/annotations defined by the framework",
        "The order of git commits",
        "Operating system locale",
        "TLS version",
      ],
      correct: 0,
    },
    {
      q: "Parallel test execution in Jest by default:",
      a: [
        "Runs all files in one worker",
        "Spawns worker processes per file; tests within a file run serially",
        "Runs every test in a separate OS process",
        "Disables parallelism by default",
      ],
      correct: 1,
    },
    {
      q: "Which is a sign of a unit test that has become an integration test?",
      a: [
        "It uses Arrange-Act-Assert",
        "It hits the real database or HTTP endpoint",
        "It uses a fake clock",
        "It runs in under 1 ms",
      ],
      correct: 1,
    },
  ],

  // Portugal — Integration testing strategies and environment setup
  "620": [
    {
      q: "Testcontainers provides:",
      a: [
        "An in-memory clone of every database",
        "Disposable real services in containers managed by test code",
        "A SaaS test environment",
        "A mock framework",
      ],
      correct: 1,
    },
    {
      q: "Which is the strongest argument for using a real database in integration tests?",
      a: [
        "Speed",
        "Catches dialect-specific behavior, migrations, and constraint violations",
        "Avoids needing mocks",
        "Removes need for unit tests",
      ],
      correct: 1,
    },
    {
      q: "Sharing one database across parallel tests is risky because:",
      a: [
        "Schemas are encrypted",
        "Test data interference causes flaky failures unless tests isolate state",
        "Connections are limited to 1",
        "Migrations run too fast",
      ],
      correct: 1,
    },
    {
      q: "An effective state reset strategy between integration tests is:",
      a: [
        "Drop and recreate the database every test",
        "Wrap each test in a transaction rolled back at teardown, where the framework allows it",
        "Manually delete rows by primary key in test code",
        "Stop the container per test",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical integration test concern?",
      a: [
        "Configuration wiring",
        "Migrations",
        "Compiler optimization level",
        "Cross-service contracts",
      ],
      correct: 2,
    },
    {
      q: "WireMock is commonly used to:",
      a: [
        "Mock HTTP services with stubbed responses for integration tests",
        "Generate database fixtures",
        "Replace TLS certificates",
        "Profile CPU usage",
      ],
      correct: 0,
    },
    {
      q: "Why are 'integration tests on the deployed staging environment' fragile?",
      a: [
        "They require admin rights",
        "Shared environment state, concurrent traffic, and slow rollouts make them flaky",
        "Staging cannot run HTTPS",
        "Logs are unavailable",
      ],
      correct: 1,
    },
    {
      q: "Seeding test data via API vs. direct DB insertion trades:",
      a: [
        "Accuracy for speed; API is realistic but slower",
        "Speed for cost",
        "Memory for CPU",
        "Trace IDs for logs",
      ],
      correct: 0,
    },
    {
      q: "An integration test that frequently fails only in CI is most likely:",
      a: [
        "Suffering from environment differences (timing, parallelism, env vars)",
        "Hitting a memory leak in CI",
        "Caused by the operating system kernel version",
        "Caused by the time zone of the CI machine alone (rarely)",
      ],
      correct: 0,
    },
    {
      q: "What does 'test pyramid' suggest for integration tests?",
      a: [
        "Have many integration tests, few unit tests",
        "Have a moderate number compared to many unit and few E2E",
        "Have no integration tests, only contract tests",
        "Have only integration tests",
      ],
      correct: 1,
    },
  ],

  // Romania — End-to-end testing with Cypress or Playwright
  "642": [
    {
      q: "Which is a key architectural difference between Cypress and Playwright?",
      a: [
        "Cypress runs in the browser process; Playwright drives browsers out-of-process",
        "Playwright runs in the browser process; Cypress is out-of-process",
        "Both run only in headless Chromium",
        "Cypress supports only Firefox",
      ],
      correct: 0,
    },
    {
      q: "A flaky E2E test that depends on element visibility timing is best fixed by:",
      a: [
        "Adding fixed sleeps",
        "Using auto-waiting locators tied to a stable assertion",
        "Removing the assertion",
        "Increasing CPU",
      ],
      correct: 1,
    },
    {
      q: "Playwright traces are most useful for:",
      a: [
        "Post-mortem debugging of failed runs with DOM snapshots, network, and console",
        "Live profiling production",
        "Stress testing",
        "Mutation testing",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a typical reason to mock the network in E2E tests?",
      a: [
        "Isolating UI behavior from third-party flakiness",
        "Forcing specific error responses",
        "Speeding up tests",
        "Replacing all unit tests",
      ],
      correct: 3,
    },
    {
      q: "Page Object pattern in E2E helps by:",
      a: [
        "Caching DOM nodes globally",
        "Encapsulating selectors and actions for stability and reuse",
        "Disabling assertions",
        "Replacing fixtures",
      ],
      correct: 1,
    },
    {
      q: "Cypress historically struggled with which scenario?",
      a: [
        "Visiting two different origins in the same test (cross-origin support)",
        "Capturing screenshots",
        "Running in CI",
        "Using fixtures",
      ],
      correct: 0,
    },
    {
      q: "Parallelizing E2E tests across machines requires:",
      a: [
        "A single browser per run",
        "Test isolation, balanced shards, and orchestration of unique data per worker",
        "Sequential execution",
        "Disabling video recording",
      ],
      correct: 1,
    },
    {
      q: "Authentication setup in E2E is best handled by:",
      a: [
        "Logging in via UI before every test",
        "Reusing pre-saved storage state / cookies seeded programmatically",
        "Skipping authentication",
        "Sharing one session across all tests with no isolation",
      ],
      correct: 1,
    },
    {
      q: "Which selector is most resilient to UI refactors?",
      a: [
        "CSS path like body > div:nth-child(3)",
        "Role-based or test-id selector",
        "Auto-generated class names",
        "Inline style attribute matches",
      ],
      correct: 1,
    },
    {
      q: "Visual regression testing complements E2E by:",
      a: [
        "Asserting pixel-level differences against baselines",
        "Mocking the network",
        "Replacing accessibility checks",
        "Increasing log volume",
      ],
      correct: 0,
    },
  ],

  // Serbia — Contract testing with Pact
  "688": [
    {
      q: "Pact is primarily:",
      a: [
        "Provider-driven schema validation",
        "Consumer-driven contract testing",
        "Mutation testing",
        "Performance testing",
      ],
      correct: 1,
    },
    {
      q: "The Pact broker's role is to:",
      a: [
        "Run E2E tests",
        "Share pacts, track verification results, and gate deploys via can-i-deploy",
        "Generate SBOMs",
        "Mock services in production",
      ],
      correct: 1,
    },
    {
      q: "What is the most common misuse of Pact?",
      a: [
        "Testing internal microservice APIs",
        "Treating it as full functional or schema testing for unrelated consumers",
        "Storing pacts in a broker",
        "Running provider verification",
      ],
      correct: 1,
    },
    {
      q: "Why are pacts NOT a substitute for end-to-end tests?",
      a: [
        "They only verify contract expectations, not user flows or composition",
        "They are too slow",
        "They run in production",
        "They require browser drivers",
      ],
      correct: 0,
    },
    {
      q: "Provider states in Pact let the provider:",
      a: [
        "Generate consumer code",
        "Set up data so a defined interaction can be verified",
        "Change the contract automatically",
        "Skip verification",
      ],
      correct: 1,
    },
    {
      q: "Bidirectional contracts (e.g., Pactflow) differ in that:",
      a: [
        "Both consumer and provider publish artifacts compared in the broker",
        "Only the provider publishes",
        "Verification runs in the consumer",
        "Pacts are not used",
      ],
      correct: 0,
    },
    {
      q: "Pact matching rules help by:",
      a: [
        "Allowing flexible matching on values (types, regex) instead of exact data",
        "Replacing the broker",
        "Encrypting payloads",
        "Generating documentation",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a typical Pact workflow step?",
      a: [
        "Consumer writes pact during its tests",
        "Pact is published to broker",
        "Provider verifies pact",
        "Database schema is migrated by the broker",
      ],
      correct: 3,
    },
    {
      q: "Why include consumer version tags when publishing pacts?",
      a: [
        "To track which consumer versions a provider must support and enable can-i-deploy",
        "To compress the pact",
        "To rotate tokens",
        "To replace E2E tests",
      ],
      correct: 0,
    },
    {
      q: "If a provider changes a response field that no consumer uses, contract tests should:",
      a: [
        "Always fail",
        "Pass, because consumer-driven contracts only assert observed expectations",
        "Pass only if E2E tests are green",
        "Pass only on Mondays",
      ],
      correct: 1,
    },
  ],

  // Slovakia — Mocking, stubbing, and test doubles
  "703": [
    {
      q: "A stub provides:",
      a: [
        "Canned answers to calls made during the test",
        "Verification that calls were made in a specific order",
        "A working but simplified implementation",
        "A randomized value",
      ],
      correct: 0,
    },
    {
      q: "Which double primarily VERIFIES interactions?",
      a: [
        "Dummy",
        "Stub",
        "Mock",
        "Fake",
      ],
      correct: 2,
    },
    {
      q: "A fake is best described as:",
      a: [
        "An object that records calls only",
        "A simplified working implementation (e.g., in-memory repo) unsuitable for prod",
        "A placeholder passed but never used",
        "A wrapper that delays calls",
      ],
      correct: 1,
    },
    {
      q: "Over-mocking commonly leads to:",
      a: [
        "Tests that pass even when behavior changes incorrectly because mocks aren't updated to mirror real APIs",
        "Faster tests with no downsides",
        "Better integration coverage",
        "Removal of flakiness entirely",
      ],
      correct: 0,
    },
    {
      q: "Spies typically:",
      a: [
        "Replace the function entirely",
        "Record information about calls while still calling through (or replacing)",
        "Generate code",
        "Mutate state randomly",
      ],
      correct: 1,
    },
    {
      q: "Which is a strong reason to prefer a fake over a mock?",
      a: [
        "Fakes encode realistic behavior, making tests less coupled to implementation details",
        "Fakes are faster",
        "Fakes never require setup",
        "Fakes are framework-free",
      ],
      correct: 0,
    },
    {
      q: "Mocking a static method or sealed class typically requires:",
      a: [
        "Built-in language features only",
        "A library that uses runtime weaving or special abstractions",
        "Disabling the JIT",
        "Reflection alone",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a smell of test doubles?",
      a: [
        "Asserting that a method was called 3 times across many tests",
        "Mocking value objects",
        "Mocking interfaces you own at boundaries",
        "Mocks set up with chains of returnsThis calls",
      ],
      correct: 2,
    },
    {
      q: "Strict vs. loose mocks differ in that strict mocks:",
      a: [
        "Throw on any unexpected call",
        "Accept any call and return defaults",
        "Run async only",
        "Are deprecated everywhere",
      ],
      correct: 0,
    },
    {
      q: "London-school TDD emphasizes mocks because:",
      a: [
        "It tests interactions and collaboration between objects",
        "It avoids any external dependencies",
        "It uses property-based testing",
        "It bans stubs",
      ],
      correct: 0,
    },
  ],

  // Slovenia — Code coverage metrics and enforcement
  "705": [
    {
      q: "Branch coverage is stronger than line coverage because:",
      a: [
        "It counts files instead of lines",
        "It requires each branch (e.g., true and false of an if) to be executed",
        "It checks exception paths only",
        "It includes runtime profiling data",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about 100% line coverage?",
      a: [
        "It guarantees all bugs are caught",
        "It can be reached with no meaningful assertions",
        "It doesn't imply branch coverage is 100%",
        "It is rarely cost-effective everywhere",
      ],
      correct: 0,
    },
    {
      q: "MC/DC coverage is required in:",
      a: [
        "Web frontend apps",
        "Safety-critical software (e.g., avionics DO-178C Level A)",
        "Mobile games",
        "ETL pipelines",
      ],
      correct: 1,
    },
    {
      q: "Enforcing a coverage threshold in CI is most useful when:",
      a: [
        "Combined with code review and mutation testing for assertion quality",
        "Set to 100% always",
        "Used as the sole signal of test quality",
        "Disabled in production branches",
      ],
      correct: 0,
    },
    {
      q: "Coverage is misleading on:",
      a: [
        "Generated code, getters/setters, and auto-mapped DTOs",
        "Algorithms with branches",
        "Business logic",
        "Unit-tested utilities",
      ],
      correct: 0,
    },
    {
      q: "Which tool maps to which ecosystem?",
      a: [
        "Coverlet — .NET; Istanbul — JavaScript",
        "Istanbul — .NET; Coverlet — JS",
        "Both are JS only",
        "Both are Python only",
      ],
      correct: 0,
    },
    {
      q: "Function coverage indicates:",
      a: [
        "How many functions were invoked at least once",
        "How many lines executed inside each function",
        "How many branches were taken",
        "Whether each return value was checked",
      ],
      correct: 0,
    },
    {
      q: "Coverage gates that decrease over time often indicate:",
      a: [
        "Healthy test removal",
        "New code added without commensurate tests",
        "Compiler upgrades",
        "OS updates",
      ],
      correct: 1,
    },
    {
      q: "When excluding code from coverage is appropriate?",
      a: [
        "Hand-tested legacy code",
        "Generated code or trivial pass-throughs (with caution)",
        "Anything that's hard to test",
        "All third-party calls",
      ],
      correct: 1,
    },
    {
      q: "Which complements coverage best to assess test quality?",
      a: [
        "Mutation testing",
        "Lint",
        "Bundle size analysis",
        "Static type checks",
      ],
      correct: 0,
    },
  ],

  // Spain — Mutation testing fundamentals
  "724": [
    {
      q: "A 'surviving mutant' indicates:",
      a: [
        "A passing build",
        "A code change not caught by any test",
        "A failing CI",
        "A coverage drop",
      ],
      correct: 1,
    },
    {
      q: "Stryker and PIT are mutation testing tools for which ecosystems respectively?",
      a: [
        "Stryker (JS/.NET/Scala), PIT (JVM)",
        "Stryker (Go), PIT (Python)",
        "Stryker (Ruby), PIT (Rust)",
        "Both for JavaScript only",
      ],
      correct: 0,
    },
    {
      q: "Equivalent mutants are problematic because:",
      a: [
        "They behave the same as the original; no test can distinguish them",
        "They always crash the JVM",
        "They double coverage",
        "They are detected automatically by all tools",
      ],
      correct: 0,
    },
    {
      q: "Mutation score is calculated as:",
      a: [
        "Killed mutants / Total non-equivalent mutants",
        "Branch coverage / Line coverage",
        "Survived / Killed",
        "Total tests / Total mutants",
      ],
      correct: 0,
    },
    {
      q: "Mutation testing is slow because:",
      a: [
        "It requires GPU acceleration",
        "Tests are rerun against many mutated versions of the code",
        "It needs an LLM",
        "It compiles to WebAssembly",
      ],
      correct: 1,
    },
    {
      q: "Which optimization speeds up mutation runs?",
      a: [
        "Targeting tests that cover the mutated line",
        "Running every test against every mutant",
        "Removing all assertions",
        "Increasing log verbosity",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a typical mutation operator?",
      a: [
        "Replace + with -",
        "Replace > with >=",
        "Remove a return statement",
        "Re-order import statements",
      ],
      correct: 3,
    },
    {
      q: "Why does mutation testing reveal weak tests that high coverage hides?",
      a: [
        "It executes code under modified semantics; weak assertions still pass on incorrect logic",
        "It measures branch entropy",
        "It uses fuzzing",
        "It rewrites tests automatically",
      ],
      correct: 0,
    },
    {
      q: "A reasonable rollout plan for mutation testing is:",
      a: [
        "Run on full codebase nightly initially, then per-PR scoped to changed files",
        "Run on every commit, full suite, blocking merges",
        "Never run it",
        "Only run on the main branch on releases",
      ],
      correct: 0,
    },
    {
      q: "Mutation testing complements coverage by:",
      a: [
        "Replacing it",
        "Measuring assertion strength, not just execution",
        "Generating fixtures",
        "Auto-fixing bugs",
      ],
      correct: 1,
    },
  ],

  // Sweden — Performance testing with JMeter or k6
  "752": [
    {
      q: "k6 scripts are typically authored in:",
      a: [
        "Groovy",
        "JavaScript",
        "Ruby",
        "YAML",
      ],
      correct: 1,
    },
    {
      q: "JMeter's thread group represents:",
      a: [
        "OS threads only",
        "Virtual users executing the test plan",
        "Test fixtures",
        "Load balancers",
      ],
      correct: 1,
    },
    {
      q: "Which metric is most useful for tail-latency SLOs?",
      a: [
        "p50",
        "Mean",
        "p99 or p99.9",
        "RPS",
      ],
      correct: 2,
    },
    {
      q: "Why is open vs. closed workload modeling important?",
      a: [
        "Closed (think-time + fixed VUs) underestimates queueing; open (arrival rate) is more realistic for many systems",
        "Open uses fewer CPUs",
        "Closed measures errors better",
        "Open ignores latency",
      ],
      correct: 0,
    },
    {
      q: "Generating load from a single machine often:",
      a: [
        "Is fine at any scale",
        "Saturates the client before the server, distorting results",
        "Has no effect on results",
        "Is required for accuracy",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical perf test smell?",
      a: [
        "Ignoring warm-up effects",
        "Including JIT and cache warm-up in steady-state metrics",
        "Recording p99 only",
        "Using realistic data shapes",
      ],
      correct: 3,
    },
    {
      q: "k6 'thresholds' allow you to:",
      a: [
        "Fail the test based on metric criteria (e.g., p95 < 500ms)",
        "Auto-scale infra",
        "Tune the GC",
        "Skip warmup",
      ],
      correct: 0,
    },
    {
      q: "Coordinated omission is the problem where:",
      a: [
        "Load generators skip slow responses, hiding tail latency",
        "Servers retry too aggressively",
        "Tests forget to start",
        "Logs lose entries",
      ],
      correct: 0,
    },
    {
      q: "Why should perf tests run in CI?",
      a: [
        "To catch regressions on a baseline workload before release",
        "To replace unit tests",
        "Because they are cheap",
        "Because they don't need data",
      ],
      correct: 0,
    },
    {
      q: "Latency vs. throughput trade-off typically appears as:",
      a: [
        "Higher concurrency increases throughput but also queueing latency",
        "They are unrelated",
        "Latency always decreases with throughput",
        "Throughput is independent of concurrency",
      ],
      correct: 0,
    },
  ],

  // Switzerland — Load and stress testing approaches
  "756": [
    {
      q: "Stress testing aims to:",
      a: [
        "Verify expected peak behavior",
        "Find breaking points beyond designed capacity",
        "Measure deployment speed",
        "Test under no load",
      ],
      correct: 1,
    },
    {
      q: "Soak tests primarily detect:",
      a: [
        "CPU bursts",
        "Memory leaks, resource exhaustion, and slow degradation",
        "TLS rekeying",
        "Cold starts",
      ],
      correct: 1,
    },
    {
      q: "A spike test verifies that:",
      a: [
        "The system handles sudden bursts and recovers gracefully",
        "Long sustained load is healthy",
        "Average load is acceptable",
        "Network is stable",
      ],
      correct: 0,
    },
    {
      q: "Which is the appropriate next step if a load test shows queueing under target load?",
      a: [
        "Increase test duration",
        "Profile bottlenecks (DB, locks, threads) and address them before scaling",
        "Lower the load",
        "Disable monitoring",
      ],
      correct: 1,
    },
    {
      q: "Capacity planning best uses which test?",
      a: [
        "Stress test only",
        "Load test at and below target with realistic mix, plus stress to find headroom",
        "Soak test only",
        "Smoke test",
      ],
      correct: 1,
    },
    {
      q: "Synthetic data in load tests is risky when:",
      a: [
        "Distribution differs significantly from production (e.g., cardinality, sizes)",
        "It is generated lazily",
        "It is anonymized",
        "It is reused across runs",
      ],
      correct: 0,
    },
    {
      q: "Which combination is essential for trustworthy load tests?",
      a: [
        "Production-like topology, network, data volume, and concurrency model",
        "Maximum CPU on the load generator only",
        "Removing rate limits",
        "Skipping observability",
      ],
      correct: 0,
    },
    {
      q: "Saturation in USE method refers to:",
      a: [
        "Idle resources",
        "Queueing or backlog on a resource",
        "Test errors",
        "Latency variance",
      ],
      correct: 1,
    },
    {
      q: "Recovery testing after stress checks:",
      a: [
        "The system returns to nominal state without manual intervention",
        "Logs are erased",
        "Garbage collection ran",
        "DB migrations applied",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a valid stop condition for a stress run?",
      a: [
        "Error rate exceeds threshold",
        "Latency p99 exceeds threshold",
        "All instances respond within target",
        "Resource saturation reached on a critical component",
      ],
      correct: 2,
    },
  ],

  // Ukraine — Benchmarking .NET and JS code performance
  "804": [
    {
      q: "Why use BenchmarkDotNet instead of a Stopwatch loop?",
      a: [
        "It handles warm-up, JIT effects, GC isolation, statistical analysis",
        "It is faster than Stopwatch",
        "It runs only in Release mode",
        "It supports older .NET only",
      ],
      correct: 0,
    },
    {
      q: "A common JS micro-benchmark pitfall is:",
      a: [
        "V8 inlining and dead-code elimination optimizing the benchmark away",
        "Lack of timer precision under 1 minute",
        "ECMAScript spec changes",
        "TLS handshake overhead",
      ],
      correct: 0,
    },
    {
      q: "BenchmarkDotNet's [MemoryDiagnoser] reports:",
      a: [
        "Allocations and GC counts per benchmark",
        "CPU branch prediction misses",
        "Disk I/O",
        "Network latency",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about micro-benchmarks?",
      a: [
        "They reflect real-world end-to-end performance",
        "They isolate small hotspots",
        "They are sensitive to JIT and inlining",
        "They benefit from statistical rigor",
      ],
      correct: 0,
    },
    {
      q: "To prevent dead-code elimination of the benchmark body, you should:",
      a: [
        "Return or consume the result, e.g., assign to a static volatile field",
        "Increase iteration count",
        "Run in Debug mode",
        "Set thread priority",
      ],
      correct: 0,
    },
    {
      q: "Tiered compilation can skew benchmarks because:",
      a: [
        "Hot methods are re-JIT'd at higher optimization mid-run",
        "It disables the GC",
        "It compresses output",
        "It runs only on Linux",
      ],
      correct: 0,
    },
    {
      q: "Running benchmarks under Debug configuration is wrong because:",
      a: [
        "Debug omits optimizations and inserts checks; results are unrepresentative",
        "Debug runs faster",
        "Debug uses different memory addresses",
        "Debug disables threading",
      ],
      correct: 0,
    },
    {
      q: "Which is the best practice for comparing two implementations?",
      a: [
        "One-off run on the dev machine",
        "Multiple runs, same hardware, statistical comparison, and environmental control",
        "Use mean only",
        "Disable GC",
      ],
      correct: 1,
    },
    {
      q: "node --prof helps by:",
      a: [
        "Producing V8 CPU profiles to analyze with node --prof-process",
        "Replacing the heap",
        "Disabling JIT",
        "Generating SBOM",
      ],
      correct: 0,
    },
    {
      q: "Which environmental factor most distorts results across runs?",
      a: [
        "Background CPU activity and thermal throttling",
        "User locale",
        "TLS version",
        "JSON parser choice in the OS",
      ],
      correct: 0,
    },
  ],

  // Vatican City — Snapshot testing
  "336": [
    {
      q: "Snapshot tests fail when:",
      a: [
        "The current serialized output differs from a previously saved baseline",
        "The component fails to render",
        "There is no network",
        "TypeScript types change",
      ],
      correct: 0,
    },
    {
      q: "A common smell with snapshot tests is:",
      a: [
        "Reviewing diffs carefully",
        "Auto-updating snapshots without inspecting changes",
        "Pairing them with assertion-based tests",
        "Limiting them to leaf components",
      ],
      correct: 1,
    },
    {
      q: "Inline snapshots improve over file snapshots by:",
      a: [
        "Making expected output visible alongside test code",
        "Compressing better",
        "Avoiding the need for serializers",
        "Eliminating false positives",
      ],
      correct: 0,
    },
    {
      q: "Snapshot tests are LEAST useful for:",
      a: [
        "Detecting unintended markup changes",
        "Validating business rules with many branches",
        "Catching regressions in stable UI",
        "Locking down stable serialization",
      ],
      correct: 1,
    },
    {
      q: "To stabilize snapshots that contain dynamic data, you should:",
      a: [
        "Stub or normalize values (dates, IDs) before serialization",
        "Disable snapshots",
        "Always re-record",
        "Use random seeds",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about snapshot testing?",
      a: [
        "It enforces behavior the same way unit assertions do",
        "It captures rendered output",
        "It needs review discipline",
        "It can grow large quickly",
      ],
      correct: 0,
    },
    {
      q: "Snapshot tests differ from visual regression in that:",
      a: [
        "They diff serialized markup, not pixels",
        "They render at higher DPI",
        "They cannot fail",
        "They use OCR",
      ],
      correct: 0,
    },
    {
      q: "Why limit snapshot size?",
      a: [
        "Large snapshots are harder to review and produce noisy diffs",
        "They cost more memory at runtime",
        "Smaller snapshots run faster",
        "Coverage tools require it",
      ],
      correct: 0,
    },
    {
      q: "A snapshot of API response shapes is useful when:",
      a: [
        "You want to detect any unintended schema drift",
        "You want to assert business rules",
        "You don't have unit tests",
        "You can't test with fixtures",
      ],
      correct: 0,
    },
    {
      q: "Treating snapshots as 'the test' problem typically means:",
      a: [
        "Tests pass but no assertion about behavior is encoded",
        "Tests fail on warm cache",
        "Tests run in parallel",
        "Tests need TypeScript",
      ],
      correct: 0,
    },
  ],

  // San Marino — Accessibility (a11y) testing and tooling
  "674": [
    {
      q: "Which is the most accurate statement about automated a11y tools?",
      a: [
        "They catch all WCAG issues",
        "They catch a subset (often estimated ~30-40%); manual testing is required",
        "They replace manual testing",
        "They only flag visual contrast",
      ],
      correct: 1,
    },
    {
      q: "axe-core integrates well with:",
      a: [
        "Playwright, Cypress, Jest as a library to run rules against the DOM",
        "Only browser extensions",
        "Only Lighthouse",
        "Only mobile apps",
      ],
      correct: 0,
    },
    {
      q: "Color contrast must be measured between:",
      a: [
        "Foreground text and the immediate background it sits on",
        "Borders and shadows",
        "Page background only",
        "Body text and headings",
      ],
      correct: 0,
    },
    {
      q: "An icon-only button without an accessible name is:",
      a: [
        "Acceptable if styled",
        "A WCAG name/role/value failure for assistive tech",
        "Acceptable with a tooltip on hover only",
        "Acceptable if focusable",
      ],
      correct: 1,
    },
    {
      q: "Which keyboard test is essential?",
      a: [
        "Tab order is logical and all interactive elements are reachable and visible when focused",
        "Tab disables tooltips",
        "Tab triggers haptic feedback",
        "Tab fires window resize",
      ],
      correct: 0,
    },
    {
      q: "ARIA's first rule is:",
      a: [
        "Use ARIA whenever possible",
        "Prefer native elements; only add ARIA when no native element suffices",
        "Always add role=button",
        "Never use semantic HTML",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical screen reader to test with?",
      a: [
        "NVDA",
        "VoiceOver",
        "JAWS",
        "Wireshark",
      ],
      correct: 3,
    },
    {
      q: "WCAG AA contrast for normal-sized text is at least:",
      a: [
        "2:1",
        "3:1",
        "4.5:1",
        "7:1",
      ],
      correct: 2,
    },
    {
      q: "Live regions (aria-live) are useful for:",
      a: [
        "Animating elements",
        "Announcing dynamic updates without moving focus",
        "Hiding content from screen readers",
        "Disabling keyboard support",
      ],
      correct: 1,
    },
    {
      q: "Skipping headings (e.g., jumping from h1 to h4) is:",
      a: [
        "Recommended for visual spacing",
        "Discouraged because it harms navigation by assistive tech",
        "Required by WCAG AA",
        "Equivalent to skip links",
      ],
      correct: 1,
    },
  ],

  // United Kingdom — Security/penetration testing basics
  "826": [
    {
      q: "Which is the typical first phase of a pen test?",
      a: [
        "Exploitation",
        "Reconnaissance",
        "Reporting",
        "Eradication",
      ],
      correct: 1,
    },
    {
      q: "DAST vs. SAST primarily differs because:",
      a: [
        "DAST tests running applications; SAST analyzes source/binary statically",
        "DAST is for compile-time only",
        "SAST runs in production",
        "They produce identical findings",
      ],
      correct: 0,
    },
    {
      q: "OWASP Testing Guide is best described as:",
      a: [
        "A regulation",
        "A reference methodology for application security testing",
        "An automated scanner",
        "An IDS rule set",
      ],
      correct: 1,
    },
    {
      q: "Rules of engagement in a pen test define:",
      a: [
        "Scope, timing, allowed techniques, and contact paths",
        "Encryption ciphers used",
        "Programming languages required",
        "Default user passwords",
      ],
      correct: 0,
    },
    {
      q: "Black-box vs. gray-box testing differs in that gray-box:",
      a: [
        "Has no information",
        "Provides limited internal information (e.g., creds, architecture) to focus efforts",
        "Has full source access",
        "Skips reconnaissance",
      ],
      correct: 1,
    },
    {
      q: "Which class of issue is usually MISSED by purely automated scanners?",
      a: [
        "Reflected XSS on common parameters",
        "Business-logic flaws like authorization bypass via workflow steps",
        "Missing TLS",
        "Default credentials",
      ],
      correct: 1,
    },
    {
      q: "A red team engagement differs from a pen test by:",
      a: [
        "Being broader and focused on objectives (e.g., access crown jewels) while emulating real adversaries",
        "Being shorter and scoped to a single endpoint",
        "Skipping reporting",
        "Not testing detection",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about responsible disclosure?",
      a: [
        "It gives the vendor time to patch before public details",
        "It uses coordinated timelines",
        "It is the same as full disclosure on day zero",
        "It often follows a defined policy",
      ],
      correct: 2,
    },
    {
      q: "Which Burp Suite tool intercepts and modifies HTTP traffic?",
      a: [
        "Intruder",
        "Scanner",
        "Proxy",
        "Repeater",
      ],
      correct: 2,
    },
    {
      q: "Post-exploitation typically focuses on:",
      a: [
        "Establishing persistence and privilege escalation to evaluate blast radius",
        "Generating SBOM",
        "Filing tickets",
        "Validating TLS chains",
      ],
      correct: 0,
    },
  ],

  // Morocco — TDD vs. BDD
  "504": [
    {
      q: "TDD's cycle is:",
      a: [
        "Plan-Build-Deploy",
        "Red-Green-Refactor",
        "Write-Test-Repeat",
        "Spec-Mock-Verify",
      ],
      correct: 1,
    },
    {
      q: "BDD scenarios use which structured format?",
      a: [
        "Setup-Run-Teardown",
        "Given-When-Then",
        "Arrange-Act-Assert",
        "Plan-Execute-Verify",
      ],
      correct: 1,
    },
    {
      q: "Which best distinguishes TDD from BDD?",
      a: [
        "TDD focuses on developer-level tests; BDD on shared behavior specifications with stakeholders",
        "BDD is faster",
        "TDD is only for backend",
        "They are identical practices",
      ],
      correct: 0,
    },
    {
      q: "A common failure mode of BDD is:",
      a: [
        "Scenarios become brittle UI scripts duplicating end-to-end tests",
        "It cannot use Gherkin",
        "It runs only headless",
        "It requires snapshot tests",
      ],
      correct: 0,
    },
    {
      q: "Refactor in TDD means:",
      a: [
        "Rewriting the test to pass",
        "Improving code design while keeping tests green",
        "Adding new tests for new behavior",
        "Removing assertions",
      ],
      correct: 1,
    },
    {
      q: "Which tool is associated with BDD in .NET?",
      a: [
        "SpecFlow / Reqnroll",
        "Moq",
        "FluentAssertions",
        "NSubstitute",
      ],
      correct: 0,
    },
    {
      q: "Gherkin is:",
      a: [
        "A test runner",
        "A domain-specific language for describing behavior in plain text",
        "A static analyzer",
        "A mock library",
      ],
      correct: 1,
    },
    {
      q: "TDD encourages emergent design through:",
      a: [
        "Writing the simplest test that fails, then minimal code to pass it",
        "Up-front architecture diagrams",
        "Avoiding refactoring",
        "Maximizing test parameters",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a recommended use of BDD?",
      a: [
        "Capturing acceptance criteria collaboratively",
        "Defining executable specifications",
        "Replacing all unit tests with Gherkin scenarios",
        "Aligning developers and product on behavior",
      ],
      correct: 2,
    },
    {
      q: "A failing test in TDD is valuable because:",
      a: [
        "It confirms the test can detect the absence of the desired behavior",
        "It increases coverage",
        "It bypasses CI",
        "It signals refactor opportunity",
      ],
      correct: 0,
    },
  ],

  // Tunisia — CI test automation and parallel test execution
  "788": [
    {
      q: "Quarantining a flaky test means:",
      a: [
        "Deleting it",
        "Marking it non-blocking while it's investigated and fixed",
        "Running it 100 times",
        "Pinning it to one runner",
      ],
      correct: 1,
    },
    {
      q: "Test sharding distributes tests by:",
      a: [
        "Filename hash or recorded duration to balance worker load",
        "Random sleep times",
        "User-assigned tags only",
        "Browser version",
      ],
      correct: 0,
    },
    {
      q: "Caching dependencies in CI primarily reduces:",
      a: [
        "Disk usage on runners",
        "Restore/install time per pipeline run",
        "Network egress",
        "Build artifact size",
      ],
      correct: 1,
    },
    {
      q: "Fail-fast in pipelines means:",
      a: [
        "Stopping later stages once an early stage fails to save time",
        "Crashing the runner",
        "Skipping artifact upload",
        "Retrying tests forever",
      ],
      correct: 0,
    },
    {
      q: "Tests that pass locally but fail in CI most commonly fail due to:",
      a: [
        "OS, env vars, parallelism, time zone, file system case sensitivity",
        "Slower CPUs",
        "Encrypted disks",
        "TLS errors only",
      ],
      correct: 0,
    },
    {
      q: "JUnit-style XML output is useful because:",
      a: [
        "Most CI systems and reporters parse it for test results",
        "It compresses well",
        "It is required by Git",
        "It is encrypted by default",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a good reason to retry tests automatically?",
      a: [
        "Known transient network blip masked by CI improvements",
        "To hide flakiness from developers",
        "To complete release pipeline for time-sensitive deploys",
        "To handle external sandbox throttling",
      ],
      correct: 1,
    },
    {
      q: "When running tests in parallel, shared global state requires:",
      a: [
        "Isolation per worker (unique DB schemas, ports, temp dirs)",
        "Sequential execution always",
        "Removing assertions",
        "Single-threaded test framework",
      ],
      correct: 0,
    },
    {
      q: "Selective testing in CI runs:",
      a: [
        "Only tests impacted by code changes for faster feedback while keeping a nightly full run",
        "Random tests",
        "Tests written last week",
        "Tests sorted by name",
      ],
      correct: 0,
    },
    {
      q: "Publishing test results and trends helps because:",
      a: [
        "Teams can spot regressions, flaky patterns, and slow tests over time",
        "It reduces compile time",
        "It improves runtime speed",
        "It removes the need for code review",
      ],
      correct: 0,
    },
  ],
};
