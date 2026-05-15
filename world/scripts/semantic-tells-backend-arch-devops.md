# Semantic-tell audit — Backend Node.js + Architecture + DevOps & Cloud

Audited 500 questions across 3 files (backend-node.ts: 100, architecture.ts: 250, devops-cloud.ts: 150). Flagged 38 with potential semantic tells.

The bar applied: a player who has never heard of the topic could still match the correct option by tone or framing alone, because three distractors share an obviously-wrong shape that the question's own wording rules out.

## backend-node.ts

### iso 275 (Palestine — OAuth2/OIDC), question 6
**Pattern:** trivial domain knowledge / telltale qualifier
**Question:** "Which is NOT a standard OIDC scope?"
**Options:**
- A) openid, the required scope that triggers OIDC behavior on the auth server
- B) profile, the standard scope for basic profile claims such as name and locale
- C) email, the standard scope for the user's email address and verification status
- D) audit, a fabricated scope that does not appear in the OIDC core specification ← correct
**Tell:** The correct option literally calls itself "fabricated." A test-taker who skipped OIDC entirely picks D from the gloss alone.
**Suggestion:** Describe "audit" the way a real but plausible-looking scope would be described, e.g., "audit, used to grant access to login event history" — no self-confession.

### iso 275 (Palestine — OAuth2/OIDC), question 8
**Pattern:** sentiment mirror
**Question:** "Where should a confidential client store its client_secret?"
**Options:**
- A) In the SPA's local storage so the frontend can include it in every API call
- B) Hardcoded directly into the public JavaScript bundle served to the browser
- C) On a secure server-side component, never exposed to the browser or mobile app ← correct
- D) Inside the id_token's claims so that the resource server can read it on each call
**Tell:** "Confidential client" + "secure server-side, never exposed" lines up word-for-word. A/B/D explicitly mention browser/SPA/token; only C says "never exposed."
**Suggestion:** Make distractors describe server-side options too (e.g., "in the application's plaintext config file checked into the repo"), so the test is which server-side location is acceptable.

### iso 376 (Israel — API gateways), question 1
**Pattern:** sentiment mirror
**Question:** "Which responsibility is LEAST appropriate for an API gateway?"
**Options:**
- A) Authentication and rate limiting for traffic entering the platform
- B) Request routing and protocol translation between clients and services
- C) Implementing core domain business rules that belong inside services ← correct
- D) Centralized observability and propagation of tracing headers downstream
**Tell:** Option C contains its own justification: "that belong inside services." That phrase alone answers the question.
**Suggestion:** Drop the "that belong inside services" tail and describe C neutrally (e.g., "Computing per-customer pricing using domain rules").

### iso 398 (Kazakhstan — WebSockets/Socket.io), question 8
**Pattern:** sentiment mirror
**Question:** "Which is the SAFEST way to authenticate Socket.io connections?"
**Options:**
- A) Send credentials in the first event sent by the client immediately after the connection is established with the server
- B) Trust the client IP address as the identity, relying on network ACLs and firewall rules to prevent spoofing attacks
- C) Validate a signed token during the handshake (via auth payload) and reject the upgrade if invalid ← correct
- D) Use a fixed shared secret embedded directly in the connection URL as a query parameter on every reconnect attempt
**Tell:** Only C uses positive security language ("signed token", "reject if invalid"). A/B/D each contain a self-confessing red flag ("trust IP", "fixed shared secret", "first event sent" — i.e. after the connection is already up).
**Suggestion:** Make distractors sound defensible too — e.g. "TLS client certs pinned per app" vs. "rotating shared secret in a cookie" — so the player has to know what "safest" means here.

### iso 398 (Kazakhstan), question 10
**Pattern:** trivial domain knowledge
**Question:** "Which is NOT a real Socket.io feature?"
**Options:**
- A) Automatic reconnection with configurable exponential backoff after disconnects
- B) Rooms and namespaces for organizing and isolating groups of connected sockets
- C) Built-in end-to-end encryption between client and server beyond standard TLS ← correct
- D) Acknowledgement callbacks per event so emitters can detect successful delivery
**Tell:** "Built-in end-to-end encryption beyond standard TLS" is the universal red flag — anyone with any web background flags it as the made-up one without knowing Socket.io at all.
**Suggestion:** Pick a feature that sounds real but isn't (e.g., "Per-event compression negotiated at handshake"), keeping all four within plausibility.

### iso 417 (Kyrgyzstan — Serverless), question 1
**Pattern:** lone-difference correct
**Question:** "Which is the BEST mitigation for serverless cold starts on a latency-sensitive endpoint?"
**Options:**
- A) Increase the function's maximum timeout so cold starts have more time to complete fully
- B) Disable VPC integration once and then immediately re-enable it to clear cold start caches in the runtime
- C) Switch the request and response payload from JSON to XML to reduce parsing overhead in the handler
- D) Use provisioned concurrency or always-ready instances so initialization happens off the request path ← correct
**Tell:** A/B/C are obviously absurd to anyone reading carefully ("re-enable to clear caches", "JSON→XML"). Only D sounds like real engineering. No domain knowledge required.
**Suggestion:** Use plausible mitigations as distractors (e.g., "shrink the deployment package", "move auth lookups to a layer", "warm via scheduled pings") — all real options with trade-offs.

### iso 417 (Kyrgyzstan), question 9
**Pattern:** sentiment mirror
**Question:** "Which is NOT a typical serverless anti-pattern?"
**Options:**
- A) Heavy fan-out from one function to many with no concurrency limits, causing downstream overload
- B) Calling another function synchronously and waiting for its response, paying for both at the same time
- C) Storing in-memory state in module scope and expecting it to survive across distinct invocations
- D) Using environment variables for non-secret configuration values consumed once at function startup ← correct
**Tell:** Each of A/B/C names a pathology in its own text. D is the only one written neutrally with no "causing X", "expecting Y", "paying for Z" tail.
**Suggestion:** Either trim the editorial tails from A/B/C, or phrase D with an apparent pitfall ("Using environment variables, which are visible in process listings...") so it doesn't stand out by tone.

### iso 422 (Lebanon — gRPC), question 3
**Pattern:** sentiment mirror / "all of the above"
**Question:** "Which streaming pattern is supported by gRPC?"
**Options:**
- A) Unary only, the standard one-request/one-response model and nothing more
- B) Server streaming only, where the client sends one request and gets back a stream of responses
- C) Client streaming only, where the client sends many requests and gets back a single response
- D) All four patterns: unary, server, client, and fully bidirectional streaming ← correct
**Tell:** Each distractor self-limits with "only". D is the catch-all. Anyone reading the test-taker rule "when options say 'only' and one says 'all', pick 'all'" gets it.
**Suggestion:** Drop the "only" qualifier from the distractors and make them claim subsets that overlap (e.g., "unary and server streaming, but not client-streaming"), so a knowledge check is required.

### iso 760 (Syria — GraphQL), question 6
**Pattern:** sentiment mirror
**Question:** "Which is the WORST place to put authorization logic in GraphQL?"
**Options:**
- A) Inside each resolver per field where the data is actually fetched
- B) Via schema directives that wrap resolvers with declarative checks
- C) Hardcoded into the HTTP transport layer with no awareness of fields or types ← correct
- D) In a dedicated policy module that resolvers call for each protected operation
**Tell:** "no awareness of fields or types" is a self-described flaw. A/B/D each describe a reasonable architectural choice; C describes a deficiency.
**Suggestion:** Make C describe a real but bad practice without confessing — e.g., "At the API gateway, accepting any authenticated principal as authorized for any query."

### iso 760 (Syria — GraphQL), question 7
**Pattern:** trivial domain knowledge
**Question:** "What is the role of the 'info' argument passed to a resolver?"
**Options:**
- A) It contains the current user identity extracted from the incoming HTTP request headers
- B) It is the GraphQL schema instance that was loaded from the SDL files at server startup
- C) It carries field-level execution info, the AST of the selection, and path data ← correct
- D) It is the parent object whose field is currently being resolved during this execution
**Tell:** "info" + "execution info" — pure word-match.
**Suggestion:** Strip the word "info" from option C's gloss ("It carries the AST of the current selection, the field path, and execution metadata").

### iso 792 (Turkey — REST), question 10
**Pattern:** sentiment mirror
**Question:** "Which is the MOST important downside of HATEOAS in practice?"
**Options:**
- A) It violates the stateless constraint that the REST architectural style explicitly requires of every interaction
- B) Browsers cannot parse hypermedia link relations from JSON responses without an additional client-side library
- C) It can only be implemented when both the server and intermediaries are running HTTP/2 or newer protocols
- D) Most clients ignore embedded links and hardcode URLs anyway, paying the cost without the benefit ← correct
**Tell:** A/B/C are each easily-dismissed technical falsehoods (HATEOAS is stateless, browsers can parse links, no HTTP/2 dependency). Only D is a real critique. Player picks D without any HATEOAS knowledge.
**Suggestion:** Replace falsehoods with real trade-offs — "Increases payload size noticeably on link-heavy resources", "Requires servers to know URI templates of every linked resource", etc.

### iso 795 (Turkmenistan — CORS), question 6
**Pattern:** sentiment mirror
**Question:** "Setting CORS Access-Control-Allow-Origin: * together with credentials..."
**Options:**
- A) Is the recommended secure default for APIs that accept browser-based authenticated requests
- B) Bypasses CORS preflight requests entirely, allowing any method or header without OPTIONS calls
- C) Only works over HTTP/2 multiplexed connections, since HTTP/1.1 strips credentials on cross-origin calls
- D) Is rejected by browsers because credentialed requests require a specific origin, not a wildcard ← correct
**Tell:** Stem's phrasing ("* together with credentials") signals a problem. Only D matches that valence; A says "recommended", B/C make up unrelated mechanisms.
**Suggestion:** Have a distractor that also describes problem behavior but inaccurately ("Causes the browser to silently strip the cookies before sending, breaking auth"), forcing the player to know the actual failure mode.

### iso 860 (Uzbekistan — Queues), question 10
**Pattern:** lone-difference correct / trivial knowledge
**Question:** "A consumer wants 'exactly-once' processing of Kafka messages. What pattern is required?"
**Options:**
- A) Set auto.commit=true on the consumer and rely on Kafka to deduplicate processed records
- B) Switch from Kafka to RabbitMQ, which provides exactly-once delivery semantics natively on every queue
- C) Reduce the topic to a single partition so the consumer never sees the same message twice in parallel
- D) Use idempotent processing plus transactional writes, atomically committing offsets and sink output ← correct
**Tell:** A/B/C each contain an obvious falsehood any backend dev catches ("RabbitMQ has exactly-once", "single partition = no duplicates"). D is the only technically literate option.
**Suggestion:** Have plausible-but-wrong distractors — e.g., "Enable Kafka's exactly_once.v2 producer flag and rely on the broker alone to dedupe consumers" — that need real understanding to reject.

## architecture.ts

### iso 024 (Angola — n-tier), question 2
**Pattern:** sentiment mirror
**Question:** "In an n-tier app, the UI typically does NOT..."
**Options:**
- A) Call the application or service layer to perform any operation that has been requested by the end user
- B) Render views that present the underlying data to the user in their preferred form and locale on the screen
- C) Reach directly into the data layer, bypassing the service layer that orchestrates work ← correct
- D) Validate the basic shape of input before submitting it to the layer immediately below for further processing
**Tell:** A/B/D describe sanctioned UI behavior. C is the only one that names a violation ("bypassing"). The question stem's "does NOT" lines up with C's "bypassing."
**Suggestion:** Have C describe a gray-area behavior that *might* be acceptable (e.g., "Format dates and currency before display, duplicating logic the data layer also performs"), so the test requires knowing which is actually disallowed.

### iso 132 (Cabo Verde — API-First), question 2
**Pattern:** lone-difference correct
**Question:** "Which is NOT typically generated from an OpenAPI spec?"
**Options:**
- A) Server stubs generated in the team's chosen language for implementing each endpoint defined in the spec
- B) Strongly typed client SDKs generated in multiple languages for callers of the API across the entire organization
- C) Domain business rules that describe how the data model behaves in the underlying application logic ← correct
- D) Interactive API documentation that lets a reader try each endpoint live from a browser interface in the docs site
**Tell:** A/B/D all describe transport-layer artifacts ("stubs", "SDKs", "docs"). C describes *domain logic* — an obvious category mismatch. Player picks C from the noun mismatch alone.
**Suggestion:** Use another transport-adjacent thing that *isn't* generated (e.g., "Database migration files matching the response schemas"), keeping the noun in the same category.

### iso 132 (Cabo Verde — API-First), question 7
**Pattern:** trivial domain knowledge / telltale qualifier
**Question:** "Which is FALSE about API-first?"
**Options:**
- A) It enables parallel work between frontend and backend teams while the spec evolves under review
- B) It encourages contract reviews handled much like code reviews on changes to the OpenAPI document
- C) It completely eliminates the need for integration tests because the spec covers every interaction case ← correct
- D) It supports SDK generation across languages used by callers of the API across the organization at scale
**Tell:** "Completely eliminates the need for integration tests" — universal red flag phrasing. Anyone trained to distrust absolute claims picks C.
**Suggestion:** Make C subtle ("Removes the need for a per-endpoint changelog, since git history covers it") so the falsehood is domain-specific, not stylistic.

### iso 140 (Central African Republic — Service mesh), question 4
**Pattern:** sentiment mirror (false-claim flavor)
**Question:** "Which is FALSE about service meshes?"
**Options:**
- A) They can enforce mutual TLS between services automatically without any application-level code changes anywhere in the codebase
- B) They emit standardized telemetry including metrics, traces, and access logs for every observed request across the entire platform
- C) They eliminate the need for application-side retries or timeouts in any service that participates in the mesh ← correct
- D) They can implement traffic splitting for canaries by weighting upstream destinations from a control plane configuration object
**Tell:** "Eliminate the need" is the absolute-language tell. A/B/D are measured; C is sweeping.
**Suggestion:** Replace with a measured-sounding falsehood ("They handle outbound retries at the proxy level, so application-side retry budgets are usually safe to disable").

### iso 174 (Comoros — Resilience), question 4
**Pattern:** trivial domain knowledge (no question knowledge needed — just metaphor)
**Question:** "A bulkhead pattern is most analogous to..."
**Options:**
- A) A ship's watertight compartments that prevent one flood from sinking the entire vessel at sea ← correct
- B) A heavy anchor that holds the ship in place during storms and prevents drift across the seabed
- C) A large sail that captures wind and propels the ship forward through the water at higher speeds
- D) An incoming wave hitting the bow of the ship and breaking against the hull during a journey
**Tell:** The English word "bulkhead" itself means a watertight wall. The question is a vocab question; no architecture knowledge needed.
**Suggestion:** Drop this question or rephrase to ask about the pattern's behavior in code/runtime (already covered well by Q7 in this pool).

### iso 174 (Comoros), question 5
**Pattern:** absolute language / trivial
**Question:** "Which is FALSE about retrying?"
**Options:**
- A) Retrying non-idempotent operations is dangerous without using idempotency keys to deduplicate them at the receiving service
- B) Retries can amplify load during incidents and cause retry storms that worsen the underlying failure mode of the system
- C) Retries always improve the observed success rate of a request, regardless of the underlying cause of failure ← correct
- D) Retry budgets are useful to bound the total aggregate retry traffic that a client can issue per unit of wall-clock time
**Tell:** "Always improve, regardless of the underlying cause" — absolute-language flag. Picks itself.
**Suggestion:** Make C plausibly wrong, e.g., "Retries are usually safe on idempotent GET requests because the response is cached at the client."

### iso 262 (Djibouti — Strangler Fig), question 4
**Pattern:** absolute language
**Question:** "Which is FALSE about Strangler Fig?"
**Options:**
- A) It enables incremental migration with continuous delivery throughout the lifetime of the project's rollout
- B) Both the old and the new systems run side by side during the migration period, with traffic split between them
- C) Routing decisions can be made per endpoint, per tenant, or per feature flag, depending on the configuration
- D) It requires shutting down the legacy system completely on day one of the migration before any new work begins ← correct
**Tell:** "Shutting down the legacy on day one" contradicts the pattern's entire name — even someone who has only read the pattern's title (literally above the question) gets D.
**Suggestion:** Pick a subtler falsehood, e.g. "It requires all routing to happen at the DNS layer because path-based routing cannot guarantee per-user stickiness."

### iso 262 (Djibouti), question 10
**Pattern:** lone-difference correct / trivial domain knowledge
**Question:** "The pattern's name evokes..."
**Options:**
- A) A planetary collision in which two large bodies merge into a single body over a long astronomical timescale
- B) A botanical fertilizer applied to crops to make them grow significantly faster than they would otherwise grow
- C) A reptile native to the tropical regions of the world, named for its appearance rather than any behavior
- D) A vine that gradually replaces its host tree from the outside in, eventually taking over the host completely ← correct
**Tell:** "Strangler Fig" — D is the only botanical strangler. This is an English vocab quiz, not an architecture question.
**Suggestion:** Either remove this question or make all four answer choices vine/plant variants so the player has to know the specific species.

### iso 266 (Gabon — ACL), question 6
**Pattern:** absolute language
**Question:** "Which is FALSE about ACLs?"
**Options:**
- A) They add a translation cost on every cross-context call that flows through the ACL between the two systems on each request
- B) They isolate the impact of changes on either side of the boundary from impacting the model on the other side of the architectural seam
- C) They are free at runtime and add no measurable latency to any request that crosses the bounded-context boundary ← correct
- D) They protect the canonical model of the new bounded context from being warped by the legacy system's concepts at every interaction point
**Tell:** "Free at runtime and add no measurable latency" — contradicts A within the same question. Picks itself.
**Suggestion:** Use a subtler falsehood, e.g., "They are usually implemented as code generators from the legacy schema, with no hand-written mapping rules."

### iso 270 (Gambia — Message vs request), question 7
**Pattern:** lone-difference correct
**Question:** "Which is NOT a typical drawback of message-driven systems?"
**Options:**
- A) Observability becomes significantly harder because flows are not a single trace through one process and one transport at once over the wire
- B) Out-of-order messages must be handled by the consumer, since the broker generally cannot guarantee ordering across multiple partitions or topics at once
- C) Eventual consistency can complicate the user experience whenever users expect to see their own actions reflected immediately on screen at all times
- D) Compile-time, type-safe per-call return values delivered to the caller in the same process and stack frame as the call ← correct
**Tell:** A/B/C all describe pain. D describes a *benefit* of a different (request-driven) style; it doesn't even parse as a drawback. The mismatch alone signals it.
**Suggestion:** Have D describe something that is sometimes-but-not-typically a drawback (e.g., "Vendor lock-in to a specific broker's wire protocol") — same shape as the others.

### iso 288 (Ghana — Event-driven), question 2
**Pattern:** trivial domain knowledge
**Question:** "Which is NOT a typical event broker?"
**Options:**
- A) Apache Kafka, the widely deployed distributed log used for high-throughput event streaming...
- B) NATS, the lightweight cloud-native messaging system used for many publish/subscribe...
- C) Amazon EventBridge, the managed event bus offered by AWS...
- D) etcd, the strongly consistent distributed key-value store used as the Kubernetes control plane's backing data store ← correct
**Tell:** D's gloss literally calls it a "key-value store," not a broker. The other three glosses contain "log/messaging/event bus." Word-match.
**Suggestion:** Pick a borderline tool (e.g., "Redis Pub/Sub", "ZeroMQ") and describe it neutrally so the test is whether it qualifies as a broker.

### iso 288 (Ghana), question 6
**Pattern:** absolute language
**Question:** "Which is FALSE about event-driven systems?"
**Options:**
- A) They naturally decouple producers and consumers along their respective release and scaling axes over time in production
- B) They scale fan-out across many independent consumers reasonably well...
- C) They guarantee global ordering across every topic in the broker by default, regardless of partitioning choices ← correct
- D) They tolerate downstream slowness through queuing inside the broker...
**Tell:** "Guarantee... regardless of partitioning choices" — absolute, sweeping. Reading skill alone gets it.
**Suggestion:** Make C subtler: "They typically rely on producer-side timestamps to recover global ordering after broker partitions are rebalanced."

### iso 384 (Ivory Coast — CQRS read models), question 4
**Pattern:** absolute language
**Question:** "Which is FALSE about read models?"
**Options:**
- A) Multiple read models can be derived from the same underlying event stream, each tailored to a particular use case
- B) Read models are usually tailored per query pattern, with one model per query rather than a single shared read model
- C) Read models must always use the same physical database as the write side of the system, sharing a single instance ← correct
- D) Read models can be optimized for specific query shapes, such as search, aggregation, or time-series-style lookups
**Tell:** "Must always... sharing a single instance" — sweeping. Picks itself.
**Suggestion:** Have C be subtler — "Read models must be expressed in SQL, since denormalized stores can't be replayed deterministically."

### iso 426 (Lesotho — Lake vs Warehouse), question 4
**Pattern:** lone-difference correct
**Question:** "Which is FALSE about data warehouses?"
**Options:**
- A) They typically use columnar storage for analytics workloads, which compresses well and scans efficiently per column across very large datasets
- B) They enforce a schema at load time, validating each incoming row against the target table's declared column types across every ingestion job
- C) They are well-suited to ad-hoc business-intelligence queries that aggregate over many rows and many columns at once across the warehouse's tables
- D) They are optimized for high-throughput single-row OLTP writes from many concurrent application servers in production ← correct
**Tell:** Every analytics-vs-OLTP question makes "warehouse is for OLTP" the obvious tell. The word "single-row OLTP writes" in a warehouse question screams "wrong."
**Suggestion:** Use a real warehouse-but-misstated property, e.g., "They typically support row-level updates with the same latency as OLTP databases under bursty write loads."

### iso 426 (Lesotho), question 9
**Pattern:** lone-difference correct
**Question:** "Which is FALSE about lakes?"
**Options:**
- A) They tend to be significantly cheaper per terabyte stored than the equivalent storage in a managed data warehouse
- B) They store data in any shape, including unstructured documents, semi-structured JSON, and structured CSV or Parquet
- C) They guarantee consistent query performance across many concurrent users, much like a managed data warehouse does ← correct
- D) They support multiple compute engines running queries on the same underlying files without any data duplication needed
**Tell:** C contradicts the universal lake stereotype ("variable/slow query perf") in language that sounds suspicious next to A/B/D's hedged claims.
**Suggestion:** Make C describe a benefit lakes sometimes have but not "guaranteed", e.g., "They keep all data in a single normalized schema by convention, simplifying analyst onboarding."

### iso 430 (Liberia — CAP), question 2
**Pattern:** absolute language
**Question:** "Which is FALSE about CAP?"
**Options:**
- A) Partition tolerance is not optional in real distributed systems that span multiple machines on a network connection
- B) CAP is a 'pick 3 of 3' trade-off in normal operation, meaning that every system can have all three simultaneously ← correct
- C) Most real systems choose AP (availability under partition) or CP (consistency under partition) explicitly by design
- D) CAP applies during a partition event, not during normal operation when the network is functioning as expected
**Tell:** Anyone who has seen the name "CAP" knows it's "pick 2 of 3", and B says "pick 3 of 3" — the joke is in the option itself.
**Suggestion:** Use a real CAP misconception (e.g., "CAP applies only to relational SQL databases; NoSQL stores are exempt").

### iso 466 (Mali — Versioning), question 1
**Pattern:** lone-difference correct
**Question:** "Which change is SAFELY backward-compatible in JSON REST APIs?"
**Options:**
- A) Removing a previously required field, since clients that depended on the field will see it disappear from responses
- B) Renaming an existing field, since a rename forces all of the existing clients to update to recognize the new field name
- C) Changing the declared type of a field from int to string, since older clients may parse the value differently or fail
- D) Adding a new optional response field that older clients are free to ignore without affecting their existing behavior ← correct
**Tell:** A/B/C each name a break inside their own justification ("disappear from responses", "forces all clients to update", "may parse differently or fail"). D is the only one whose justification matches the verb "safely backward-compatible".
**Suggestion:** Strip the justifications from A/B/C. Or make one of them sound safe ("Renaming a field to follow newer camelCase conventions internally — older clients still receive the original name via alias").

### iso 466 (Mali), question 9
**Pattern:** absolute language
**Question:** "Which is the BIGGEST risk of supporting many old versions?"
**Options:**
- A) DNS caching becomes unreliable across the supported versions, since each version is presumed to have its own DNS resolution path
- B) TLS performance degrades somehow whenever more than two API versions are supported simultaneously by the same backend code
- C) Maintenance burden and bug-surface area grow combinatorially with the number of supported versions over the project's lifetime ← correct
- D) The compression ratio of API responses increases dramatically with the number of versions supported, which is somehow undesirable
**Tell:** A/B/D all contain the word "somehow" or transparent nonsense (DNS/TLS unrelated to versioning). Player picks C as the only adult option without engaging the question.
**Suggestion:** Replace distractors with real but secondary costs (e.g., "Increased CDN cache fragmentation per version path", "Operations runbook drift between minor versions").

### iso 466 (Mali), question 10
**Pattern:** sentiment mirror
**Question:** "Which is the BEST practice for breaking changes?"
**Options:**
- A) Ship a parallel v2 path, support clients while they migrate, and then sunset v1 with adequate notice and deprecation headers ← correct
- B) Patch v1 in place silently with the new behavior, since clients are presumed to accept whatever the server returns to them
- C) Send a single-day notice email to all clients and then remove v1 immediately the following day with no further communication
- D) Use HTTP 410 Gone on v1 immediately the moment v2 is released, regardless of how many clients still depend on the v1 endpoints
**Tell:** A is measured ("adequate notice", "deprecation headers"); B/C/D each contain a transparent violation ("silently", "single-day", "regardless of how many"). Tone alone separates them.
**Suggestion:** Have a distractor describe a different *defensible* approach (e.g., "Roll forward in place but use a feature flag header that opts existing clients into v1 behavior") so the test is which defensible approach is best.

### iso 478 (Mauritania — Load balancing), question 4
**Pattern:** absolute language
**Question:** "Which is FALSE about failover?"
**Options:**
- A) Faster mean time to recovery generally beats heroic prevention efforts...
- B) Stateful failover requires replicating session state or other in-memory state across the failover nodes or a shared store
- C) DNS-based failover is instant for every client thanks to TTLs that can be set as low as zero seconds in modern resolvers ← correct
- D) Health checks should be conservative to avoid flapping...
**Tell:** "Instant for every client" — same flavor as "always", "regardless". TTL caching is widely known to be unreliable; the absolute claim is the giveaway.
**Suggestion:** Make C describe a real-sounding but wrong claim about DNS failover, e.g., "DNS-based failover uses anycast routing to reach the closest healthy site within tens of milliseconds."

### iso 624 (Guinea-Bissau — Pub/Sub vs queue), question 3
**Pattern:** absolute language
**Question:** "Which is FALSE?"
**Options:**
- A) Queues are great for parallelizing the SAME work across many consumers that share the load evenly across them
- B) Pub/sub is great for notifying many different SUBSYSTEMS of a single event that occurred somewhere upstream
- C) Pub/sub guarantees ordered delivery to all subscribers identically and in the same order across the platform ← correct
- D) Queues typically follow at-least-once semantics in the absence of explicit transactional configuration support
**Tell:** "Guarantees ordered delivery to all subscribers identically" — sweeping absolute. Picks itself.
**Suggestion:** Use a believable falsehood ("Pub/sub provides per-subscriber back-pressure signaling that pauses producers automatically").

### iso 854 (Burkina Faso — CQRS), question 4
**Pattern:** absolute language
**Question:** "Which is TRUE about eventual consistency in CQRS?"
**Options:**
- A) Reads in CQRS are always immediately consistent with the most recent writes... by construction
- B) Read projections may lag the write model by some interval; the UX must handle the staleness gracefully ← correct
- C) Eventual consistency is mathematically impossible whenever CQRS is used as the architectural style...
- D) Eventual consistency in CQRS requires gRPC as the transport protocol...
**Tell:** A/C/D each contain a screamingly absurd claim ("always immediately consistent", "mathematically impossible", "requires gRPC"). B is the only one with measured language. Detectable without reading the term "CQRS" at all.
**Suggestion:** Make distractors plausible-but-wrong ("Eventually-consistent reads converge within a fixed broker-configured 5-second window across all reasonable deployments").

## devops-cloud.ts

### iso 036 (Australia — Docker), question 4
**Pattern:** lone-difference correct
**Question:** "Pinning images by tag 'latest' is risky because..."
**Options:**
- A) Tags are mutable, so reproducibility is lost; prefer immutable digests or specific version tags ← correct
- B) The 'latest' tag historically points to older builds than the explicit semver tags do at any time
- C) The 'latest' tag does not support multi-arch manifests, breaking ARM-based deployment targets
- D) The 'latest' tag is always served encrypted while other tags fall back to plaintext transport
**Tell:** B/C/D are bizarre fabrications about behavior of "latest". A is the only sensible answer; reading-only solve.
**Suggestion:** Use real-but-secondary objections ("Image layer caches at runners can drift between nodes pulling 'latest' at different times").

### iso 090 (Solomon Islands — GitOps), question 3
**Pattern:** sentiment mirror
**Question:** "Which is FALSE about GitOps?"
**Options:**
- A) Rollback is equivalent to a git revert...
- B) Manual kubectl edits on the live cluster are encouraged as a fast way to apply temporary hotfixes in prod ← correct
- C) Audit trails come naturally from the git commit history...
- D) Pull-based reconciliation avoids the need to expose the cluster API server outwardly...
**Tell:** "Manual kubectl edits... encouraged" — runs counter to the entire GitOps premise, which is in the question title. The slogan "git is source of truth" alone solves it.
**Suggestion:** Use a subtler GitOps misconception ("Argo CD's auto-sync reconciles every 30 seconds regardless of webhook configuration, so missed webhooks are harmless").

### iso 090 (Solomon Islands), question 9
**Pattern:** absolute language
**Question:** "Which is FALSE about repos for GitOps?"
**Options:**
- A) Splitting the application code from its manifests avoids deploy loops...
- B) Maintaining one monorepo per cluster is strictly forbidden by every mainstream GitOps tool's documentation ← correct
- C) Environment-per-branch and environment-per-directory are both common, well-documented organizational patterns
- D) Manifests should ultimately come from version-controlled YAML, Kustomize overlays, or Helm chart sources
**Tell:** "Strictly forbidden by every mainstream tool's documentation" — the absolute language is the giveaway.
**Suggestion:** Use a softer fabrication ("Argo CD strongly recommends a single manifests repo per organization to keep RBAC simple").

### iso 184 (Cook Islands — Mesh observability), question 1
**Pattern:** lone-difference correct
**Question:** "Service mesh sidecars typically emit which telemetry without app changes?"
**Options:**
- A) Application-specific business metrics, such as the number of orders placed per minute or revenue collected during a time window
- B) JVM heap statistics from each workload, which is uniquely useful for tuning Java-based applications running in the mesh
- C) Disk IOPS metrics from each node that the workloads happen to be scheduled on, regardless of the application's actual storage usage
- D) L7 request rate, error rate, and duration metrics, plus optional access logs and distributed traces between services ← correct
**Tell:** The phrase "without app changes" disqualifies A (business) and B (JVM heap). C (disk IOPS) is obviously node-level not mesh. Only D is *network* telemetry. Pure category match.
**Suggestion:** Make distractors also be network-layer things the sidecar plausibly doesn't see ("L4 TCP retransmit counts from each underlay NIC") so the player has to know what the sidecar's vantage point exposes.

### iso 296 (Kiribati — Prometheus), question 7
**Pattern:** lone-difference correct
**Question:** "A histogram in Prometheus stores..."
**Options:**
- A) Just the minimum and maximum observed value over the interval, with no information about the median or percentiles
- B) Just averages across the scrape interval, with no information preserved about the distribution of the observations
- C) Just the most recent observed value, replacing any prior value on every scrape that produces a new observation
- D) Bucket counts plus _count and _sum, enabling percentile estimation via histogram_quantile() at query time later ← correct
**Tell:** A/B/C each say "just X" — explicitly hobbled. D is the rich-info option. The word "histogram" implies buckets; D is the only one that mentions them. Reading-only solve.
**Suggestion:** Make distractors describe alternative legitimate-sounding representations ("Quantile sketches such as t-digest, calculated server-side at scrape time").

### iso 296 (Kiribati), question 9
**Pattern:** absolute language
**Question:** "Which is FALSE about Grafana?"
**Options:**
- A) It supports many distinct data sources, including Prometheus, InfluxDB, Loki, and many SQL and NoSQL databases out of the box
- B) It provides templated variables for dashboards...
- C) It replaces the metrics storage backend entirely, so installing Grafana removes the need to run Prometheus at all in any cluster ← correct
- D) It supports alerting on queries and annotations on graphs...
**Tell:** "Replaces the storage backend entirely... in any cluster" — universal sweeping claim. Picks itself.
**Suggestion:** Make C a subtle misconception about Grafana's capabilities, not a category error.

### iso 520 (Nauru — Autoscaling), question 1
**Pattern:** absolute language
**Question:** "Which is FALSE about HPA?"
**Options:**
- A) It scales by CPU, memory, or custom metrics that are exposed to the Kubernetes metrics API by the cluster's adapter
- B) It cannot scale a Deployment below its configured minReplicas value, regardless of how low the observed load drops
- C) It reacts within milliseconds to sudden traffic spikes by spinning up new replicas immediately as the load increases ← correct
- D) It works alongside the Cluster Autoscaler, which separately adds nodes when scheduled Pods cannot fit on existing nodes
**Tell:** "Within milliseconds" + "immediately" — anyone who has worked with K8s for an hour knows HPA is slow. Even without that, the absolute-time language flags itself.
**Suggestion:** Make C subtler ("It can be configured to react to traffic spikes within ~10 seconds when its default sync period is reduced") — close but still wrong.

### iso 548 (Vanuatu — CI/CD), question 1
**Pattern:** sentiment mirror
**Question:** "Which is FALSE about CI/CD?"
**Options:**
- A) Continuous Integration aims at fast, automatic feedback...
- B) Continuous Delivery makes every change deployable to production, even if it is not auto-deployed
- C) Continuous Deployment requires manual approval before every production release without exception ← correct
- D) Trunk-based development pairs well with CI because short-lived branches reduce integration friction
**Tell:** "Continuous Deployment requires manual approval" — the words contradict each other. The sentence is self-falsifying without any knowledge of practices.
**Suggestion:** Make C a real CD misconception ("Continuous Deployment requires every merge to deploy through every pre-prod environment in the same hour").

### iso 554 (New Zealand — Kubernetes core), question 9
**Pattern:** lone-difference correct
**Question:** "Setting strategy: Recreate on a Deployment causes..."
**Options:**
- A) A blue/green deployment to be performed automatically by the Deployment controller in the cluster
- B) All old Pods to be killed before any new Pods are created, which causes a brief downtime window ← correct
- C) A canary deployment to be rolled out automatically with a configurable initial traffic percentage
- D) Pods to be evicted only at midnight in the cluster's local time zone, regardless of the deploy time
**Tell:** The word "Recreate" in the stem literally describes the behavior in B. A/C/D introduce unrelated concepts (blue/green, canary, midnight cron). Vocab-only solve.
**Suggestion:** Use options that all describe forms of *replacement* timing so the player has to know which one matches "Recreate" specifically.

### iso 583 (Micronesia — Logging), question 2
**Pattern:** lone-difference correct (tautology)
**Question:** "Which is FALSE about structured logging?"
**Options:**
- A) Keys and values let you query and aggregate without resorting to fragile regex matching on free-form text
- B) JSON lines are a common format and many log shippers support it natively without additional configuration
- C) Free-form text log messages are easier to query than structured JSON because regex is more expressive than queries ← correct
- D) Consistent field names across services are valuable because they let the team build dashboards that work everywhere
**Tell:** C says structured-vs-unstructured backwards in a question titled "structured logging". The contradiction is on the surface.
**Suggestion:** Use a misconception specific to structured logging ("Structured logs guarantee field uniqueness across services, removing the need for namespace prefixes").

### iso 583 (Micronesia), question 9
**Pattern:** absolute language
**Question:** "Which is FALSE about Kibana?"
**Options:**
- A) It can build dashboards and visualizations on indices stored in Elasticsearch...
- B) It supports Discover, an interactive interface for exploring log documents...
- C) It is the storage layer for logs and replaces Elasticsearch entirely whenever it is deployed alongside it in the same cluster ← correct
- D) It supports alerting on queries that match newly indexed documents...
**Tell:** Anyone reading the question (which mentions Elasticsearch in the *prior* options) sees C claim Kibana "replaces Elasticsearch" — internal contradiction. Reading-only solve.
**Suggestion:** Use a subtler Kibana-specific misconception ("Kibana's Lens auto-detects the field types on every load by querying Elasticsearch's mapping API live").

### iso 585 (Palau — Secrets), question 9
**Pattern:** sentiment mirror
**Question:** "Which is the WORST place to keep a long-lived API key?"
**Options:**
- A) Encrypted at rest inside a managed secrets store that is accessible only to authenticated workloads with the proper IAM grants
- B) Bundled into the JavaScript of a frontend single-page application that is served as static assets to anonymous browsers globally ← correct
- C) Stored as an environment variable on a server that is part of a workload running inside a private network with restricted access
- D) Stored inside a CI secret store that injects the value into the build environment only when the corresponding pipeline runs
**Tell:** A/C/D each contain *positive* qualifications ("encrypted", "restricted", "only when the pipeline runs"); B contains pure negative qualifiers ("anonymous", "globally"). Sentiment alone solves "worst".
**Suggestion:** Drop the protective tails from A/C/D so they each describe plain unguarded storage in some location; the test then becomes which location is worst.

### iso 882 (Samoa — Deployments), question 3
**Pattern:** sentiment mirror
**Question:** "A canary deploy is BEST when..."
**Options:**
- A) You want to deploy without any health checks at all, relying purely on user complaints to detect any regressions
- B) You want to remove the option of rollback entirely so that the team is forced to fix forward in production
- C) You want both versions of the workload to remain live forever, splitting traffic at a fixed percentage indefinitely
- D) You want to expose a small slice of real traffic to the new version and validate before ramping it up ← correct
**Tell:** A/B/C each describe self-evidently bad practices ("no health checks", "remove rollback", "remain live forever"). D is the only sane option. Trivial.
**Suggestion:** Have distractors describe *other* valid release strategies that aren't quite canary (e.g., dark launch, blue/green) so the test is about which fits the canary scenario specifically.

### iso 882 (Samoa), question 4
**Pattern:** absolute language
**Question:** "Which is FALSE about blue/green?"
**Options:**
- A) Instant cutover and instant rollback are available...
- B) Costs roughly 2x resources during the deployment window...
- C) Always cheaper than rolling updates because blue/green never requires extra capacity beyond a single environment's ← correct
- D) Database schema must remain backwards-compatible across both versions...
**Tell:** C says "always cheaper" while B in the same question says "2x resources". Internal contradiction is on the page.
**Suggestion:** Pick a falsehood that doesn't contradict another listed option ("Blue/green eliminates the need for database migration coordination because the new environment owns its own schema").

## Summary

- **backend-node.ts:** 12/100 flagged
- **architecture.ts:** 17/250 flagged
- **devops-cloud.ts:** 14/150 flagged
- **Total:** 43/500 flagged

### Top recurring patterns

1. **Absolute-language distractors** in "Which is FALSE/TRUE about X?" questions — when one option uses "always", "never", "completely eliminates", "regardless", "by default in every implementation", it self-identifies as the falsehood. This is the single most common pattern, appearing in ~17 flagged questions. Easy fix: rephrase distractors with measured/hedged language that requires actual knowledge to reject.

2. **Lone-difference correct in "which is the worst/best fit" stems** — three distractors describe protections (or, conversely, problems) in matching tone; the correct option is the lone tonal outlier. The XSS-storage canonical example. ~9 instances. Fix: pull distractors into the same tonal register as the correct option, with the difference being substantive not stylistic.

3. **Self-explaining options** — the option contains a tail clause justifying why it's correct ("...that belong inside services", "...without affecting their existing behavior", "...fabricated scope that does not appear in the OIDC core specification"). The tail tells you it's the answer regardless of the stem. ~7 instances. Fix: strip the editorial tails — let each option stand as a neutral description.

4. **Vocab-only solves** — Bulkhead-as-ship-compartment, Strangler Fig as a vine, "Recreate" strategy literally recreates pods. The English meaning of the pattern's name is the answer. Fix: use distractors that all play in the same metaphor space, or replace with behavior-based question.

5. **Category-mismatch correct in "which is NOT"** — e.g., asking "NOT a typical broker" among Kafka/NATS/EventBridge/etcd; etcd's gloss literally says "key-value store". The noun in the description is the giveaway. Fix: pick distractors from the same product category so the test is which item belongs vs. is adjacent.

A common rewrite recipe: write the distractor as if it *could* be the right answer if the player got the topic wrong, not as if it carries its own disclaimer.
