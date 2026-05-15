import type { QuestionPool } from "./types";

export const questions: QuestionPool = {
  // Angola — Layered (n-tier) architecture
  "024": [
    {
      q: "What is the BIGGEST risk of a strict layered architecture in practice?",
      a: [
        "Persistence concerns and SQL gradually leak upward into domain code, hollowing the model",
        "It cannot be unit tested at any layer because the layers are tightly bound to one another",
        "It forbids the use of interfaces between adjacent layers in any practical implementation",
        "It requires microservices to be adopted by any team that wants to ship a layered system",
      ],
      correct: 0,
    },
    {
      q: "In an n-tier app, the UI typically does NOT...",
      a: [
        "Call the application or service layer to perform any operation that has been requested by the end user",
        "Render views that present the underlying data to the user in their preferred form and locale on the screen",
        "Reach directly into the data layer, bypassing the service layer that orchestrates work",
        "Validate the basic shape of input before submitting it to the layer immediately below for further processing",
      ],
      correct: 2,
    },
    {
      q: "Which classical layer is responsible for orchestrating use cases?",
      a: [
        "The presentation layer, which renders views and accepts input from end users",
        "The application or service layer, which orchestrates the steps of each use case",
        "The domain layer, which holds the entities and rules of the business problem",
        "The infrastructure layer, which handles persistence, messaging, and external IO",
      ],
      correct: 1,
    },
    {
      q: "An 'anemic domain model' typically results when...",
      a: [
        "The domain layer is rich with deeply nested behavior and business invariants across each entity",
        "Business rules drift into the service layer, leaving entities as plain data bags",
        "The data layer enforces uniqueness constraints through indexes and check constraints aggressively",
        "The UI layer takes over routing and dispatching of incoming requests across the entire system",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about strict (closed) layering?",
      a: [
        "Each layer may only call the layer directly below it in the layering hierarchy of the application",
        "Calls may freely skip layers in any direction, including from UI to data directly",
        "It tends to increase isolation of concerns between the conceptually different layers of the system",
        "It restricts coupling between non-adjacent layers in the system's overall layering chain hierarchy",
      ],
      correct: 1,
    },
    {
      q: "An open layered architecture allows...",
      a: [
        "Bypassing intermediate layers (for example, UI calling the data layer directly)",
        "Layers to fail open under heavy load and start dropping requests gracefully with no observable degradation",
        "Only public APIs to be exposed between layers of the system across every boundary in the layering hierarchy",
        "Only asynchronous calls between layers of the system on every interaction path between any pair of layers",
      ],
      correct: 0,
    },
    {
      q: "Why do many teams move beyond n-tier toward hexagonal/clean architectures?",
      a: [
        "The n-tier style explicitly forbids test-driven development as part of its definition",
        "The n-tier downward dependency chain couples the domain to infrastructure choices",
        "The n-tier style requires Kubernetes as part of its standard deployment topology",
        "The n-tier style disallows the use of ORMs anywhere in its standard implementation",
      ],
      correct: 1,
    },
    {
      q: "A 'thin domain layer with rich services' is essentially...",
      a: [
        "Transaction Script style, sometimes called procedural code in object-oriented clothing",
        "Domain-Driven Design done well, with a behavior-heavy and very rich domain layer everywhere across the system",
        "CQRS, with commands and queries fully separated at the service boundary of the application across every feature",
        "Event sourcing, with the event log as the single system of record for every aggregate's persistent state in the platform",
      ],
      correct: 0,
    },
    {
      q: "Which is TRUE about cross-cutting concerns in n-tier?",
      a: [
        "Logging, auth, and transactions belong in exactly one layer for the architecture to be considered clean and well-formed",
        "They naturally cut across layers and are typically handled via decorators or middleware",
        "They are explicitly forbidden in any layered architecture and must be moved out into a separate service of their own",
        "They live exclusively inside the data layer of every typical n-tier system anywhere in the production ecosystem",
      ],
      correct: 1,
    },
    {
      q: "What is the MOST honest reason layered architecture remains popular?",
      a: [
        "It is by far the fastest architectural style at runtime among all the well-known and widely deployed options",
        "It is simple to communicate and onboard to, with a predictable structure on every project",
        "It scales horizontally without any additional effort or specialized tooling on the part of the operating team",
        "Most frameworks refuse to support any other architectural style for new applications targeting production today",
      ],
      correct: 1,
    },
  ],

  // Benin — Clean/Hexagonal Architecture
  "204": [
    {
      q: "In Hexagonal Architecture, where do dependencies point?",
      a: [
        "Outward from the domain toward the adapters that connect to external systems and dependencies",
        "Inward toward the domain through ports, which are interfaces owned by the domain",
        "Bidirectionally between adapters and the domain, with no clearly preferred direction at all",
        "Sideways across adapters at the same architectural level, with no inward or outward direction at any time",
      ],
      correct: 1,
    },
    {
      q: "A 'port' in hexagonal terminology is...",
      a: [
        "An OS-level TCP port that the application listens on for incoming connections",
        "An interface defined by the domain describing how the outside world interacts with it",
        "A network protocol used to exchange messages between two adjacent services in production",
        "A code-generation pragma used by the build to emit a particular kind of adapter from SDL",
      ],
      correct: 1,
    },
    {
      q: "Adapters in hexagonal architecture are...",
      a: [
        "Concrete implementations of ports for specific technologies (HTTP, DB, queues)",
        "Static fields on a single god class that the rest of the application depends on heavily",
        "Free functions in the domain layer that perform IO directly against external systems",
        "Reflection-based proxies only, generated dynamically at runtime from interface metadata",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about Clean Architecture's Dependency Rule?",
      a: [
        "Source code dependencies are required to point only inward across architectural circles",
        "Inner circles know nothing about the outer circles or their concrete implementations",
        "Entities depend on framework code for their persistence and serialization concerns",
        "Use cases orchestrate entities without knowing the delivery mechanism of the request",
      ],
      correct: 2,
    },
    {
      q: "A controller in Clean Architecture should typically...",
      a: [
        "Contain the business rules of the application along with persistence-side concerns",
        "Call use-case interactors and translate HTTP to and from input/output model objects",
        "Issue SQL directly against the database for each request that arrives at the controller",
        "Be a singleton with mutable global state shared across every request and every thread",
      ],
      correct: 1,
    },
    {
      q: "What is the testing payoff of hexagonal architecture?",
      a: [
        "Unit tests no longer need any assertions because the architecture proves correctness for you",
        "The domain can be exercised by stub adapters with no IO, completing in milliseconds for tests",
        "Tests automatically run in production as part of every release pipeline without any setup",
        "The compiler generates tests automatically from the domain interfaces without programmer effort",
      ],
      correct: 1,
    },
    {
      q: "Which statement most accurately distinguishes hexagonal from layered?",
      a: [
        "Hexagonal architecture forbids any kind of layering inside the application across all of its components and modules",
        "Hexagonal makes external dependencies symmetric: any input or output is just another adapter behind a port",
        "Hexagonal architecture mandates microservices and a particular deployment topology for every system that adopts it",
        "Hexagonal architecture forbids the use of ORMs anywhere in the application, including inside dedicated database adapters",
      ],
      correct: 1,
    },
    {
      q: "Where should validation rules typically live?",
      a: [
        "Only in the UI layer of the application, since that is where the user provides input directly to the system at the boundary",
        "Only in the database layer using CHECK constraints, since the database is the ultimate system of record for the platform",
        "Domain invariants live in entities; input-format validation lives in the adapter or use-case input model",
        "Distributed evenly across all classes in the application so that every class shares the validation load across the codebase",
      ],
      correct: 2,
    },
    {
      q: "Inversion of control in hexagonal architecture is achieved by...",
      a: [
        
        "Forbidding the use of constructors in the codebase entirely and relying on factory methods everywhere instead",
        "Reflecting on every call at runtime to choose an implementation based on the calling context dynamically",
        "Generating SQL at compile time from the domain entity definitions found in the source code of the project",
        "Domain code declaring port interfaces and outer layers supplying concrete implementations of those ports",
      
      ],
      correct: 3,
    },
    {
      q: "Which is the MOST common pitfall when adopting Clean Architecture?",
      a: [
        "Overengineering small CRUD applications with mountains of boilerplate that delivers no actual benefit",
        "Excessive runtime performance gains that overwhelm the existing infrastructure of the team and the entire platform",
        "An inability to use any dependency-injection container in any layer of the application under any configuration scenario",
        "A forced switch to functional programming languages for every project that adopts the Clean Architecture style at all",
      ],
      correct: 0,
    },
  ],

  // Botswana — DDD: entities, aggregates, value objects
  "072": [
    {
      q: "An aggregate root's role is to...",
      a: [
        "Be the only allowed write entry point that enforces invariants for the entire aggregate",
        "Be a single database table that captures every aggregate in the bounded context cleanly",
        "Hold all the queries used by the bounded context, organized in one centralized location",
        "Cache domain events for later replay against any other aggregate that subscribes to them",
      ],
      correct: 0,
    },
    {
      q: "Which best distinguishes a Value Object from an Entity?",
      a: [
        "Value Objects have a stable identity over time; Entities are identity-less by definition",
        "Value Objects are immutable and identity-less; equality is determined by their value",
        "Value Objects must be limited to primitive types only and cannot contain any composition",
        "Entities cannot have behavior of any kind and exist purely as named bags of typed fields",
      ],
      correct: 1,
    },
    {
      q: "Why are references between aggregates usually by ID, not direct object reference?",
      a: [
        "It is a long-standing aesthetic preference of the DDD community without practical justification",
        "To avoid implicit lazy-loading and transactional coupling between separate aggregate instances",
        "Direct object references are explicitly forbidden by the HTTP specification for REST endpoints",
        "To use less memory in any in-memory caches that the application maintains during execution",
      ],
      correct: 1,
    },
    {
      q: "A bounded context is...",
      a: [
        
        "A microservice's CPU quota that the orchestrator enforces during scheduling decisions",
        "A class with private fields that hides its implementation details from outside callers",
        "A namespace within which a particular model and ubiquitous language apply consistently",
        "An ORM session that wraps a single business transaction inside a unit-of-work boundary",
      
      ],
      correct: 2,
    },
    {
      q: "Which is FALSE about aggregates?",
      a: [
        "An aggregate is a transactional consistency boundary inside the bounded context it belongs to",
        "Operations spanning aggregates should be eventually consistent across boundaries when possible",
        "Aggregates may freely call each other's setters and reach into each other's internal state",
        "Only the aggregate root is referenced by external code in any well-modeled domain layer",
      ],
      correct: 2,
    },
    {
      q: "A domain event is BEST described as...",
      a: [
        "A UI event from clicking a button on a particular form presented to the end user in a browser session",
        "Something significant that has happened in the domain, in past tense, that other parts care about",
        "A log line written by the application that may or may not contain useful debugging information for the operator",
        "A database trigger that fires as part of every transaction that modifies the underlying tables in any of the schemas",
      ],
      correct: 1,
    },
    {
      q: "Which is a sign your aggregate is too LARGE?",
      a: [
        
        "It contains a few well-named value objects that capture domain-language concepts cleanly across the aggregate's model",
        "It has a clear root that owns the invariants of the entities it transitively contains in the aggregate hierarchy",
        "Frequent concurrency conflicts on unrelated operations within the same aggregate instance",
        "It is referenced by ID externally by collaborating aggregates and bounded contexts alike across the entire system topology",
      
      ],
      correct: 2,
    },
    {
      q: "Ubiquitous language means...",
      a: [
        "Naming variables in English so that international team members can collaborate effectively across the platform",
        "A shared vocabulary used identically in code, tests, and conversations within a bounded context",
        "ISO 639 language codes embedded in field names so that translations are explicit in the model across services",
        "JSON keys must be expressed strictly in lowercase across every API exposed by the platform's services in production",
      ],
      correct: 1,
    },
    {
      q: "A 'shared kernel' between bounded contexts is...",
      a: [
        "A safe default for any integration between teams, since shared code is always preferable to duplication",
        "A high-coupling integration where changes require coordinated agreement across the teams involved",
        "An anti-corruption layer that translates between the two contexts to prevent model contamination",
        "An operating-system feature that the bounded contexts rely on for inter-process communication on hosts",
      ],
      correct: 1,
    },
    {
      q: "Which sentence best fits a Repository in DDD?",
      a: [
        "A collection-like abstraction over aggregate persistence offered to the domain layer's clients",
        "A class containing all of the SQL statements used by every component of the entire system across the platform",
        "A factory dedicated to constructing value objects from the data persisted in the data store at every layer of the system",
        "A scheduler responsible for running background jobs at regular intervals across the platform on every node in the cluster",
      ],
      correct: 0,
    },
  ],

  // Burkina Faso — CQRS
  "854": [
    {
      q: "CQRS's core idea is to...",
      a: [
        "Split read and write models so that each can evolve and scale independently from the other",
        "Replace SQL databases with NoSQL stores across every part of the application's data layer",
        "Use a single model for both reads and writes across every feature in the application uniformly",
        "Make every operation synchronous so that callers always get an immediate, deterministic answer",
      ],
      correct: 0,
    },
    {
      q: "CQRS WITHOUT event sourcing means...",
      a: [
        "Reads are entirely impossible because the events that drive the read model do not exist anywhere",
        "You separate command and query models, while still using a normal database; both styles are valid",
        "You are required to use Kafka as the broker between the write side and the read side of the system",
        "You must accept eventual consistency between the write side and the read side at every layer",
      ],
      correct: 1,
    },
    {
      q: "A naive CQRS pitfall is...",
      a: [
        "Always being fast and never blocking any caller for any reason, no matter the underlying load",
        "Treating CRUD as CQRS by renaming methods without actually separating the models or scaling needs",
        "Using DTOs as the transport between the application boundary and the use-case layer of the system",
        "Using the same database for both the command and the query sides of the application architecture",
      ],
      correct: 1,
    },
    {
      q: "Which is TRUE about eventual consistency in CQRS?",
      a: [
        "Reads in CQRS are always immediately consistent with the most recent writes performed by any client at the moment of the read, by construction",
        "Read projections may lag the write model by some interval; the UX must handle the staleness gracefully",
        "Eventual consistency is mathematically impossible whenever CQRS is used as the architectural style for the system across every feature",
        "Eventual consistency in CQRS requires gRPC as the transport protocol between the two model sides under every supported deployment topology",
      ],
      correct: 1,
    },
    {
      q: "Which is a STRONG indicator CQRS will pay off?",
      a: [
        
        "A small CRUD admin tool that a handful of operations users access during regular business hours",
        "A read pattern vastly different from and significantly more demanding than the write workload",
        "A monolith with about twenty internal users that performs only basic create and read operations",
        "Simple key-value lookups that the existing database can already handle with no scaling concerns",
      
      ],
      correct: 1,
    },
    {
      q: "Where do read models typically come from in CQRS + Event Sourcing?",
      a: [
        "Directly from joining the write tables of the application in queries that span the schema heavily",
        "Projectors that consume the event stream and update denormalized read stores tailored to queries",
        "Database triggers configured on the write database that maintain the read views automatically",
        "Manual nightly scripts that batch-process the event log and rebuild the read models from scratch",
      ],
      correct: 1,
    },
    {
      q: "Commands in CQRS are typically...",
      a: [
        "Named imperatively (e.g. ShipOrder) and return success or failure without returning data",
        "Always required to return the entire updated entity to the caller after applying the command",
        "Modeled as HTTP GET requests so that they can be cached at the edge by intermediaries safely",
        "Idempotent by accident, since no explicit work is required to make them safe to retry on failure",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about CQRS scaling benefits?",
      a: [
        "Read databases can be scaled out independently of the write database to handle the query traffic of the platform",
        "Different storage technologies can be chosen per side of the split, such as a dedicated search engine for the read side",
        "It completely eliminates the need for indexes on either side of the architectural split entirely",
        "Cache invalidation can be driven by the same event stream that updates the read projections in the platform's CQRS layer",
      ],
      correct: 2,
    },
    {
      q: "A common UX challenge introduced by CQRS is...",
      a: [
        "Users seeing their own recent writes not yet reflected in the read view (read-your-writes problems)",
        "Slower form rendering on the client side because the read model is stored in a different database than the write side",
        "An inability to use HTTPS for any portion of the application, including the command-side endpoints exposed to clients",
        "A mandatory CAPTCHA challenge before every command, regardless of the user's authentication state at the time of the call",
      ],
      correct: 0,
    },
    {
      q: "Which is a recommended approach to validate commands?",
      a: [
        "Validate them against the read model only, since the read model contains the most useful data",
        "Validate them against the write-side aggregate's current state inside the transaction that applies them",
        "Skip validation entirely and rely on retries from upstream callers to eventually succeed at the operation",
        "Perform all command validation in the UI and trust whatever data arrives at the server unconditionally",
      ],
      correct: 1,
    },
  ],

  // Burundi — Event Sourcing
  "108": [
    {
      q: "What is the system of record in an event-sourced system?",
      a: [
        "The latest snapshot taken of each aggregate's state at a periodic interval over the past day",
        "An append-only ordered log of immutable domain events captured for every aggregate in the system",
        "The most recent read model produced by the projection pipeline running over the historical stream",
        "A normalized SQL schema kept perfectly in sync with the latest writes that arrive at the system",
      ],
      correct: 1,
    },
    {
      q: "Why do snapshots exist in event-sourced systems?",
      a: [
        "To delete old events from the event log so that storage costs do not grow without bound forever",
        "To avoid replaying potentially millions of events when rebuilding the state of a single aggregate",
        "To enable HTTPS termination at the boundary between the event store and the projection processors",
        "To replace the event log entirely once the snapshot has been written successfully to the snapshot store",
      ],
      correct: 1,
    },
    {
      q: "Which is the MAIN risk of changing the shape of an event after deployment?",
      a: [
        "It will cost extra CPU cycles each time an event of the changed shape is serialized to the store",
        "Old persisted events cannot be cleanly deserialized; upcasters or versioned event types become required",
        "Log files will increase in size by approximately five percent, depending on the underlying encoding choice",
        "Encryption of the event payloads will fail intermittently whenever the event's shape has been changed",
      ],
      correct: 1,
    },
    {
      q: "A compensating event in ES is typically used when...",
      a: [
        "You realize a wrong event was written and want to record a corrective fact, not delete history",
        "You want to truncate the event log because it has grown larger than is convenient to keep around",
        "You ran out of disk space on the event store and need to discard the oldest events to make room",
        "You moved to a new database and need to mark the migration boundary in the historical event log",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about event sourcing benefits?",
      a: [
        "Time travel by replaying events to any point in the historical record of the aggregate's lifetime",
        "A natural audit log that captures every change to the system's state with full domain context",
        "It trivially supports arbitrary ad-hoc queries with no additional engineering or modeling effort",
        "Multiple read models can be derived from the same set of events, each tailored to one use case",
      ],
      correct: 2,
    },
    {
      q: "GDPR 'right to be forgotten' on an immutable event log is typically handled by...",
      a: [
        "Mutating the original events directly to redact personal data inside the historical record retroactively",
        "Crypto-shredding: encrypting personal data with a per-subject key that can be deleted later if needed",
        "Ignoring the regulation entirely on the grounds that immutable event logs cannot legally be edited at all",
        "Snapshotting the aggregate without including personal data, while leaving the underlying events intact",
      ],
      correct: 1,
    },
    {
      q: "An event's optimistic concurrency check usually involves...",
      a: [
        "Comparing the caller's expected version number with the aggregate's current version when appending",
        "Locking the entire event stream pessimistically for the full duration of every append operation against the store",
        "Reading from a read replica of the event store to figure out whether any concurrent writers exist before appending",
        "Using an auto-increment primary key column on the event row that the database generates on every insert into the table",
      ],
      correct: 0,
    },
    {
      q: "Which is true about events vs commands?",
      a: [
        "Both events and commands are imperative in tone and are structurally indistinguishable from each other in any DDD codebase",
        "Commands express intent and may be rejected; events are facts that have already happened in the system",
        "Events are imperative requests for action, while commands are descriptive past-tense statements about state in the platform",
        "Events and commands are exactly the same concept under two slightly different names in DDD literature across different books",
      ],
      correct: 1,
    },
    {
      q: "The MAIN consequence of choosing event sourcing is...",
      a: [
        
        "There is no need to back up the event store at all, since the entire event log can always be rebuilt from existing snapshots on disk",
        "A trivially simple migration story whenever the domain model or technology stack needs to change later in the lifetime of the project",
        "A massive ramp-up in operational and design complexity that must be justified by real, concrete benefits",
        "There is no need to maintain any read models at all, since every query goes directly against the raw event log on every request",
      
      ],
      correct: 2,
    },
    {
      q: "Which is a poor fit for event sourcing?",
      a: [
        "Domains where temporal or auditable history is itself the business value being delivered to customers",
        "Trading platforms and financial ledgers that require a full audit trail of every change to balances",
        "Simple CRUD applications with no audit requirements and aggregates that have no behavior worth modeling",
        "Order workflows with multiple status transitions over time that the business cares about reviewing later",
      ],
      correct: 2,
    },
  ],

  // Cameroon — Monolith vs microservices
  "120": [
    {
      q: "Which is the MOST overlooked cost of microservices?",
      a: [
        
        "A general lack of REST support among the major microservice frameworks shipped in the last few years",
        "Networking, distributed data, and operational complexity all multiplied by N services in production",
        "A complete inability to use TypeScript in any microservice-based platform built with modern frameworks",
        "The impossibility of horizontal scaling for any of the services produced by a microservices architecture",
      
      ],
      correct: 1,
    },
    {
      q: "A 'distributed monolith' is a system that...",
      a: [
        "Is well-architected and loosely coupled across every service boundary in its overall production deployment topology",
        "Splits into services but couples them at deploy or runtime so they must change together everywhere",
        "Runs as a single binary on a single host and never crosses any process or network boundary at all in production",
        "Uses event sourcing on every service as the single system of record for that service's bounded context inside the platform",
      ],
      correct: 1,
    },
    {
      q: "Which Conway's-Law implication is relevant?",
      a: [
        "Service boundaries tend to mirror the communication structures of the organization that builds them",
        "Every team in a microservices organization must use the Java programming language for new services",
        "Microservices fundamentally cannot be deployed independently of one another under any circumstances",
        "Conway's Law applies only to compilers and is therefore irrelevant to microservice design decisions",
      ],
      correct: 0,
    },
    {
      q: "When are microservices LIKELY a good fit?",
      a: [
        "When three engineers are building a green-field MVP that has not yet found product-market fit",
        "When many teams need independent deploys, different scaling needs, and a polyglot stack at scale",
        "When tight transactional consistency is required across every feature in the entire product line",
        "When the team is building a simple internal tool with no production traffic of any meaningful kind",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about monoliths?",
      a: [
        "They can be very well-modularized internally with clear ownership of each module by a team",
        "They can be scaled horizontally as a single deploy unit behind a load balancer in production",
        "They preclude the use of domain-driven design as an architectural style in any way whatsoever",
        "They simplify cross-feature transactions by keeping all state in one process and one database",
      ],
      correct: 2,
    },
    {
      q: "'Modular monolith' implies...",
      a: [
        "Strict internal module boundaries with each module living in its own separate codebase and repository",
        "One deploy unit but strong internal module boundaries with explicit module APIs and dependencies",
        "Microservices running on the same physical node in a configuration that simulates a monolith on disk",
        "A complete absence of any dependency-injection mechanism inside the application's runtime layer",
      ],
      correct: 1,
    },
    {
      q: "Which deployment property is hardest to keep in microservices?",
      a: [
        "Independent deploys, especially when shared schemas or contracts force lockstep releases anyway",
        "Standard logging across every service in the platform's observability and monitoring infrastructure",
        "Standard containerization of every service in the platform's build and packaging system as expected",
        "Standard health checks on every service in the platform's deployment and load-balancing topology",
      ],
      correct: 0,
    },
    {
      q: "Microservices often fail because teams underestimate...",
      a: [
        
        "The size of container images produced by typical microservice build pipelines over the platform's lifetime",
        "How fast Kubernetes is at scheduling Pods and how quickly the cluster can boot up new replicas",
        "How long the YAML files for typical microservice deployments tend to grow over the lifetime of the project",
        "Database-per-service and the resulting need for sagas, projections, and event-driven integrations",
      
      ],
      correct: 3,
    },
    {
      q: "Which is a TRUE statement about transactions across services?",
      a: [
        "ACID transactions across HTTP services are routine and work transparently in every common framework used in production",
        "Two-phase commit is the default mechanism in most modern service meshes that are available on the market today across vendors",
        "Cross-service consistency typically uses sagas, outbox, or events rather than two-phase commit protocols",
        "All services in a microservices platform must share one single database to make transactions feasible across the platform's nodes",
      ],
      correct: 2,
    },
    {
      q: "Which is the strongest argument FOR a modular monolith over microservices early on?",
      a: [
        "It scales better than any service mesh and removes the need for any service-to-service communication",
        "It defers the operational complexity of microservices until autonomous deploys are genuinely required",
        "It mandates domain-driven design as a strict requirement, which would otherwise be skipped by the team",
        "It enables polyglot persistence trivially across every module in the application without any extra effort",
      ],
      correct: 1,
    },
  ],

  // Cabo Verde — API-First (OpenAPI/Swagger)
  "132": [
    {
      q: "What is the key promise of API-first design?",
      a: [
        
        "Frontend teams no longer require backend developers, because the spec replaces both halves entirely",
        "No backend code ever needs to be written, because the spec itself somehow produces a runtime engine",
        "REST is the only allowed protocol in any system that chooses to follow the API-first design discipline",
        "The OpenAPI spec is the contract; clients and servers can be generated and evolved against it",
      
      ],
      correct: 3,
    },
    {
      q: "Which is NOT typically generated from an OpenAPI spec?",
      a: [
        "Server stubs generated in the team's chosen language for implementing each endpoint defined in the spec",
        "Strongly typed client SDKs generated in multiple languages for callers of the API across the entire organization",
        "Domain business rules that describe how the data model behaves in the underlying application logic",
        "Interactive API documentation that lets a reader try each endpoint live from a browser interface in the docs site",
      ],
      correct: 2,
    },
    {
      q: "A 'breaking change' that often slips past API-first reviews is...",
      a: [
        "Adding a new optional property to a response schema that existing clients are free to ignore",
        "Making a previously optional response field required, breaking clients that handle its absence",
        "Adding a new endpoint to the API spec that no existing client even knows about, much less calls",
        "Adding a new tag in the tag section of the spec that helps tooling organize the endpoint list",
      ],
      correct: 1,
    },
    {
      q: "OpenAPI 'oneOf' vs 'anyOf' differ in that...",
      a: [
        
        "anyOf is strictly stricter than oneOf and rejects values that match more than a single schema branch",
        "oneOf requires the value to match exactly one schema branch; anyOf requires it to match at least one",
        "They are exact synonyms in the OpenAPI specification and may be used interchangeably across any document",
        "Only oneOf supports a discriminator keyword, while anyOf forbids discriminators in every applicable schema",
      
      ],
      correct: 1,
    },
    {
      q: "Which document validation should run in CI for an API-first repo?",
      a: [
        
        "JSON minification of the rendered OpenAPI document to reduce the bytes shipped to the docs site at build time",
        "Only spell-checking of the prose text inside the description fields scattered throughout the spec document",
        "Spec linting (e.g. Spectral) plus schema validation plus breaking-change detection vs the main branch",
        "An HTTP version check of the spec document URL to ensure that the documentation site speaks the right version",
      
      ],
      correct: 2,
    },
    {
      q: "A discriminator in OpenAPI is used to...",
      a: [
        "Compress responses on the wire by removing redundant property names from polymorphic payload schemas",
        "Pick the correct schema branch for polymorphic types based on the value of a designated property",
        "Mark deprecated endpoints in the spec so that documentation tools can render them with a warning style",
        "Set the CORS headers that the OpenAPI tooling emits when serving the spec to a browser-based client",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about API-first?",
      a: [
        "It enables parallel work between frontend and backend teams while the spec evolves under review",
        "It encourages contract reviews handled much like code reviews on changes to the OpenAPI document",
        "It completely eliminates the need for integration tests because the spec covers every interaction case",
        "It supports SDK generation across languages used by callers of the API across the organization at scale",
      ],
      correct: 2,
    },
    {
      q: "OpenAPI security schemes describe...",
      a: [
        "The encryption-at-rest configuration for the application's underlying database engine in production",
        "How clients authenticate, covering apiKey, http bearer/basic, oauth2, and openIdConnect schemes",
        "The list of allowed TLS cipher suites that the API server negotiates with each connecting client",
        "Server-side password complexity rules that the API enforces when end users register a new account",
      ],
      correct: 1,
    },
    {
      q: "Pagination is BEST modelled in OpenAPI by...",
      a: [
        "Putting the pagination parameters into the body of GET requests, since GET supports bodies in practice across servers",
        "Defining query parameters (limit/cursor or page/size) and a response object with items and a nextLink field",
        "Hardcoding the page size to fifty items per response and never exposing pagination controls to the caller for any endpoint",
        "Returning HTTP 206 Partial Content on every response, regardless of the size or completeness of the data being returned to the caller",
      ],
      correct: 1,
    },
    {
      q: "A team uses 'design-first' to mean OpenAPI is authored before any code. The biggest discipline required is...",
      a: [
        
        "Banning examples in the spec entirely, since examples make readers focus on specific shapes rather than schemas",
        "Adopting GraphQL as the actual query language even though the spec is authored in OpenAPI format upstream",
        "Using only YAML and never JSON for the spec document, since one of the two formats is somehow superior to the other",
        "Avoiding code-first regeneration of the spec from the existing handlers, which defeats the contract gate",
      
      ],
      correct: 3,
    },
  ],

  // Central African Republic — Service mesh
  "140": [
    {
      q: "Which is the BEST one-line description of a service mesh?",
      a: [
        "A reverse proxy library that application code calls explicitly through an SDK on every request",
        "Sidecar proxies plus a control plane providing traffic management, mTLS, and observability without code changes",
        "A queue broker that sits between every pair of services and converts synchronous calls into asynchronous events",
        "A DNS server replacement that handles service discovery for every workload deployed into the cluster directly",
      ],
      correct: 1,
    },
    {
      q: "Istio's data plane is built on...",
      a: [
        "HAProxy, the long-standing high-performance reverse proxy used in many production environments",
        "Envoy, the high-performance proxy built specifically for service-mesh and edge use cases at scale",
        "NGINX OSS, the open-source web server and reverse proxy widely used as a load balancer in production",
        "Traefik, the modern HTTP reverse proxy that integrates with container orchestrators out of the box",
      ],
      correct: 1,
    },
    {
      q: "Linkerd's data plane proxy is...",
      a: [
        "Envoy, the same proxy Istio uses, with custom Linkerd-specific configuration applied through the CLI",
        "linkerd2-proxy, written in Rust, designed for low resource overhead and predictable tail latency",
        "iptables rules only, with no userspace proxy involved in the data path of any service mesh traffic",
        "OpenResty, the NGINX-with-Lua distribution often used as a base for API gateway and proxy products",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about service meshes?",
      a: [
        "They can enforce mutual TLS between services automatically without any application-level code changes anywhere in the codebase",
        "They emit standardized telemetry including metrics, traces, and access logs for every observed request across the entire platform",
        "They eliminate the need for application-side retries or timeouts in any service that participates in the mesh",
        "They can implement traffic splitting for canaries by weighting upstream destinations from a control plane configuration object",
      ],
      correct: 2,
    },
    {
      q: "A sidecar is most accurately...",
      a: [
        "A separate process running alongside the application in the same Pod, sharing network and volumes",
        "A node in the cluster dedicated to running the mesh control plane components for a particular tenant",
        "A library compiled into the application itself that takes over networking calls at the runtime layer",
        "A kubectl plugin installed on operator workstations to manage mesh resources from the command line",
      ],
      correct: 0,
    },
    {
      q: "Which is the BIGGEST operational cost of a service mesh?",
      a: [
        "Adopting an additional control plane and accepting the per-Pod proxy resource overhead in production",
        "It only runs on Windows-based clusters and cannot be used for any Linux-based workload in production",
        "It requires the operator to configure mutual TLS manually for every single call between any two services",
        "It cannot implement canary deployments and therefore conflicts with most progressive-delivery strategies",
      ],
      correct: 0,
    },
    {
      q: "Service mesh mTLS provides...",
      a: [
        "Edge TLS termination only, with cleartext communication between in-cluster workloads on every hop",
        "Mutual identity-verified encryption between in-cluster workloads using SPIFFE-like identity documents",
        "Database column-level encryption for sensitive columns in the application's underlying data store layer",
        "Container image signing as part of the mesh's admission controller for any image deployed to the cluster",
      ],
      correct: 1,
    },
    {
      q: "Traffic splitting for canaries with Istio is typically configured via...",
      a: [
        "Custom DNS records that distribute traffic across service versions according to weighted entries",
        "VirtualService route weights pointing at subsets defined by a DestinationRule for that service",
        "kubectl scale commands that change replica counts in proportion to the desired traffic split values",
        "Service annotations only, with no other mesh-level resources involved in the routing configuration",
      ],
      correct: 1,
    },
    {
      q: "Which observability data is typically NOT collected by the mesh layer alone?",
      a: [
        "L7 request rate, error rate, and latency between services as observed by the mesh sidecars at runtime in production",
        "Application-internal business metrics, such as orders placed or revenue earned per minute in the system",
        "TCP byte counts per connection observed at the proxy layer for every connection in the cluster's mesh at runtime",
        "Mutual TLS handshake outcomes recorded by the proxies as part of every new connection established in the mesh",
      ],
      correct: 1,
    },
    {
      q: "An ambient/proxyless trend in service meshes aims to...",
      a: [
        
        "Push all the mesh's logic into the application code so that no extra infrastructure is involved at all",
        "Remove TLS entirely from any communication between workloads, including across the cluster's network",
        "Reduce per-Pod sidecar overhead by moving features to shared node-level components in the cluster",
        "Replace Kubernetes itself with an alternative orchestrator that natively understands mesh primitives",
      
      ],
      correct: 2,
    },
  ],

  // Chad — Saga pattern
  "148": [
    {
      q: "What property MUST a compensating transaction in a saga satisfy?",
      a: [
        "ACID atomicity across every participating service involved in the saga's overall workflow execution",
        "Strict serializability with the original forward transaction across all services in the saga's path",
        "Semantic undo of the corresponding forward step's observable effects on the participating service",
        "Two-phase commit between the compensating step and the forward step that it is undoing in the saga",
      ],
      correct: 2,
    },
    {
      q: "Choreography vs orchestration sagas differ in that...",
      a: [
        "Choreography uses a central coordinator service; orchestration uses peer-to-peer event reactions",
        "Orchestration uses a central coordinator service; choreography uses peer-to-peer event reactions",
        "Both styles require Zookeeper as the underlying coordinator for the saga's progress tracking",
        "They are synonyms in the literature and may be used interchangeably in any architectural discussion",
      ],
      correct: 1,
    },
    {
      q: "A drawback of choreography-style sagas is...",
      a: [
        "It is easy to trace the workflow from start to end through a centralized orchestrator's runtime log",
        "Business logic for the overall workflow scatters across many services, making the flow hard to follow",
        "It guarantees strong global consistency across every participating service in the workflow at all times",
        "It builds compensations into every step automatically without any explicit work from the engineering team",
      ],
      correct: 1,
    },
    {
      q: "Why is saga preferred over distributed 2PC in microservices?",
      a: [
        "2PC requires a specific database engine such as Microsoft SQL Server to participate in the protocol",
        "2PC blocks resources during the prepare phase across services and is fragile under partial failures",
        "Saga is strictly stronger than 2PC and guarantees serializability across every participating service",
        "2PC is explicitly illegal in Kubernetes clusters and the API server rejects any attempt to use it",
      ],
      correct: 1,
    },
    {
      q: "Which step does NOT belong to a typical orchestrated saga?",
      a: [
        "Issuing the saga's local transactions step by step in the right order across participating services",
        "On failure, invoking the previously executed steps' compensations in reverse order to undo their effects",
        "Globally committing the entire saga's work via 2PC after the last step has succeeded across all services",
        "Persisting the saga's state durably so that it can be resumed safely after a process or host crash later",
      ],
      correct: 2,
    },
    {
      q: "If a compensation itself fails, the saga should typically...",
      a: [
        "Silently drop the saga from its tracking store entirely and move on as if nothing had ever gone wrong with it in any case",
        "Retry with idempotency and, after configured limits, alert humans or queue the saga for manual intervention",
        "Restart the entire system on which the saga is running and hope that the compensation eventually succeeds afterward at some point",
        "Lock the entire database that the saga touches exclusively until an operator manually unlocks it again from the management console",
      ],
      correct: 1,
    },
    {
      q: "Idempotency is important in sagas because...",
      a: [
        "Steps may be retried on failure or duplicated by at-least-once messaging in the underlying transport",
        "It dramatically speeds up TLS handshakes between the services that participate in the saga's flow",
        "It is required by the GraphQL specification for any mutation that participates in a long-running saga",
        "It completely removes the need for compensation logic by making every step automatically reversible",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about sagas?",
      a: [
        "They provide eventual consistency rather than strict ACID guarantees across the services they happen to touch over the saga's lifetime",
        "They require designers to think about each step's compensation explicitly up front, during modeling, before the saga ever runs",
        "They scale much better than two-phase commit for distributed systems that span service boundaries widely across the platform",
        "They give the same isolation guarantees as ACID transactions across the entire saga from start to end",
      ],
      correct: 3,
    },
    {
      q: "A 'pivot transaction' in a saga is...",
      a: [
        
        "An optional cleanup step that runs after the saga has finished, regardless of its success or failure",
        "The first step of the saga, which decides whether the rest of the saga should be allowed to execute",
        "The last step of the saga, which finalizes the work by committing the saga's overall result somewhere",
        "The step after which compensation is no longer possible, often called the saga's point of no return",
      
      ],
      correct: 3,
    },
    {
      q: "The transactional outbox pattern is often combined with sagas to...",
      a: [
        
        "Replace Kafka entirely with the outbox table as the system's message broker between every service pair",
        "Speed up reads against the application's underlying database engine by adding a cache in the outbox",
        "Atomically write the local DB change and a message to be published, avoiding any dual-write data loss",
        "Bypass validation of the saga's step inputs by writing them to the outbox without further checking first",
      
      ],
      correct: 2,
    },
  ],

  // Comoros — Circuit Breaker, Retry, Bulkhead
  "174": [
    {
      q: "When does a circuit breaker transition from open to half-open?",
      a: [
        "Immediately upon the very next request that arrives after the circuit has just opened recently in response to any single failure",
        "After a configured cool-down, allowing limited probe requests to test whether the dependency has recovered",
        "After ten successful TLS handshakes against the dependency, regardless of any other observed signals coming from the dependency",
        "Never, because the open state must be reset manually by a human operator with the appropriate access permissions on the console",
      ],
      correct: 1,
    },
    {
      q: "The MAIN benefit of a circuit breaker is...",
      a: [
        "Hiding errors from end users so that no failed response is ever returned to the calling client at all",
        "Failing fast to avoid piling up threads on a sick dependency, which allows the dependency to recover",
        "Compressing the response payloads sent to the caller so that they consume less bandwidth in transit",
        "Encrypting all the traffic between the caller and the dependency, regardless of the underlying transport",
      ],
      correct: 1,
    },
    {
      q: "Which retry strategy is generally SAFEST under load?",
      a: [
        "Tight retry on every error with no backoff and no jitter applied between attempts during incidents",
        "Exponential backoff with jitter applied between attempts and a hard cap on the total attempt count",
        "A single attempt only, ever, regardless of how transient the underlying failure appears to be at the moment",
        "Infinite retries with a constant ten-millisecond delay between attempts until the request finally succeeds",
      ],
      correct: 1,
    },
    {
      q: "A bulkhead pattern is most analogous to...",
      a: [
        "A ship's watertight compartments that prevent one flood from sinking the entire vessel at sea",
        "A heavy anchor that holds the ship in place during storms and prevents drift across the seabed",
        "A large sail that captures wind and propels the ship forward through the water at higher speeds",
        "An incoming wave hitting the bow of the ship and breaking against the hull during a journey",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about retrying?",
      a: [
        "Retrying non-idempotent operations is dangerous without using idempotency keys to deduplicate them at the receiving service",
        "Retries can amplify load during incidents and cause retry storms that worsen the underlying failure mode of the system",
        "Retries always improve the observed success rate of a request, regardless of the underlying cause of failure",
        "Retry budgets are useful to bound the total aggregate retry traffic that a client can issue per unit of wall-clock time",
      ],
      correct: 2,
    },
    {
      q: "Setting a circuit breaker's threshold too sensitively causes...",
      a: [
        
        "Lower latency on every request in the system at all times, regardless of the underlying dependency health",
        "Significantly better performance of the system under sustained heavy load because of the early failure",
        "Immunity to network partitions across every service that the protected dependency participates in regularly",
        "Frequent false trips of the circuit breaker that actually worsen the observed availability of the system",
      
      ],
      correct: 3,
    },
    {
      q: "Bulkhead in practice usually means...",
      a: [
        "Separate thread or connection pools per dependency, so that one slow dependency does not starve others",
        "A reverse proxy in front of every service that performs request routing and load balancing in the cluster",
        "TLS termination at the edge of the platform, so that internal services receive only plaintext traffic",
        "A DNS round-robin scheme that spreads connections across multiple backends behind the same hostname",
      ],
      correct: 0,
    },
    {
      q: "Which response makes retry SAFE without idempotency keys?",
      a: [
        "500 Internal Server Error, since the response indicates a server fault unrelated to the request payload",
        "200 OK, since the response indicates that the request actually did succeed even though the client retries",
        "503 Service Unavailable with a Retry-After header that tells the client when it is safe to try again later",
        "451 Unavailable for Legal Reasons, since the response indicates that the request is unsafe under any retry",
      ],
      correct: 2,
    },
    {
      q: "Polly's 'wrap' policy lets you...",
      a: [
        "Compose multiple resilience policies into one (for example retry then circuit breaker then timeout)",
        "Encrypt the traffic between the application and any external dependency without code changes anywhere",
        "Run scheduled jobs on a configurable cron expression that triggers periodic background work in the app",
        "Convert HTTP requests into gRPC calls transparently for callers that only know how to speak HTTP/1.1",
      ],
      correct: 0,
    },
    {
      q: "Combining retry with a circuit breaker generally means...",
      a: [
        "Retries respect the open circuit by failing fast instead of attempting to call the broken dependency",
        "Retries explicitly override the breaker and continue calling the dependency even while it is unavailable",
        "The circuit breaker is irrelevant whenever any retry policy is configured on the same call site at all",
        "The two policies cannot coexist on the same call site because they target conflicting kinds of failures",
      ],
      correct: 0,
    },
  ],

  // Djibouti — Strangler Fig
  "262": [
    {
      q: "The Strangler Fig pattern routes traffic through...",
      a: [
        
        "A big-bang deployment swap that replaces the legacy system entirely on a single coordinated cutover date across the entire platform",
        "Direct TCP rewiring at the OS level of every node hosting the legacy system, performed all at once during the cutover window",
        "A facade in front of the legacy system that gradually redirects specific endpoints to the new system over time",
        "DNS-only switching that is fully irreversible after the first cutover and cannot be rolled back to the legacy after the cutover occurs",
      
      ],
      correct: 2,
    },
    {
      q: "Which is the KEY safety property of strangler migrations?",
      a: [
        "Each routed slice can be tested and rolled back independently before tackling the next slice in the order",
        "It completely avoids any feature freeze during the migration window across all of the participating teams in the project",
        "It allows the team to skip all integration tests entirely because the legacy already implements them across every codepath",
        "It guarantees that no data migration of any kind is ever required during the lifetime of the project at any point in time",
      ],
      correct: 0,
    },
    {
      q: "A frequent failure mode in strangler migrations is...",
      a: [
        "Stalling at fifty percent migration, because the legacy never fully retires when no one is funded to finish",
        "TLS handshake failures between the facade and either the legacy or the new system during cutover events",
        "An inability to use feature flags inside any portion of the legacy or new system at any point in the migration",
        "Schema conflicts in REST request and response payloads that cannot be resolved by the facade layer at all",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about Strangler Fig?",
      a: [
        "It enables incremental migration with continuous delivery throughout the lifetime of the project's rollout",
        "Both the old and the new systems run side by side during the migration period, with traffic split between them",
        "It requires shutting down the legacy system completely on day one of the migration before any new work begins",
        "Routing decisions can be made per endpoint, per tenant, or per feature flag, depending on the configuration",
      ],
      correct: 2,
    },
    {
      q: "Data ownership during strangler migration is usually handled via...",
      a: [
        "Eventually moving the schema to the new service and using events or change data capture to keep state consistent",
        "Sharing the same database between the legacy and the new system forever, with no plan to ever migrate the schema",
        "Ignoring data entirely on the assumption that each system can reconstruct what it needs from external sources only",
        "Encrypting the schema definitions in the legacy system so that the new system cannot interfere with the data layer",
      ],
      correct: 0,
    },
    {
      q: "Which routing primitive is MOST commonly the strangler facade?",
      a: [
        
        "Browser-side JavaScript redirects that decide for each user which backend system to contact for each request",
        "An operating-system-level firewall that allows or denies traffic to specific backends based on raw IP and port",
        "A web application firewall configured in monitor-only mode that observes traffic without modifying its path",
        "A reverse proxy or API gateway configured with path-based or header-based routing rules to either backend",
      
      ],
      correct: 3,
    },
    {
      q: "Why do feature flags pair well with strangler migration?",
      a: [
        
        "They convert REST endpoints to GraphQL automatically without requiring any explicit migration work from the team",
        "They eliminate the need for any kind of testing during the migration because flags substitute for verification",
        "They replace the need for TLS in the communication between the facade and either backend during the migration",
        "They allow toggling traffic at fine granularity (per user, percentage, tenant) without redeploying any service",
      
      ],
      correct: 3,
    },
    {
      q: "Which is the BIGGEST hidden cost of strangler migration?",
      a: [
        
        "DNS TTL values that need to be coordinated between the legacy and the new system throughout the migration period",
        "TLS certificate cost during the migration window, which can grow unexpectedly when both systems are running",
        "Cookie size limits enforced by browsers when both the legacy and the new system happen to share the same domain",
        "Sustaining two parallel systems and the dual operational and maintenance burden until the legacy is finally gone",
      
      ],
      correct: 3,
    },
    {
      q: "When a feature exists in both systems with subtly different behavior, the strangler approach should...",
      a: [
        
        "Randomize the choice on every individual request without any deterministic rule, so that callers learn to adapt to either backend",
        "Pick whichever behavior the new system happens to implement without consulting either users or the legacy codebase at all",
        "Pick the legacy's behavior without question, forever, regardless of how unreasonable that behavior actually is in production",
        "Treat the legacy's observed behavior as the contract and explicitly decide what to do about each difference found",
      
      ],
      correct: 3,
    },
    {
      q: "The pattern's name evokes...",
      a: [
        
        "A planetary collision in which two large bodies merge into a single body over a long astronomical timescale",
        "A botanical fertilizer applied to crops to make them grow significantly faster than they would otherwise grow",
        "A reptile native to the tropical regions of the world, named for its appearance rather than any behavior",
        "A vine that gradually replaces its host tree from the outside in, eventually taking over the host completely",
      
      ],
      correct: 3,
    },
  ],

  // Equatorial Guinea — Sidecar pattern
  "226": [
    {
      q: "A sidecar in Kubernetes shares with its main container...",
      a: [
        "Only the CPU quota assigned to the entire Pod by the cluster's scheduler when the Pod is admitted",
        "The network namespace and, often, mounted volumes within the same Pod with the main container",
        "The process memory address space of the main container, so they can read each other's variables",
        "The exact container image that the main container is also using, just with a different entrypoint",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical sidecar use case?",
      a: [
        "Log shipping from the main container's stdout to a centralized log aggregation system over the network",
        "A service mesh proxy that handles inter-service communication on behalf of the main container at runtime",
        "A local config reload watcher that detects changes in a config file and reloads the main container's state",
        "The application's core business logic, which the main container is responsible for serving in production",
      ],
      correct: 3,
    },
    {
      q: "What is the lifecycle difference between init containers and sidecars?",
      a: [
        "Init containers run to completion before the application containers start; sidecars run alongside them",
        "Sidecars run before init containers and are responsible for preparing the volumes used during init steps",
        "They are exactly the same concept under two different names that happen to be used by different communities",
        "Init containers cannot share volumes with the other containers in the same Pod under any circumstances",
      ],
      correct: 0,
    },
    {
      q: "A drawback of widespread sidecar adoption is...",
      a: [
        
        "DNS resolution stops working on any Pod that has a sidecar attached to the main application container",
        "Each Pod's resource overhead grows by the sidecar's CPU and memory footprint, sometimes significantly",
        "Health checks become impossible to define on any Pod with a sidecar, regardless of the sidecar's function",
        "Pods can no longer expose any ports outside the cluster once a sidecar has been added to the Pod's spec",
      
      ],
      correct: 1,
    },
    {
      q: "Why is the sidecar pattern useful for polyglot stacks?",
      a: [
        
        "It removes the need for service discovery in the cluster, since sidecars somehow handle it automatically with no configuration",
        "It forces every application to be rewritten in the Go programming language to share infrastructure cleanly across the platform",
        "It allows cross-cutting concerns (auth, telemetry, mesh) to be implemented once and reused across languages",
        "It mandates Helm as the only acceptable chart format for any deployment that involves a sidecar container in the cluster's manifests",
      
      ],
      correct: 2,
    },
    {
      q: "A sidecar logging agent typically reads logs from...",
      a: [
        "The main container's stdout and stderr or a shared emptyDir volume written by the main container at runtime",
        "The Linux kernel's ring buffer (dmesg) for every node, which contains diagnostic kernel-level messages",
        "TLS certificate files on disk inside the container, which the sidecar parses for embedded log content somehow",
        "PodSecurityPolicy fields that describe the security posture of the workload running inside this particular Pod",
      ],
      correct: 0,
    },
    {
      q: "Kubernetes 1.28+ adds 'native sidecar containers'. What problem do they solve?",
      a: [
        "Ordering: making sidecars start before the application containers and terminate gracefully after they have exited",
        "Sidecars consuming too much memory during their startup, which used to be a frequent and noisy issue in earlier Kubernetes releases",
        "Helm rendering bugs that occurred when sidecar containers were declared in particular orderings in the chart's templates and values",
        "Custom resource definitions that previously could not represent the lifecycle of a sidecar container correctly across the cluster",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about sidecars?",
      a: [
        "They share localhost with the main container, so they can communicate over loopback addresses trivially",
        "They can be deployed and updated together with the rest of the Pod through the normal rollout mechanism",
        "They typically have their own container image and entrypoint, distinct from the application's container",
        "Restarting one sidecar tears down the entire node on which the Pod happens to be currently running on",
      ],
      correct: 3,
    },
    {
      q: "A common anti-pattern is...",
      a: [
        "Using a sidecar to add cross-cutting telemetry such as tracing and metrics to an application that lacks them in the first place",
        "Putting business logic into a sidecar to 'hide' coupling, artificially splitting the application across containers",
        "Co-locating a service mesh proxy as a sidecar so that mesh policies can be enforced on each Pod's network traffic at runtime",
        "Sharing a volume with the main container so that the sidecar can read from or write to the same files on disk during the Pod's lifetime",
      ],
      correct: 1,
    },
    {
      q: "Which property makes the sidecar approach decoupled?",
      a: [
        
        "Sidecars are explicitly forbidden from reading any environment variables at runtime, which decouples them from the host configuration",
        "Sidecars run on a separate node from the application container, which keeps their failures fully independent of each other in practice",
        "The main container ideally does not know the sidecar exists; communication is via localhost or shared filesystem",
        "Sidecars always run in a different Kubernetes namespace from the application container they happen to support in the cluster's manifests",
      
      ],
      correct: 2,
    },
  ],

  // Eritrea — Backend-for-Frontend (BFF)
  "232": [
    {
      q: "The core motivation for a BFF is to...",
      a: [
        "Replace all microservices in the platform with a single BFF that handles every backend concern alone",
        "Provide a UI-specific aggregating backend so that each client (web/iOS/Android) gets the shape it needs",
        "Reduce TLS overhead across the platform by terminating TLS in the BFF and using plaintext everywhere else",
        "Replace the platform's GraphQL layer with a simpler REST API that exposes the underlying microservices",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about BFFs?",
      a: [
        "They are typically owned by the team that owns the client experience consuming the BFF directly",
        "They usually aggregate calls to multiple downstream services and shape the responses for the client",
        "They are an ideal place for cross-customer business rules that should apply uniformly across clients",
        "Each client (web, iOS, Android) may have its own BFF tailored to that client's specific needs and shape",
      ],
      correct: 2,
    },
    {
      q: "When does BFF become an anti-pattern?",
      a: [
        
        "When it aggregates downstream calls to reduce the number of round trips that the client makes to the backend in normal operation",
        "When it duplicates business logic across multiple BFFs that drift away from each other over time per platform",
        "When it shapes responses for a specific client so that the client does not need to do its own data wrangling on every request",
        "When it lives next to the UI team's codebase so that the team can iterate on it alongside the frontend code in the same repository",
      
      ],
      correct: 1,
    },
    {
      q: "BFFs differ from API gateways primarily because...",
      a: [
        
        "BFFs do TLS termination only at the network edge, while gateways implement aggregation and shaping for each individual client type in the platform",
        "Gateways are the layer that shapes per-client UI data for each client, while BFFs handle TLS termination on the network edge across the platform",
        "Gateways are infrastructure that fronts services for many clients; BFFs are application code tailored to one client",
        "Gateways are owned by the client teams that consume them, while BFFs are owned by the central platform team that runs the gateway infrastructure",
      
      ],
      correct: 2,
    },
    {
      q: "A BFF's relationship to GraphQL is...",
      a: [
        "GraphQL replaces BFFs entirely in every architectural style, regardless of the team's organizational structure or platform conventions",
        "GraphQL can serve as the BFF mechanism by allowing clients to ask for exactly the shape that they actually need",
        "GraphQL forbids any kind of aggregation across multiple downstream services in the same query resolver tree under any configuration",
        "GraphQL can only run inside an AWS Lambda function and is therefore unsuitable as a BFF in most environments other than AWS",
      ],
      correct: 1,
    },
    {
      q: "Auth concerns at the BFF often include...",
      a: [
        
        "Skipping authentication entirely for client-only domains, since the BFF only handles aggregation and shaping for every client request",
        "Putting client secrets in the SPA bundle so that the BFF does not need to maintain any client-side secret state in the system",
        "Exchanging long-lived refresh tokens server-side and giving the SPA short-lived bearer tokens or cookie sessions",
        "Hardcoding API keys into the BFF code so that they ship with every release of the BFF to every environment in the production pipeline",
      
      ],
      correct: 2,
    },
    {
      q: "Why is BFF a natural place for client-facing rate limiting?",
      a: [
        
        "Because BFFs run inside the user's browser as part of the SPA bundle and can therefore observe local traffic at the client side directly",
        "Because Express is the fastest framework available for building any kind of BFF in any production environment across the industry",
        "Because BFFs cannot call downstream services on their own and therefore must enforce limits locally per client at the BFF boundary",
        "Because it sits at the edge of the trust boundary for that particular client and observes its traffic firsthand",
      
      ],
      correct: 3,
    },
    {
      q: "Which is the BIGGEST risk of multiple BFFs?",
      a: [
        
        "An inability to scale horizontally for any of the BFFs, since each BFF is locked to a single client type forever",
        "Duplicated cross-cutting logic across BFFs that drifts over time and becomes inconsistent between clients",
        "Loss of TLS encryption between the BFF and its downstream services when multiple BFFs are deployed in parallel",
        "A forced switch to SOAP as the only acceptable protocol between the BFF and the downstream services involved",
      
      ],
      correct: 1,
    },
    {
      q: "BFFs are recommended in environments where...",
      a: [
        
        "There is exactly one client type with a perfectly stable schema and no expected variation across releases",
        "Different client types have meaningfully different data shapes and interaction patterns from one another",
        "Internal tools are the only consumers of the platform and they all use the same API shape and conventions",
        "Static sites with no APIs are the only deliverable, and a backend is therefore unnecessary in this platform",
      
      ],
      correct: 1,
    },
    {
      q: "A BFF should typically NOT...",
      a: [
        "Implement core domain rules that should rightfully live in the canonical service that owns the domain concept",
        "Aggregate multiple downstream service calls into a single response payload that is convenient for the client to consume directly",
        "Be deployed independently from its client, since the BFF's release cadence should match the client's release cycle in every situation",
        "Cache responses for the specific access patterns of the particular client whose UI it is shaped to serve from the very beginning",
      ],
      correct: 0,
    },
  ],

  // Gabon — Anti-Corruption Layer
  "266": [
    {
      q: "The primary purpose of an Anti-Corruption Layer (ACL) is to...",
      a: [
        "Prevent the legacy or foreign model from polluting the new bounded context's ubiquitous language and design",
        "Block CSRF attacks against the new bounded context's HTTP endpoints exposed to the rest of the platform",
        "Filter SQL injection attempts that arrive in requests coming from the legacy or foreign system upstream",
        "Encrypt all the traffic between the new bounded context and the legacy system to satisfy compliance reviews",
      ],
      correct: 0,
    },
    {
      q: "Which pattern is MOST closely related to an ACL?",
      a: [
        
        "Memento, which captures and externalizes an object's internal state to support undo operations in the application",
        "Singleton, which ensures that exactly one instance of a class exists in the application at any given time",
        "Visitor, which separates an algorithm from the data structure on which it operates in object-oriented code",
        "Adapter or Translator, which converts between two different representations of the same underlying concept",
      
      ],
      correct: 3,
    },
    {
      q: "An ACL typically translates...",
      a: [
        "Network packets at the transport layer between the new bounded context and the legacy system on the wire",
        "The foreign domain language and data shapes into the local ubiquitous language and the local model's shape",
        "TLS certificates between the new bounded context's CA and the legacy system's CA on every connection event",
        "CPU instructions between two different processor architectures running the new and legacy systems respectively",
      ],
      correct: 1,
    },
    {
      q: "Without an ACL, a common failure mode is...",
      a: [
        
        "Memory leaks appear in the JIT compiler of the language runtime hosting the new bounded context's application",
        "TLS handshakes between the new and legacy systems slow down dramatically due to certificate validation overhead",
        "Application log files become significantly smaller because the new model adopts the legacy's compact log format",
        "Legacy naming conventions and concepts leak into the new model, distorting it irreversibly over time",
      
      ],
      correct: 3,
    },
    {
      q: "An ACL is often paired with which migration pattern?",
      a: [
        
        "Two-phase commit, where the ACL coordinates transactions across the new and legacy systems on every operation",
        "Strangler Fig, where the ACL handles ongoing translation while the new system gradually replaces the legacy",
        "Cache-aside, where the ACL caches translated values to reduce the cost of translation for repeated lookups",
        "Lazy initialization, where the ACL defers building its translation tables until the first request actually arrives",
      
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about ACLs?",
      a: [
        "They add a translation cost on every cross-context call that flows through the ACL between the two systems on each request",
        "They isolate the impact of changes on either side of the boundary from impacting the model on the other side of the architectural seam",
        "They are free at runtime and add no measurable latency to any request that crosses the bounded-context boundary",
        "They protect the canonical model of the new bounded context from being warped by the legacy system's concepts at every interaction point",
      ],
      correct: 2,
    },
    {
      q: "A correctly built ACL allows...",
      a: [
        
        "Direct domain object sharing across the two bounded contexts so that they can call each other's methods freely",
        "Either side to evolve independently without breaking the other side, as long as the ACL stays up to date with both",
        "Skipping integration tests entirely between the two systems on the grounds that the ACL covers every case correctly",
        "Removing all interfaces from the code on both sides so that the ACL's classes directly call the implementation code",
      
      ],
      correct: 1,
    },
    {
      q: "The boundary an ACL guards usually corresponds to...",
      a: [
        
        "A Kubernetes namespace boundary in the underlying cluster that hosts the workloads of the new and legacy systems",
        "A network segment boundary in the underlying infrastructure that hosts the new and legacy systems separately on each",
        "A bounded context boundary between two parts of the domain that have meaningfully different ubiquitous languages",
        "A single database transaction boundary in the underlying data store used by both the new and the legacy system",
      
      ],
      correct: 2,
    },
    {
      q: "Which is the BIGGEST downside of an ACL?",
      a: [
        
        "It mandates the use of GraphQL as the only acceptable transport between the new and the legacy system involved",
        "It completely blocks any HTTPS communication between the new and legacy systems in any environment whatsoever",
        "It requires the team to adopt Kubernetes as the only acceptable deployment target for the new bounded context",
        "Extra code and ongoing maintenance to keep the mappings honest as both sides drift in their independent models",
      
      ],
      correct: 3,
    },
    {
      q: "An ACL is most justified when...",
      a: [
        
        "The external system is just a thin REST wrapper around the same domain that the new bounded context implements as well",
        "Both sides happen to share the same ubiquitous language, so the translation between them is essentially the identity",
        "The external or legacy model is genuinely incompatible with the local model and must not bleed into the new context",
        "There is no plausible risk of model drift between the two systems at any point during the project's expected lifetime",
      
      ],
      correct: 2,
    },
  ],

  // Gambia — Message-driven vs request-driven
  "270": [
    {
      q: "Which is FALSE about request-driven architectures?",
      a: [
        "They are typically easier to reason about per-call because each call has a single sender and a single receiver",
        "They couple the availability of the caller and the callee, since a missing callee fails the entire request",
        "They naturally tolerate downstream outages without any extra resilience patterns applied at the call site",
        "They give immediate success or failure feedback to the caller as soon as the downstream returns its response",
      ],
      correct: 2,
    },
    {
      q: "At-least-once delivery typically requires consumers to be...",
      a: [
        
        "Stateful across deliveries, so that each consumer remembers which messages it has previously seen",
        "Idempotent, so that processing the same message twice produces the same observable result as once",
        "Restricted to TLS-protected transports, so that no duplicate message can sneak in over plaintext",
        "Cookie-aware on every received message, so that the broker can use cookies for delivery deduplication",
      
      ],
      correct: 1,
    },
    {
      q: "Which is a STRONG argument for message-driven?",
      a: [
        "Producer and consumer can be scaled, deployed, and rate-limited independently of one another over time",
        "It guarantees synchronous results to every caller, so that every operation returns its outcome immediately",
        "It eliminates the need for retries at any layer of the system, since every message is guaranteed to succeed",
        "It removes the need for monitoring of any kind because message-driven systems are inherently observable",
      ],
      correct: 0,
    },
    {
      q: "Which guarantee is hardest in message-driven systems?",
      a: [
        "Global cross-stream ordering of events across all topics, especially under at-least-once delivery semantics",
        "Throughput of individual consumers, which is generally bounded by the rate at which they can process messages",
        "Decoupling between producers and consumers, which is the entire point of using a message-driven design at all",
        "Buffering bursts of incoming messages, which the broker is specifically designed to handle gracefully always",
      ],
      correct: 0,
    },
    {
      q: "A 'temporal coupling' problem in request-driven systems is...",
      a: [
        
        "Time zones disagree between the caller and the callee, leading to incorrect timestamps in stored records",
        "The caller must wait while the callee happens to be available right now to handle the request synchronously",
        "Centralized logs lag behind the requests they describe by a small but unbounded amount in practice usually",
        "Clocks must be perfectly synchronized between the caller and the callee, otherwise the request will fail outright",
      
      ],
      correct: 1,
    },
    {
      q: "Which is MOST naturally supported by a message-driven design?",
      a: [
        
        "Synchronous response to the originating end user, with the broker forwarding the result back over the wire",
        "Strict ACID transactions spanning multiple services, with the broker acting as the coordinator across services",
        "Fan-out to many independent consumers each reacting to the same event published once by a single producer",
        "Single-shot request and response semantics with no buffering, since the broker is bypassed for such calls",
      
      ],
      correct: 2,
    },
    {
      q: "Which is NOT a typical drawback of message-driven systems?",
      a: [
        "Observability becomes significantly harder because flows are not a single trace through one process and one transport at once over the wire",
        "Out-of-order messages must be handled by the consumer, since the broker generally cannot guarantee ordering across multiple partitions or topics at once",
        "Eventual consistency can complicate the user experience whenever users expect to see their own actions reflected immediately on screen at all times",
        "Compile-time, type-safe per-call return values delivered to the caller in the same process and stack frame as the call",
      ],
      correct: 3,
    },
    {
      q: "Which delivery semantic is the practical default?",
      a: [
        "At-most-once, where messages may be lost but the consumer never sees the same message more than once",
        "At-least-once, where messages may be delivered more than once but no message is silently lost in transit",
        "Exactly-once via TCP, where the broker uses TCP-level retransmits to ensure each message arrives exactly once",
        "None, since messages can vanish at any time without any notification to either the producer or the consumer",
      ],
      correct: 1,
    },
    {
      q: "Which combination tends to be the worst of both worlds?",
      a: [
        
        "Pub/sub with idempotent consumers and a schema registry to govern the evolution of the published event types",
        "Synchronous HTTP through a queue with a request-id awaiting a response — extra latency without the decoupling",
        "A worker pool consuming a partitioned topic in parallel, with offsets committed atomically with the side effects",
        "Outbox pattern combined with Kafka, with the application atomically writing to the outbox and the database table",
      
      ],
      correct: 1,
    },
    {
      q: "Backpressure in message systems is typically managed by...",
      a: [
        
        "Setting a Content-Type header of backpressure on every produced message so that consumers know to back off",
        "Always scaling consumers infinitely without any upper limits and letting the cloud bill grow without bound",
        "Slowing or rejecting producers when consumer lag or queue depth grows beyond a configured threshold value",
        "Switching the entire transport from HTTP/1.1 to HTTP/2 to take advantage of multiplexed streams in practice",
      
      ],
      correct: 2,
    },
  ],

  // Ghana — Event-driven architecture and brokers
  "288": [
    {
      q: "A defining feature of event-driven architecture is that...",
      a: [
        "Producers know exactly which consumers will react to each event they publish at all times, by configuration",
        "Producers emit facts about what has happened without knowing in advance which consumers will react to them",
        "Consumers must be synchronous and respond inline to every event emitted by every upstream producer at once",
        "Brokers are explicitly forbidden in event-driven architectures, and producers contact consumers directly always",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical event broker?",
      a: [
        "Apache Kafka, the widely deployed distributed log used for high-throughput event streaming in many production platforms across the industry",
        "NATS, the lightweight cloud-native messaging system used for many publish/subscribe and request/reply patterns across many production platforms",
        "Amazon EventBridge, the managed event bus offered by AWS for routing events between SaaS apps and AWS services across many production accounts",
        "etcd, the strongly consistent distributed key-value store used as the Kubernetes control plane's backing data store",
      ],
      correct: 3,
    },
    {
      q: "Event-carried state transfer means...",
      a: [
        
        "Events are always encrypted on the wire so that consumers must hold the right decryption key to read their content",
        "Events carry only entity identifiers, which forces every consumer to fetch the full state from the producer separately",
        "Events carry enough state for consumers to update local replicas without querying the original producer again",
        "Events must be encoded in JSON, since other encodings are incompatible with event-carried state transfer in practice",
      
      ],
      correct: 2,
    },
    {
      q: "Which is the MAIN architectural cost of pure event-driven?",
      a: [
        
        "Container Pods cannot be safely restarted in any cluster that hosts an event-driven workload of any kind whatsoever",
        "TLS becomes mandatory between every pair of services in the platform, regardless of the transport in use elsewhere",
        "Distributed flows become opaque without sustained investment in distributed tracing and overall observability",
        "Centralized logs cannot be aggregated in any logging system that handles workloads written in an event-driven style",
      
      ],
      correct: 2,
    },
    {
      q: "Schema evolution in events typically uses...",
      a: [
        "Free-form JSON with no validation, so that producers and consumers can evolve independently without coordination",
        "Schema registries (Avro, Protobuf, JSON-Schema) with compatibility rules enforced at publish or consume time",
        "Hardcoded enums inside each consumer codebase, recompiled and redeployed whenever a producer adds a new value",
        "GZip compression as a substitute for explicit schema management, since compression hides the underlying schema",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about event-driven systems?",
      a: [
        "They naturally decouple producers and consumers along their respective release and scaling axes over time in production",
        "They scale fan-out across many independent consumers reasonably well, given a broker with adequate throughput at the platform level",
        "They guarantee global ordering across every topic in the broker by default, regardless of partitioning choices",
        "They tolerate downstream slowness through queuing inside the broker, which buffers events for slow consumers across many consumer groups",
      ],
      correct: 2,
    },
    {
      q: "Reactive event consumers should generally be...",
      a: [
        
        "Synchronous and blocking on every received event, so that the consumer processes them in strict received order in production at all times",
        "Idempotent and resilient to duplicate or out-of-order events delivered by the broker under at-least-once semantics",
        "Stateful across messages without any checkpointing of progress, so that restarts can never resume where the consumer happened to leave off",
        "Single-threaded across every consumer instance, regardless of the throughput required to keep up with the topic's incoming write rate at peak",
      
      ],
      correct: 1,
    },
    {
      q: "Which is a sign your 'event' is really a command in disguise?",
      a: [
        "Its name is imperative (e.g. DoX) and exactly one specific consumer is expected to act on it as a directive",
        "Its name is in past tense (e.g. XHappened) and multiple unrelated consumers subscribe and react independently",
        "Multiple unrelated consumers subscribe to it and use the information for their own independent local purposes",
        "It carries the domain context necessary for downstream projections to update their denormalized read models",
      ],
      correct: 0,
    },
    {
      q: "Outbox pattern solves which event-driven problem?",
      a: [
        "Dual-write inconsistency between the application's database and the message broker on every change to state",
        "TLS performance bottlenecks between the application and the broker on every published event at high throughput",
        "Saturation of the broker's input queue caused by overly aggressive producers writing too many events per second",
        "JSON parsing overhead inside the consumer code, which can dominate processing latency on small event payloads",
      ],
      correct: 0,
    },
    {
      q: "Which is the MOST useful trace correlation mechanism in event-driven flows?",
      a: [
        
        "Looking up the wall-clock timestamps of events and hoping for the best when ordering them across multiple producers",
        "Propagating traceparent or other correlation IDs through event headers so consumers can join their spans to the trace",
        "Including end-user email addresses in every published event so that operators can join across events by user identity",
        "Hashing the payload of each event and looking up matching hashes across consumers to figure out the originating call",
      
      ],
      correct: 1,
    },
  ],

  // Guinea — Serverless architectural models
  "324": [
    {
      q: "Serverless architectures tend to push state to...",
      a: [
        
        "The HTTP request body, which is presumed to carry every piece of state that the function might need to use",
        "Local disk on the function instance, since each invocation has its own scratch space until termination",
        "In-memory globals shared across all functions in the same account, which can outlive any single invocation",
        "Managed services such as databases, queues, and blob stores that exist outside the function's lifetime",
      
      ],
      correct: 3,
    },
    {
      q: "Which is FALSE about serverless?",
      a: [
        "Functions scale to zero when there is no incoming traffic, removing idle compute cost during quiet periods",
        "Functions are billed per invocation and per duration of execution, with memory size also factoring into the cost",
        "Functions are guaranteed to share memory across invocations on the same physical host indefinitely after warmup",
        "Cold starts are a real concern for latency-sensitive paths that rely on serverless functions for request handling",
      ],
      correct: 2,
    },
    {
      q: "A typical serverless pattern is...",
      a: [
        
        "Bare-metal servers with directly attached NICs handling all the routing and termination for incoming traffic",
        "A long-running daemon polling a queue over raw TCP and dispatching work to short-lived helper subprocesses",
        "Self-managed virtual machines scaled by hand at the cloud console whenever traffic patterns happen to change",
        "Event source feeds into a function, which writes to a managed store, all glued together by configuration",
      
      ],
      correct: 3,
    },
    {
      q: "Which is the BIGGEST hidden cost of serverless?",
      a: [
        
        "TLS upgrades that the cloud provider rolls out across all functions periodically, which can break dependencies",
        "Vendor coupling and architectural fragmentation across many tiny functions that each have their own contracts",
        "Memory leaks inside the V8 runtime hosting many JavaScript-based functions in production for long periods of time",
        "Excessive logging from each function whenever the default log level happens to be set to verbose by mistake somewhere",
      
      ],
      correct: 1,
    },
    {
      q: "Why are warm-up tricks generally a sign of architectural mismatch?",
      a: [
        "They paper over cold starts; if latency truly matters chronically, pick a different platform or use provisioned concurrency",
        "Warm-up tricks violate the TLS specification by sending invalid frames during the warm-up cycle of each function instance in the cluster",
        "Warm-up tricks rely on cron jobs, which are deprecated in modern serverless platforms and removed in current releases of every cloud vendor",
        "Warm-up tricks consume excess memory inside each function instance and cause the function to exceed its memory limit on every cold invocation",
      ],
      correct: 0,
    },
    {
      q: "Which workload pattern fits serverless BEST?",
      a: [
        
        "Long-running WebSocket connections at very large scale, where each connection must be served by a single dedicated process",
        "CPU-bound batch jobs that run continuously for six hours and require predictable performance throughout their entire run",
        "Bursty, event-driven, statelessly parallelizable workloads where each unit of work is short and independent of others",
        "Stateful in-memory caches that need to survive across requests and respond to lookups with single-digit microsecond latency",
      
      ],
      correct: 2,
    },
    {
      q: "FaaS function granularity should typically be...",
      a: [
        "One use case worth of work per function, rather than one function per method or one function per single line of code",
        "Always exactly one function per HTTP verb on every resource, regardless of how trivial the verb's handler happens to be",
        "One function per line of source code, so that each line of behavior is independently deployable across the entire system",
        "One function per environment variable that the application reads, so that configuration is mapped directly to functions",
      ],
      correct: 0,
    },
    {
      q: "Throttling per-account concurrency in serverless is...",
      a: [
        "An anti-pattern that should never be used in any serverless platform, since it always degrades the customer experience",
        "Standard practice; cloud providers enforce per-region account limits to protect customers from runaway fan-out and cost",
        "Available only in Kubernetes-based platforms and not in any of the managed serverless offerings on the major clouds today",
        "Forbidden by RFC 7231, the HTTP specification, which is somehow relevant to serverless concurrency throttling decisions",
      ],
      correct: 1,
    },
    {
      q: "Which is true about debugging serverless?",
      a: [
        
        "There is fundamentally nothing to debug in serverless platforms, since the cloud provider guarantees correctness end to end",
        "kubectl exec works exactly the same way as it does on Kubernetes-based workloads in any serverless platform on the market",
        "Debugging serverless is identical to debugging Kubernetes workloads, and the same tooling applies without any adaptation",
        "Local emulators and distributed traces become essential because there is no SSH access into the underlying function host",
      
      ],
      correct: 3,
    },
    {
      q: "A 'lambda-lith' is...",
      a: [
        "A monolith running inside a single Lambda function, which defeats most of the architectural benefits of serverless",
        "A super-small Lambda function that performs exactly one thing well, regardless of how the rest of the system happens to work",
        "A managed orchestration step in AWS Step Functions that coordinates multiple Lambdas into a single named workflow execution",
        "An obsolete and unused official name for Step Functions inside the AWS documentation that was retired several years ago",
      ],
      correct: 0,
    },
  ],

  // Guinea-Bissau — Pub/Sub vs queue-based messaging
  "624": [
    {
      q: "In pub/sub, one published message is delivered to...",
      a: [
        "Exactly one of the subscribers chosen at random by the broker on every message received from the producer",
        "Every active subscriber that has subscribed to the topic at the moment the broker delivers the message",
        "Only the original publisher of the message, which is delivered back to confirm that the publish succeeded",
        "A randomly chosen subset of one to three subscribers, regardless of how many subscribers are registered",
      ],
      correct: 1,
    },
    {
      q: "In a competing-consumers queue, one message is delivered to...",
      a: [
        
        "Both the consumers attached to the queue and the publisher, which receives a copy of every published message",
        "All consumers attached to the queue in a fan-out style, similar to a pub/sub topic with many subscribers",
        "Exactly one consumer in the group, load-balanced by the broker across the available consumers at the moment",
        "Only the broker itself, which retains the message indefinitely without dispatching it to any of the consumers",
      
      ],
      correct: 2,
    },
    {
      q: "Which is FALSE?",
      a: [
        "Queues are great for parallelizing the SAME work across many consumers that share the load evenly across them",
        "Pub/sub is great for notifying many different SUBSYSTEMS of a single event that occurred somewhere upstream",
        "Pub/sub guarantees ordered delivery to all subscribers identically and in the same order across the platform",
        "Queues typically follow at-least-once semantics in the absence of explicit transactional configuration support",
      ],
      correct: 2,
    },
    {
      q: "Kafka consumer groups can implement BOTH because...",
      a: [
        
        "Kafka requires Zookeeper as the coordination layer for either of the two semantics to work correctly with any client library available on the market today",
        "Kafka can only implement pub/sub semantics and is unable to implement competing-consumers semantics regardless of configuration across any deployment scenario",
        "Kafka can only implement competing-consumers semantics and is unable to implement pub/sub semantics under any configuration choice or deployment topology",
        "Within a group, partitions are split between consumers (competing-consumers); across groups, each group sees all messages (pub/sub-like)",
      
      ],
      correct: 3,
    },
    {
      q: "A 'fan-out' pattern using SNS+SQS works by...",
      a: [
        
        "Lambda triggers SNS from SQS by polling the queue, which is the only supported way to integrate the two services",
        "SQS publishes messages to SNS, which then delivers them to the originating queue's consumers as a kind of echo",
        "Both services refuse to interoperate with each other and require an intermediary service to bridge them on each call",
        "SNS publishes the same message to multiple SQS queues, each of which is consumed independently by its own consumer",
      
      ],
      correct: 3,
    },
    {
      q: "Which is the BIGGEST risk of pure pub/sub without explicit contracts?",
      a: [
        "Implicit dependencies between many subscribers and a producer that nobody documents or owns explicitly anywhere",
        "Delivery that is faster than the underlying network connections allow between the producer and the subscribers",
        "TLS becomes mandatory between every pair of services, including between the producer and every single subscriber",
        "A required JSON Schema for every event, which the platform must validate before delivering it to any subscriber",
      ],
      correct: 0,
    },
    {
      q: "Subscription filtering at the broker side helps when...",
      a: [
        "Many subscribers are interested in only a slice of events; the broker discards uninteresting messages before delivery",
        "All of the subscribers want every single message in every topic regardless of any property of the message content at any time during operation",
        "Compression of message payloads is impossible at the broker side and must be done by the subscribers themselves regardless of broker capabilities at runtime",
        "TLS is required by the platform's policies between the broker and every subscriber, regardless of the underlying network topology in production at the time",
      ],
      correct: 0,
    },
    {
      q: "Which is true about retention?",
      a: [
        "Classic queues delete each message on acknowledgement; log-based brokers (Kafka) retain by configured time or size limits",
        "Both queues and log-based brokers retain every message forever by default with no automatic deletion policy in place across any of the configurations",
        "Kafka deletes each message immediately upon acknowledgement from any consumer in any of the consumer groups attached to the topic in question",
        "Classic queues retain messages only by time, regardless of whether the consumer has acknowledged the message yet or not across the active connections",
      ],
      correct: 0,
    },
    {
      q: "Which messaging style is NATURAL for an audit log read by many tools?",
      a: [
        "Pub/sub or a log-based broker, where each tool sees every event without any of the other tools competing for it",
        "A single competing-consumers queue, since exactly one tool should process each audit event at any given time",
        "Direct RPC from the producer to each consumer tool, with the producer maintaining a list of subscribers manually",
        "Polling REST endpoints, since each tool can scrape the producer's logs at its own cadence to keep up over time",
      ],
      correct: 0,
    },
    {
      q: "Backpressure in pub/sub is hardest because...",
      a: [
        
        "Pub/sub explicitly forbids any kind of backpressure between the broker and the subscribers in every implementation",
        "One slow subscriber can lag while others race ahead; each subscriber must be handled independently by the broker",
        "Pub/sub guarantees per-subscriber rate limiting by default in every implementation, regardless of any configuration",
        "All subscribers share one common offset across the topic, so falling behind one subscriber affects all the others",
      
      ],
      correct: 1,
    },
  ],

  // Ivory Coast — CQRS read models and projections
  "384": [
    {
      q: "A projection in CQRS is most accurately...",
      a: [
        
        "A trigger defined inside the ORM layer that fires whenever an entity is created, updated, or deleted",
        "A SQL view defined over the write database's tables that exposes a curated subset of the underlying schema",
        "A function that applies events to update a denormalized read model tailored to a particular query pattern",
        "A Kafka consumer group's offset counter that tracks the progress of consumers across each partition over time",
      
      ],
      correct: 2,
    },
    {
      q: "Why is read-your-writes the classic UX pain with projections?",
      a: [
        
        "ORM session timeouts cause the write and the read to be performed against different transactional contexts entirely",
        "TLS handshake jitter between the user's browser and the server makes write-followed-by-read appear inconsistent",
        "DNS caching at the user's local resolver causes the write and the read to land on entirely different backend servers",
        "Projections may lag the write side, so a successful POST can be followed by a GET that doesn't yet show the change",
      
      ],
      correct: 3,
    },
    {
      q: "Replaying projections is useful when...",
      a: [
        
        "Caches need to be warmed up for performance reasons after a deploy, and projection replay is one way to do that work",
        "TLS certificates are expiring soon on the projection processor and need to be rotated before continued processing",
        "Application Pods restart frequently in the cluster and the projection processor needs to catch up after each restart",
        "Adding a new read model schema or fixing a bug; replay events to rebuild it from scratch against the new shape",
      
      ],
      correct: 3,
    },
    {
      q: "Which is FALSE about read models?",
      a: [
        "Multiple read models can be derived from the same underlying event stream, each tailored to a particular use case",
        "Read models are usually tailored per query pattern, with one model per query rather than a single shared read model",
        "Read models must always use the same physical database as the write side of the system, sharing a single instance",
        "Read models can be optimized for specific query shapes, such as search, aggregation, or time-series-style lookups",
      ],
      correct: 2,
    },
    {
      q: "A projection processor should handle duplicate events because...",
      a: [
        
        "TLS connections between the broker and the projection processor occasionally corrupt event payloads in transit",
        "Brokers commonly deliver events at-least-once, so idempotent application of each event is required for correctness",
        "Subscribers may occasionally pause and resume their work, which somehow produces duplicate events on resumption",
        "Disk space on the projection processor's host is limited, which forces the projection to deduplicate as it processes",
      
      ],
      correct: 1,
    },
    {
      q: "Which storage choice is BAD for a projection optimized for full-text search?",
      a: [
        "Elasticsearch, the widely deployed search engine optimized for full-text and structured search workloads at scale across many production platforms",
        "Algolia, the hosted search-as-a-service product designed for full-text search across structured records and content across many SaaS customers",
        "A single-row JSON blob stored in a key-value store, with no inverted index over the searchable fields in the JSON document",
        "OpenSearch, the open-source fork of Elasticsearch maintained by AWS and the community for search workloads in production across the industry",
      ],
      correct: 2,
    },
    {
      q: "Tracking the last-applied event offset per projection is important to...",
      a: [
        
        "Authenticate the consumer with the broker on each connection, since the offset doubles as the consumer's identity",
        "Comply with GDPR data residency requirements across the projections that hold personal data for the platform's users",
        "Set the CORS response headers on the projection's API endpoints, which surfaces the offset to the calling client code",
        "Resume processing after a restart without skipping any events or replaying everything from the beginning of the log",
      
      ],
      correct: 3,
    },
    {
      q: "Which is a common pitfall when building projections?",
      a: [
        
        "Storing each projection in a dedicated read-side table with its own schema tuned to the particular query pattern at hand",
        "Reading from the write side to 'fill in' missing fields, sneaking back to immediate consistency through the back door",
        "Indexing the read-side columns appropriately for the query patterns that the projection is intended to support directly",
        "Logging each applied event alongside the projection's last-applied offset so that debugging the projection becomes easy",
      
      ],
      correct: 1,
    },
    {
      q: "Versioning projections enables...",
      a: [
        
        "Eliminating tests for the projection's correctness, since versioned projections are presumed to be correct by design",
        "Building a new version side by side, switching traffic when it has caught up, and deleting the old projection after",
        "Replacing TLS entirely on the connection between the projection processor and the broker, regardless of any policies",
        "Removing all logging from the projection processor's code path, since versioning replaces the need for any debugging",
      
      ],
      correct: 1,
    },
    {
      q: "A projection should ideally be...",
      a: [
        
        "Strongly consistent with the write side at every moment, so that the read model never lags the write model in any case",
        "Stateful with nondeterministic randomness baked into its application logic, since determinism is presumed to be brittle",
        "Idempotent, deterministic, and fully rebuildable from the event log without depending on any external mutable state",
        "Tightly coupled to the storage engine of the write side, so that schema changes on the write side propagate automatically",
      
      ],
      correct: 2,
    },
  ],

  // Lesotho — Data Lake vs Data Warehouse
  "426": [
    {
      q: "Schema-on-read vs schema-on-write maps to...",
      a: [
        
        "Row stores vs column stores, respectively, with row stores deferring schema decisions until query time entirely",
        "Data warehouse vs data lake, respectively, with the warehouse deferring schema decisions until query time",
        "OLTP vs OLAP, respectively, with OLTP defining schemas at query time and OLAP defining them at write time",
        "Data lake vs data warehouse, respectively, with the lake deferring schema decisions until query time",
      
      ],
      correct: 3,
    },
    {
      q: "A 'data swamp' is...",
      a: [
        "An overly curated data warehouse with strict schemas and no flexibility for ad-hoc exploration by data analysts in the organization",
        "An ungoverned data lake with no catalog, lineage, or quality controls, where data goes to die without being used",
        "A well-normalized OLTP system that supports transactional workloads with strong consistency across many tables in production at scale",
        "An ETL job that has been running in production for so long that no one remembers what it does or who owns it across the company today",
      ],
      correct: 1,
    },
    {
      q: "Lakehouse architectures (Delta, Iceberg, Hudi) primarily add...",
      a: [
        
        "Row-store indexes layered on top of the underlying object storage, supporting OLTP-style workloads against the lake",
        "ACID transactions and schema enforcement on top of object storage, combining lake flexibility with warehouse reliability",
        "Synchronous replication of data files between regions, providing strong consistency for analytics queries across the globe",
        "WebSockets between the analytics engine and the data files, enabling real-time push of new data to active queries",
      
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about data warehouses?",
      a: [
        "They typically use columnar storage for analytics workloads, which compresses well and scans efficiently per column across very large datasets",
        "They enforce a schema at load time, validating each incoming row against the target table's declared column types across every ingestion job",
        "They are well-suited to ad-hoc business-intelligence queries that aggregate over many rows and many columns at once across the warehouse's tables",
        "They are optimized for high-throughput single-row OLTP writes from many concurrent application servers in production",
      ],
      correct: 3,
    },
    {
      q: "ELT vs ETL primarily differs in...",
      a: [
        
        "ETL runs exclusively in cloud environments, while ELT runs exclusively on-premises across every data platform vendor",
        "ETL is the newer pattern that emerged in the last few years, replacing the older ELT model used in legacy warehouses",
        "They are synonyms in the data engineering community and may be used interchangeably without any meaningful distinction",
        "ELT loads raw data first and transforms within the target (warehouse or lake); ETL transforms before loading",
      
      ],
      correct: 3,
    },
    {
      q: "Which file format is BEST for analytics in a lake?",
      a: [
        "CSV, the long-standing comma-separated value format used for tabular data interchange across many tools",
        "JSON line-delimited, with each line containing a single JSON document representing one record in the dataset",
        "Parquet (columnar) or ORC, the columnar formats designed for efficient analytics workloads over very large datasets",
        "XML, the markup-language format widely used for document interchange between enterprise systems and legacy applications",
      ],
      correct: 2,
    },
    {
      q: "The 'medallion' architecture (bronze/silver/gold) describes...",
      a: [
        
        "A Kubernetes pattern that organizes data engineering workloads into three distinct namespaces in the cluster always",
        "A new TLS protocol version that supports more efficient handshakes between data warehouse clients and the engine",
        "Layered data refinement: raw bronze data, cleaned and conformed silver data, and curated business-ready gold data",
        "Three replicas of the same dataset stored in three separate locations for disaster recovery and durability purposes",
      
      ],
      correct: 2,
    },
    {
      q: "Which is a STRONG sign you should pick a warehouse, not a lake?",
      a: [
        
        "Cheap long-term archival of raw data with no immediate plans to query or analyze any of it interactively at any point",
        "Petabytes of unstructured logs and binary data that nobody has any plans to query interactively any time in the future",
        "Highly structured business reporting with strict SLAs and ad-hoc SQL by analysts who do not know the underlying data",
        "Machine learning training over raw images, where the data scientists work directly with the original file formats every time",
      
      ],
      correct: 2,
    },
    {
      q: "Which is FALSE about lakes?",
      a: [
        "They tend to be significantly cheaper per terabyte stored than the equivalent storage in a managed data warehouse",
        "They store data in any shape, including unstructured documents, semi-structured JSON, and structured CSV or Parquet",
        "They guarantee consistent query performance across many concurrent users, much like a managed data warehouse does",
        "They support multiple compute engines running queries on the same underlying files without any data duplication needed",
      ],
      correct: 2,
    },
    {
      q: "A 'reverse ETL' moves data...",
      a: [
        "Out of the data warehouse and back to operational SaaS systems for activation by sales, marketing, or support teams",
        "From operational SaaS systems into the data lake, populating the raw bronze layer of a typical medallion architecture",
        "From the data lake into the data warehouse, transforming and conforming the data on the way into the warehouse tables",
        "From CSV files to Parquet files, transcoding the underlying data in place without changing where the data is physically stored",
      ],
      correct: 0,
    },
  ],

  // Liberia — CAP theorem
  "430": [
    {
      q: "Under the CAP theorem, when a network partition occurs, a system must choose between...",
      a: [
        "Consistency and Latency, since CAP describes the trade-off between strong consistency and tail latency under partition",
        "Availability and Latency, since CAP describes the trade-off between availability and tail latency under partition",
        "Consistency and Availability, since under partition the system cannot guarantee both at the same time for clients",
        "Partition tolerance and Latency, since CAP describes how tolerance for partitions trades off against tail latency",
      ],
      correct: 2,
    },
    {
      q: "Which is FALSE about CAP?",
      a: [
        "Partition tolerance is not optional in real distributed systems that span multiple machines on a network connection",
        "CAP is a 'pick 3 of 3' trade-off in normal operation, meaning that every system can have all three simultaneously",
        "Most real systems choose AP (availability under partition) or CP (consistency under partition) explicitly by design",
        "CAP applies during a partition event, not during normal operation when the network is functioning as expected",
      ],
      correct: 1,
    },
    {
      q: "Which is typically an AP system?",
      a: [
        
        "ZooKeeper, the coordination service used as a backing store for many other systems' leader-election and metadata",
        "Cassandra with tunable consistency settings leaning toward A, prioritizing availability over strong consistency",
        "etcd, the strongly consistent distributed key-value store used by Kubernetes as the control plane's data store",
        "Spanner, the globally distributed SQL database from Google that uses TrueTime to provide strong consistency",
      
      ],
      correct: 1,
    },
    {
      q: "Which is typically a CP system?",
      a: [
        "ZooKeeper, the coordination service designed for strong consistency over availability under network partitions",
        "DynamoDB with default settings, which favors availability and eventual consistency over strong consistency",
        "Cassandra configured with ONE consistency level, which favors availability over strong consistency for queries",
        "The Dynamo paper system as originally described by Amazon, with eventual consistency and tunable read repair",
      ],
      correct: 0,
    },
    {
      q: "PACELC extends CAP by adding...",
      a: [
        "What the system trades off when there is no partition: latency vs consistency in normal operating conditions",
        "An extra availability category beyond CAP that captures availability under partition with stronger guarantees",
        "A new replication factor parameter that quantifies how the system replicates data across multiple regions or zones",
        "A pricing tier dimension that captures how much it costs to operate the system across various cloud providers",
      ],
      correct: 0,
    },
    {
      q: "Linearizability is a stronger guarantee than...",
      a: [
        "Eventual consistency, where replicas may temporarily diverge before converging on the same final state over time",
        "Read-your-writes consistency, where a client always sees its own writes reflected in any subsequent read it performs",
        "Monotonic reads, where subsequent reads from the same client never go backward in time relative to prior reads",
        "All of the above, since linearizability is the strongest single-object consistency model in the standard hierarchy",
      ],
      correct: 3,
    },
    {
      q: "Quorum reads/writes with W+R>N typically give...",
      a: [
        "Strong consistency in the absence of failures, since any read overlaps with any write on at least one replica node",
        "No consistency guarantees at all in any failure mode, including in the absence of any network partition events across the cluster's nodes",
        "Higher latency only, with no extra consistency guarantees beyond what the underlying replication scheme provides during normal operation",
        "Eventual consistency only, with no stronger guarantees regardless of how the quorum parameters are configured for the cluster's nodes",
      ],
      correct: 0,
    },
    {
      q: "A 'split-brain' scenario is when...",
      a: [
        
        "TLS session tickets are mismatched between the client and the server, causing a handshake failure on every reconnect",
        "A node experiences sustained high CPU utilization and starts dropping requests on a portion of its incoming traffic",
        "A DNS round-robin record returns two different IP addresses for the same hostname to different clients at the same time",
        "Two nodes both think they are primary during a partition and accept writes independently from connected clients",
      
      ],
      correct: 3,
    },
    {
      q: "Which is FALSE about eventual consistency?",
      a: [
        "Replicas converge on the same final state if writes stop and the network heals between the previously partitioned nodes in the cluster's topology",
        "Reads may temporarily return stale data while replicas have not yet propagated the most recent write through the cluster's replication channels",
        "Eventual consistency implies linearizability, since linearizability is the weakest consistency model in the standard hierarchy",
        "Eventual consistency is acceptable for many workloads such as product catalogs and social media feeds in modern platforms across the industry today",
      ],
      correct: 2,
    },
    {
      q: "Calling a system 'CA' (no partition tolerance) is essentially saying...",
      a: [
        "It assumes the network never partitions, which is unrealistic across any non-trivial network of physical machines",
        "It is a serverless system that runs on managed compute and inherits its consistency from the underlying cloud provider",
        "It uses TLS only on every connection, which somehow provides both consistency and availability without partition tolerance",
        "It is an open-source system released under a permissive license such as Apache 2.0 with broad community contributions",
      ],
      correct: 0,
    },
  ],

  // Madagascar — Idempotency
  "450": [
    {
      q: "An idempotency key is typically...",
      a: [
        
        "A TLS session identifier used to deduplicate retries inside the same TLS session opened by the client to the server",
        "Generated by the server and never sent to clients, since clients are not expected to know about idempotency keys",
        "Generated by the client, sent along with the request, and used by the server to deduplicate identical retries",
        "A database primary key column on the underlying table that the server uses to identify rows for upsert operations",
      
      ],
      correct: 2,
    },
    {
      q: "Which HTTP verb is naturally idempotent by spec but commonly misused as if it weren't?",
      a: [
        "POST, which creates a new resource and is not idempotent by the HTTP specification by design and by convention",
        "PATCH, which applies a partial update and is also not idempotent by the HTTP specification by design and convention",
        "PUT, which replaces a resource completely and is idempotent by the HTTP specification by design and by convention",
        "OPTIONS, which describes the communication options for the target resource and is idempotent by the HTTP specification",
      ],
      correct: 2,
    },
    {
      q: "An 'upsert' is idempotent because...",
      a: [
        "Multiple identical upserts converge on the same final row state, regardless of how many times the upsert is applied",
        "An upsert always uses an explicit database transaction, which guarantees that no other transaction can interfere with it",
        "An upsert cannot fail under any circumstances, regardless of the underlying database engine's actual error semantics",
        "An upsert always runs over TLS-protected connections, regardless of the network configuration of the calling client",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about idempotency?",
      a: [
        "It is required for safe retries, since retrying without it may produce duplicate effects on the underlying system state",
        "It enables exactly-once-like effects on top of an at-least-once delivery model, given the right deduplication strategy",
        "It implies that the operation has no observable side effects at all, regardless of how many times the operation runs",
        "It depends on the operation's semantic effect on system state, not merely on the name or HTTP verb of the operation",
      ],
      correct: 2,
    },
    {
      q: "A common idempotency pitfall is...",
      a: [
        
        "Using TLS on the connection between the client and the server, which somehow defeats the idempotency machinery across the entire stack reliably",
        "Using ULIDs as identifiers, which are sortable, time-ordered identifiers used for many kinds of database row keys across modern platforms",
        "Storing only the request body hash; if the body changes even slightly the dedup misses and creates duplicate effects",
        "Using uppercase keys in the JSON payload, which somehow makes idempotency harder than lowercase keys would in any practical scenario at all",
      
      ],
      correct: 2,
    },
    {
      q: "Idempotency keys should typically be retained for...",
      a: [
        "Forever, since deleting any idempotency key risks duplicate effects on retried requests at any point in the future",
        "Long enough to cover the realistic retry window for the operation, which is often hours to days in real systems",
        "Microseconds, since long retention is wasteful and the realistic retry window is much shorter than a single second",
        "Until the next request arrives from any client at all, at which point all prior idempotency keys may be discarded",
      ],
      correct: 1,
    },
    {
      q: "Which is the BEST design for charging a credit card with retries?",
      a: [
        
        "Disable retries entirely, since the consequences of a duplicate charge outweigh any benefit of retrying transient errors",
        "Hope that the network connection between the client and the server does not fail during the charge request at all",
        "Use random retries with no key, since the payment provider is presumed to handle deduplication on its own correctly",
        "A client-supplied idempotency key persisted on the server alongside the result of the first execution of the charge",
      
      ],
      correct: 3,
    },
    {
      q: "When the same idempotency key is replayed with a DIFFERENT request body, the server should...",
      a: [
        
        "Use the new request body silently and overwrite the prior result, since the client clearly intended to update the operation",
        "Treat the replay as a conflict (for example, return 409) rather than silently overwrite the prior result with the new body",
        "Drop the request entirely without any response to the client, since the idempotency key is presumed to be in conflict",
        "Crash and restart the application server immediately, since the conflict between idempotency keys is unrecoverable",
      
      ],
      correct: 1,
    },
    {
      q: "Idempotency reduces what failure mode the MOST?",
      a: [
        
        "Compiler bugs in the application's underlying programming language runtime, which idempotency somehow detects ahead of time",
        "TLS handshake errors between the client and the server, which idempotency somehow prevents from occurring at all",
        "DNS resolution loops between the client's resolver and authoritative servers across the public internet routing",
        "Duplicate side effects produced by network-level retries and at-least-once messaging across distributed components",
      
      ],
      correct: 3,
    },
    {
      q: "Which strategy is idempotent for an 'append to cart' operation?",
      a: [
        
        "Increment a counter on every received request, since each request is presumed to correspond to a unique user intention",
        "Use a per-add idempotency key and store applied keys on the server; reject any duplicate keys with a conflict response",
        "Append the item regardless on every received request, since at-most-once delivery is the default semantic in HTTP retries",
        "Use POST without any dedup, since the network is presumed to be reliable enough that retries are very rare in practice",
      
      ],
      correct: 1,
    },
  ],

  // Malawi — Sharding and partitioning
  "454": [
    {
      q: "A hash-based shard key is BEST when...",
      a: [
        "You need range scans across the key, since hash-based sharding preserves ordering for range queries by design",
        "You want even distribution of writes across shards with no temporal hot spots due to sequential key generation",
        "You want ordered iteration over the key space across all shards, since hash-based sharding preserves key order",
        "Reads always span the entire dataset, in which case the choice of shard key does not actually matter at all",
      ],
      correct: 1,
    },
    {
      q: "Hot keys cause...",
      a: [
        
        "Better fault tolerance across the cluster, since the hot key forces additional replication of the affected partition",
        "Improved cache locality across the shards, since repeated writes to the same key benefit from cache reuse on disk",
        "All writes for a particular key to concentrate on one shard, saturating that single shard while others sit idle",
        "Even load across the cluster's shards, since hot keys are presumed to be distributed evenly by the shard hash function",
      
      ],
      correct: 2,
    },
    {
      q: "Resharding is painful because...",
      a: [
        
        "The database administrator running the resharding operation must quit at the end of the work, by convention in many shops",
        "TLS must be disabled across the entire cluster for the duration of the resharding operation, regardless of any policies",
        "Data must be moved between shards online, often while live traffic continues to flow to and from those shards continually",
        "JSON-encoded payloads inside the rows must be re-encoded into a different encoding format during the resharding process",
      
      ],
      correct: 2,
    },
    {
      q: "Consistent hashing helps with...",
      a: [
        "Minimizing the amount of data that must be moved between shards when shards are added to or removed from the cluster",
        "Compressing the underlying payloads of each row as they are stored on disk on each individual shard in the cluster's topology",
        "TLS handshake performance between the client and the cluster's coordinator node, regardless of the underlying shard key choice",
        "Authentication of incoming requests at each shard, since the consistent hash of the credentials doubles as a per-shard identity",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about sharding?",
      a: [
        "Cross-shard joins and transactions are usually expensive or even impossible, depending on the underlying database engine",
        "The choice of shard key must be made carefully, since the wrong choice is costly to fix later once data has been loaded",
        "Geographic sharding by region can simplify data-residency rules for jurisdictions that require data to remain in a region",
        "Sharding always improves analytic query latency, regardless of how the queries access the underlying data on each shard",
      ],
      correct: 3,
    },
    {
      q: "Range-based sharding by timestamp is risky because...",
      a: [
        
        "Old data cannot be read at all on shards that have been deactivated, since range-based sharding loses access to old shards",
        "All new writes hit the newest shard, creating a hotspot on that shard until enough time has passed to roll over to the next",
        "The TLS certificate on the shard with the newest timestamps expires more quickly than the certificates on the older shards",
        "Indexes on each shard break entirely whenever a new timestamp is written, since range-based sharding invalidates the indexes",
      
      ],
      correct: 1,
    },
    {
      q: "A directory-based shard scheme uses...",
      a: [
        
        "Sharding by file extension on the underlying storage backend, with each shard owning a distinct file extension",
        "DNS records configured for every row in the database, with one DNS record per row identifying its shard owner directly",
        "etcd as the actual underlying data store for every row in the database, with shard ownership encoded into the etcd keys",
        "A lookup service that maps each key to its owning shard, enabling rebalancing at the cost of an additional network hop",
      
      ],
      correct: 3,
    },
    {
      q: "Which is true about reads in a sharded system?",
      a: [
        
        "All reads scatter-gather across every shard regardless of the shard key, since shard routing applies only to writes",
        "All reads are cheap regardless of the shard key used, since the database engine routes reads optimally on every query",
        "Reading by the shard key is cheap (one shard); queries without the shard key must scatter-gather across all shards",
        "Reads cannot be served from replicas of any shard, regardless of the database engine's replication and routing capabilities",
      
      ],
      correct: 2,
    },
    {
      q: "Tenant-per-shard is appropriate when...",
      a: [
        "Tenants require isolation, predictable performance under load, and the ability to scale each tenant independently",
        "All of the tenants are very tiny and look essentially identical to one another from a workload perspective always",
        "You want maximum density of tenants per shard, packing as many tenants as possible into each shard for cost reasons",
        "Cross-tenant joins are required by the application across multiple shards, regardless of any data-residency concerns",
      ],
      correct: 0,
    },
    {
      q: "The BIGGEST risk of sharding too early is...",
      a: [
        
        "Compile time of the application code itself, which somehow grows whenever a new shard is added to the database cluster ever",
        "TLS overhead between the application servers and the database, which somehow worsens whenever the database is sharded early",
        "Network jitter between the application servers and the database, which somehow worsens whenever the database is sharded early",
        "Operational complexity and the cost of an irreversible bad choice when a single instance would have sufficed indefinitely",
      
      ],
      correct: 3,
    },
  ],

  // Mali — API versioning and backward compatibility
  "466": [
    {
      q: "Which change is SAFELY backward-compatible in JSON REST APIs?",
      a: [
        
        "Removing a previously required field, since clients that depended on the field will see it disappear from responses",
        "Renaming an existing field, since a rename forces all of the existing clients to update to recognize the new field name",
        "Changing the declared type of a field from int to string, since older clients may parse the value differently or fail",
        "Adding a new optional response field that older clients are free to ignore without affecting their existing behavior",
      
      ],
      correct: 3,
    },
    {
      q: "Which versioning approach is MOST visible/explicit to clients?",
      a: [
        
        "A default version with implicit silent upgrade, which is invisible to the client and changes the API behavior over time",
        "Version embedded in the URL path itself, like /v1/orders, so the client's HTTP request reveals the version explicitly",
        "Branching the database schema by version, which is invisible to the client and only affects the server's internal storage",
        "Server-controlled silent migration between versions, which is invisible to the client and changes the API over time",
      
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about API versioning?",
      a: [
        "Version negotiation via media types (e.g. application/vnd.x+json;v=2) is fine-grained per representation type",
        "Header-based versioning is invisible in browser URL bars but discoverable through the request headers in logs",
        "Path-based versioning prevents you from ever shipping a new version, since the URL itself somehow becomes locked",
        "Routing differs across versioning approaches, but the underlying contract design questions remain the same in any case",
      ],
      correct: 2,
    },
    {
      q: "Deprecating a field cleanly typically involves...",
      a: [
        
        "Moving the field silently to a different endpoint, which forces clients to discover the new location through trial and error",
        "Deleting the field immediately to force every existing client to fix its integration without any meaningful warning at all",
        "Renaming the field to a name that includes a 'deprecated' marker, which is presumed to inform clients of the deprecation",
        "Documenting the deprecation, adding Sunset/Deprecation headers, emitting it for at least one major version, then removing",
      
      ],
      correct: 3,
    },
    {
      q: "Which is a SAFE additive change?",
      a: [
        
        "Removing a status code from the list of possible responses, which breaks clients that explicitly handle the removed status",
        "Changing the meaning of an existing enum value, which silently changes the semantics for every client that uses that value",
        "Reordering the required parameters in an existing endpoint, which breaks clients that rely on the original parameter order",
        "Adding a new endpoint to the API, which existing clients are free to ignore without any change to their integration code",
      
      ],
      correct: 3,
    },
    {
      q: "Tolerant readers/writers pattern means...",
      a: [
        "Consumers ignore unknown fields silently; producers omit any fields they did not intend to set on the outgoing payload",
        "Using only JSON Schema strict mode on every payload, regardless of how the producer or consumer happens to be implemented in production",
        "Rejecting any payload that contains unknown fields, regardless of whether the unknown fields actually affect behavior in the implementation",
        "Using XML as the wire format, since XML's schema validation somehow enforces tolerance through namespace-based extensibility under all conditions",
      ],
      correct: 0,
    },
    {
      q: "Which is TRUE about adding a new required field on requests?",
      a: [
        "It is a breaking change for every existing client that does not send the new field, regardless of versioning approach",
        "It is safely backward-compatible, since the server can fall back to a default value when the new field is not provided",
        "It only affects responses, since required fields on requests are presumed to be ignored by the server in any case at all",
        "It is invisible to clients in any version of the API, since the new field is presumed to be transparent on every request",
      ],
      correct: 0,
    },
    {
      q: "Capability negotiation is useful when...",
      a: [
        
        "Caching of API responses becomes impossible at the CDN, and the negotiation somehow reactivates the CDN's caching layer",
        "TLS handshakes fail intermittently between the client and the server, and the negotiation somehow bypasses the failure mode",
        "Clients advertise what they support and the server tailors features per client, without a full version bump for every change",
        "DNS is offline temporarily for the API's hostname, and the negotiation somehow lets clients find the server through some other path",
      
      ],
      correct: 2,
    },
    {
      q: "Which is the BIGGEST risk of supporting many old versions?",
      a: [
        
        "DNS caching becomes unreliable across the supported versions, since each version is presumed to have its own DNS resolution path",
        "TLS performance degrades somehow whenever more than two API versions are supported simultaneously by the same backend code",
        "Maintenance burden and bug-surface area grow combinatorially with the number of supported versions over the project's lifetime",
        "The compression ratio of API responses increases dramatically with the number of versions supported, which is somehow undesirable",
      
      ],
      correct: 2,
    },
    {
      q: "Which is the BEST practice for breaking changes?",
      a: [
        "Ship a parallel v2 path, support clients while they migrate, and then sunset v1 with adequate notice and deprecation headers",
        "Patch v1 in place silently with the new behavior, since clients are presumed to accept whatever the server returns to them",
        "Send a single-day notice email to all clients and then remove v1 immediately the following day with no further communication",
        "Use HTTP 410 Gone on v1 immediately the moment v2 is released, regardless of how many clients still depend on the v1 endpoints",
      ],
      correct: 0,
    },
  ],

  // Mauritania — Load balancing and failover design
  "478": [
    {
      q: "L4 vs L7 load balancers differ in that...",
      a: [
        
        "L7 supports only UDP-based protocols, while L4 supports both TCP-based and UDP-based protocols across every vendor",
        "L4 inspects HTTP headers and bodies, while L7 operates strictly at the transport layer with no application visibility",
        "They are exact synonyms in the load-balancing community and may be used interchangeably across any vendor's products",
        "L4 operates at the TCP/UDP level and is content-agnostic; L7 inspects HTTP and applies routing or policy based on it",
      
      ],
      correct: 3,
    },
    {
      q: "Which balancing algorithm best suits sticky sessions for cache locality without server-side state?",
      a: [
        "Round-robin, which distributes requests evenly across backends regardless of any session affinity considerations whatsoever",
        "Least connections, which routes each request to the backend with the fewest currently open connections at the moment",
        "Consistent hashing on a session key, which routes each session to the same backend reliably across many requests over time",
        "Random, which selects a backend uniformly at random for each request without any consideration of session affinity at all",
      ],
      correct: 2,
    },
    {
      q: "Active health checks should ideally...",
      a: [
        "Hit a dedicated /healthz endpoint that verifies the dependencies the server actually needs to serve real traffic",
        "Hit the root path / and assume that any 200 response means that the server is fully ready to receive traffic from clients",
        "Ping the host every five minutes regardless of how quickly failures need to be detected and mitigated by the platform",
        "Perform a bare TCP connect to the backend port and assume that the connect succeeding means the application is ready",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about failover?",
      a: [
        "Faster mean time to recovery generally beats heroic prevention efforts that try to eliminate every possible failure mode",
        "Stateful failover requires replicating session state or other in-memory state across the failover nodes or a shared store",
        "DNS-based failover is instant for every client thanks to TTLs that can be set as low as zero seconds in modern resolvers",
        "Health checks should be conservative to avoid flapping, where a noisy check causes the LB to mark backends down and up rapidly",
      ],
      correct: 2,
    },
    {
      q: "Why is 'least connections' often better than round-robin?",
      a: [
        "It accounts for backends with different speeds; sluggish backends naturally receive fewer assignments as their queues grow",
        "It is older and simpler than round-robin, and therefore better understood by the load-balancer vendors that implement it in their products",
        "It requires no health checks at all, since the absence of connections itself doubles as a kind of implicit health signal for the load balancer",
        "It uses significantly fewer ports on the load balancer, regardless of the underlying traffic patterns of the application connected to the load balancer",
      ],
      correct: 0,
    },
    {
      q: "Which is a benefit of weighted load balancing?",
      a: [
        "Routing traffic proportionally to the capacity of each backend, so that smaller or older hosts receive a smaller share",
        "Avoiding TLS termination at the load balancer in favor of pass-through TLS to every backend in the load-balancing pool",
        "Removing the need for health checks entirely, since the weight already encodes the health of every backend in the pool",
        "Faster TLS handshakes between the client and the load balancer, regardless of the underlying weight assigned to backends",
      ],
      correct: 0,
    },
    {
      q: "Slow-start in load balancers prevents...",
      a: [
        "Newly added healthy backends from being hammered with full traffic before they have had a chance to warm up their caches",
        "TLS session resumption between the client and the load balancer, regardless of the underlying session-ticket configuration",
        "DNS recursion at the load balancer's internal DNS resolver, regardless of the underlying recursive resolver configuration",
        "Cookie storms in which clients all set very similar cookies simultaneously in response to a single deployment of new code",
      ],
      correct: 0,
    },
    {
      q: "An anycast IP scheme means...",
      a: [
        "Multiple physically distinct sites advertise the same IP address; routing reaches the topologically closest site to the client",
        "Multicast UDP packets that fan out to many destinations simultaneously from a single source, with no specific routing policy",
        "Broadcast packets sent to every client on the network simultaneously, regardless of which client originated the underlying request",
        "TLS pinning by autonomous-system number, where clients trust only certificates issued through a specific peering arrangement",
      ],
      correct: 0,
    },
    {
      q: "Which is the riskiest health check design?",
      a: [
        
        "Active health checks with exponential backoff that gradually reduce the check frequency whenever a backend remains healthy over time",
        "Shallow health checks with separate readiness and liveness probe semantics, which decouples per-instance liveness from readiness",
        "Independent per-instance health checks that evaluate each backend's health in isolation from the rest of the load-balancing pool",
        "Deep health checks that fail whenever any non-critical dependency hiccups, cascading the load balancer's view of all backends down",
      
      ],
      correct: 3,
    },
    {
      q: "Active/active vs active/passive failover differ in that...",
      a: [
        "Active/active serves traffic from all sites concurrently; active/passive holds the standby idle until a failover event triggers it",
        "Active/passive is a particular kind of multicast configuration used by older load balancers in legacy on-premise deployments across many vendors today",
        "Active/active requires DNS round-robin only, regardless of the underlying load-balancing capabilities of either site involved in the failover topology",
        "They are exact synonyms in the failover community and may be used interchangeably across any vendor's failover product line across the entire industry today",
      ],
      correct: 0,
    },
  ],
};
