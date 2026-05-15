# Semantic-tell audit — Security + Testing & QA + Observability

Audited 350 questions across 3 files. Flagged 47 with clear semantic tells.

The dominant pattern across all three files is **"three obviously bad options + one sensible answer"**. Distractors are often written so they *self-disqualify* through hedges like "obviously bad", "unrelated", "absurd", or explicit clauses such as "(this is X, not Y)" / "not the format of Z". A player who has never heard of the subject can still pick the right answer by elimination on sentiment alone.

A second recurring pattern is **lone-difference correct** in NOT/MOST/WORST/BEST stems: three options share a polarity (all describe protections, or all describe good practices, or all describe risks) and the answer is the lone outlier. The user's canonical example (security.ts iso 600 q8) is far from isolated — the same construction appears 30+ times across these files.

---

## security.ts

### iso 600 (Paraguay — JWT security), question 8
**Pattern:** sentiment mirror — the canonical case
**Question:** "Which storage option for access tokens in a browser SPA has the worst XSS exposure?"
**Options:**
- A) HttpOnly Secure cookie — unreadable from JavaScript, sent automatically by the browser
- B) IndexedDB with an encrypted blob — same-origin only, somewhat harder to exfiltrate
- C) An in-memory variable only — cleared on page reload, not exposed to other tabs
- D) localStorage — fully readable from any script on the page, easy to exfiltrate via XSS ← correct
**Tell:** A/B/C all describe protections ("unreadable", "harder to exfiltrate", "not exposed"); only D describes a vulnerability ("fully readable", "easy to exfiltrate"). Player matches "worst exposure" by sentiment alone.
**Rewrite hint:** describe each option as a neutral trade-off (e.g., "HttpOnly cookie — JS-unreadable but ships on every cross-origin request, CSRF-exposed") so the player must know which trade-off matters for XSS specifically.

### iso 604 (Peru — Secret storage), question 1
**Pattern:** lone-difference correct + sentiment mirror
**Question:** "Which practice is the MOST harmful?"
**Options:**
- A) Committing a .env with production credentials to a private repository on git ← correct
- B) Rotating an API key quarterly as part of a routine credential-hygiene policy
- C) Issuing short-lived workload-identity tokens minted from a platform trust anchor
- D) Encrypting secrets at rest using a managed KMS with audit logs and access controls
**Tell:** Three options describe canonical best practices; only A describes harm. "MOST harmful" matches the lone bad option without any secrets knowledge.
**Rewrite hint:** make all four describe practices with subtle weaknesses, so the player must identify which weakness produces the worst outcome.

### iso 604, question 5
**Pattern:** lone reasonable answer; distractors are caricatures
**Question:** "Storing secrets in environment variables is acceptable when:"
**Options:**
- A) Always — environment variables are a safe storage mechanism on any platform you run on
- B) Only on HTTP-based services, where TLS termination upstream protects the variable's value
- C) Only on Windows, where the per-process environment is isolated by the security descriptor
- D) Combined with a secret manager that injects them at runtime and processes are not dumped to logs ← correct
**Tell:** A is absolutism, B/C are nonsense platform-conditions. Only D reads like a real engineer wrote it.
**Rewrite hint:** make each option a plausible condition (e.g., "When the env var is read once at boot then unset", "When containers do not mount the host's /proc"); force a real judgement.

### iso 604, question 6
**Pattern:** three caricature distractors
**Question:** "Encrypting secrets in git with a tool like SOPS is best paired with:"
**Options:**
- A) Plaintext key files committed to the same repository for easy local development setup
- B) KMS-backed keys plus least-privilege IAM policies for who can decrypt which secrets ← correct
- C) Public S3 buckets used as encrypted backups so any team member can fetch the archive
- D) A 4-digit PIN shared in chat, since the cipher already provides cryptographic strength
**Tell:** A/C/D are not plausible engineering choices — they're punchlines. Only B sounds like a real recommendation.
**Rewrite hint:** raise distractors to plausible-but-flawed pairings ("a long shared passphrase rotated yearly", "a HashiCorp Vault token in CI env vars").

### iso 604, question 9
**Pattern:** three caricature distractors
**Question:** "A 'break-glass' admin credential should be:"
**Options:**
- A) Stored offline, audited on each use, and rotated immediately after the incident closes ← correct
- B) Shared in a wiki page so any on-call engineer can reach it during a critical incident
- C) Used for daily operations so the credential's usage profile looks normal to monitoring
- D) Embedded in deployment YAML so any deploy can recover the cluster automatically
**Tell:** B/C/D are punchlines. A reads as the only adult answer.
**Rewrite hint:** all four should be defensible-sounding placement choices; force a judgement about which trade-off matters most.

### iso 604, question 10
**Pattern:** three caricature distractors
**Question:** "Which control most reduces blast radius if one service is compromised?"
**Options:**
- A) Disabling audit logs to reduce the data attackers could harvest from a breach
- B) A single shared service account used by every service for simpler operations work
- C) Per-service identities with permissions scoped narrowly to that service's data needs ← correct
- D) Longer secret TTLs so credentials rotate less often and operators see fewer alerts
**Tell:** A/B/D are textbook "what not to do" answers; C is the textbook "what to do". Player picks the only non-caricature.
**Rewrite hint:** make distractors competing real controls (network policies, mTLS, signed audit), so the player must compare blast-radius reduction.

### iso 152 (Chile — CSRF), question 9
**Pattern:** three caricature distractors
**Question:** "For an SPA with cookie auth, which combination is recommended?"
**Options:**
- A) SameSite=None and no token — relies entirely on the browser's CORS protections
- B) SameSite=Lax/Strict combined with a per-request CSRF token sent in a header ← correct
- C) HttpOnly only — assumes any attacker on the page already controls the session
- D) JWT stored in localStorage with no cookie — exposed to XSS exfiltration directly
**Tell:** A/C/D explicitly describe their own weaknesses inside the option text. Only B is described as a layered defense.
**Rewrite hint:** drop the self-describing weakness clauses from distractors; let them stand as plausible alternatives.

### iso 328 (Guyana — AuthN/AuthZ), question 8
**Pattern:** lone-difference correct on "every layer" wording
**Question:** "Where should the principle of least privilege apply?"
**Options:**
- A) Only to administrators, who hold the most dangerous privileges in a system
- B) Only at the database layer, where row-level rules can enforce strong policies
- C) Only to production, since lower environments do not contain real customer data
- D) At every layer — users, services, processes, and the tokens issued to each one ← correct
**Tell:** Three distractors begin "Only to…" / "Only at…" / "Only to…", and the principle's name implies universality. D's "At every layer" is the obvious sentiment match.
**Rewrite hint:** vary the surface form — propose competing scopes ("at the network edge primarily", "wherever an audit log captures actions"), forcing a real comparison.

### iso 740 (Suriname — TLS), question 9
**Pattern:** lone-difference correct (only one option mentions security)
**Question:** "Why are short-lived certificates (e.g., 90 days) a security improvement?"
**Options:**
- A) Shorter certificate files transfer faster during the TLS handshake's certificate message
- B) Short-lived certificates use smaller key sizes that need less CPU during handshake math
- C) Browsers display them with a green visual badge that builds end-user trust over time
- D) Shorter exposure if a key is compromised, and the short lifetime forces renewal automation ← correct
**Tell:** Stem asks about a "security improvement". A/B/C give performance/UX rationales; only D names a security property. Sentiment alone selects D.
**Rewrite hint:** make all four security-flavored ("smaller leak window", "tighter CRL/OCSP cadence", "forces hardware-bound keys", etc.).

### iso 858 (Uruguay — CAPTCHA), question 8
**Pattern:** lone reasonable claim
**Question:** "Why is blocking by IP problematic at scale?"
**Options:**
- A) Many users share NAT'd IPs (carrier-grade NAT, corporate networks, public Wi-Fi gateways) ← correct
- B) IP addresses are encrypted in modern protocols and cannot be read by an application server
- C) Browsers no longer expose IP addresses to the server, blocking instead must rely on cookies
- D) IP changes break TLS sessions, causing legitimate users to lose state during a long session
**Tell:** B/C/D are factually impossible. A is the only sentence a developer wouldn't reject on sight.
**Rewrite hint:** raise distractors to true-but-not-the-best ("attackers buy residential proxy pools cheaply", "IPv6 has too many addresses to meaningfully blocklist").

### iso 858, question 10
**Pattern:** keyword-match — "layered defense" stem ↔ "in layers" answer
**Question:** "Which combination provides the best layered defense?"
**Options:**
- A) CAPTCHA combined with a single static deny list of known-bad IP ranges and ASN identifiers
- B) Behavioral scoring, rate limits, step-up authentication, and WAF rules used together in layers ← correct
- C) JavaScript obfuscation only — making the client code unreadable forces bots to rewrite it
- D) Email confirmation only — verifying a working email address suffices for most account abuse
**Tell:** C/D say "only", A names a "single" list. B literally restates "in layers" from the stem. Tautological correct.
**Rewrite hint:** drop "in layers" from B; describe each combination as a multi-control stack and let the player judge which composition is strongest.

### iso 533 (Aruba — Dependency scanning), question 9
**Pattern:** three caricatures
**Question:** "Why is signing artifacts (e.g., Sigstore/cosign) complementary to SCA?"
**Options:**
- A) It detects CVEs automatically by inspecting the signed manifest for known vulnerable hashes
- B) It establishes provenance and integrity so you know the scanned artifact is the deployed one ← correct
- C) It rotates API tokens used by the scanner against the package registry on every run cycle
- D) It replaces SBOMs entirely because the signature already attests to all dependency contents
**Tell:** A/C/D are obviously false claims about signing. B is the textbook description. No SCA knowledge needed — pick the option that sounds like signing.
**Rewrite hint:** distractors should describe real signing benefits that are not "complementary to SCA" — e.g., "prevents the registry from serving a substituted tarball" (true but doesn't directly complement SCA findings).

---

## testing-qa.ts

### iso 616 (Poland — Unit testing), question 4
**Pattern:** three caricatures
**Question:** "A unit test that depends on the system clock should:"
**Options:**
- A) Sleep for the duration so that real time advances naturally during the test run
- B) Skip on weekends, when calendar-related logic is most likely to behave unusually
- C) Inject a clock abstraction and control time deterministically inside each test ← correct
- D) Use the OS time directly to be as realistic as possible during the test execution
**Tell:** A/B/D are punchlines. C is the only professional answer.
**Rewrite hint:** distractors should propose competing time-control mechanisms (fake-system-time library at OS level, freezing in a setup hook, virtual scheduler).

### iso 620 (Portugal — Integration testing), question 5
**Pattern:** trivial outlier in NOT question
**Question:** "Which is NOT a typical integration test concern?"
**Options:**
- A) Configuration wiring — ensuring DI registrations and config keys produce a working app
- B) Migrations — verifying that schema changes apply cleanly and are backwards compatible
- C) Cross-service contracts — verifying that service A and service B agree on request shapes
- D) Compiler optimization level — affects unit-test microbenchmarks, not integration paths ← correct
**Tell:** A/B/C are obvious integration concerns; D is obviously not. The trailing "—affects … not integration paths" inside D self-disqualifies.
**Rewrite hint:** replace D with a plausible-looking concern that nonetheless belongs in a different test tier (e.g., "Render performance of UI components under load").

### iso 642 (Romania — E2E), question 2
**Pattern:** three caricatures
**Question:** "A flaky E2E test that depends on element visibility timing is best fixed by:"
**Options:**
- A) Adding fixed sleeps long enough to cover the slowest case observed on the CI runners
- B) Using auto-waiting locators tied to a stable assertion about the element's visible state ← correct
- C) Removing the assertion that is currently flaky so the test stops failing on every run
- D) Increasing CPU available to the runner so timing-sensitive operations consistently pass
**Tell:** A/C/D are textbook bad practices. B is textbook good. No E2E experience required.
**Rewrite hint:** raise distractors to plausible-but-flawed remediations ("add explicit waits up to a configured maximum", "retry the failed test n times").

### iso 642, question 4
**Pattern:** trivial outlier in NOT question
**Question:** "Which is NOT a typical reason to mock the network in E2E tests?"
**Options:**
- A) Isolating UI behavior from third-party flakiness that the team cannot control directly
- B) Replacing all unit tests with E2E coverage that exercises mocked dependencies in the browser ← correct
- C) Speeding up tests by avoiding slow real network calls during local and CI runs alike
- D) Forcing specific error responses that are difficult to reproduce against real backends
**Tell:** B's premise ("replacing all unit tests") is so far outside reasonable practice that it sticks out without any mocking knowledge.
**Rewrite hint:** replace B with a near-miss reason that is also wrong but more credible ("to make E2E tests count toward unit-test coverage targets").

### iso 642, question 9
**Pattern:** self-disqualifying distractors
**Question:** "Which selector is most resilient to UI refactors?"
**Options:**
- A) Role-based or test-id selector, since it does not depend on visual structure of the page ← correct
- B) A CSS path like 'body > div:nth-child(3) > span', which breaks on minor markup changes
- C) Auto-generated class names from CSS modules, which change on every build of the project
- D) Inline style attribute matches, which break the moment the design system updates colors
**Tell:** B/C/D each contain a clause explicitly explaining why they are not resilient. Self-tells.
**Rewrite hint:** strip the explanatory tails; describe each selector neutrally and let the player infer the brittleness.

### iso 703 (Slovakia — Test doubles), question 8
**Pattern:** self-disqualifying distractor in NOT question
**Question:** "Which is NOT a smell of test doubles?"
**Options:**
- A) Mocking interfaces you own at boundaries — a recommended practice for unit-testing collaborators ← correct
- B) Mocking value objects (numbers, strings, dates) instead of using real instances of those types
- C) Asserting that a method was called exactly N times across many tests, locking implementation choice
- D) Mocks set up with long chains of returnsThis-style calls that obscure the test's actual intent
**Tell:** A explicitly contains "a recommended practice". The stem asks for NOT-a-smell. Direct keyword match.
**Rewrite hint:** drop the "a recommended practice" tag from A; let the player evaluate it on its own terms.

### iso 705 (Slovenia — Coverage), question 6
**Pattern:** self-disqualifying distractors
**Question:** "Which tool maps to which ecosystem?"
**Options:**
- A) Istanbul — .NET; Coverlet — JavaScript: the names are commonly confused but reversed here
- B) Coverlet — .NET; Istanbul — JavaScript: each is the de-facto coverage tool in its ecosystem ← correct
- C) Both Coverlet and Istanbul are JavaScript-only coverage tools maintained by the same project
- D) Both Coverlet and Istanbul are Python-only coverage tools popular in different communities
**Tell:** A's trailing "but reversed here" self-incriminates. C/D's "Both X-only" pattern is parallel-rejection. Only B is described as authoritative.
**Rewrite hint:** drop the meta-commentary from A; have all four propose specific bindings without commentary.

### iso 705, question 9
**Pattern:** lone reasonable answer
**Question:** "When is excluding code from coverage appropriate?"
**Options:**
- A) For hand-tested legacy code that the team has manually verified is correct in production
- B) For all third-party calls, since they are owned by a different team and not your responsibility
- C) For anything that is hard to test, since difficult code is rarely worth the effort to cover
- D) For generated code or trivial pass-throughs (with caution and explicit code-review approval) ← correct
**Tell:** A/B/C each propose lazy or dangerous exclusions; D has the only "(with caution)" hedge — a textbook nuance-as-correctness tell.
**Rewrite hint:** make all four conditional/qualified, so the player must compare specific kinds of code rather than picking the only careful option.

### iso 705, question 10
**Pattern:** keyword match — "complements" and "test quality"
**Question:** "Which complements coverage best to assess test quality?"
**Options:**
- A) Bundle size analysis — measures the production output size of the application's deployable artifacts
- B) Lint — measures whether the source code follows the team's style conventions and best practices
- C) Mutation testing — measures whether assertions actually catch deliberate code changes that mutate logic ← correct
- D) Static type checks — measure whether the code is internally consistent at compile time without running
**Tell:** Only C contains the word "assertions" — the core element of test quality. A/B/D measure other things explicitly.
**Rewrite hint:** distractors should all be plausibly about test quality (property-based testing, fuzz testing, contract testing), forcing a real comparison.

### iso 724 (Spain — Mutation testing), question 2
**Pattern:** caricature distractors
**Question:** "Stryker and PIT are mutation testing tools for which ecosystems respectively?"
**Options:**
- A) Both Stryker and PIT are JavaScript-only mutation testing libraries maintained by the same group
- B) Stryker (Go), PIT (Python): both languages have their own ports of the original mutation tools
- C) Stryker (Ruby), PIT (Rust): the names are remembered from competing announcements at conferences
- D) Stryker (JS/.NET/Scala via separate projects), PIT (JVM): each well-known in its ecosystem ← correct
**Tell:** A/B/C are obviously incorrect to anyone who's heard of either tool; D is the only plausible mapping. The trailing meta-comments in A/B/C ("the same group", "competing announcements at conferences") are filler.
**Rewrite hint:** pick three plausible-but-wrong ecosystem mappings (e.g., "Stryker (.NET), PIT (Go)") that require actual recall.

### iso 752 (Sweden — Performance), question 1
**Pattern:** trivial domain-knowledge giveaway via distractor self-disqualification
**Question:** "k6 scripts are typically authored in:"
**Options:**
- A) Groovy — a popular DSL for performance tests, especially in the Gatling ecosystem of tooling
- B) YAML — declarative configuration is the recommended way to describe scenarios in k6 tests
- C) Ruby — useful for DSL-style test definitions but not the language that k6 uses for scripting
- D) JavaScript — k6's primary scripting language with a sandboxed Node-like API surface available ← correct
**Tell:** A names a *different tool* (Gatling) and C ends with "not the language that k6 uses for scripting" — both self-disqualify. Only D claims to be the k6 language.
**Rewrite hint:** drop the self-disqualifying clauses; let the player rely on actual knowledge of k6.

### iso 504 (Morocco — TDD/BDD), question 1
**Pattern:** self-disqualifying distractors (multiple)
**Question:** "TDD's core cycle is:"
**Options:**
- A) Red-Green-Refactor — write a failing test, make it pass minimally, then clean up the code ← correct
- B) Plan-Build-Deploy — a generic delivery loop, not the specific micro-cycle that defines TDD
- C) Write-Test-Repeat — a colloquial summary that misses the explicit refactor step in TDD's loop
- D) Spec-Mock-Verify — a phrase used in mocking-heavy styles, not the canonical TDD micro-cycle
**Tell:** Every distractor contains an explicit "not the … TDD …" disqualifier inside its own text. Player picks the only option without a disqualifier.
**Rewrite hint:** present each acronym as if asserting itself, with no negation. Force the player to remember Red-Green-Refactor.

### iso 504, question 2
**Pattern:** self-disqualifying distractors (same construction)
**Question:** "BDD scenarios use which structured format?"
**Options:**
- A) Setup-Run-Teardown — describes test framework lifecycle, not the BDD scenario structure itself
- B) Plan-Execute-Verify — a generic process-style phrase, not the formal scenario structure of BDD
- C) Arrange-Act-Assert — closely related to BDD but is the unit-test convention rather than the BDD format
- D) Given-When-Then — the canonical BDD format expressing context, action, and expected outcome ← correct
**Tell:** Same pattern as q1. A/B/C all carry "not the … BDD …" disclaimers; D is the only one asserted positively.
**Rewrite hint:** remove the disqualifying tails and let each acronym stand on its own.

### iso 504, question 3
**Pattern:** caricature distractors
**Question:** "Which best distinguishes TDD from BDD?"
**Options:**
- A) They are identical practices and the names are simply interchangeable across different communities
- B) BDD is uniformly faster than TDD because Gherkin scenarios compile down to lighter-weight test runners
- C) TDD applies only to backend code while BDD applies only to user-facing front-end components in practice
- D) TDD focuses on developer-level tests; BDD emphasizes shared behavior specs co-authored with stakeholders ← correct
**Tell:** A "identical practices", B "uniformly faster", C "only to backend"/"only to user-facing" — all absurd absolutes. D is the only nuanced answer.
**Rewrite hint:** distractors should be near-distinctions ("TDD focuses on outside-in design while BDD focuses on inside-out", reversed), forcing a real differentiation.

### iso 504, question 9
**Pattern:** trivial outlier in NOT question
**Question:** "Which is NOT a recommended use of BDD?"
**Options:**
- A) Capturing acceptance criteria collaboratively with product, QA, and engineering during the design phase
- B) Defining executable specifications that double as documentation of the system's intended behavior
- C) Aligning developers and product on behavior using a shared, plain-language description of features
- D) Replacing all unit tests with Gherkin scenarios so every behavior is described through the BDD layer ← correct
**Tell:** A/B/C all describe collaboration/shared-spec value. D describes an absolutist "replace all" — a recurring giveaway pattern in this file.
**Rewrite hint:** replace D with a more credible misuse ("Driving low-level method tests in Gherkin syntax").

### iso 674 (San Marino — Accessibility), question 7
**Pattern:** trivial outlier in NOT question
**Question:** "Which is NOT a typical screen reader used for testing?"
**Options:**
- A) NVDA — free Windows screen reader, widely used by both end-users and accessibility testers
- B) Wireshark — network protocol analyzer, unrelated to screen-reader testing on any platform ← correct
- C) JAWS — long-running commercial Windows screen reader, often required for enterprise testing
- D) VoiceOver — built-in macOS and iOS screen reader, the default on Apple platforms for testing
**Tell:** Wireshark is one of the most famous non-accessibility tools in software. The "unrelated to screen-reader testing" tail confirms it.
**Rewrite hint:** pick a more obscure non-screen-reader ("Orca on Linux — actually a screen reader" trick, or "AccessKit", etc.) requiring genuine knowledge.

### iso 674, question 8
**Pattern:** self-disqualifying distractors
**Question:** "WCAG AA contrast ratio for normal-sized text is at least:"
**Options:**
- A) 2:1 — too low for AA; this is below the minimum required by the WCAG 2.1 specification
- B) 4.5:1 — the AA minimum required for normal-sized body text under the WCAG specification ← correct
- C) 3:1 — the AA minimum for large text and graphical components, but not for normal-sized text
- D) 7:1 — the AAA target for normal-sized text, exceeding the AA minimum required by the spec
**Tell:** Each distractor explicitly describes itself as "too low / for large text / AAA, not AA". The text answers itself.
**Rewrite hint:** present each ratio without commentary. Forces actual recall.

### iso 788 (Tunisia — CI), question 7
**Pattern:** trivial outlier in NOT question
**Question:** "Which is NOT a good reason to retry tests automatically?"
**Options:**
- A) A known transient network blip that recent CI improvements have not yet completely mitigated upstream
- B) To complete release pipelines on schedule for time-sensitive deploys with operator approval and review
- C) To hide test flakiness from developers so the team can ignore underlying instability in the suite ← correct
- D) To handle external sandbox throttling where the third-party service legitimately returns rate-limit errors
**Tell:** C openly proposes "hide test flakiness so the team can ignore underlying instability" — no reader would ever endorse that. The other three sound responsible.
**Rewrite hint:** make C sound legitimate-but-misguided ("To keep the green-build streak intact for the engineering dashboard").

---

## observability.ts

### iso 508 (Mozambique — Logging), question 5
**Pattern:** self-disqualifying distractor in NOT question
**Question:** "Which is NOT a typical log enrichment?"
**Options:**
- A) Trace id — added so individual log lines can be joined into a distributed trace later
- B) Disk free percentage on the host where the log was emitted — host metric, not a log field ← correct
- C) User agent for HTTP requests — helpful when triaging client-side issues from log data
- D) Build version — added so a regression can be traced back to a specific release tag fast
**Tell:** B literally ends "host metric, not a log field". The answer is given.
**Rewrite hint:** strip B's explanation; present "Free disk percentage" as just another candidate enrichment.

### iso 508, question 6
**Pattern:** three caricatures
**Question:** "Logging PII like raw credit card numbers is dangerous because:"
**Options:**
- A) Stores typically retain logs and grant broad access, which expands the compliance scope ← correct
- B) It can crash structured loggers when the numeric field exceeds the configured precision
- C) JSON cannot represent very large numbers without losing precision in many serializers
- D) Symmetric encryption applied at the sink eventually gets broken by patient adversaries
**Tell:** B/C/D are technical-sounding but irrelevant to why PII logging is dangerous. A is the only privacy-framed answer to a privacy question.
**Rewrite hint:** all four should be plausible privacy/risk framings ("violates PCI DSS clause X", "logs are often shipped to vendors with weaker controls", etc.).

### iso 508, question 10
**Pattern:** three caricatures
**Question:** "Which sampling strategy keeps long-tail errors visible?"
**Options:**
- A) Tail-based or error-biased sampling that preserves all errors and a fraction of successes ← correct
- B) Random uniform sampling at 1% — drops 99% of every category, including the rare errors
- C) Disable sampling entirely and ship every event at full volume regardless of operating cost
- D) Sample only the successful events while dropping errors to reduce noise on dashboards
**Tell:** B/C/D each explicitly describe their own failure mode ("drops the rare errors", "regardless of operating cost", "dropping errors"). Only A asserts a viable strategy.
**Rewrite hint:** drop the self-disqualifying clauses; let each strategy stand neutrally.

### iso 562 (Niger — Metrics), question 4
**Pattern:** self-disqualifying distractors + lone-vulnerable
**Question:** "Which label choice is dangerous?"
**Options:**
- A) method=GET — bounded enumeration of HTTP verbs is a safe and useful label dimension
- B) status_code=200 — small finite domain of status codes, safe to expand into per-code series
- C) user_id (unbounded) — creates one time series per user, exploding cardinality in storage ← correct
- D) endpoint=/orders — controlled by the application's route table, bounded by code, safe
**Tell:** A/B/D each say "safe" / "bounded" inside the option text; C says "unbounded" and "exploding cardinality". Pure sentiment match against "dangerous".
**Rewrite hint:** describe each label dimension neutrally with size hints ("user_id (per-user series)" vs. "endpoint (per-route series)") and let the player judge cardinality.

### iso 646 (Rwanda — Dashboards), question 8
**Pattern:** three caricatures
**Question:** "Alert fatigue is mitigated by:"
**Options:**
- A) Reducing alert volume, deduplicating related signals, and ensuring each alert is actionable ← correct
- B) Increasing alert thresholds at random until the page count drops to an acceptable level
- C) Adding more notification channels so each alert reaches more people simultaneously
- D) Removing the on-call rotation entirely and relying on customer reports for outages
**Tell:** B/C/D are punchlines; only A is a real engineering response. Player picks by elimination.
**Rewrite hint:** distractors should propose half-good ideas ("page only the primary on-call", "auto-resolve alerts that flap within 5 minutes").

### iso 646, question 9
**Pattern:** trivial outlier in NOT question
**Question:** "Which is NOT a typical Grafana data source?"
**Options:**
- A) Prometheus — first-class data source used widely for time-series metric queries
- B) Loki — Grafana Labs' log aggregator, integrated tightly with Grafana visualizations
- C) Tempo — Grafana Labs' tracing backend, also integrated as a first-class data source
- D) DHCP — a network address-assignment protocol with no native Grafana integration ← correct
**Tell:** DHCP is a network protocol, not anything that could be a data source. Trivial outlier.
**Rewrite hint:** pick an actual database/store that lacks a Grafana data source plugin (or pick a *fictional* but plausible plugin name) so the player has to know the ecosystem.

### iso 694 (Sierra Leone — Probes), question 5
**Pattern:** self-disqualifying distractor; cross-question reinforcement
**Question:** "Which is FALSE about probe endpoints?"
**Options:**
- A) They should be lightweight so they don't add measurable load to the running application
- B) They should respond quickly to avoid timing out and being misinterpreted as failures
- C) They should not require authentication so the kubelet can call them without credentials
- D) They must include checks of every external dependency the application depends on ← correct
**Tell:** Earlier in the same iso (q3) the explicit lesson is "coupling liveness to a database probe causes restart loops". By the time the player reaches q5, "every external dependency" is the obvious wrong answer.
**Rewrite hint:** replace D with a more credible-sounding falsehood ("They should always return JSON for parseability by the kubelet").

### iso 706 (Somalia — APM), question 6
**Pattern:** three caricatures
**Question:** "Custom telemetry should typically be:"
**Options:**
- A) Mixed with PII when convenient so customer-specific debugging is easier from a single span
- B) Free-form strings emitted from anywhere in code so developers can express anything quickly
- C) Validated for cardinality and named consistently across services using a shared convention ← correct
- D) Emitted only at DEBUG level so it is always sampled out in production-grade environments
**Tell:** A "mixed with PII", B "free-form anywhere", D "always sampled out" are all proposals no engineer would defend. C is the only normal answer.
**Rewrite hint:** make distractors describe trade-offs ("emitted as resource attributes rather than span attributes", "validated only at the collector").

### iso 706, question 8
**Pattern:** self-disqualifying distractors
**Question:** "Which is a LIMITATION of APM auto-instrumentation?"
**Options:**
- A) It always requires source code changes, which conflicts with the term 'auto-instrumentation'
- B) It cannot see custom in-memory work without manually added spans wrapping the code paths ← correct
- C) It blocks deployments because instrumentation injection is incompatible with rolling releases
- D) It cannot record exceptions because the runtime hides exception stacks from instrumentation
**Tell:** A literally contains "conflicts with the term 'auto-instrumentation'" — a self-disqualifier. C/D state things experienced engineers would reject. B reads as the only honest limitation.
**Rewrite hint:** drop A's meta-commentary and propose plausible limits ("It cannot instrument code that runs before the agent attaches").

### iso 728 (South Sudan — Correlation ID), question 1
**Pattern:** three caricatures
**Question:** "A correlation ID is best generated:"
**Options:**
- A) At each service independently so every hop owns its own identifier for traceability
- B) Inside the database so the storage layer is authoritative for cross-request identifiers
- C) At the edge or entry point of the request, then propagated through every downstream hop ← correct
- D) Inside the logger only so it appears in log lines without being sent over the network
**Tell:** A defeats the purpose, B is architecturally absurd, D defeats the purpose. C is the only answer that matches what "correlation" means.
**Rewrite hint:** distractors should be plausible variants — "at the API gateway only", "at the first authenticated layer" — forcing finer judgement.

### iso 728, question 5
**Pattern:** self-disqualifying distractor in NOT question
**Question:** "Which is NOT a typical correlation ID format?"
**Options:**
- A) UUID v4 — random 128-bit identifier with negligible collision probability across services
- B) Email address of the requesting user — PII and not unique per request; a bad fit always ← correct
- C) Snowflake-like ID — time-ordered 64-bit identifier popular in high-throughput systems
- D) 32-hex W3C trace ID — the 16-byte trace identifier defined by the W3C Trace Context spec
**Tell:** B's tail "PII and not unique per request; a bad fit always" explicitly disqualifies it.
**Rewrite hint:** drop the tail and let "Email address" stand on its own.

### iso 728, question 9
**Pattern:** self-disqualifying distractor
**Question:** "A poor practice for correlation IDs is:"
**Options:**
- A) Using user PII (name, email, account number) as the correlation ID — privacy and uniqueness ← correct
- B) Generating one per incoming request when the caller did not include any identifier already
- C) Storing them on every log entry as a structured field so search can join across services
- D) Sending them as standard headers like X-Correlation-ID so intermediaries can pass them on
**Tell:** A's "— privacy and uniqueness" tag flags it as bad. B/C/D are textbook recommended practices and read as such.
**Rewrite hint:** strip the tag from A; make B/C/D each contain a subtle flaw the player must spot.

### iso 748 (Eswatini — Log retention), question 4
**Pattern:** three caricatures
**Question:** "Which is the safest sampling rule?"
**Options:**
- A) Sample every event uniformly at 50%, dropping half of every level including errors and warnings
- B) Drop only error-level logs because they tend to be the noisiest signal in modern systems
- C) Keep every error and warning, and a fixed fraction of routine success events from hot paths ← correct
- D) Sample only after midnight when traffic is lower, so peak-hour data is captured in full
**Tell:** A/B explicitly drop errors; D limits to off-peak. Each contains its own reason for being wrong. C is the only sane answer.
**Rewrite hint:** propose competing valid strategies ("priority sampling by service tier", "deterministic by trace ID").

### iso 748, question 7
**Pattern:** self-disqualifying distractor in NOT question
**Question:** "Which is NOT a typical reason to lower retention?"
**Options:**
- A) Cost savings on storage and indexing infrastructure across the log aggregation pipeline
- B) Privacy minimization to reduce the window in which sensitive data is held by the platform
- C) Faster index performance, since smaller corpora are typically faster to search interactively
- D) Audit requirements — audits usually push retention upward, not downward, in regulated industries ← correct
**Tell:** D explicitly contains "audits usually push retention upward, not downward" — the answer is in the option.
**Rewrite hint:** trim D to "Audit requirements" and let the player reason from there.

### iso 748, question 9
**Pattern:** three caricatures
**Question:** "Encrypting logs at rest is important because:"
**Options:**
- A) Encryption compresses logs as a side effect, which reduces storage cost over the retention window
- B) Logs frequently contain sensitive context that would be useful to an attacker who accessed them ← correct
- C) Encryption boosts ingestion throughput by serializing the entries into a more efficient format
- D) Encryption is required by the HTTP specification for any log transmitted over the public internet
**Tell:** A/C/D are technically false (encryption does not compress / boost throughput / appear in HTTP spec). B is the only answer that matches "important" with a real reason.
**Rewrite hint:** propose plausible-but-secondary reasons ("required by SOC 2 controls", "limits blast radius of a stolen backup").

### iso 748, question 10
**Pattern:** three caricatures
**Question:** "A sound retention policy includes:"
**Options:**
- A) Retention forever, since it is easier to keep everything than to decide what to discard
- B) An unwritten rule per team that operators apply by hand whenever they remember to do so
- C) Documented duration per data class, a defined deletion procedure, and audit of execution ← correct
- D) Deletion only when an incident reveals that data is consuming too much storage capacity
**Tell:** A/B/D are punchlines. Only C describes a real policy.
**Rewrite hint:** all four should describe real-looking policy variants with subtle gaps.

### iso 894 (Zambia — Chaos), question 3
**Pattern:** self-disqualifying distractor in NOT question
**Question:** "Which is NOT a typical chaos experiment fault?"
**Options:**
- A) Node termination — abruptly removing capacity to test workload rescheduling and recovery
- B) Latency injection — adding delay to dependencies to test timeout and retry behaviors
- C) Database schema migration — a routine deployment activity, not a fault for chaos testing ← correct
- D) Network partition — splitting the cluster to test split-brain handling and quorum failures
**Tell:** C's tail "a routine deployment activity, not a fault" answers the question inside the option.
**Rewrite hint:** trim C to just "Database schema migration" and let the player place it.

### iso 894, question 5
**Pattern:** three caricatures
**Question:** "Game days complement automated chaos by:"
**Options:**
- A) Removing automation entirely from the chaos program so every fault is injected manually
- B) Letting humans practice incident response with realistic scenarios that the team designed ← correct
- C) Disabling alerts during the exercise so responders are not distracted by real-time noise
- D) Skipping postmortems so the team can return to feature work the moment the day ends
**Tell:** A/C/D are all explicit anti-practices. B is the textbook description. Pure caricature distraction.
**Rewrite hint:** propose three real-but-not-best benefits ("Producing video recordings used for onboarding", "Generating new alerts to add to runbooks").

### iso 894, question 10
**Pattern:** lone "user impact" mention
**Question:** "Which metric most directly captures user impact during chaos?"
**Options:**
- A) Service-level indicators (SLIs) like success rate and end-user latency for critical journeys ← correct
- B) Disk IOPS on the underlying storage volumes used by the affected service's data layer
- C) Number of pods running across the cluster during the experiment's active fault window
- D) Cluster-wide CPU utilization averaged across all nodes for the duration of the experiment
**Tell:** B/C/D are infrastructure metrics; only A uses the phrase "end-user". Sentiment match against the stem's "user impact".
**Rewrite hint:** include a competing user-facing candidate (e.g., "Bounce rate measured by RUM during the experiment window").

### iso 716 (Zimbabwe — Synthetic monitoring), question 4
**Pattern:** three caricatures
**Question:** "Setting alert thresholds on synthetic checks requires:"
**Options:**
- A) Paging on a single failure of any probe to ensure the team reacts as quickly as possible always
- B) Tolerance for transient probe failures (e.g., N of M failures) to avoid waking on-call needlessly ← correct
- C) Removing all retries from the probe configuration so each failure produces its own alert directly
- D) Probing exactly once per day so the daily summary email contains every relevant signal at once
**Tell:** A "single failure → page always", C "remove all retries", D "once per day" are all unreasonable. B is the only on-call-friendly answer.
**Rewrite hint:** distractors should be plausible thresholding mistakes ("page after any 3 failures across any region", "use a 1-minute window in all cases").

---

## Summary

- **security.ts: 12 / 100 flagged**
- **testing-qa.ts: 17 / 150 flagged**
- **observability.ts: 18 / 100 flagged**

### Top recurring patterns

1. **Three caricatures + one professional answer.** By far the most common pattern, especially in observability and the iso 604 (secrets) cluster of security. Distractors propose practices no engineer would defend ("share break-glass creds in a wiki", "encrypt logs is HTTP-spec-required", "remove all retries from probes"). The correct option is identifiable as the only one that doesn't read as a punchline.

2. **Self-disqualifying option text.** Distractors carry a trailing clause that explicitly tells the player why they are wrong ("— host metric, not a log field", "— not the canonical TDD micro-cycle", "— audits usually push retention upward, not downward"). Or — equivalently — the *correct* answer carries a trailing tag that explicitly tells the player why it is right ("with caution and explicit code-review approval", "PII and not unique per request"). The TDD/BDD pair (iso 504 q1+q2) is a particularly stark example: every distractor literally negates itself.

3. **Sentiment mirror on superlative stems.** "MOST harmful", "WORST exposure", "BEST defense", "SAFEST rule": three options share one polarity and the answer is the lone outlier. This is the user's canonical pattern and recurs ~10 times across the three files (iso 600 q8, 604 q1, 858 q10, 562 q4, 706 q6, 748 q4, 748 q9, 748 q10, 894 q5, 716 q4).

4. **Trivial NOT-outliers.** "Which is NOT a …" stems often have one option that no developer would ever propose (Wireshark as a screen reader, DHCP as a Grafana source, "replace all unit tests with E2E"). Easy giveaway without subject knowledge.

5. **Keyword echo between stem and correct.** "Best layered defense" → "in layers". "User impact" → "end-user latency". "Complements" → "complement" repeated almost verbatim. The player can match by lexical overlap.

### Suggested remediation priorities

- **Strip self-disqualifying tails** from distractors first — this alone would neutralise the TDD/BDD set, the iso 728 set, the iso 748 set, and most of the observability "NOT" questions. It is a mechanical edit.
- **Replace caricature distractors** in the iso 604 cluster (Peru — secrets) and the iso 706 (Somalia — APM q6) cluster with plausible-but-flawed alternatives. These are the worst offenders in security and observability respectively.
- **Rewrite the canonical iso 600 q8** to neutralise the sentiment-mirror pattern, since it remains the user's reference case.
