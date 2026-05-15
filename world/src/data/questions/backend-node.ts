import type { QuestionPool } from "./types";

export const questions: QuestionPool = {
  // Turkey — REST API design: HATEOAS and best practices
  "792": [
    {
      q: "What problem does HATEOAS primarily aim to solve in a REST API?",
      a: [
        "Reducing payload size by omitting field names",
        "Decoupling clients from hardcoded URL structures by embedding link relations",
        "Making POST requests idempotent without effort from clients",
        "Letting servers reject requests with the wrong Accept header",
      ],
      correct: 1,
    },
    {
      q: "Which HTTP method is, by spec, both safe AND idempotent?",
      a: ["POST", "PATCH", "GET", "DELETE"],
      correct: 2,
    },
    {
      q: "An API returns 200 OK for a successful resource creation. What is the more correct status?",
      a: ["201 Created", "202 Accepted", "204 No Content", "200 OK is fine"],
      correct: 0,
    },
    {
      q: "Which is NOT a Richardson Maturity Model level?",
      a: [
        "Resources",
        "HTTP verbs",
        "Hypermedia controls",
        "Schema negotiation",
      ],
      correct: 3,
    },
    {
      q: "A client sends PUT /orders/42 twice with the same body. What MUST be true?",
      a: [
        "The second PUT must return 409 Conflict",
        "The effect on the server must be the same as a single PUT",
        "The second PUT must return 304 Not Modified",
        "The server must reject the second PUT",
      ],
      correct: 1,
    },
    {
      q: "Which response code best signals 'resource exists but user lacks permission'?",
      a: ["401 Unauthorized", "403 Forbidden", "404 Not Found", "405 Method Not Allowed"],
      correct: 1,
    },
    {
      q: "Why is using POST /createOrder considered a REST anti-pattern?",
      a: [
        "POST is not idempotent",
        "Verbs in URLs treat endpoints as RPC calls instead of resource manipulation",
        "POST cannot carry a request body",
        "The path exceeds 64 characters",
      ],
      correct: 1,
    },
    {
      q: "Which header is the canonical way for a client to request a specific representation?",
      a: ["Content-Type", "Accept", "Authorization", "X-Format"],
      correct: 1,
    },
    {
      q: "What is the correct status for an async job accepted but not yet executed?",
      a: ["200 OK", "201 Created", "202 Accepted", "204 No Content"],
      correct: 2,
    },
    {
      q: "Which is the MOST important downside of HATEOAS in practice?",
      a: [
        "It violates the stateless constraint of REST",
        "Most clients ignore links and hardcode URLs anyway, paying the cost without the benefit",
        "It requires HTTP/2",
        "Browsers cannot parse hypermedia links",
      ],
      correct: 1,
    },
  ],

  // Syria — GraphQL schema design, resolvers, and tooling
  "760": [
    {
      q: "Why does DataLoader exist in a typical GraphQL server?",
      a: [
        "To enforce field-level authorization",
        "To batch and cache per-request loads so resolvers don't issue N+1 queries",
        "To validate the schema at startup",
        "To convert REST endpoints into GraphQL automatically",
      ],
      correct: 1,
    },
    {
      q: "A mutation returns a union of OkPayload | ValidationError. What pattern is this?",
      a: [
        "Federated types",
        "Errors as data (result union)",
        "Schema stitching",
        "Subscription fan-out",
      ],
      correct: 1,
    },
    {
      q: "What does the @deprecated directive do?",
      a: [
        "Removes the field from the schema",
        "Hides the field from introspection by default",
        "Marks the field as still available but signals tooling to warn",
        "Drops the field from query responses",
      ],
      correct: 2,
    },
    {
      q: "Which is true about GraphQL queries vs mutations?",
      a: [
        "Mutations execute selection-set fields in parallel like queries",
        "Mutations execute top-level fields serially; queries may parallelize",
        "Queries are stateful; mutations are not",
        "Mutations cannot return data, only a status code",
      ],
      correct: 1,
    },
    {
      q: "What is persisted queries' main benefit?",
      a: [
        "Letting clients send only a hash, reducing payload and allowing allowlisting",
        "Removing the need for resolvers",
        "Eliminating GraphQL schema validation",
        "Forcing HTTP GET for mutations",
      ],
      correct: 0,
    },
    {
      q: "Which is the WORST place to put authorization logic in GraphQL?",
      a: [
        "Inside resolvers per field",
        "Via schema directives that wrap resolvers",
        "Hardcoded into the HTTP transport layer with no field awareness",
        "In a dedicated policy module called by resolvers",
      ],
      correct: 2,
    },
    {
      q: "What is the role of the 'info' argument passed to a resolver?",
      a: [
        "It contains the current user identity",
        "It carries field-level execution info, the AST of the selection, and path data",
        "It is the GraphQL schema instance",
        "It is the parent object",
      ],
      correct: 1,
    },
    {
      q: "Apollo Federation primarily solves which problem?",
      a: [
        "Composing multiple subgraph schemas into one supergraph with cross-service references",
        "Caching responses at the edge",
        "Replacing REST with gRPC",
        "Compiling SDL into TypeScript types",
      ],
      correct: 0,
    },
    {
      q: "A subscription typically uses which transport?",
      a: ["HTTP/1.1 long-polling only", "HTTP/2 push only", "WebSockets via graphql-ws/SSE", "TCP raw sockets"],
      correct: 2,
    },
    {
      q: "What problem does query complexity analysis address?",
      a: [
        "Forbidding nested fragments",
        "Preventing clients from crafting deeply nested queries that DoS the server",
        "Forbidding inline directives",
        "Forcing all queries to be persisted",
      ],
      correct: 1,
    },
  ],

  // Lebanon — gRPC services in Node.js
  "422": [
    {
      q: "Which transport does gRPC require?",
      a: ["HTTP/1.1", "HTTP/2", "WebSocket", "QUIC only"],
      correct: 1,
    },
    {
      q: "Why can't a typical browser call a gRPC server directly?",
      a: [
        "Browsers don't expose the raw HTTP/2 framing layer that gRPC needs",
        "Browsers block protobuf MIME types",
        "Browsers cannot do TLS 1.2",
        "Browsers refuse binary payloads",
      ],
      correct: 0,
    },
    {
      q: "Which streaming pattern is supported by gRPC?",
      a: ["Unary only", "Server streaming only", "Client streaming only", "All four: unary, server, client, bidirectional"],
      correct: 3,
    },
    {
      q: "What does @grpc/proto-loader provide over @grpc/grpc-js alone?",
      a: [
        "TLS termination",
        "Runtime loading and parsing of .proto files into JS descriptors",
        "Connection pooling",
        "JSON output for protobuf messages on the wire",
      ],
      correct: 1,
    },
    {
      q: "Adding a new field to a proto message at tag 5 between existing tags 4 and 6 is...",
      a: [
        "A breaking change requiring a new package",
        "Forward and backward compatible if the field is optional",
        "Allowed only on bidirectional streams",
        "Only safe if all clients regenerate stubs",
      ],
      correct: 1,
    },
    {
      q: "Which proto3 change WOULD break wire compatibility?",
      a: [
        "Adding a new optional field with a fresh tag number",
        "Renaming a field while keeping the same tag and type",
        "Changing an int32 field to a string at the same tag",
        "Reordering fields in the .proto without changing tags",
      ],
      correct: 2,
    },
    {
      q: "gRPC deadlines are typically set by which party?",
      a: [
        "The server, propagated to clients",
        "The client; the server respects and propagates them",
        "The load balancer only",
        "The proto compiler at codegen time",
      ],
      correct: 1,
    },
    {
      q: "Which is the standard way to carry auth credentials with a gRPC call?",
      a: [
        "URL query string",
        "Cookies",
        "Call metadata (HTTP/2 headers)",
        "The first byte of the message body",
      ],
      correct: 2,
    },
    {
      q: "Why is keep-alive often crucial in gRPC deployments?",
      a: [
        "It prevents intermediaries from silently dropping idle HTTP/2 connections, which cause stalled streams",
        "It improves protobuf compression",
        "It is required by HTTP/2 spec",
        "It opens new connections per RPC",
      ],
      correct: 0,
    },
    {
      q: "Which status code maps roughly to HTTP 404 in gRPC?",
      a: ["NOT_FOUND", "UNAVAILABLE", "FAILED_PRECONDITION", "INVALID_ARGUMENT"],
      correct: 0,
    },
  ],

  // Israel — API gateways (Kong, NGINX, AWS API Gateway)
  "376": [
    {
      q: "Which responsibility is LEAST appropriate for an API gateway?",
      a: [
        "Authentication and rate limiting",
        "Request routing and protocol translation",
        "Implementing core domain business rules",
        "Centralized observability and tracing headers",
      ],
      correct: 2,
    },
    {
      q: "An API gateway sits in front of 30 microservices. What is the BIGGEST architectural risk?",
      a: [
        "It becomes a single point of failure and a chokepoint coupling all teams",
        "It cannot do TLS termination",
        "It cannot rewrite headers",
        "It forces clients to use HTTP/1.0",
      ],
      correct: 0,
    },
    {
      q: "Which is the canonical difference between an API gateway and a service mesh?",
      a: [
        "Gateways do east-west; meshes do north-south",
        "Gateways handle north-south traffic (clients ↔ services); meshes handle east-west service-to-service",
        "They are synonyms; the terms are interchangeable",
        "Service meshes never use sidecars",
      ],
      correct: 1,
    },
    {
      q: "AWS API Gateway's REST APIs differ from HTTP APIs primarily in...",
      a: [
        "REST APIs support TLS; HTTP APIs do not",
        "HTTP APIs are cheaper/faster with fewer features (no WAF, no API keys directly, etc.)",
        "Only REST APIs can invoke Lambda",
        "HTTP APIs only support GET",
      ],
      correct: 1,
    },
    {
      q: "Kong is most accurately described as...",
      a: [
        "A pure DNS load balancer",
        "An OpenResty/NGINX-based API gateway with a plugin architecture",
        "A Java EE servlet container",
        "An OS-level firewall",
      ],
      correct: 1,
    },
    {
      q: "Why is centralizing authentication at the gateway often desirable?",
      a: [
        "It removes the need for any service-side authorization",
        "It frees downstream services from re-implementing token validation per language",
        "It avoids needing TLS",
        "It is mandated by RFC 7231",
      ],
      correct: 1,
    },
    {
      q: "Token translation at the gateway typically means...",
      a: [
        "Translating an external JWT to an internal mTLS identity or short-lived token",
        "Rewriting URL paths between versions",
        "Compressing tokens with gzip",
        "Encrypting cookies",
      ],
      correct: 0,
    },
    {
      q: "Which is a common pitfall when introducing an API gateway?",
      a: [
        "Tying business logic to plugins, creating deployment coupling across teams",
        "Increased TLS handshake speed",
        "Removing all need for service-side timeouts",
        "Mandating gRPC for all upstreams",
      ],
      correct: 0,
    },
    {
      q: "What is the role of an upstream health check in NGINX/Kong?",
      a: [
        "Reject requests from unhealthy clients",
        "Remove unhealthy backends from the routing pool until they recover",
        "Validate JWT signatures",
        "Compress upstream responses",
      ],
      correct: 1,
    },
    {
      q: "Aggregating multiple downstream calls in the gateway risks...",
      a: [
        "Violating REST semantics",
        "Turning the gateway into a chatty BFF, increasing latency and coupling",
        "Breaking TLS",
        "Making rate limiting impossible",
      ],
      correct: 1,
    },
  ],

  // Palestine — OAuth2/OIDC flows with Passport.js
  "275": [
    {
      q: "Why is the Authorization Code flow with PKCE preferred for SPAs/mobile apps?",
      a: [
        "It removes the need for HTTPS",
        "It binds the auth request to the token request via a code_verifier the attacker cannot steal",
        "It supports client_secret in the browser safely",
        "It uses GET requests only",
      ],
      correct: 1,
    },
    {
      q: "Which OAuth2 flow is most appropriate for service-to-service calls with no user?",
      a: ["Authorization Code", "Implicit", "Client Credentials", "Resource Owner Password"],
      correct: 2,
    },
    {
      q: "The Implicit flow is deprecated mainly because...",
      a: [
        "It cannot deliver an access token",
        "Tokens appear in the URL fragment, leaking into history/referrers, and there's no exchange step",
        "It requires JSON Web Encryption",
        "It does not support refresh tokens at all (never did)",
      ],
      correct: 1,
    },
    {
      q: "What does an id_token (OIDC) prove that an access_token does not?",
      a: [
        "The identity of the end-user at a point in time",
        "The scope of API access",
        "The token's binding to a particular client",
        "The expiration of the refresh token",
      ],
      correct: 0,
    },
    {
      q: "What is the purpose of the 'state' parameter in an auth request?",
      a: [
        "It carries the user's role",
        "It mitigates CSRF on the redirect by binding response to client session",
        "It controls token lifetime",
        "It selects the signing algorithm",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a standard OIDC scope?",
      a: ["openid", "profile", "email", "audit"],
      correct: 3,
    },
    {
      q: "Refresh token rotation means...",
      a: [
        "Every issued access token also rotates",
        "Each refresh exchange returns a new refresh token; reuse of an old one is treated as compromise",
        "The IdP rotates its signing key every refresh",
        "Refresh tokens are rotated daily by cron",
      ],
      correct: 1,
    },
    {
      q: "Where should a confidential client store its client_secret?",
      a: [
        "In the SPA's local storage",
        "Hardcoded in the public JavaScript bundle",
        "On a secure server-side component, never exposed to the browser",
        "Inside the id_token claims",
      ],
      correct: 2,
    },
    {
      q: "Passport.js strategies are best described as...",
      a: [
        "Plug-in modules implementing one auth mechanism with a verify callback",
        "Database connectors",
        "Express routers with hardcoded URLs",
        "WebSocket transports",
      ],
      correct: 0,
    },
    {
      q: "Why does OIDC define discovery (well-known/openid-configuration)?",
      a: [
        "To advertise endpoints, supported scopes, signing keys URL, and algorithms so clients self-configure",
        "To expose the user database",
        "To document deprecated grant types only",
        "To replace TLS certificate validation",
      ],
      correct: 0,
    },
  ],

  // Kazakhstan — WebSockets and Socket.io
  "398": [
    {
      q: "Socket.io's transport upgrade typically goes...",
      a: [
        "WebSocket → HTTP long-polling on failure",
        "HTTP long-polling → upgrade to WebSocket once handshake completes",
        "Raw TCP → TLS",
        "HTTP/2 → HTTP/3",
      ],
      correct: 1,
    },
    {
      q: "Why does horizontal scaling of Socket.io require an adapter?",
      a: [
        "To handle TLS termination across nodes",
        "To broadcast events across instances since each node only knows its own connected clients",
        "To compress messages",
        "To rate-limit message size",
      ],
      correct: 1,
    },
    {
      q: "Rooms in Socket.io are best described as...",
      a: [
        "Database tables persisting messages",
        "Server-side groupings of sockets used to target broadcasts",
        "Network subnets defined in the OS",
        "Client-side namespaces only",
      ],
      correct: 1,
    },
    {
      q: "Sticky sessions are typically required when...",
      a: [
        "Using Socket.io with long-polling fallback behind a multi-node load balancer",
        "Using pure WebSockets to a single node",
        "Using HTTP/2 server push",
        "Using HTTP/1.1 GET requests",
      ],
      correct: 0,
    },
    {
      q: "Which is true about WebSocket vs HTTP?",
      a: [
        "WebSocket runs over UDP",
        "WebSocket starts with an HTTP Upgrade handshake and then becomes full-duplex over a single TCP connection",
        "WebSocket cannot use TLS",
        "WebSocket requires HTTP/2",
      ],
      correct: 1,
    },
    {
      q: "Which framing/keepalive concern is unique to WebSockets?",
      a: [
        "Proxies may close idle connections; explicit ping/pong frames keep them alive",
        "TLS sessions cannot be resumed",
        "Compression is forbidden",
        "Cookies cannot be sent on the handshake",
      ],
      correct: 0,
    },
    {
      q: "What does emitting with 'volatile' mean in Socket.io?",
      a: [
        "The message is encrypted",
        "The message is dropped if the socket is not ready to receive (no buffering)",
        "The message is acknowledged synchronously",
        "The message bypasses rooms",
      ],
      correct: 1,
    },
    {
      q: "Which is the SAFEST way to authenticate Socket.io connections?",
      a: [
        "Send credentials in the first event after connect",
        "Validate a signed token during the handshake (auth payload) and reject before accepting",
        "Trust the client IP",
        "Use a fixed shared secret in URL",
      ],
      correct: 1,
    },
    {
      q: "Backpressure on a Socket.io broadcast can be detected by...",
      a: [
        "Checking socket.bufferSize / outgoing buffer length",
        "Reading os.totalmem",
        "Comparing client IPs",
        "Measuring TLS handshake time",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a real Socket.io feature?",
      a: [
        "Automatic reconnection with backoff",
        "Rooms and namespaces",
        "Built-in end-to-end encryption beyond TLS",
        "Acknowledgement callbacks per event",
      ],
      correct: 2,
    },
  ],

  // Uzbekistan — Message queues: RabbitMQ vs Kafka client patterns
  "860": [
    {
      q: "Which statement BEST describes consumer offset tracking?",
      a: [
        "RabbitMQ stores offsets per consumer; Kafka stores them per queue",
        "Kafka consumers track their own offset in a partition; RabbitMQ delivers and forgets",
        "Both use an external Zookeeper API",
        "Neither tracks position",
      ],
      correct: 1,
    },
    {
      q: "RabbitMQ's 'fanout' exchange behaves like...",
      a: [
        "A round-robin queue across consumers",
        "A pub/sub broadcast: every bound queue gets the message",
        "A dead-letter exchange",
        "A delayed message exchange",
      ],
      correct: 1,
    },
    {
      q: "Why does Kafka emphasize partitions?",
      a: [
        "Partitions are the unit of parallelism, ordering, and consumer assignment within a topic",
        "Partitions encrypt data at rest",
        "Partitions translate protobuf to JSON",
        "Partitions are clients of consumer groups",
      ],
      correct: 0,
    },
    {
      q: "Which ack mode in RabbitMQ guarantees at-most-once delivery?",
      a: [
        "autoAck=true (no manual ack)",
        "autoAck=false with manual ack",
        "publisher confirms only",
        "transactional channel",
      ],
      correct: 0,
    },
    {
      q: "In Kafka, increasing consumers in a group beyond the partition count causes...",
      a: [
        "Linear throughput scaling continues",
        "Extra consumers sit idle since each partition is consumed by at most one consumer in the group",
        "The broker reshuffles partitions dynamically into smaller pieces",
        "The topic is split",
      ],
      correct: 1,
    },
    {
      q: "Dead-letter queues in RabbitMQ are most often used to...",
      a: [
        "Encrypt messages",
        "Persist messages that exceeded retries, TTL, or were rejected, so they can be inspected",
        "Speed up consumers",
        "Implement pub/sub",
      ],
      correct: 1,
    },
    {
      q: "Kafka's log compaction keeps...",
      a: [
        "Only the most recent value per key (older values per key can be garbage-collected)",
        "Only the first value per key",
        "Every value forever",
        "Only messages newer than 7 days",
      ],
      correct: 0,
    },
    {
      q: "Which is true about ordering guarantees?",
      a: [
        "RabbitMQ guarantees global ordering across all queues",
        "Kafka guarantees ordering only within a single partition",
        "Both guarantee strict global ordering by default",
        "Kafka guarantees ordering across partitions if acks=all",
      ],
      correct: 1,
    },
    {
      q: "RabbitMQ's publisher confirms differ from transactions in that...",
      a: [
        "Confirms are synchronous and slower than transactions",
        "Confirms are async per-message acknowledgements from the broker, far cheaper than transactions",
        "Confirms are TLS-only",
        "Confirms only work with fanout",
      ],
      correct: 1,
    },
    {
      q: "A consumer wants 'exactly-once' processing of Kafka messages. What pattern is required?",
      a: [
        "Set auto.commit=true and pray",
        "Use idempotent processing + transactional writes (or offsets + sink atomically)",
        "Reduce partitions to 1",
        "Switch from Kafka to RabbitMQ",
      ],
      correct: 1,
    },
  ],

  // Turkmenistan — CORS, CSP, security headers in Express/Koa
  "795": [
    {
      q: "Which is true about CORS preflight (OPTIONS) requests?",
      a: [
        "They are sent for every cross-origin request",
        "They are sent only for 'non-simple' requests (custom headers, methods, etc.) before the real request",
        "They are sent only for GET",
        "They are deprecated since 2020",
      ],
      correct: 1,
    },
    {
      q: "CORS is enforced where?",
      a: [
        "On the server, which rejects cross-origin traffic",
        "In the browser, based on response headers; servers can choose to send them or not",
        "In the OS network stack",
        "In TLS handshake",
      ],
      correct: 1,
    },
    {
      q: "A CSP of \"script-src 'self'\" blocks which of the following?",
      a: [
        "External scripts only",
        "Inline <script> blocks unless 'unsafe-inline' or a nonce/hash is added",
        "Image loads from other origins",
        "Form posts to other origins",
      ],
      correct: 1,
    },
    {
      q: "Which header prevents the page from being framed (clickjacking)?",
      a: ["Strict-Transport-Security", "X-Frame-Options or CSP frame-ancestors", "X-Content-Type-Options", "Referrer-Policy"],
      correct: 1,
    },
    {
      q: "HSTS's max-age primarily defines...",
      a: [
        "How long the browser remembers to use HTTPS for this host",
        "TLS session ticket lifetime",
        "Cookie expiration",
        "CSP enforcement window",
      ],
      correct: 0,
    },
    {
      q: "Setting CORS Access-Control-Allow-Origin: * together with credentials...",
      a: [
        "Is the recommended secure default",
        "Is rejected by browsers because credentials require a specific origin",
        "Only works with HTTP/2",
        "Bypasses preflight",
      ],
      correct: 1,
    },
    {
      q: "What does X-Content-Type-Options: nosniff do?",
      a: [
        "Disables JavaScript",
        "Tells the browser not to MIME-sniff and override the declared Content-Type",
        "Enables strict CORS",
        "Prevents caching",
      ],
      correct: 1,
    },
    {
      q: "Helmet's main purpose in Express is...",
      a: [
        "Authenticate JWTs",
        "Set a curated set of secure HTTP headers with sensible defaults",
        "Replace the cookie parser",
        "Provide ORM functionality",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about Same-Origin Policy (SOP)?",
      a: [
        "It restricts cross-origin script DOM access",
        "It is enforced by browsers",
        "Servers can globally disable SOP for any origin via headers",
        "CORS is a controlled relaxation of SOP",
      ],
      correct: 2,
    },
    {
      q: "CSP's nonce-based approach is preferable to 'unsafe-inline' because...",
      a: [
        "It allows only inline scripts whose nonce matches a fresh per-response value, making XSS payloads ineffective",
        "It is faster on mobile",
        "Browsers cache nonced scripts",
        "It removes the need for HTTPS",
      ],
      correct: 0,
    },
  ],

  // Kyrgyzstan — Serverless functions (Lambda, Azure Functions)
  "417": [
    {
      q: "Which is the BEST mitigation for serverless cold starts on a latency-sensitive endpoint?",
      a: [
        "Increase function timeout",
        "Use provisioned concurrency / always-ready instances",
        "Switch from JSON to XML",
        "Disable VPC integration once and re-enable it",
      ],
      correct: 1,
    },
    {
      q: "Lambda's default execution model assumes each invocation is...",
      a: [
        "Stateful with sticky containers",
        "Stateless; persistent state must go to external stores",
        "Long-running like a daemon",
        "Bound to a particular EC2 instance ID",
      ],
      correct: 1,
    },
    {
      q: "Why is putting a Lambda in a VPC sometimes costly?",
      a: [
        "It forces synchronous invocation",
        "ENI attachment adds startup overhead and consumes IPs from the subnet",
        "It disables CloudWatch Logs",
        "It forbids environment variables",
      ],
      correct: 1,
    },
    {
      q: "Which workload is the WORST fit for serverless functions?",
      a: [
        "Bursty event-driven APIs",
        "Long-running CPU-bound jobs that exceed the function time limit",
        "Lightweight cron tasks",
        "Image thumbnail processing on upload",
      ],
      correct: 1,
    },
    {
      q: "How is concurrency typically billed in Lambda?",
      a: [
        "Per CPU-second only",
        "Per GB-seconds of memory × duration plus invocation count",
        "Flat monthly fee per function",
        "Per byte of code uploaded",
      ],
      correct: 1,
    },
    {
      q: "Which is true about Azure Functions' Consumption plan vs Premium?",
      a: [
        "Premium can't autoscale",
        "Consumption scales to zero with cold starts; Premium offers pre-warmed instances and VNet integration",
        "Consumption supports unlimited execution time",
        "Premium runs only on Linux",
      ],
      correct: 1,
    },
    {
      q: "Why is the 'init phase' a hot topic for cold-start optimization?",
      a: [
        "It is billed at 100x the runtime rate",
        "Heavy module imports and connection setup at module scope run once per container, dominating first-invocation latency",
        "It runs after the handler",
        "It runs on a separate machine",
      ],
      correct: 1,
    },
    {
      q: "A Lambda triggered by SQS in batch mode partially fails. What's the recommended way to report partial failures?",
      a: [
        "Throw an error so the whole batch is retried",
        "Return batchItemFailures with the failed messageIds so only those return to the queue",
        "Delete the successful ones manually",
        "Call sqs:DeleteMessage individually from inside the handler",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical serverless anti-pattern?",
      a: [
        "Heavy fan-out with no concurrency limits causing downstream overload",
        "Calling another function synchronously and waiting (double billing)",
        "Storing in-memory state expected to survive across invocations",
        "Using environment variables for non-secret configuration",
      ],
      correct: 3,
    },
    {
      q: "Reserved vs Provisioned concurrency in Lambda differ as follows:",
      a: [
        "Reserved caps the function's max concurrency; Provisioned keeps N pre-initialized environments warm",
        "They are synonyms",
        "Reserved is for memory; Provisioned is for CPU",
        "Only Provisioned supports throttling",
      ],
      correct: 0,
    },
  ],

  // Tajikistan — Edge computing with Cloudflare Workers
  "762": [
    {
      q: "Cloudflare Workers achieve sub-ms cold starts because they use...",
      a: [
        "Pre-warmed VMs per customer",
        "V8 Isolates within a single process at each PoP, not full containers/VMs",
        "Native binaries deployed via SSH",
        "Kubernetes pods at each edge",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT available to a Worker due to the Isolate model?",
      a: [
        "fetch() to upstream services",
        "Long-lived in-memory state shared across requests on different isolates/PoPs",
        "Reading request headers",
        "Modifying responses",
      ],
      correct: 1,
    },
    {
      q: "Workers KV is best described as...",
      a: [
        "A strongly consistent SQL database at the edge",
        "An eventually consistent key-value store optimized for high-read, low-write workloads",
        "A pub/sub broker",
        "A blob store like S3",
      ],
      correct: 1,
    },
    {
      q: "Which edge product provides strong consistency for a single object at a single location?",
      a: ["Workers KV", "R2", "Durable Objects", "Pages"],
      correct: 2,
    },
    {
      q: "Cloudflare R2 differs from S3 mainly because...",
      a: [
        "R2 is in-memory only",
        "R2 has no egress fees and is S3-API compatible",
        "R2 stores SQL rows",
        "R2 enforces strong consistency by replicating synchronously across all PoPs",
      ],
      correct: 1,
    },
    {
      q: "Why are CPU time limits per request strict on Workers?",
      a: [
        "TCP framing restrictions",
        "Isolates are co-tenant in one process; runaway CPU could harm neighbors",
        "Cloudflare bills per CPU-cycle individually",
        "V8 cannot exceed 1 ms",
      ],
      correct: 1,
    },
    {
      q: "Which routing model is native to Workers?",
      a: [
        "Workers attach to route patterns (e.g. example.com/api/*) at the edge before reaching the origin",
        "Workers run only behind nginx",
        "Workers can only run on subdomains created via API",
        "Workers run only on POST",
      ],
      correct: 0,
    },
    {
      q: "What is a Durable Object's main use case?",
      a: [
        "Storing large blobs",
        "Coordinating concurrent operations on a single logical entity (e.g. chat room, counter) globally",
        "DNS resolution",
        "TLS termination",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about edge functions vs Lambda?",
      a: [
        "Edge functions typically run closer to users at many PoPs",
        "Edge functions tend to have tighter execution time and module limits",
        "Edge functions support arbitrary Node.js native addons identically to Lambda",
        "Edge functions often use V8 Isolates instead of full containers",
      ],
      correct: 2,
    },
    {
      q: "Why might you put auth/A-B-routing in a Worker rather than the origin?",
      a: [
        "To avoid TLS termination",
        "To make decisions geographically close to the user with negligible added latency before origin fetch",
        "Because workers can't access fetch()",
        "Workers run inside the browser",
      ],
      correct: 1,
    },
  ],
};
