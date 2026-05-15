import type { QuestionPool } from "./types";

export const questions: QuestionPool = {
  // Angola — Layered (n-tier) architecture
  "024": [
    {
      q: "What is the BIGGEST risk of a strict layered architecture in practice?",
      a: [
        "Persistence concerns and SQL leak upward into domain code, hollowing the model",
        "It cannot be unit tested",
        "It forbids the use of interfaces",
        "It requires microservices",
      ],
      correct: 0,
    },
    {
      q: "In an n-tier app, the UI typically does NOT...",
      a: [
        "Call the application/service layer",
        "Render views",
        "Reach into the data layer directly bypassing the service layer",
        "Validate input shape before submitting",
      ],
      correct: 2,
    },
    {
      q: "Which classical layer is responsible for orchestrating use cases?",
      a: ["Presentation", "Application/Service", "Domain", "Infrastructure"],
      correct: 1,
    },
    {
      q: "An 'anemic domain model' typically results when...",
      a: [
        "The domain layer is rich with business rules",
        "Business rules drift into the service layer, leaving entities as data bags",
        "The data layer enforces uniqueness",
        "The UI layer handles routing",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about strict (closed) layering?",
      a: [
        "Each layer may only call the layer directly below it",
        "Calls may freely skip layers in any direction",
        "It increases isolation of concerns",
        "It restricts coupling between non-adjacent layers",
      ],
      correct: 1,
    },
    {
      q: "An open layered architecture allows...",
      a: [
        "Bypassing intermediate layers (e.g. UI calling data layer directly)",
        "Layers to fail open under load",
        "Public APIs only",
        "Asynchronous calls only",
      ],
      correct: 0,
    },
    {
      q: "Why do many teams move beyond n-tier toward hexagonal/clean architectures?",
      a: [
        "n-tier forbids TDD",
        "n-tier's downward dependency chain couples the domain to infrastructure choices",
        "n-tier requires Kubernetes",
        "n-tier disallows ORMs",
      ],
      correct: 1,
    },
    {
      q: "A 'thin domain layer with rich services' is essentially...",
      a: [
        "Transaction Script style sometimes called procedural in disguise",
        "Domain-Driven Design",
        "CQRS",
        "Event sourcing",
      ],
      correct: 0,
    },
    {
      q: "Which is TRUE about cross-cutting concerns in n-tier?",
      a: [
        "Logging/auth/transactions belong in only one layer to be clean",
        "They naturally cut across layers and are typically handled via decorators/middleware/aspects",
        "They are forbidden in layered architectures",
        "They live exclusively in the data layer",
      ],
      correct: 1,
    },
    {
      q: "What is the MOST honest reason layered architecture remains popular?",
      a: [
        "It is the fastest at runtime",
        "It is simple to communicate and onboard to, with predictable structure",
        "It scales horizontally automatically",
        "Frameworks refuse other styles",
      ],
      correct: 1,
    },
  ],

  // Benin — Clean/Hexagonal Architecture
  "204": [
    {
      q: "In Hexagonal Architecture, where do dependencies point?",
      a: [
        "Outward from domain toward adapters",
        "Inward toward the domain through ports (interfaces owned by the domain)",
        "Bidirectionally between adapters and domain",
        "Sideways across adapters",
      ],
      correct: 1,
    },
    {
      q: "A 'port' in hexagonal terminology is...",
      a: [
        "An OS-level TCP port",
        "An interface defined by the domain describing how the outside world interacts with it",
        "A network protocol",
        "A code-generation pragma",
      ],
      correct: 1,
    },
    {
      q: "Adapters in hexagonal architecture are...",
      a: [
        "Concrete implementations of ports for specific technologies (HTTP, DB, queues)",
        "Static fields on a god class",
        "Free functions in the domain layer",
        "Reflection-based proxies only",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about Clean Architecture's Dependency Rule?",
      a: [
        "Source dependencies point only inward",
        "Inner circles know nothing about outer circles",
        "Entities depend on framework code for persistence",
        "Use cases orchestrate entities without knowing the delivery mechanism",
      ],
      correct: 2,
    },
    {
      q: "A controller in Clean Architecture should typically...",
      a: [
        "Contain business rules",
        "Call use-case interactors and translate HTTP to/from input/output models",
        "Issue SQL directly",
        "Be a singleton with global state",
      ],
      correct: 1,
    },
    {
      q: "What is the testing payoff of hexagonal architecture?",
      a: [
        "Tests no longer need assertions",
        "The domain can be exercised by stub adapters with no IO, in milliseconds",
        "Tests automatically run in production",
        "The compiler generates tests",
      ],
      correct: 1,
    },
    {
      q: "Which statement most accurately distinguishes hexagonal from layered?",
      a: [
        "Hexagonal forbids layers",
        "Hexagonal makes external dependencies symmetric: any input/output is just another adapter behind a port",
        "Hexagonal mandates microservices",
        "Hexagonal forbids ORMs",
      ],
      correct: 1,
    },
    {
      q: "Where should validation rules typically live?",
      a: [
        "Only in the UI",
        "Only in the database with CHECK constraints",
        "Domain invariants in entities; input format validation in the adapter/use-case input model",
        "Distributed evenly across all classes",
      ],
      correct: 2,
    },
    {
      q: "Inversion of control in hexagonal architecture is achieved by...",
      a: [
        "Domain code declaring interfaces and outer layers supplying implementations",
        "Reflection of all calls at runtime",
        "Compile-time codegen of SQL",
        "Forbidding constructors",
      ],
      correct: 0,
    },
    {
      q: "Which is the MOST common pitfall when adopting Clean Architecture?",
      a: [
        "Overengineering small CRUD apps with mountains of boilerplate that delivers no benefit",
        "Excessive performance gains",
        "Inability to use DI containers",
        "Forced switch to functional programming",
      ],
      correct: 0,
    },
  ],

  // Botswana — DDD: entities, aggregates, value objects
  "072": [
    {
      q: "An aggregate root's role is to...",
      a: [
        "Be the only allowed write entry point that enforces invariants for the aggregate",
        "Be a database table",
        "Hold all queries for the bounded context",
        "Cache events",
      ],
      correct: 0,
    },
    {
      q: "Which best distinguishes a Value Object from an Entity?",
      a: [
        "Value Objects have identity; Entities don't",
        "Value Objects are immutable and identity-less; equality is by value",
        "Value Objects must be primitive types",
        "Entities cannot have behavior",
      ],
      correct: 1,
    },
    {
      q: "Why are references between aggregates usually by ID, not direct object reference?",
      a: [
        "Aesthetic preference",
        "To avoid implicit lazy-loading and transactional coupling across aggregates",
        "Required by HTTP",
        "To use less memory in caches",
      ],
      correct: 1,
    },
    {
      q: "A bounded context is...",
      a: [
        "A namespace where a particular model and ubiquitous language apply consistently",
        "A class with private fields",
        "A microservice's CPU quota",
        "An ORM session",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about aggregates?",
      a: [
        "An aggregate is a transactional consistency boundary",
        "Operations spanning aggregates should be eventually consistent",
        "Aggregates may freely call each other's setters",
        "Only the root is referenced by external code",
      ],
      correct: 2,
    },
    {
      q: "A domain event is BEST described as...",
      a: [
        "A UI event from clicking a button",
        "Something significant that happened in the domain, in past tense, that other parts care about",
        "A log line",
        "A database trigger",
      ],
      correct: 1,
    },
    {
      q: "Which is a sign your aggregate is too LARGE?",
      a: [
        "Frequent concurrency conflicts on unrelated operations within the same aggregate",
        "It has a clear root",
        "It contains a few value objects",
        "It is referenced by ID externally",
      ],
      correct: 0,
    },
    {
      q: "Ubiquitous language means...",
      a: [
        "Naming variables in English",
        "A shared vocabulary used identically in code, tests, and conversations within a bounded context",
        "ISO 639 codes in field names",
        "JSON keys must be lowercase",
      ],
      correct: 1,
    },
    {
      q: "A 'shared kernel' between bounded contexts is...",
      a: [
        "A safe default for all team integrations",
        "A high-coupling integration; changes require coordinated agreement across teams",
        "An anti-corruption layer",
        "An OS feature",
      ],
      correct: 1,
    },
    {
      q: "Which sentence best fits a Repository in DDD?",
      a: [
        "A collection-like abstraction over aggregate persistence",
        "A class containing all SQL of the system",
        "A factory for value objects",
        "A scheduler for background jobs",
      ],
      correct: 0,
    },
  ],

  // Burkina Faso — CQRS
  "854": [
    {
      q: "CQRS's core idea is to...",
      a: [
        "Split read and write models so they can evolve and scale independently",
        "Replace SQL with NoSQL",
        "Use one model for both reads and writes everywhere",
        "Make all operations synchronous",
      ],
      correct: 0,
    },
    {
      q: "CQRS WITHOUT event sourcing means...",
      a: [
        "Reads are impossible",
        "You separate command/query models but still use a normal DB; both are valid",
        "You must use Kafka",
        "You must be eventually consistent",
      ],
      correct: 1,
    },
    {
      q: "A naive CQRS pitfall is...",
      a: [
        "Always being fast",
        "Treating CRUD as CQRS by renaming methods without separating models or scaling needs",
        "Using DTOs",
        "Using the same database",
      ],
      correct: 1,
    },
    {
      q: "Which is TRUE about eventual consistency in CQRS?",
      a: [
        "Reads are immediately consistent with writes",
        "Read projections may lag the write model by some interval; UX must handle staleness",
        "Eventual consistency is impossible with CQRS",
        "It requires gRPC",
      ],
      correct: 1,
    },
    {
      q: "Which is a STRONG indicator CQRS will pay off?",
      a: [
        "A read pattern vastly different and more demanding than the write workload",
        "A small CRUD admin tool",
        "A monolith with 20 users",
        "Simple key-value lookups",
      ],
      correct: 0,
    },
    {
      q: "Where do read models typically come from in CQRS + Event Sourcing?",
      a: [
        "Directly from joining write tables",
        "Projectors consume events and update denormalized read stores",
        "Triggers on the write DB",
        "Manual nightly scripts",
      ],
      correct: 1,
    },
    {
      q: "Commands in CQRS are typically...",
      a: [
        "Named imperatively (e.g. ShipOrder) and return success/failure, not data",
        "Always return the entire updated entity",
        "GET requests",
        "Idempotent by accident",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about CQRS scaling benefits?",
      a: [
        "Read databases can be scaled out independently of write databases",
        "Different storage tech can be picked per side (e.g. ES for reads)",
        "It eliminates the need for indexes",
        "Cache invalidation can be event-driven",
      ],
      correct: 2,
    },
    {
      q: "A common UX challenge introduced by CQRS is...",
      a: [
        "Users seeing their own writes not yet reflected in the read view (read-your-writes)",
        "Slower form rendering",
        "Inability to use HTTPS",
        "Mandatory CAPTCHA",
      ],
      correct: 0,
    },
    {
      q: "Which is a recommended approach to validate commands?",
      a: [
        "Validate against the read model only",
        "Validate against the write-side aggregate's current state inside the transaction",
        "Skip validation and rely on retries",
        "Do all validation in the UI",
      ],
      correct: 1,
    },
  ],

  // Burundi — Event Sourcing
  "108": [
    {
      q: "What is the system of record in an event-sourced system?",
      a: [
        "The latest snapshot",
        "An append-only ordered log of immutable domain events",
        "The most recent read model",
        "A normalized SQL schema",
      ],
      correct: 1,
    },
    {
      q: "Why do snapshots exist in event-sourced systems?",
      a: [
        "To delete old events",
        "To avoid replaying potentially millions of events to rebuild a single aggregate state",
        "To enable HTTPS",
        "To replace the event log",
      ],
      correct: 1,
    },
    {
      q: "Which is the MAIN risk of changing the shape of an event after deployment?",
      a: [
        "It will cost CPU cycles",
        "Old persisted events cannot be deserialized cleanly; you need upcasters or versioned events",
        "Logs will increase in size by 5%",
        "Encryption will fail",
      ],
      correct: 1,
    },
    {
      q: "A compensating event in ES is typically used when...",
      a: [
        "You realize a wrong event was written and want to record a corrective fact, not delete history",
        "You want to truncate the log",
        "You ran out of disk space",
        "You moved to a new database",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about event sourcing benefits?",
      a: [
        "Time travel by replaying events to any point",
        "Natural audit log",
        "Trivially supports arbitrary ad-hoc queries with no extra effort",
        "Multiple read models from the same events",
      ],
      correct: 2,
    },
    {
      q: "GDPR 'right to be forgotten' on an immutable event log is typically handled by...",
      a: [
        "Mutating the original events",
        "Crypto-shredding: encrypting personal data with a key that can be deleted",
        "Ignoring the regulation",
        "Snapshotting only",
      ],
      correct: 1,
    },
    {
      q: "An event's optimistic concurrency check usually involves...",
      a: [
        "Comparing expected version with the current aggregate version when appending",
        "Locking the entire stream pessimistically",
        "Reading from a read replica",
        "Using auto-increment primary keys",
      ],
      correct: 0,
    },
    {
      q: "Which is true about events vs commands?",
      a: [
        "Both are imperative",
        "Commands are intent (may fail); events are facts that already happened",
        "Events are imperative; commands are descriptive",
        "They are synonyms",
      ],
      correct: 1,
    },
    {
      q: "The MAIN consequence of choosing event sourcing is...",
      a: [
        "Massive ramp-up in operational and design complexity to be justified by real benefits",
        "Trivial migrations",
        "No need for backups",
        "No need for read models",
      ],
      correct: 0,
    },
    {
      q: "Which is a poor fit for event sourcing?",
      a: [
        "Domains where temporal/auditable history is the business value",
        "Trading or financial ledgers",
        "Simple CRUD with no audit needs and no behavior",
        "Order workflows with status changes",
      ],
      correct: 2,
    },
  ],

  // Cameroon — Monolith vs microservices
  "120": [
    {
      q: "Which is the MOST overlooked cost of microservices?",
      a: [
        "Networking, distributed data, and operational complexity multiplied by N services",
        "Lack of REST support",
        "Inability to use TypeScript",
        "Impossibility of horizontal scaling",
      ],
      correct: 0,
    },
    {
      q: "A 'distributed monolith' is a system that...",
      a: [
        "Is well-architected and loosely coupled",
        "Splits into services but couples them at deploy/runtime so they must change together",
        "Runs as a single binary",
        "Uses event sourcing",
      ],
      correct: 1,
    },
    {
      q: "Which Conway's-Law implication is relevant?",
      a: [
        "Service boundaries tend to mirror communication structures of the organization",
        "All teams must use Java",
        "Microservices cannot be deployed independently",
        "Conway's Law applies only to compilers",
      ],
      correct: 0,
    },
    {
      q: "When are microservices LIKELY a good fit?",
      a: [
        "Three engineers and a green-field MVP",
        "Many teams needing independent deploys, different scaling needs, polyglot stacks at scale",
        "Tight transactional consistency across the whole product",
        "A simple internal tool with no traffic",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about monoliths?",
      a: [
        "They can be well-modularized internally",
        "They can scale horizontally as a unit",
        "They preclude domain-driven design",
        "They simplify cross-feature transactions",
      ],
      correct: 2,
    },
    {
      q: "'Modular monolith' implies...",
      a: [
        "Strict internal module boundaries with separate codebases per module",
        "One deploy unit but strong internal boundaries with explicit module APIs",
        "Microservices on the same node",
        "No DI",
      ],
      correct: 1,
    },
    {
      q: "Which deployment property is hardest to keep in microservices?",
      a: [
        "Independent deploys, when shared schemas/contracts force lockstep releases",
        "Logging",
        "Containerization",
        "Health checks",
      ],
      correct: 0,
    },
    {
      q: "Microservices often fail because teams underestimate...",
      a: [
        "Database-per-service and resulting need for sagas/projections",
        "How fast Kubernetes is",
        "How long YAML files are",
        "Container image size",
      ],
      correct: 0,
    },
    {
      q: "Which is a TRUE statement about transactions across services?",
      a: [
        "ACID transactions across HTTP services are routine",
        "Two-phase commit is the default in most service meshes",
        "Cross-service consistency typically uses sagas / outbox / events, not 2PC",
        "All services must share one database",
      ],
      correct: 2,
    },
    {
      q: "Which is the strongest argument FOR a modular monolith over microservices early on?",
      a: [
        "It scales better than any service mesh",
        "It defers the operational complexity until you actually need autonomous deploys",
        "It mandates DDD",
        "It enables polyglot persistence trivially",
      ],
      correct: 1,
    },
  ],

  // Cabo Verde — API-First (OpenAPI/Swagger)
  "132": [
    {
      q: "What is the key promise of API-first design?",
      a: [
        "The OpenAPI spec is the contract; clients and servers can be generated and evolved against it",
        "No backend code needs to be written",
        "REST is the only allowed protocol",
        "Frontends don't need backend developers",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT typically generated from an OpenAPI spec?",
      a: [
        "Server stubs",
        "Typed client SDKs",
        "Domain business rules",
        "Interactive docs",
      ],
      correct: 2,
    },
    {
      q: "A 'breaking change' that often slips past API-first reviews is...",
      a: [
        "Adding an optional property",
        "Making a previously optional response field required for clients to handle",
        "Adding a new endpoint",
        "Adding a new tag",
      ],
      correct: 1,
    },
    {
      q: "OpenAPI 'oneOf' vs 'anyOf' differ in that...",
      a: [
        "oneOf requires the value to match exactly one schema; anyOf at least one",
        "anyOf is stricter than oneOf",
        "They are synonyms",
        "Only oneOf supports discriminator",
      ],
      correct: 0,
    },
    {
      q: "Which document validation should run in CI for an API-first repo?",
      a: [
        "Spec linting (spectral) + schema validation + breaking-change detection vs main",
        "Only spell-checking",
        "JSON minification",
        "HTTP version check",
      ],
      correct: 0,
    },
    {
      q: "A discriminator in OpenAPI is used to...",
      a: [
        "Compress responses",
        "Pick the correct schema branch for polymorphic types based on a property value",
        "Mark deprecated endpoints",
        "Set CORS",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about API-first?",
      a: [
        "It enables parallel work between frontend and backend",
        "It encourages contract reviews like code reviews",
        "It eliminates the need for integration tests",
        "It supports SDK generation across languages",
      ],
      correct: 2,
    },
    {
      q: "OpenAPI security schemes describe...",
      a: [
        "Database encryption",
        "How clients authenticate (apiKey, http bearer/basic, oauth2, openIdConnect)",
        "TLS cipher suites",
        "Password complexity rules",
      ],
      correct: 1,
    },
    {
      q: "Pagination is BEST modelled in OpenAPI by...",
      a: [
        "Putting parameters in the body for GET",
        "Defining query params (limit/cursor or page/size) and a response object with items and nextLink/total",
        "Hardcoding to 50 items",
        "Returning an HTTP 206 always",
      ],
      correct: 1,
    },
    {
      q: "A team uses 'design-first' to mean OpenAPI is authored before any code. The biggest discipline required is...",
      a: [
        "Avoiding code-first regeneration of the spec from existing handlers, which defeats the contract gate",
        "Adopting GraphQL",
        "Using only YAML",
        "Banning examples",
      ],
      correct: 0,
    },
  ],

  // Central African Republic — Service mesh
  "140": [
    {
      q: "Which is the BEST one-line description of a service mesh?",
      a: [
        "A reverse proxy library you call from your code",
        "Sidecar proxies plus a control plane providing traffic management, mTLS, and observability without code changes",
        "A queue broker",
        "A DNS server replacement",
      ],
      correct: 1,
    },
    {
      q: "Istio's data plane is built on...",
      a: ["HAProxy", "Envoy", "NGINX OSS", "Traefik"],
      correct: 1,
    },
    {
      q: "Linkerd's data plane proxy is...",
      a: [
        "Envoy",
        "linkerd2-proxy, written in Rust, designed for low overhead",
        "iptables only",
        "OpenResty",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about service meshes?",
      a: [
        "They can enforce mTLS between services automatically",
        "They emit standardized telemetry (metrics/traces/logs)",
        "They eliminate the need for application-side retries or timeouts",
        "They can implement traffic splitting for canaries",
      ],
      correct: 2,
    },
    {
      q: "A sidecar is most accurately...",
      a: [
        "A separate process running alongside the app in the same Pod sharing network/volumes",
        "A node in the cluster",
        "A library compiled into the app",
        "A kubectl plugin",
      ],
      correct: 0,
    },
    {
      q: "Which is the BIGGEST operational cost of a service mesh?",
      a: [
        "Adopting an additional control plane and per-pod proxy resource overhead",
        "It only runs on Windows",
        "It requires manual mTLS for every call",
        "It cannot do canaries",
      ],
      correct: 0,
    },
    {
      q: "Service mesh mTLS provides...",
      a: [
        "Edge TLS termination only",
        "Mutual identity-verified encryption between in-cluster workloads using SPIFFE-like identities",
        "Database column encryption",
        "Container image signing",
      ],
      correct: 1,
    },
    {
      q: "Traffic splitting for canaries with Istio is typically configured via...",
      a: [
        "DNS records",
        "VirtualService route weights to subsets defined by DestinationRule",
        "kubectl scale",
        "Service annotations only",
      ],
      correct: 1,
    },
    {
      q: "Which observability data is typically NOT collected by the mesh layer alone?",
      a: [
        "L7 request rate, error rate, latency between services",
        "Application-internal business metrics (e.g. orders_placed)",
        "TCP byte counts per connection",
        "mTLS handshake outcomes",
      ],
      correct: 1,
    },
    {
      q: "An ambient/proxyless trend in service meshes aims to...",
      a: [
        "Reduce per-pod sidecar overhead by moving features to shared node-level components",
        "Remove TLS",
        "Push all logic into the app",
        "Replace Kubernetes",
      ],
      correct: 0,
    },
  ],

  // Chad — Saga pattern
  "148": [
    {
      q: "What property MUST a compensating transaction in a saga satisfy?",
      a: [
        "ACID atomicity across all participants",
        "Strict serializability",
        "Semantic undo of the corresponding forward step",
        "Two-phase commit",
      ],
      correct: 2,
    },
    {
      q: "Choreography vs orchestration sagas differ in that...",
      a: [
        "Choreography uses a central coordinator; orchestration uses peer-to-peer events",
        "Orchestration uses a central coordinator; choreography is peer-to-peer via events",
        "Both require Zookeeper",
        "They are synonyms",
      ],
      correct: 1,
    },
    {
      q: "A drawback of choreography-style sagas is...",
      a: [
        "Easy to trace flows",
        "Business logic gets scattered across services, making the workflow hard to follow",
        "Strong global consistency",
        "Built-in compensations",
      ],
      correct: 1,
    },
    {
      q: "Why is saga preferred over distributed 2PC in microservices?",
      a: [
        "2PC requires SQL Server",
        "2PC blocks resources during prepare across services, fragile under partial failures",
        "Saga is strictly stronger than 2PC",
        "2PC is illegal in Kubernetes",
      ],
      correct: 1,
    },
    {
      q: "Which step does NOT belong to a typical orchestrated saga?",
      a: [
        "Issue local transactions step by step",
        "On failure, invoke previously executed steps' compensations in reverse order",
        "Globally commit via 2PC after the last step",
        "Persist saga state so it can be resumed",
      ],
      correct: 2,
    },
    {
      q: "If a compensation itself fails, the saga should typically...",
      a: [
        "Silently drop the saga",
        "Retry with idempotency and, after limits, alert humans / queue for manual intervention",
        "Restart the entire system",
        "Lock the database",
      ],
      correct: 1,
    },
    {
      q: "Idempotency is important in sagas because...",
      a: [
        "Steps may be retried on failure or duplicated by at-least-once messaging",
        "It speeds up TLS",
        "It's required by GraphQL",
        "It removes the need for compensation",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about sagas?",
      a: [
        "They give eventual consistency, not strict ACID across services",
        "They require thinking about every step's compensation up front",
        "They scale better than 2PC for distributed systems",
        "They give the same isolation guarantees as ACID transactions",
      ],
      correct: 3,
    },
    {
      q: "A 'pivot transaction' in a saga is...",
      a: [
        "The step after which compensation is no longer possible (the point of no return)",
        "The first step",
        "The last step",
        "An optional cleanup",
      ],
      correct: 0,
    },
    {
      q: "The transactional outbox pattern is often combined with sagas to...",
      a: [
        "Atomically write the local DB change and a message to be published, avoiding dual-write loss",
        "Speed up reads",
        "Replace Kafka",
        "Bypass validation",
      ],
      correct: 0,
    },
  ],

  // Comoros — Circuit Breaker, Retry, Bulkhead
  "174": [
    {
      q: "When does a circuit breaker transition from open to half-open?",
      a: [
        "Immediately upon the next request",
        "After a configured cool-down, allowing limited probe requests to test recovery",
        "After 10 successful TLS handshakes",
        "Never; it must be manually closed",
      ],
      correct: 1,
    },
    {
      q: "The MAIN benefit of a circuit breaker is...",
      a: [
        "Hiding errors from users",
        "Failing fast to avoid piling threads on a sick dependency, allowing recovery",
        "Compressing payloads",
        "Encrypting traffic",
      ],
      correct: 1,
    },
    {
      q: "Which retry strategy is generally SAFEST under load?",
      a: [
        "Tight retry-on-error with no backoff",
        "Exponential backoff with jitter and a cap on attempts",
        "Single attempt only, ever",
        "Infinite retries with constant 10ms delay",
      ],
      correct: 1,
    },
    {
      q: "A bulkhead pattern is most analogous to...",
      a: [
        "A ship's compartments preventing one flood from sinking the whole vessel",
        "An anchor",
        "A sail",
        "A wave",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about retrying?",
      a: [
        "Retrying non-idempotent operations is dangerous without idempotency keys",
        "Retries amplify load during incidents (retry storms)",
        "Retries always improve success rate",
        "Retry budgets bound aggregate retry traffic",
      ],
      correct: 2,
    },
    {
      q: "Setting a circuit breaker's threshold too sensitively causes...",
      a: [
        "Frequent false trips that worsen availability",
        "Better performance under load",
        "Immunity to network partitions",
        "Lower latency always",
      ],
      correct: 0,
    },
    {
      q: "Bulkhead in practice usually means...",
      a: [
        "Separate thread/connection pools per dependency so one slow one doesn't starve others",
        "A reverse proxy",
        "TLS termination",
        "A DNS round-robin",
      ],
      correct: 0,
    },
    {
      q: "Which response makes retry SAFE without idempotency keys?",
      a: ["500 Internal Server Error", "200 OK", "503 Service Unavailable + Retry-After", "451 Unavailable for Legal Reasons"],
      correct: 2,
    },
    {
      q: "Polly's 'wrap' policy lets you...",
      a: [
        "Compose multiple resilience policies into one (e.g. retry → circuit breaker → timeout)",
        "Encrypt traffic",
        "Run jobs on a cron",
        "Convert HTTP to gRPC",
      ],
      correct: 0,
    },
    {
      q: "Combining retry with a circuit breaker generally means...",
      a: [
        "Retries respect the open circuit by failing fast instead of dialing the broken dependency",
        "Retries override the breaker",
        "Breaker is irrelevant",
        "They cannot coexist",
      ],
      correct: 0,
    },
  ],

  // Djibouti — Strangler Fig
  "262": [
    {
      q: "The Strangler Fig pattern routes traffic through...",
      a: [
        "A facade in front of the legacy that redirects specific endpoints to the new system over time",
        "Direct TCP rewiring at the OS level",
        "A big-bang deployment swap",
        "DNS-only switching that is irreversible",
      ],
      correct: 0,
    },
    {
      q: "Which is the KEY safety property of strangler migrations?",
      a: [
        "Each routed slice can be tested and rolled back independently before tackling the next",
        "It avoids any feature freeze",
        "It allows skipping integration tests",
        "It guarantees no data migration is ever needed",
      ],
      correct: 0,
    },
    {
      q: "A frequent failure mode in strangler migrations is...",
      a: [
        "Stalling at 50% — the legacy never fully retires because nobody is funded to finish",
        "TLS handshake failures",
        "Inability to use feature flags",
        "Schema conflicts in REST",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about Strangler Fig?",
      a: [
        "It enables incremental migration with continuous delivery",
        "Both old and new systems run side by side during migration",
        "It requires shutting down the legacy on day one",
        "Routing decisions can be made per endpoint, tenant, or feature flag",
      ],
      correct: 2,
    },
    {
      q: "Data ownership during strangler migration is usually handled via...",
      a: [
        "Eventually moving the schema to the new service and using events/CDC to keep state consistent during the transition",
        "Sharing the database forever",
        "Ignoring data",
        "Encrypting the schema",
      ],
      correct: 0,
    },
    {
      q: "Which routing primitive is MOST commonly the strangler facade?",
      a: [
        "A reverse proxy / API gateway with path or header-based routing rules",
        "An OS firewall",
        "A WAF in monitor-only mode",
        "Browser-side JavaScript redirects",
      ],
      correct: 0,
    },
    {
      q: "Why do feature flags pair well with strangler migration?",
      a: [
        "They allow toggling traffic at fine granularity (per user, percentage, tenant) without redeploying",
        "They eliminate testing",
        "They replace TLS",
        "They convert REST to GraphQL",
      ],
      correct: 0,
    },
    {
      q: "Which is the BIGGEST hidden cost of strangler migration?",
      a: [
        "Sustaining two systems and their dual operational/maintenance burden until the legacy is gone",
        "TLS certificate cost",
        "Cookie size limits",
        "DNS TTL",
      ],
      correct: 0,
    },
    {
      q: "When a feature exists in both systems with subtly different behavior, the strangler approach should...",
      a: [
        "Treat the legacy behavior as the contract and explicitly decide for each difference",
        "Pick whichever the new system implements",
        "Pick the legacy without question, forever",
        "Randomize the choice",
      ],
      correct: 0,
    },
    {
      q: "The pattern's name evokes...",
      a: [
        "A vine that gradually replaces its host tree from the outside in",
        "A botanical fertilizer",
        "A reptile",
        "A planetary collision",
      ],
      correct: 0,
    },
  ],

  // Equatorial Guinea — Sidecar pattern
  "226": [
    {
      q: "A sidecar in Kubernetes shares with its main container...",
      a: [
        "Only CPU quota",
        "Network namespace and (often) volumes within the same Pod",
        "Process memory space",
        "Container image",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical sidecar use case?",
      a: [
        "Log shipping",
        "Service mesh proxy",
        "Local config reload watcher",
        "Application core business logic",
      ],
      correct: 3,
    },
    {
      q: "What is the lifecycle difference between init containers and sidecars?",
      a: [
        "Init containers run to completion before app containers start; sidecars run alongside",
        "Sidecars run before init containers",
        "They are the same concept",
        "Init containers cannot share volumes",
      ],
      correct: 0,
    },
    {
      q: "A drawback of widespread sidecar adoption is...",
      a: [
        "Each pod's resource overhead grows by the sidecar's footprint, sometimes significantly",
        "DNS resolution stops working",
        "Health checks become impossible",
        "Pods can't expose ports",
      ],
      correct: 0,
    },
    {
      q: "Why is the sidecar pattern useful for polyglot stacks?",
      a: [
        "It allows cross-cutting concerns (auth, telemetry, mesh) to be implemented once and reused regardless of app language",
        "It forces all apps to use Go",
        "It removes the need for service discovery",
        "It mandates Helm",
      ],
      correct: 0,
    },
    {
      q: "A sidecar logging agent typically reads logs from...",
      a: [
        "stdout/stderr or a shared emptyDir volume written by the app",
        "The Linux kernel ring buffer",
        "TLS certificates",
        "PodSecurityPolicy fields",
      ],
      correct: 0,
    },
    {
      q: "Kubernetes 1.28+ adds 'native sidecar containers'. What problem do they solve?",
      a: [
        "Ordering: making sidecars start before app containers and terminate after them gracefully",
        "Sidecars consuming too much memory",
        "Helm rendering bugs",
        "Custom resource definitions",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about sidecars?",
      a: [
        "They share localhost with the main container",
        "They can be deployed and updated together with the Pod",
        "They typically have their own image and entrypoint",
        "Restarting one tears down the whole node",
      ],
      correct: 3,
    },
    {
      q: "A common anti-pattern is...",
      a: [
        "Using a sidecar to add cross-cutting telemetry",
        "Putting business code into a sidecar to 'hide' coupling, splitting the app artificially",
        "Co-locating a service mesh proxy",
        "Sharing a volume with the main container",
      ],
      correct: 1,
    },
    {
      q: "Which property makes the sidecar approach decoupled?",
      a: [
        "The main container ideally doesn't know the sidecar exists; communication is via localhost or shared filesystem",
        "Sidecars run on a separate node",
        "Sidecars can't read env vars",
        "Sidecars run in a different namespace",
      ],
      correct: 0,
    },
  ],

  // Eritrea — Backend-for-Frontend (BFF)
  "232": [
    {
      q: "The core motivation for a BFF is to...",
      a: [
        "Replace all microservices",
        "Provide a UI-specific aggregating backend so each client (web/iOS/Android) gets the shape it needs without polluting shared APIs",
        "Reduce TLS overhead",
        "Replace GraphQL",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about BFFs?",
      a: [
        "They are owned by the team that owns the client experience",
        "They typically aggregate calls and shape responses",
        "They are an ideal place for cross-customer business rules",
        "Each client may have its own BFF",
      ],
      correct: 2,
    },
    {
      q: "When does BFF become an anti-pattern?",
      a: [
        "When it duplicates business logic across BFFs, drifting per platform",
        "When it aggregates downstream calls",
        "When it shapes responses for a specific client",
        "When it lives next to the UI team",
      ],
      correct: 0,
    },
    {
      q: "BFFs differ from API gateways primarily because...",
      a: [
        "Gateways are infrastructure that fronts services for many clients; BFFs are application code tailored to one client",
        "Gateways shape per-client UI data",
        "BFFs do TLS termination only",
        "Gateways are owned by client teams",
      ],
      correct: 0,
    },
    {
      q: "A BFF's relationship to GraphQL is...",
      a: [
        "GraphQL replaces BFFs entirely in every case",
        "GraphQL can serve as the BFF mechanism by allowing clients to ask for the shape they need",
        "GraphQL forbids aggregation",
        "GraphQL can only run inside Lambda",
      ],
      correct: 1,
    },
    {
      q: "Auth concerns at the BFF often include...",
      a: [
        "Exchanging long-lived refresh tokens server-side and giving the SPA short-lived bearer tokens or cookie sessions",
        "Putting client secrets in the SPA",
        "Skipping authentication for client-only domains",
        "Hardcoding API keys in the BFF code",
      ],
      correct: 0,
    },
    {
      q: "Why is BFF a natural place for client-facing rate limiting?",
      a: [
        "Because it sits at the edge of the trust boundary for that client",
        "Because Express is the fastest framework",
        "Because BFFs can't call downstream services",
        "Because BFFs run in browsers",
      ],
      correct: 0,
    },
    {
      q: "Which is the BIGGEST risk of multiple BFFs?",
      a: [
        "Duplicated cross-cutting logic that drifts over time",
        "Inability to scale horizontally",
        "Loss of TLS",
        "Forced switch to SOAP",
      ],
      correct: 0,
    },
    {
      q: "BFFs are recommended in environments where...",
      a: [
        "Different clients have meaningfully different data and interaction needs",
        "There is exactly one client type with a stable schema",
        "Internal tools only",
        "Static sites with no APIs",
      ],
      correct: 0,
    },
    {
      q: "A BFF should typically NOT...",
      a: [
        "Implement domain rules that should live in the canonical service",
        "Aggregate multiple downstream calls",
        "Be deployed independently from its client",
        "Cache for the specific client patterns",
      ],
      correct: 0,
    },
  ],

  // Gabon — Anti-Corruption Layer
  "266": [
    {
      q: "The primary purpose of an Anti-Corruption Layer (ACL) is to...",
      a: [
        "Prevent the legacy or foreign model from polluting the new bounded context",
        "Block CSRF attacks",
        "Filter SQL injection",
        "Encrypt traffic to legacy",
      ],
      correct: 0,
    },
    {
      q: "Which pattern is MOST closely related to an ACL?",
      a: ["Adapter / Translator", "Singleton", "Visitor", "Memento"],
      correct: 0,
    },
    {
      q: "An ACL typically translates...",
      a: [
        "Network packets at L4",
        "Foreign domain language and data shapes into the local ubiquitous language and model",
        "TLS certificates",
        "CPU instructions",
      ],
      correct: 1,
    },
    {
      q: "Without an ACL, a common failure mode is...",
      a: [
        "Legacy naming and concepts leak into the new model, distorting it irreversibly",
        "TLS handshakes slow down",
        "Logs become smaller",
        "Memory leaks in the JIT",
      ],
      correct: 0,
    },
    {
      q: "An ACL is often paired with which migration pattern?",
      a: [
        "Strangler Fig — the ACL handles translation while the new system grows",
        "Two-phase commit",
        "Cache-aside",
        "Lazy initialization",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about ACLs?",
      a: [
        "They add a translation cost on every cross-context call",
        "They isolate change impact across contexts",
        "They are free at runtime and add no latency",
        "They protect the canonical model",
      ],
      correct: 2,
    },
    {
      q: "A correctly built ACL allows...",
      a: [
        "Either side to evolve independently without breaking the other",
        "Direct domain object sharing across contexts",
        "Skipping integration tests",
        "Removing all interfaces",
      ],
      correct: 0,
    },
    {
      q: "The boundary an ACL guards usually corresponds to...",
      a: [
        "A bounded context boundary",
        "A network segment only",
        "A Kubernetes namespace only",
        "A database transaction",
      ],
      correct: 0,
    },
    {
      q: "Which is the BIGGEST downside of an ACL?",
      a: [
        "Extra code and ongoing maintenance to keep mappings honest as both sides drift",
        "It blocks HTTPS",
        "It requires Kubernetes",
        "It mandates use of GraphQL",
      ],
      correct: 0,
    },
    {
      q: "An ACL is most justified when...",
      a: [
        "The external/legacy model is genuinely incompatible with the local model and must not bleed in",
        "Both sides share the same ubiquitous language",
        "The external system is a thin REST wrapper around the same domain",
        "There is no risk of model drift",
      ],
      correct: 0,
    },
  ],

  // Gambia — Message-driven vs request-driven
  "270": [
    {
      q: "Which is FALSE about request-driven architectures?",
      a: [
        "They are easier to reason about per-call",
        "They couple availability of caller and callee",
        "They naturally tolerate downstream outages",
        "They give immediate success/failure feedback",
      ],
      correct: 2,
    },
    {
      q: "At-least-once delivery typically requires consumers to be...",
      a: ["Idempotent", "Stateful", "TLS-only", "Cookie-aware"],
      correct: 0,
    },
    {
      q: "Which is a STRONG argument for message-driven?",
      a: [
        "Producer and consumer can be scaled, deployed, and rate-limited independently",
        "It guarantees synchronous results",
        "It eliminates the need for retries",
        "It removes the need for monitoring",
      ],
      correct: 0,
    },
    {
      q: "Which guarantee is hardest in message-driven systems?",
      a: [
        "Global cross-stream ordering of events",
        "Throughput",
        "Decoupling",
        "Buffering bursts",
      ],
      correct: 0,
    },
    {
      q: "A 'temporal coupling' problem in request-driven systems is...",
      a: [
        "The caller must wait while the callee is available right now",
        "Time zones disagree",
        "Logs lag behind",
        "Clocks must be in sync",
      ],
      correct: 0,
    },
    {
      q: "Which is MOST naturally supported by a message-driven design?",
      a: [
        "Fan-out to many consumers reacting to the same event",
        "Strict ACID across services",
        "Synchronous response to the user",
        "Single-shot request/response semantics",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a typical drawback of message-driven systems?",
      a: [
        "Observability is harder; flows are not a single trace",
        "Out-of-order messages must be handled",
        "Eventual consistency can complicate UX",
        "Compile-time type-safe per-call return values",
      ],
      correct: 3,
    },
    {
      q: "Which delivery semantic is the practical default?",
      a: [
        "At-most-once",
        "At-least-once",
        "Exactly-once via TCP",
        "None; messages can vanish without notice",
      ],
      correct: 1,
    },
    {
      q: "Which combination tends to be the worst of both worlds?",
      a: [
        "Synchronous HTTP through a queue with a request-id awaiting a response — adds latency without the decoupling benefits",
        "Pub/sub with idempotent consumers",
        "Worker pool consuming a partitioned topic",
        "Outbox + Kafka",
      ],
      correct: 0,
    },
    {
      q: "Backpressure in message systems is typically managed by...",
      a: [
        "Slowing or rejecting producers when consumer lag/queue depth grows",
        "Always scaling consumers infinitely without limits",
        "Setting Content-Type: backpressure",
        "Using HTTP/2",
      ],
      correct: 0,
    },
  ],

  // Ghana — Event-driven architecture and brokers
  "288": [
    {
      q: "A defining feature of event-driven architecture is that...",
      a: [
        "Producers know exactly which consumers will react",
        "Producers emit facts about what happened without knowing which consumers will react",
        "Consumers must be synchronous",
        "Brokers are forbidden",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical event broker?",
      a: ["Kafka", "NATS", "EventBridge", "etcd"],
      correct: 3,
    },
    {
      q: "Event-carried state transfer means...",
      a: [
        "Events carry enough state for consumers to update local replicas without querying the producer",
        "Events carry only IDs forcing consumers to fetch",
        "Events are encrypted",
        "Events must be JSON",
      ],
      correct: 0,
    },
    {
      q: "Which is the MAIN architectural cost of pure event-driven?",
      a: [
        "Distributed flows become opaque without tracing/observability investment",
        "TLS becomes mandatory",
        "Pods can't be restarted",
        "Logs cannot be centralized",
      ],
      correct: 0,
    },
    {
      q: "Schema evolution in events typically uses...",
      a: [
        "Free-form JSON with no validation",
        "Schema registries (Avro/Protobuf/JSON-Schema) with compatibility rules",
        "Hardcoded enums in each consumer",
        "GZip compression",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about event-driven systems?",
      a: [
        "They naturally decouple producers and consumers",
        "They scale fan-out well",
        "They guarantee global ordering across topics",
        "They tolerate downstream slowness via queuing",
      ],
      correct: 2,
    },
    {
      q: "Reactive event consumers should generally be...",
      a: [
        "Idempotent and resilient to duplicates and out-of-order events",
        "Synchronous and blocking",
        "Stateful with no checkpointing",
        "Single-threaded",
      ],
      correct: 0,
    },
    {
      q: "Which is a sign your 'event' is really a command in disguise?",
      a: [
        "Its name is imperative (DoX) and only one specific consumer is meant to act on it",
        "Its name is in past tense (XHappened)",
        "Multiple unrelated consumers subscribe",
        "It carries domain context for projections",
      ],
      correct: 0,
    },
    {
      q: "Outbox pattern solves which event-driven problem?",
      a: [
        "Dual write inconsistency between the database and the broker",
        "TLS performance",
        "Queue saturation",
        "JSON parsing",
      ],
      correct: 0,
    },
    {
      q: "Which is the MOST useful trace correlation mechanism in event-driven flows?",
      a: [
        "Propagating traceparent/correlation IDs through event headers",
        "Looking up timestamps and hoping for the best",
        "Including emails in events",
        "Hashing the payload",
      ],
      correct: 0,
    },
  ],

  // Guinea — Serverless architectural models
  "324": [
    {
      q: "Serverless architectures tend to push state to...",
      a: [
        "Managed services (DBs, queues, blob stores)",
        "Local disk on the function instance",
        "In-memory globals shared across all functions",
        "The HTTP request body",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about serverless?",
      a: [
        "Functions scale to zero",
        "Functions are billed per invocation and duration",
        "Functions are guaranteed to share memory across invocations on the same physical host",
        "Cold starts are a concern for latency-sensitive paths",
      ],
      correct: 2,
    },
    {
      q: "A typical serverless pattern is...",
      a: [
        "Event source → function → managed store, glued by configuration",
        "Long-running daemon polling a queue with TCP",
        "Self-managed VMs scaled by hand",
        "Bare metal with NICs",
      ],
      correct: 0,
    },
    {
      q: "Which is the BIGGEST hidden cost of serverless?",
      a: [
        "Vendor coupling and architectural fragmentation across many tiny functions",
        "TLS upgrades",
        "Memory leaks in V8",
        "Excessive logging",
      ],
      correct: 0,
    },
    {
      q: "Why are warm-up tricks generally a sign of architectural mismatch?",
      a: [
        "They paper over cold starts; if latency matters chronically, pick a different platform or use provisioned concurrency",
        "Because warm-ups violate TLS",
        "Because cron is deprecated",
        "Because of memory limits",
      ],
      correct: 0,
    },
    {
      q: "Which workload pattern fits serverless BEST?",
      a: [
        "Bursty, event-driven, statelessly parallelizable",
        "CPU-bound 6-hour batch jobs",
        "Long-running WebSocket connections at huge scale",
        "Stateful in-memory caches",
      ],
      correct: 0,
    },
    {
      q: "FaaS function granularity should typically be...",
      a: [
        "One use case worth, not a single method",
        "Always one function per HTTP verb",
        "One function per line of code",
        "One function per environment variable",
      ],
      correct: 0,
    },
    {
      q: "Throttling per-account concurrency in serverless is...",
      a: [
        "An anti-pattern, never used",
        "Standard; cloud providers enforce per-region account limits to protect customers from runaway fan-out",
        "Only available in Kubernetes",
        "Forbidden by RFC 7231",
      ],
      correct: 1,
    },
    {
      q: "Which is true about debugging serverless?",
      a: [
        "Local emulators + distributed traces become essential because there is no SSH into a box",
        "kubectl exec works the same",
        "It is identical to debugging Kubernetes",
        "There is nothing to debug",
      ],
      correct: 0,
    },
    {
      q: "A 'lambda-lith' is...",
      a: [
        "A monolith running inside a single Lambda function, defeating most serverless benefits",
        "A super-small lambda that does one thing",
        "A managed orchestration step function",
        "An obsolete name for Step Functions",
      ],
      correct: 0,
    },
  ],

  // Guinea-Bissau — Pub/Sub vs queue-based messaging
  "624": [
    {
      q: "In pub/sub, one published message is delivered to...",
      a: [
        "Exactly one of the subscribers",
        "Every active subscriber that subscribed to the topic",
        "Only the publisher",
        "A random subset of one to three subscribers",
      ],
      correct: 1,
    },
    {
      q: "In a competing-consumers queue, one message is delivered to...",
      a: [
        "Exactly one consumer in the group (load-balanced)",
        "All consumers (fan-out)",
        "Both consumers and the publisher",
        "Only the broker",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE?",
      a: [
        "Queues are great for parallelizing the SAME work across consumers",
        "Pub/sub is great for notifying many different SUBSYSTEMS of an event",
        "Pub/sub guarantees ordered delivery to all subscribers identically",
        "Queues typically follow at-least-once semantics",
      ],
      correct: 2,
    },
    {
      q: "Kafka consumer groups can implement BOTH because...",
      a: [
        "Within a group, partitions are split (competing-consumers); across groups, each group sees all messages (pub/sub-like)",
        "Kafka only does pub/sub",
        "Kafka only does queues",
        "Kafka requires Zookeeper for either model",
      ],
      correct: 0,
    },
    {
      q: "A 'fan-out' pattern using SNS+SQS works by...",
      a: [
        "SNS publishes to multiple SQS queues, each consumed independently",
        "SQS publishes to SNS",
        "Both refuse to interoperate",
        "Lambda triggers SNS from SQS",
      ],
      correct: 0,
    },
    {
      q: "Which is the BIGGEST risk of pure pub/sub without explicit contracts?",
      a: [
        "Implicit dependencies between many subscribers and a producer that nobody documents",
        "Faster delivery than the network",
        "Mandatory TLS",
        "Required JSON schema",
      ],
      correct: 0,
    },
    {
      q: "Subscription filtering at the broker side helps when...",
      a: [
        "Many subscribers are interested in only a slice of events; the broker discards uninteresting messages before delivery",
        "All subscribers want every message",
        "Compression is impossible",
        "TLS is required",
      ],
      correct: 0,
    },
    {
      q: "Which is true about retention?",
      a: [
        "Classic queues delete on ack; logs (Kafka) retain by time/size regardless of consumers",
        "Both retain forever by default",
        "Kafka deletes on ack",
        "Queues retain by time only",
      ],
      correct: 0,
    },
    {
      q: "Which messaging style is NATURAL for an audit log read by many tools?",
      a: ["Pub/sub or log", "Single competing-consumers queue", "Direct RPC", "Polling REST"],
      correct: 0,
    },
    {
      q: "Backpressure in pub/sub is hardest because...",
      a: [
        "One slow subscriber can lag while others race ahead; each must be handled independently",
        "Pub/sub forbids backpressure",
        "Pub/sub guarantees rate limiting",
        "Subscribers all share one offset",
      ],
      correct: 0,
    },
  ],

  // Ivory Coast — CQRS read models and projections
  "384": [
    {
      q: "A projection in CQRS is most accurately...",
      a: [
        "A function applying events to update a denormalized read model",
        "A SQL view over the write database",
        "A trigger inside an ORM",
        "A Kafka consumer group offset",
      ],
      correct: 0,
    },
    {
      q: "Why is read-your-writes the classic UX pain with projections?",
      a: [
        "Projections may lag, so a user POST returning success can be followed by a GET that doesn't yet show the change",
        "TLS handshake jitter",
        "DNS caching",
        "ORM session timeouts",
      ],
      correct: 0,
    },
    {
      q: "Replaying projections is useful when...",
      a: [
        "Adding a new read model schema or fixing a bug; replay events to rebuild it from scratch",
        "TLS is expiring",
        "Pods restart",
        "Caches need warming",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about read models?",
      a: [
        "Multiple read models can be derived from the same event stream",
        "Read models are usually tailored per query pattern",
        "Read models must use the same database as the write side",
        "Read models can be optimized for specific query shapes",
      ],
      correct: 2,
    },
    {
      q: "A projection processor should handle duplicate events because...",
      a: [
        "Brokers commonly deliver at-least-once, so idempotent application is required",
        "TLS sometimes corrupts payloads",
        "Subscribers may sleep",
        "Disk space is limited",
      ],
      correct: 0,
    },
    {
      q: "Which storage choice is BAD for a projection optimized for full-text search?",
      a: ["Elasticsearch", "Algolia", "Single-row JSON in a key-value store", "OpenSearch"],
      correct: 2,
    },
    {
      q: "Tracking the last-applied event offset per projection is important to...",
      a: [
        "Resume after restart without skipping or replaying everything",
        "Comply with GDPR",
        "Set CORS headers",
        "Authenticate the consumer",
      ],
      correct: 0,
    },
    {
      q: "Which is a common pitfall when building projections?",
      a: [
        "Reading from the write side to 'fill in' fields, sneaking back to immediate consistency",
        "Storing them in dedicated tables",
        "Indexing the read columns",
        "Logging applied events",
      ],
      correct: 0,
    },
    {
      q: "Versioning projections enables...",
      a: [
        "Building a new version side-by-side, switching traffic when caught up, and deleting the old one",
        "Eliminating tests",
        "Replacing TLS",
        "Removing logging",
      ],
      correct: 0,
    },
    {
      q: "A projection should ideally be...",
      a: [
        "Idempotent, deterministic, and rebuildable from the event log",
        "Stateful with non-deterministic randomness",
        "Strongly consistent with the write side",
        "Coupled to the write storage engine",
      ],
      correct: 0,
    },
  ],

  // Lesotho — Data Lake vs Data Warehouse
  "426": [
    {
      q: "Schema-on-read vs schema-on-write maps to...",
      a: [
        "Data lake vs data warehouse, respectively",
        "Data warehouse vs data lake, respectively",
        "OLTP vs OLAP, respectively",
        "Row store vs column store, respectively",
      ],
      correct: 0,
    },
    {
      q: "A 'data swamp' is...",
      a: [
        "An overly-curated warehouse",
        "An ungoverned lake with no catalog or quality, where data goes to die",
        "A normalized OLTP system",
        "An ETL job",
      ],
      correct: 1,
    },
    {
      q: "Lakehouse architectures (Delta, Iceberg, Hudi) primarily add...",
      a: [
        "ACID and schema enforcement on top of object storage to combine lake flexibility with warehouse reliability",
        "Row-store indexes",
        "Synchronous replication",
        "Web sockets",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about data warehouses?",
      a: [
        "They typically use columnar storage for analytics",
        "They enforce schema at load time",
        "They are well-suited to ad-hoc BI queries",
        "They are optimized for high-throughput single-row OLTP writes",
      ],
      correct: 3,
    },
    {
      q: "ELT vs ETL primarily differs in...",
      a: [
        "ELT loads raw data first and transforms within the target (warehouse/lake); ETL transforms before loading",
        "ETL is newer",
        "They are synonyms",
        "ETL runs only in cloud",
      ],
      correct: 0,
    },
    {
      q: "Which file format is BEST for analytics in a lake?",
      a: ["CSV", "JSON line-delimited", "Parquet (columnar) or ORC", "XML"],
      correct: 2,
    },
    {
      q: "The 'medallion' architecture (bronze/silver/gold) describes...",
      a: [
        "Layered data refinement: raw → cleaned/conformed → curated/business-ready",
        "A new TLS protocol",
        "A Kubernetes pattern",
        "Three replicas of the same dataset",
      ],
      correct: 0,
    },
    {
      q: "Which is a STRONG sign you should pick a warehouse, not a lake?",
      a: [
        "Highly structured business reporting with strict SLAs and ad-hoc SQL by analysts",
        "Petabytes of unstructured logs",
        "Cheap long-term archival of raw data",
        "ML on raw images",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about lakes?",
      a: [
        "They tend to be cheaper per TB",
        "They store data in any shape",
        "They guarantee consistent query performance like a warehouse",
        "They support multiple compute engines on the same files",
      ],
      correct: 2,
    },
    {
      q: "A 'reverse ETL' moves data...",
      a: [
        "Out of the warehouse back to operational SaaS systems for activation",
        "From ops to lake",
        "From lake to warehouse",
        "From CSV to Parquet",
      ],
      correct: 0,
    },
  ],

  // Liberia — CAP theorem
  "430": [
    {
      q: "Under the CAP theorem, when a network partition occurs, a system must choose between...",
      a: [
        "Consistency and Latency",
        "Availability and Latency",
        "Consistency and Availability",
        "Partition tolerance and Latency",
      ],
      correct: 2,
    },
    {
      q: "Which is FALSE about CAP?",
      a: [
        "Partition tolerance is not optional in distributed systems",
        "CAP is a 'pick 3 of 3' trade-off in normal operation",
        "Most systems choose AP or CP under partitions",
        "CAP applies under partition, not normal operation",
      ],
      correct: 1,
    },
    {
      q: "Which is typically an AP system?",
      a: ["Cassandra with tunable consistency leaning to A", "ZooKeeper", "etcd", "Spanner"],
      correct: 0,
    },
    {
      q: "Which is typically a CP system?",
      a: ["ZooKeeper", "DynamoDB with default settings", "Cassandra with ONE consistency", "Dynamo paper system"],
      correct: 0,
    },
    {
      q: "PACELC extends CAP by adding...",
      a: [
        "What the system trades off when there is NO partition: latency vs consistency",
        "An extra availability category",
        "A new replication factor",
        "A pricing tier",
      ],
      correct: 0,
    },
    {
      q: "Linearizability is a stronger guarantee than...",
      a: ["Eventual consistency", "Read-your-writes", "Monotonic reads", "All of the above"],
      correct: 3,
    },
    {
      q: "Quorum reads/writes with W+R>N typically give...",
      a: [
        "Strong consistency in the absence of failures",
        "No consistency",
        "Higher latency only, no extra guarantees",
        "Eventual consistency only",
      ],
      correct: 0,
    },
    {
      q: "A 'split-brain' scenario is when...",
      a: [
        "Two nodes both think they are primary during a partition, accepting writes",
        "A node has high CPU",
        "DNS round-robin returns two IPs",
        "TLS sessions mismatch",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about eventual consistency?",
      a: [
        "Replicas converge if writes stop and the network heals",
        "Reads may return stale data temporarily",
        "It implies linearizability",
        "It is acceptable for many workloads (catalogs, social feeds)",
      ],
      correct: 2,
    },
    {
      q: "Calling a system 'CA' (no partition tolerance) is essentially saying...",
      a: [
        "It assumes the network never partitions, which is unrealistic across networks",
        "It is a serverless system",
        "It uses TLS only",
        "It is open source",
      ],
      correct: 0,
    },
  ],

  // Madagascar — Idempotency
  "450": [
    {
      q: "An idempotency key is typically...",
      a: [
        "Generated by the client, sent with the request, and used by the server to dedup retries",
        "Generated by the server and never sent to clients",
        "A TLS session ID",
        "A database primary key",
      ],
      correct: 0,
    },
    {
      q: "Which HTTP verb is naturally idempotent by spec but commonly misused as if it weren't?",
      a: ["POST", "PATCH", "PUT", "OPTIONS"],
      correct: 2,
    },
    {
      q: "An 'upsert' is idempotent because...",
      a: [
        "Multiple identical upserts converge on the same final row state",
        "It uses transactions",
        "It cannot fail",
        "It uses TLS",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about idempotency?",
      a: [
        "It is required for safe retries",
        "It enables exactly-once-like effects on top of at-least-once delivery",
        "It implies the operation has no observable side effects",
        "It depends on the operation's semantic effect, not its name",
      ],
      correct: 2,
    },
    {
      q: "A common idempotency pitfall is...",
      a: [
        "Storing only the request hash; if the body changes slightly the dedup misses",
        "Using ULIDs",
        "Using TLS",
        "Using uppercase JSON keys",
      ],
      correct: 0,
    },
    {
      q: "Idempotency keys should typically be retained for...",
      a: [
        "Forever",
        "Long enough to cover the realistic retry window, often hours to days",
        "Microseconds",
        "Until the next request from any client",
      ],
      correct: 1,
    },
    {
      q: "Which is the BEST design for charging a credit card with retries?",
      a: [
        "Client-supplied idempotency key persisted on the server with the result of the first execution",
        "Hope the network doesn't fail",
        "Use random retries with no key",
        "Disable retries entirely",
      ],
      correct: 0,
    },
    {
      q: "When the same idempotency key is replayed with a DIFFERENT request body, the server should...",
      a: [
        "Treat it as a conflict (e.g. 409) rather than silently overwrite",
        "Use the new body silently",
        "Drop the request",
        "Crash and restart",
      ],
      correct: 0,
    },
    {
      q: "Idempotency reduces what failure mode the MOST?",
      a: [
        "Duplicate side effects from network-level retries and at-least-once messaging",
        "TLS handshake errors",
        "DNS resolution loops",
        "Compiler bugs",
      ],
      correct: 0,
    },
    {
      q: "Which strategy is idempotent for an 'append to cart' operation?",
      a: [
        "Use a per-add idempotency key and store applied keys; reject duplicates",
        "Increment a counter on every request",
        "Append regardless on every receive",
        "Use POST without any dedup",
      ],
      correct: 0,
    },
  ],

  // Malawi — Sharding and partitioning
  "454": [
    {
      q: "A hash-based shard key is BEST when...",
      a: [
        "You need range scans across the key",
        "You want even distribution with no temporal hot spots",
        "You want ordered iteration",
        "Reads always span the entire dataset",
      ],
      correct: 1,
    },
    {
      q: "Hot keys cause...",
      a: [
        "All writes for a particular key concentrate on one shard, saturating it",
        "Improved cache locality",
        "Better fault tolerance",
        "Even load",
      ],
      correct: 0,
    },
    {
      q: "Resharding is painful because...",
      a: [
        "Data must be moved between shards online, often while traffic continues",
        "TLS must be disabled",
        "The DBA quits",
        "JSON must be re-encoded",
      ],
      correct: 0,
    },
    {
      q: "Consistent hashing helps with...",
      a: [
        "Minimizing data movement when shards are added/removed",
        "Compression",
        "TLS handshake",
        "Authentication",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about sharding?",
      a: [
        "Cross-shard joins/transactions are usually expensive or impossible",
        "Pick a key carefully — wrong choice is costly to fix later",
        "Geographic sharding can simplify data residency rules",
        "Sharding always improves analytic query latency",
      ],
      correct: 3,
    },
    {
      q: "Range-based sharding by timestamp is risky because...",
      a: [
        "All new writes hit the newest shard, creating a hotspot",
        "Old data cannot be read",
        "The TLS cert expires",
        "Indexes break",
      ],
      correct: 0,
    },
    {
      q: "A directory-based shard scheme uses...",
      a: [
        "A lookup service mapping keys to shards, enabling rebalancing but adding a hop",
        "DNS records per row",
        "Etcd as the data store",
        "Sharding by file extension",
      ],
      correct: 0,
    },
    {
      q: "Which is true about reads in a sharded system?",
      a: [
        "Reading by shard key is cheap; queries without it must scatter-gather",
        "All reads are cheap regardless of key",
        "All reads scatter-gather",
        "Reads cannot be served from replicas",
      ],
      correct: 0,
    },
    {
      q: "Tenant-per-shard is appropriate when...",
      a: [
        "Tenants need isolation, predictable performance, and individual scaling",
        "All tenants are tiny and similar",
        "You want maximum density",
        "Cross-tenant joins are required",
      ],
      correct: 0,
    },
    {
      q: "The BIGGEST risk of sharding too early is...",
      a: [
        "Operational complexity and the cost of an irreversible bad choice when a single instance would have sufficed",
        "TLS overhead",
        "Network jitter",
        "Compile time",
      ],
      correct: 0,
    },
  ],

  // Mali — API versioning and backward compatibility
  "466": [
    {
      q: "Which change is SAFELY backward-compatible in JSON REST APIs?",
      a: [
        "Adding a new optional response field",
        "Renaming an existing field",
        "Changing the type of a field from int to string",
        "Removing a previously required field",
      ],
      correct: 0,
    },
    {
      q: "Which versioning approach is MOST visible/explicit to clients?",
      a: [
        "Version in URL path (/v1/orders)",
        "Default version with implicit upgrade",
        "Branching DB schemas",
        "Server-controlled silent migration",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about API versioning?",
      a: [
        "Version negotiation via media types ('application/vnd.x+json;v=2') is fine-grained",
        "Header-based versioning is invisible in browser URLs",
        "Path versioning prevents you from ever shipping a new version",
        "Routing differs per approach but the contract questions remain",
      ],
      correct: 2,
    },
    {
      q: "Deprecating a field cleanly typically involves...",
      a: [
        "Document deprecation, add Sunset/Deprecation header, keep emitting it for at least one major version, then remove",
        "Delete it immediately to force clients to fix",
        "Rename to indicate deprecated",
        "Move it to a different endpoint silently",
      ],
      correct: 0,
    },
    {
      q: "Which is a SAFE additive change?",
      a: [
        "Adding a new endpoint",
        "Changing an enum value's meaning",
        "Reordering required parameters",
        "Removing a status code from possible responses",
      ],
      correct: 0,
    },
    {
      q: "Tolerant readers/writers pattern means...",
      a: [
        "Consumers ignore unknown fields, producers omit fields they don't intend to set",
        "Use only JSON Schema strict mode",
        "Reject any unknown fields",
        "Use XML",
      ],
      correct: 0,
    },
    {
      q: "Which is TRUE about adding a new required field on requests?",
      a: [
        "It is a breaking change for existing clients",
        "It is safely backward-compatible",
        "It only affects responses",
        "It is invisible to clients",
      ],
      correct: 0,
    },
    {
      q: "Capability negotiation is useful when...",
      a: [
        "Clients advertise what they support and the server tailors features without a full version bump",
        "TLS handshakes fail",
        "Caching is impossible",
        "DNS is offline",
      ],
      correct: 0,
    },
    {
      q: "Which is the BIGGEST risk of supporting many old versions?",
      a: [
        "Maintenance burden and bug surface area grow combinatorially",
        "TLS performance",
        "DNS caching",
        "Increased compression ratio",
      ],
      correct: 0,
    },
    {
      q: "Which is the BEST practice for breaking changes?",
      a: [
        "Ship a parallel v2 path, support clients to migrate, then sunset v1 with notice",
        "Patch v1 in place silently",
        "Send a single-day email and remove v1",
        "Use HTTP 410 immediately",
      ],
      correct: 0,
    },
  ],

  // Mauritania — Load balancing and failover design
  "478": [
    {
      q: "L4 vs L7 load balancers differ in that...",
      a: [
        "L4 operates at TCP/UDP and is content-agnostic; L7 inspects HTTP, routing and policy on it",
        "L4 inspects HTTP, L7 doesn't",
        "They are synonyms",
        "L7 only does UDP",
      ],
      correct: 0,
    },
    {
      q: "Which balancing algorithm best suits sticky sessions for cache locality without server-side state?",
      a: ["Round-robin", "Least connections", "Consistent hashing on a session key", "Random"],
      correct: 2,
    },
    {
      q: "Active health checks should ideally...",
      a: [
        "Hit a dedicated /healthz that verifies the dependencies the server needs to serve traffic",
        "Hit / and assume a 200 means ready",
        "Ping the host every 5 minutes",
        "TCP connect only",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about failover?",
      a: [
        "Faster MTTR generally beats heroic prevention",
        "Stateful failover requires replicating session/state across nodes or a shared store",
        "DNS-based failover is instant for all clients due to TTL=0",
        "Health checks should be conservative to avoid flapping",
      ],
      correct: 2,
    },
    {
      q: "Why is 'least connections' often better than round-robin?",
      a: [
        "It accounts for backends with different speeds; sluggish servers naturally get fewer assignments",
        "It is older and simpler",
        "It requires no health checks",
        "It uses fewer ports",
      ],
      correct: 0,
    },
    {
      q: "Which is a benefit of weighted load balancing?",
      a: [
        "Routing traffic proportionally to backend capacity (e.g. older smaller hosts get less)",
        "Avoiding TLS",
        "Removing the need for health checks",
        "Faster TLS handshakes",
      ],
      correct: 0,
    },
    {
      q: "Slow-start in load balancers prevents...",
      a: [
        "Newly added healthy backends from being hammered with full traffic before warm-up",
        "TLS session resumption",
        "DNS recursion",
        "Cookie storms",
      ],
      correct: 0,
    },
    {
      q: "An anycast IP scheme means...",
      a: [
        "Multiple physically distinct sites advertise the same IP; routing reaches the topologically closest",
        "Multicast UDP",
        "Broadcast to all clients",
        "TLS pinning by AS number",
      ],
      correct: 0,
    },
    {
      q: "Which is the riskiest health check design?",
      a: [
        "Deep health checks that fail when any non-critical dependency hiccups, cascading the LB to mark everything down",
        "Shallow checks with separate readiness vs liveness semantics",
        "Independent per-instance checks",
        "Active checks with backoff",
      ],
      correct: 0,
    },
    {
      q: "Active/active vs active/passive failover differ in that...",
      a: [
        "Active/active serves traffic from all sites concurrently; active/passive holds the standby idle until needed",
        "Active/passive is a kind of multicast",
        "Active/active requires DNS round-robin only",
        "They are synonyms",
      ],
      correct: 0,
    },
  ],
};
