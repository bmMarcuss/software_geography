import type { QuestionPool } from "./types";

export const questions: QuestionPool = {
  // Turkey — REST API design: HATEOAS and best practices
  "792": [
    {
      q: "What problem does HATEOAS primarily aim to solve in a REST API?",
      a: [
        
        "Reducing payload size by omitting field names from JSON responses",
        "Letting servers reject requests that arrive with the wrong Accept header",
        "Making non-idempotent verbs idempotent automatically without client cooperation",
        "Decoupling clients from hardcoded URLs by embedding link relations in responses",
      
      ],
      correct: 3,
    },
    {
      q: "Which HTTP method is, by spec, both safe AND idempotent?",
      a: [
        "POST, because the spec defines it as safe and side-effect-free",
        "PATCH, because applying it twice cannot change the resource further",
        "GET, because it only retrieves a representation of the resource",
        "DELETE, because repeating it always converges to the same final state",
      ],
      correct: 2,
    },
    {
      q: "An API returns 200 OK for a successful resource creation. What is the more correct status?",
      a: [
        "201 Created with a Location header pointing to the new resource",
        "202 Accepted to indicate the request is still being processed",
        "204 No Content to indicate there is nothing left to return",
        "200 OK is fine because the request did succeed at the HTTP level",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a Richardson Maturity Model level?",
      a: [
        "Resources as the unit of addressing in the URL space of the API",
        "HTTP verbs used to express operations on resources rather than commands",
        "Hypermedia controls returned alongside resource representations",
        "Schema negotiation between client and server at runtime",
      ],
      correct: 3,
    },
    {
      q: "A client sends PUT /orders/42 twice with the same body. What MUST be true?",
      a: [
        "The second PUT must return 409 Conflict because the resource already exists",
        "The effect on the server must be the same as if a single PUT had been sent",
        "The second PUT must return 304 Not Modified because nothing has changed",
        "The server must reject the second PUT to preserve write-once semantics",
      ],
      correct: 1,
    },
    {
      q: "Which response code best signals 'resource exists but user lacks permission'?",
      a: [
        
        "401 Unauthorized indicating missing or invalid credentials",
        "405 Method Not Allowed indicating the verb is unsupported here",
        "404 Not Found indicating the resource is unknown to the server",
        "403 Forbidden indicating the request is understood but refused",
      
      ],
      correct: 3,
    },
    {
      q: "Why is using POST /createOrder considered a REST anti-pattern?",
      a: [
        
        "POST is not idempotent and therefore cannot be used for new resource creation",
        "POST cannot carry a request body large enough for typical order creation payloads",
        "Verbs in URLs turn endpoints into RPC calls instead of resource manipulation",
        "The path exceeds the practical 64-character limit imposed by most reverse proxies",
      
      ],
      correct: 2,
    },
    {
      q: "Which header is the canonical way for a client to request a specific representation?",
      a: [
        
        "Content-Type, which describes the body the client is sending",
        "X-Format, a conventional custom header used by some legacy APIs",
        "Authorization, which carries the client's bearer or basic credentials",
        "Accept, which tells the server which media types the client wants",
      
      ],
      correct: 3,
    },
    {
      q: "What is the correct status for an async job accepted but not yet executed?",
      a: [
        "200 OK because the request has been handled successfully",
        "201 Created because a job resource has been added to the queue",
        "202 Accepted because processing has not yet completed",
        "204 No Content because no body needs to be returned",
      ],
      correct: 2,
    },
    {
      q: "Which is the MOST important downside of HATEOAS in practice?",
      a: [

        "Payload sizes grow noticeably on link-heavy collection resources, increasing bandwidth and parse cost on every response",
        "Server-side URI template maintenance requires the API to know the address of every linked resource it advertises across systems",
        "Caching at intermediaries becomes harder because link relations vary per identity and cannot be reused across users",
        "Most clients ignore embedded links and hardcode URLs anyway, paying the cost without the benefit",

      ],
      correct: 3,
    },
  ],

  // Syria — GraphQL schema design, resolvers, and tooling
  "760": [
    {
      q: "Why does DataLoader exist in a typical GraphQL server?",
      a: [
        "To enforce field-level authorization rules declared in the schema",
        "To batch and cache per-request loads so resolvers don't fire N+1 queries",
        "To validate the schema at server startup before accepting traffic",
        "To convert REST endpoints into GraphQL automatically from an OpenAPI spec",
      ],
      correct: 1,
    },
    {
      q: "A mutation returns a union of OkPayload | ValidationError. What pattern is this?",
      a: [
        
        "Federated types contributed by an external subgraph inside a supergraph composition",
        "Subscription fan-out, where one mutation triggers many subscribers over WebSockets",
        "Schema stitching, where multiple GraphQL server schemas are merged at runtime",
        "Errors as data, modeling expected failures inside the GraphQL result type",
      
      ],
      correct: 3,
    },
    {
      q: "What does the @deprecated directive do?",
      a: [
        "Immediately removes the field from the schema for any incoming query that selects it",
        "Hides the field from introspection responses by default for all unauthenticated clients",
        "Marks the field as still callable but signals tooling and clients to migrate away",
        "Drops the field silently from any query response that selects it without raising an error",
      ],
      correct: 2,
    },
    {
      q: "Which is true about GraphQL queries vs mutations?",
      a: [
        
        "Mutations execute selection-set fields in parallel exactly like queries do",
        "Mutations cannot return data and may only carry a status code in the response",
        "Queries are inherently stateful while mutations are stateless by spec",
        "Mutations execute top-level fields serially; queries may execute in parallel",
      
      ],
      correct: 3,
    },
    {
      q: "What is persisted queries' main benefit?",
      a: [
        "Clients send only a hash, reducing payload and enabling server-side allowlisting",
        "They remove the need for resolvers entirely, since results are precomputed by the server",
        "They eliminate GraphQL schema validation completely, speeding up every request meaningfully",
        "They force HTTP GET semantics for mutations so they can be cached aggressively at the CDN edge",
      ],
      correct: 0,
    },
    {
      q: "Which is the WORST place to put authorization logic in GraphQL?",
      a: [
        "Inside each resolver per field, run where the data is actually fetched from the underlying store",
        "Via schema directives that wrap resolvers with declarative permission checks at execution time",
        "At the API gateway, accepting any authenticated principal as authorized for any GraphQL query reaching it",
        "In a dedicated policy module that resolvers call into for each protected operation in the schema",
      ],
      correct: 2,
    },
    {
      q: "What is the role of the 'info' argument passed to a resolver?",
      a: [

        "It contains the current user identity extracted from the incoming HTTP request headers",
        "It is the GraphQL schema instance that was loaded from the SDL files at server startup",
        "It carries the AST of the current selection, the field path, and per-operation metadata",
        "It is the parent object whose field is currently being resolved during this execution",

      ],
      correct: 2,
    },
    {
      q: "Apollo Federation primarily solves which problem?",
      a: [
        "Composing multiple subgraph schemas into one supergraph with cross-service references",
        "Caching GraphQL responses at the edge to reduce origin load and improve end-user latency",
        "Replacing REST with gRPC for inter-service communication inside a microservices cluster",
        "Compiling SDL definitions into strongly-typed TypeScript clients used by the frontend",
      ],
      correct: 0,
    },
    {
      q: "A subscription typically uses which transport?",
      a: [
        "HTTP/1.1 long-polling only, because GraphQL forbids upgraded connections",
        "HTTP/2 server push only, since subscriptions require multiplexed streams",
        "WebSockets via graphql-ws or Server-Sent Events for one-way push streams",
        "Raw TCP sockets, since subscriptions bypass HTTP entirely by design",
      ],
      correct: 2,
    },
    {
      q: "What problem does query complexity analysis address?",
      a: [
        "Forbidding nested fragments and inline spreads inside selection sets",
        "Preventing clients from crafting deeply nested queries that DoS the server",
        "Forbidding inline directives so directives must always be defined in SDL",
        "Forcing all queries to be persisted before they may be executed in production",
      ],
      correct: 1,
    },
  ],

  // Lebanon — gRPC services in Node.js
  "422": [
    {
      q: "Which transport does gRPC require?",
      a: [
        "HTTP/1.1 with chunked transfer encoding for streaming",
        "HTTP/2 with binary framing and multiplexed streams",
        "WebSocket connections upgraded from an HTTP handshake",
        "QUIC over UDP exclusively, replacing TCP entirely",
      ],
      correct: 1,
    },
    {
      q: "Why can't a typical browser call a gRPC server directly?",
      a: [
        "Browsers don't expose the raw HTTP/2 framing layer that gRPC depends on",
        "Browsers actively block any response whose MIME type indicates protobuf",
        "Browsers cannot complete a TLS 1.2 handshake required by the gRPC spec",
        "Browsers refuse to send or receive binary payloads inside HTTP responses",
      ],
      correct: 0,
    },
    {
      q: "Which streaming pattern is supported by gRPC?",
      a: [
        "Unary, server streaming, and bidirectional streaming, but not client-streaming RPCs",
        "Server streaming and client streaming, but bidirectional streams must be emulated over a pair of unary calls",
        "Unary and bidirectional streaming, with both server-only and client-only streams synthesised at the proxy",
        "Unary, server streaming, client streaming, and fully bidirectional streaming",
      ],
      correct: 3,
    },
    {
      q: "What does @grpc/proto-loader provide over @grpc/grpc-js alone?",
      a: [
        
        "TLS termination handling for incoming connections to the gRPC server",
        "Conversion of protobuf wire messages into pretty-printed JSON automatically",
        "Connection pooling and load balancing across multiple upstream addresses",
        "Runtime loading and parsing of .proto files into JavaScript descriptors",
      
      ],
      correct: 3,
    },
    {
      q: "Adding a new field to a proto message at tag 5 between existing tags 4 and 6 is...",
      a: [
        
        "A breaking change that requires bumping the major version number of the published package",
        "Only safe if every existing client regenerates its stubs from the new .proto file first",
        "Permitted only on bidirectional streaming RPCs and never on plain unary calls",
        "Forward and backward compatible as long as the field is optional and unset",
      
      ],
      correct: 3,
    },
    {
      q: "Which proto3 change WOULD break wire compatibility?",
      a: [
        "Adding a new optional field with a fresh, previously unused tag number to the message",
        "Renaming a field's symbolic name while keeping the same tag number and wire type intact",
        "Changing an int32 field to a string at the same tag number, breaking decoding",
        "Reordering fields textually in the .proto file without changing any of the tag numbers",
      ],
      correct: 2,
    },
    {
      q: "gRPC deadlines are typically set by which party?",
      a: [
        
        "The server sets the deadline and propagates it back down to its clients",
        "The load balancer attaches the deadline at the edge before forwarding the call",
        "The client sets the deadline; the server respects and propagates it onward",
        "The proto compiler inserts the deadline statically at code generation time",
      
      ],
      correct: 2,
    },
    {
      q: "Which is the standard way to carry auth credentials with a gRPC call?",
      a: [
        "Encoded into the URL query string, like a typical REST API call",
        "Carried in HTTP cookies set on the connection by the gRPC client library",
        "Call metadata, which is transmitted as HTTP/2 headers on the request",
        "Inlined in the first byte of the encoded protobuf message body itself",
      ],
      correct: 2,
    },
    {
      q: "Why is keep-alive often crucial in gRPC deployments?",
      a: [
        "It prevents intermediaries from silently dropping idle HTTP/2 connections that cause stalled streams",
        "It improves protobuf compression by maintaining shared dictionaries across the lifetime of the connection",
        "It is required by the HTTP/2 specification, which mandates keep-alive frames on every persistent connection",
        "It opens a fresh new TCP connection for every individual RPC, which avoids head-of-line blocking issues",
      ],
      correct: 0,
    },
    {
      q: "Which status code maps roughly to HTTP 404 in gRPC?",
      a: [
        "NOT_FOUND, the dedicated code for missing entities or resources",
        "UNAVAILABLE, used when the service cannot currently serve any request",
        "FAILED_PRECONDITION, indicating the request was invalid given current state",
        "INVALID_ARGUMENT, indicating the client provided a malformed parameter",
      ],
      correct: 0,
    },
  ],

  // Israel — API gateways (Kong, NGINX, AWS API Gateway)
  "376": [
    {
      q: "Which responsibility is LEAST appropriate for an API gateway?",
      a: [
        "Authenticating callers and rate-limiting traffic at the platform's edge before any service is reached",
        "Request routing and protocol translation between external clients and internal backend services",
        "Computing per-customer pricing by evaluating order, account tier, and current promotions on each request",
        "Centralized request observability and propagation of distributed-tracing headers to downstream services",
      ],
      correct: 2,
    },
    {
      q: "An API gateway sits in front of 30 microservices. What is the BIGGEST architectural risk?",
      a: [
        "It becomes a single point of failure and a chokepoint that couples all teams",
        "It cannot do TLS termination because gateways operate at the application layer",
        "It cannot rewrite request or response headers without losing client visibility",
        "It forces every client to downgrade to HTTP/1.0 for compatibility with origin",
      ],
      correct: 0,
    },
    {
      q: "Which is the canonical difference between an API gateway and a service mesh?",
      a: [
        "Gateways handle east-west service-to-service traffic; meshes handle north-south traffic flowing to clients",
        "Gateways handle north-south traffic (clients ↔ services); meshes handle east-west service-to-service",
        "They are synonyms and the two terms are used interchangeably across the industry's documentation",
        "Service meshes never use sidecars, instead injecting their bytecode directly into each application",
      ],
      correct: 1,
    },
    {
      q: "AWS API Gateway's REST APIs differ from HTTP APIs primarily in...",
      a: [
        
        "REST APIs support TLS termination at the gateway, while HTTP APIs run on plain HTTP only",
        "HTTP APIs only support GET requests, while REST APIs support all of the verbs as expected by clients",
        "Only REST APIs can invoke Lambda functions; HTTP APIs are limited to EC2 and Fargate backends",
        "HTTP APIs are cheaper and faster with fewer features (no WAF, no API keys directly)",
      
      ],
      correct: 3,
    },
    {
      q: "Kong is most accurately described as...",
      a: [
        
        "A pure DNS-level load balancer that resolves service names to upstream IP addresses",
        "An OS-level packet-filtering firewall implemented on top of Linux netfilter and conntrack",
        "A Java EE servlet container distributed by the Apache Software Foundation under permissive terms",
        "An OpenResty/NGINX-based API gateway with a plugin architecture for extensions",
      
      ],
      correct: 3,
    },
    {
      q: "Why is centralizing authentication at the gateway often desirable?",
      a: [
        
        "It removes the need for any service-side authorization checks across the platform",
        "It is mandated by RFC 7231 for any deployment exposing more than one service",
        "It avoids needing TLS because the gateway handles all confidentiality internally",
        "It frees downstream services from re-implementing token validation per language",
      
      ],
      correct: 3,
    },
    {
      q: "Token translation at the gateway typically means...",
      a: [
        "Translating an external JWT into an internal mTLS identity or short-lived token",
        "Rewriting URL paths between API versions before forwarding to the upstream service",
        "Compressing bearer tokens with gzip to fit within HTTP header size limits",
        "Encrypting cookies in the response before the browser stores them client-side",
      ],
      correct: 0,
    },
    {
      q: "Which is a common pitfall when introducing an API gateway?",
      a: [
        "Tying business logic to plugins, which creates deployment coupling across teams",
        "Significantly faster TLS handshakes due to the gateway's specialized cryptographic hardware",
        "Removing the need for every individual service to implement its own timeouts and retries",
        "Forcing all upstream backends to be exposed exclusively over the gRPC protocol with TLS",
      ],
      correct: 0,
    },
    {
      q: "What is the role of an upstream health check in NGINX/Kong?",
      a: [
        
        "Reject incoming requests that originate from clients whose IPs look unhealthy",
        "Compress upstream responses before they are forwarded back to the calling client",
        "Validate the cryptographic signatures of JWTs presented by upstream services",
        "Remove unhealthy backends from the routing pool until probes show recovery",
      
      ],
      correct: 3,
    },
    {
      q: "Aggregating multiple downstream calls in the gateway risks...",
      a: [
        "Violating REST semantics because response aggregation is explicitly forbidden by the HTTP specification",
        "Turning the gateway into a chatty BFF, adding latency and tight coupling across teams",
        "Breaking TLS sessions in upstream services, since aggregation requires terminating each separately at the edge",
        "Making rate limiting impossible because a single client request now fans out to many backend services",
      ],
      correct: 1,
    },
  ],

  // Palestine — OAuth2/OIDC flows with Passport.js
  "275": [
    {
      q: "Why is the Authorization Code flow with PKCE preferred for SPAs/mobile apps?",
      a: [
        
        "It removes the need for HTTPS during the redirect exchange entirely, making setup simpler",
        "It safely supports embedding the client_secret inside the browser bundle for one-time use",
        "It binds the auth request to the token request via a code_verifier the attacker cannot steal",
        "It uses GET requests only, which can be cached at the CDN for performance gains on retry",
      
      ],
      correct: 2,
    },
    {
      q: "Which OAuth2 flow is most appropriate for service-to-service calls with no user?",
      a: [
        "Authorization Code, since it is the most thoroughly reviewed and widely deployed grant type",
        "Implicit, because it skips the explicit token exchange step and is simpler to deploy at scale",
        "Client Credentials, since the client authenticates directly with no user present",
        "Resource Owner Password, because services can act like a trusted password proxy for their callers",
      ],
      correct: 2,
    },
    {
      q: "The Implicit flow is deprecated mainly because...",
      a: [
        "It cannot deliver an access token to the client at all, only an opaque short-lived code",
        "Tokens appear in the URL fragment, leaking into history/referrers, with no exchange step",
        "It requires JSON Web Encryption everywhere, which most authorization servers do not implement",
        "It does not support refresh tokens at all in any version, and never did in any prior specification",
      ],
      correct: 1,
    },
    {
      q: "What does an id_token (OIDC) prove that an access_token does not?",
      a: [
        "The identity of the end-user at a specific point in time, signed by the IdP",
        "The scope of API access that the client has been granted by the end user during consent",
        "The cryptographic binding of the token to a particular OAuth client_id and audience pair",
        "The exact expiration of the refresh token that originally issued this access token's chain",
      ],
      correct: 0,
    },
    {
      q: "What is the purpose of the 'state' parameter in an auth request?",
      a: [
        
        "It carries the user's role information from the IdP back to the application after consent has been granted",
        "It controls the lifetime of the issued access token after the code exchange has completed at the IdP",
        "It mitigates CSRF on the redirect by binding the response to the client's session",
        "It selects the JWS signing algorithm the authorization server should use for the returned id_token",
      
      ],
      correct: 2,
    },
    {
      q: "Which is NOT a standard OIDC scope?",
      a: [
        "openid, the required scope that triggers OIDC behavior on the auth server",
        "profile, the standard scope for basic profile claims such as name and locale",
        "email, the standard scope for the user's email address and verification status",
        "audit, granting clients access to the user's recent login event history at the IdP",
      ],
      correct: 3,
    },
    {
      q: "Refresh token rotation means...",
      a: [
        "Every issued access token also rotates its associated client_id automatically on every refresh attempt",
        "Each refresh exchange returns a new refresh token; reuse of an old one is treated as compromise",
        "The IdP rotates its signing key material after every single refresh token exchange call made to its endpoint",
        "Refresh tokens are rotated nightly by a cron job that runs in the background regardless of usage patterns",
      ],
      correct: 1,
    },
    {
      q: "Where should a confidential client store its client_secret?",
      a: [
        "Inside a plaintext config file committed to the application's source repository",
        "As an environment variable on a developer laptop shared across the engineering team",
        "In a managed secret store read by a server-side process at startup or per request",
        "Embedded inside the application's signed release artifact and rotated only at the next deployment",
      ],
      correct: 2,
    },
    {
      q: "Passport.js strategies are best described as...",
      a: [
        "Plug-in modules that each implement a single auth mechanism with a verify callback",
        "Database connector libraries that abstract over Mongo, Postgres, MySQL, and other engines",
        "Express router instances with all of their routes, middleware, and error handlers hardcoded inside",
        "WebSocket transports used to push authentication state changes to currently connected active clients",
      ],
      correct: 0,
    },
    {
      q: "Why does OIDC define discovery (well-known/openid-configuration)?",
      a: [
        "To advertise endpoints, supported scopes, signing keys URL, and algorithms so clients self-configure",
        "To expose the user database for federated lookups by every trusted relying party in the OIDC federation",
        "To document deprecated grant types only, leaving the active ones to per-client provider documentation pages",
        "To replace TLS certificate validation with a more lightweight JSON-based mechanism that scales better at edges",
      ],
      correct: 0,
    },
  ],

  // Kazakhstan — WebSockets and Socket.io
  "398": [
    {
      q: "Socket.io's transport upgrade typically goes...",
      a: [
        "WebSocket first, falling back to HTTP long-polling whenever a frame fails to send",
        "HTTP long-polling first, then upgrades to WebSocket once the handshake completes",
        "Raw TCP first, then upgrades to TLS once the certificate exchange has finished",
        "HTTP/2 first, then upgrades to HTTP/3 once QUIC support is detected on the path",
      ],
      correct: 1,
    },
    {
      q: "Why does horizontal scaling of Socket.io require an adapter?",
      a: [
        
        "To handle TLS termination consistently across many distinct nodes in the cluster behind one load balancer",
        "To compress outgoing event payloads before they are written onto the underlying socket on each node",
        "To broadcast events across instances since each node only knows its own connected clients",
        "To enforce a maximum size limit for every message published over the Socket.io API per namespace and room",
      
      ],
      correct: 2,
    },
    {
      q: "Rooms in Socket.io are best described as...",
      a: [
        
        "Database tables in which messages are persisted for offline subscribers to retrieve",
        "Network subnets defined in the host OS to isolate Socket.io processes from each other",
        "Server-side groupings of sockets used to target broadcasts at subsets of clients",
        "Client-side namespaces only, with no representation at all on the Socket.io server",
      
      ],
      correct: 2,
    },
    {
      q: "Sticky sessions are typically required when...",
      a: [
        "Using Socket.io with HTTP long-polling fallback behind a multi-node load balancer",
        "Using pure WebSockets to a single node with no load balancer in front of it",
        "Using HTTP/2 server push to deliver real-time updates instead of a Socket.io stream",
        "Using HTTP/1.1 GET requests with response caching enabled at the edge proxy layer",
      ],
      correct: 0,
    },
    {
      q: "Which is true about WebSocket vs HTTP?",
      a: [
        
        "WebSocket runs directly over UDP without any TCP-based handshake or framing involved at any layer of the stack",
        "WebSocket requires HTTP/2 in order to multiplex frames across a single connection between client and server",
        "WebSocket cannot be wrapped in TLS because its framing layer is fundamentally incompatible with TLS records",
        "WebSocket starts with an HTTP Upgrade handshake and then becomes full-duplex over one TCP connection",
      
      ],
      correct: 3,
    },
    {
      q: "Which framing/keepalive concern is unique to WebSockets?",
      a: [
        "Proxies may close idle connections, so explicit ping/pong frames are used to keep them alive",
        "TLS sessions cannot be resumed because the WebSocket upgrade invalidates the session ticket",
        "Compression of WebSocket frames is forbidden by RFC 6455, even with permessage-deflate enabled",
        "Cookies cannot be sent on the initial WebSocket handshake request from any modern browser",
      ],
      correct: 0,
    },
    {
      q: "What does emitting with 'volatile' mean in Socket.io?",
      a: [
        
        "The message is encrypted with a one-time symmetric key before transmission to the client",
        "The message bypasses room membership and is delivered to every connected client in the namespace",
        "The message is acknowledged synchronously, blocking the emitter until the client confirms it",
        "The message is dropped if the underlying socket is not currently ready to receive any data",
      
      ],
      correct: 3,
    },
    {
      q: "Which is the SAFEST way to authenticate Socket.io connections?",
      a: [

        "Issue a short-lived session cookie over HTTPS and rely on the cookie alone to identify the socket on reconnect",
        "Send the user's bearer token in the first event after connect, then run authorization on subsequent events",
        "Validate a signed token during the handshake via the auth payload and reject the upgrade if invalid",
        "Pin a per-app TLS client certificate at the load balancer and treat any successful handshake as authenticated",

      ],
      correct: 2,
    },
    {
      q: "Backpressure on a Socket.io broadcast can be detected by...",
      a: [
        "Checking socket.bufferSize or the outgoing buffer length on each connected socket",
        "Reading os.totalmem and dividing it by the number of active clients in the namespace",
        "Comparing the client IP address against a per-region rate-limit policy in Redis",
        "Measuring the time it takes for the most recent TLS handshake to complete on the host",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a real Socket.io feature?",
      a: [
        "Automatic reconnection with configurable exponential backoff applied after a dropped connection event",
        "Rooms and namespaces for organizing and isolating groups of connected sockets on the server side",
        "Per-event payload compression negotiated at handshake time and applied transparently to emitted events",
        "Acknowledgement callbacks per event so the emitter can detect successful delivery on the other side",
      ],
      correct: 2,
    },
  ],

  // Uzbekistan — Message queues: RabbitMQ vs Kafka client patterns
  "860": [
    {
      q: "Which statement BEST describes consumer offset tracking?",
      a: [
        
        "RabbitMQ stores offsets per consumer instance; Kafka stores them per queue inside the broker's local metadata store",
        "Neither broker tracks consumer position at all; clients are expected to deduplicate purely based on message IDs alone",
        "Both Kafka and RabbitMQ delegate consumer offset tracking entirely to an external Zookeeper or etcd cluster on disk",
        "Kafka consumers track their own offset in a partition; RabbitMQ delivers and forgets per message",
      
      ],
      correct: 3,
    },
    {
      q: "RabbitMQ's 'fanout' exchange behaves like...",
      a: [
        "A round-robin queue that load-balances each message across competing consumers",
        "A pub/sub broadcast in which every bound queue receives a copy of the message",
        "A dead-letter exchange that captures messages rejected by their original queues",
        "A delayed message exchange that holds messages until a configured timestamp arrives",
      ],
      correct: 1,
    },
    {
      q: "Why does Kafka emphasize partitions?",
      a: [
        "Partitions are the unit of parallelism, ordering, and consumer assignment within a topic",
        "Partitions transparently encrypt data at rest with per-partition symmetric data keys derived from the topic name",
        "Partitions translate protobuf messages to JSON before they reach downstream consumers in the consumer group",
        "Partitions are themselves clients of consumer groups and rebalance dynamically when new consumers join the group",
      ],
      correct: 0,
    },
    {
      q: "Which ack mode in RabbitMQ guarantees at-most-once delivery?",
      a: [
        "autoAck=true, since the broker considers the message delivered as soon as it leaves the queue",
        "autoAck=false with manual acks, since the consumer explicitly confirms each successful processing",
        "Publisher confirms only, which acknowledge writes but do not affect consumer delivery semantics",
        "A transactional channel, which wraps publish and ack operations in atomic broker-side transactions",
      ],
      correct: 0,
    },
    {
      q: "In Kafka, increasing consumers in a group beyond the partition count causes...",
      a: [
        "Linear throughput scaling to continue, since the broker splits partitions on demand",
        "Extra consumers sit idle, since each partition is consumed by at most one consumer in the group",
        "The broker dynamically reshuffles existing partitions into smaller pieces to absorb the new consumers",
        "The topic is split into multiple sub-topics, each receiving its share of the original partitions",
      ],
      correct: 1,
    },
    {
      q: "Dead-letter queues in RabbitMQ are most often used to...",
      a: [
        "Encrypt messages at rest using a separate broker-managed encryption key per binding and per virtual host",
        "Persist messages that exceeded retries, TTL, or were rejected so they can be inspected",
        "Speed up consumers by buffering successful messages until they are batch-acknowledged in groups",
        "Implement pub/sub semantics on top of RabbitMQ's classic point-to-point queue model using fanout exchanges",
      ],
      correct: 1,
    },
    {
      q: "Kafka's log compaction keeps...",
      a: [
        "Only the most recent value per key, so older values per key can be garbage-collected over time",
        "Only the first value ever written per key, treating later writes as compaction-eligible records",
        "Every value forever, never reclaiming any disk space regardless of retention settings",
        "Only messages newer than 7 days, regardless of whether any key has been updated more recently",
      ],
      correct: 0,
    },
    {
      q: "Which is true about ordering guarantees?",
      a: [
        
        "RabbitMQ guarantees global ordering across every queue and exchange in the broker",
        "Kafka guarantees ordering across partitions whenever the producer is configured with acks=all",
        "Both brokers guarantee strict global ordering across all topics and queues by default",
        "Kafka guarantees ordering only within a single partition, not across partitions of a topic",
      
      ],
      correct: 3,
    },
    {
      q: "RabbitMQ's publisher confirms differ from transactions in that...",
      a: [
        
        "Confirms are synchronous and significantly slower than transactional channel writes under steady-state production load",
        "Confirms only work over TLS-protected connections, while transactions work over both TLS-protected and plaintext channels",
        "Confirms are asynchronous per-message acknowledgements from the broker, far cheaper than transactions",
        "Confirms only work with fanout exchanges, while transactions work with any RabbitMQ exchange type and binding combination",
      
      ],
      correct: 2,
    },
    {
      q: "A consumer wants 'exactly-once' processing of Kafka messages. What pattern is required?",
      a: [

        "Enable Kafka's idempotent producer setting and rely on the broker to deduplicate records on the consumer's behalf",
        "Configure isolation.level=read_committed on the consumer so it skips any duplicated records produced under the same transaction",
        "Pin the consumer group to a single partition assignor so each consumer always processes a given key from one offset only",
        "Use idempotent processing plus transactional writes, atomically committing offsets and sink output",

      ],
      correct: 3,
    },
  ],

  // Turkmenistan — CORS, CSP, security headers in Express/Koa
  "795": [
    {
      q: "Which is true about CORS preflight (OPTIONS) requests?",
      a: [
        "They are sent for every cross-origin request, including simple GETs without custom headers",
        "They are sent only for non-simple requests (custom headers, methods, etc.) before the actual call",
        "They are sent only for GET requests, since GET is uniquely subject to preflight per the CORS spec",
        "They were deprecated in 2020 and modern browsers no longer issue them under any circumstances",
      ],
      correct: 1,
    },
    {
      q: "CORS is enforced where?",
      a: [
        
        "On the server, which inspects each request's origin and rejects cross-origin traffic at L7",
        "In the TLS handshake, which validates the server origin against the browser's allowlist of domains",
        "In the host OS network stack, which filters cross-origin traffic regardless of the application",
        "In the browser, based on response headers; servers may choose to send the right headers or not",
      
      ],
      correct: 3,
    },
    {
      q: "A CSP of \"script-src 'self'\" blocks which of the following?",
      a: [
        "External scripts only, since same-origin inline scripts are always allowed by the spec",
        "Inline <script> blocks unless 'unsafe-inline' is added or a nonce/hash explicitly allows them",
        "Image loads from other origins, since the CSP script-src directive covers all asset types loaded",
        "Form posts to cross-origin endpoints, since CSP form-action falls under the script-src directive",
      ],
      correct: 1,
    },
    {
      q: "Which header prevents the page from being framed (clickjacking)?",
      a: [
        
        "Strict-Transport-Security, which restricts insecure HTTP loads and framing on plaintext origins",
        "Referrer-Policy, which controls what the browser sends in the Referer header on outgoing requests",
        "X-Content-Type-Options, which disables MIME-sniffing of responses but not framing of pages",
        "X-Frame-Options or CSP frame-ancestors, which control which origins may embed the page in a frame",
      
      ],
      correct: 3,
    },
    {
      q: "HSTS's max-age primarily defines...",
      a: [
        "How long the browser remembers to use HTTPS for this host on every future request",
        "The lifetime of the TLS session ticket the browser caches between resumption attempts",
        "The default expiration time the browser assigns to cookies set without an explicit Max-Age",
        "The window during which Content-Security-Policy violations are reported back to the server",
      ],
      correct: 0,
    },
    {
      q: "Setting CORS Access-Control-Allow-Origin: * together with credentials...",
      a: [

        "Causes the browser to send the request but strip the cookies before transmission, silently breaking authenticated calls",
        "Echoes the request's Origin header back to the client and treats credentialed and non-credentialed responses identically",
        "Is honored by browsers but only when the response also includes Access-Control-Allow-Credentials set to true on the same response",
        "Is rejected by browsers because credentialed requests require a specific origin, not a wildcard",

      ],
      correct: 3,
    },
    {
      q: "What does X-Content-Type-Options: nosniff do?",
      a: [
        
        "Disables JavaScript execution entirely on the response, regardless of the declared Content-Type",
        "Enables strict CORS enforcement, blocking any response without the proper Allow-Origin header",
        "Tells the browser not to MIME-sniff and override the Content-Type the server has declared",
        "Prevents caching of the response, similar to setting Cache-Control: no-store on the same response",
      
      ],
      correct: 2,
    },
    {
      q: "Helmet's main purpose in Express is...",
      a: [
        
        "Authenticating JWTs presented in the Authorization header on incoming HTTP requests",
        "Replacing the cookie parser middleware with a faster implementation backed by native modules",
        "Setting a curated set of secure HTTP response headers with sensible defaults out of the box",
        "Providing ORM functionality, mapping Express routes to underlying SQL queries automatically",
      
      ],
      correct: 2,
    },
    {
      q: "Which is FALSE about Same-Origin Policy (SOP)?",
      a: [
        "It restricts cross-origin script access to the DOM of pages loaded from a different origin",
        "It is enforced by the browser and not by the network or the operating system kernel",
        "Servers can globally disable SOP for any origin by setting a single response header on the page",
        "CORS is a controlled relaxation of SOP that lets servers opt into cross-origin sharing of resources",
      ],
      correct: 2,
    },
    {
      q: "CSP's nonce-based approach is preferable to 'unsafe-inline' because...",
      a: [
        "It allows only inline scripts whose nonce matches a fresh per-response value, blocking XSS payloads",
        "It is significantly faster on mobile browsers, which can skip parsing inline script tags entirely",
        "Browsers aggressively cache nonced scripts across sessions, improving page load performance",
        "It removes the need for HTTPS, since signed nonces make plaintext transport safe enough in practice",
      ],
      correct: 0,
    },
  ],

  // Kyrgyzstan — Serverless functions (Lambda, Azure Functions)
  "417": [
    {
      q: "Which is the BEST mitigation for serverless cold starts on a latency-sensitive endpoint?",
      a: [

        "Shrink the deployment package and move heavy dependencies into a separately versioned runtime layer",
        "Schedule a cron rule that pings the function every minute to keep a single container warm in each region",
        "Increase the function's allocated memory to the maximum and rely on the proportional CPU boost during init",
        "Use provisioned concurrency or always-ready instances so initialization happens off the request path",

      ],
      correct: 3,
    },
    {
      q: "Lambda's default execution model assumes each invocation is...",
      a: [
        "Stateful with sticky containers reused for the same caller across many invocations",
        "Stateless; any persistent state must live in an external store such as a database or cache",
        "Long-running like a daemon process that handles many concurrent requests over its lifetime",
        "Bound to a particular EC2 instance ID for the entire lifetime of the deployed function version",
      ],
      correct: 1,
    },
    {
      q: "Why is putting a Lambda in a VPC sometimes costly?",
      a: [
        
        "It forces synchronous invocation only, blocking the use of asynchronous event sources for the function",
        "It disables CloudWatch Logs integration, since CloudWatch lives outside the VPC by design and trust boundary",
        "ENI attachment adds startup overhead and consumes IP addresses from the configured subnet's CIDR range",
        "It forbids the use of environment variables, requiring all configuration to come from Parameter Store or KMS",
      
      ],
      correct: 2,
    },
    {
      q: "Which workload is the WORST fit for serverless functions?",
      a: [
        
        "Bursty event-driven APIs that can scale rapidly and tolerate occasional cold starts gracefully",
        "Image thumbnail processing triggered on upload that finishes within seconds and parallelizes well",
        "Lightweight cron tasks that run every few minutes and complete well under the duration limit",
        "Long-running CPU-bound jobs whose execution time exceeds the function's hard duration limit",
      
      ],
      correct: 3,
    },
    {
      q: "How is concurrency typically billed in Lambda?",
      a: [
        
        "Per CPU-second only, regardless of the function's memory allocation or invocation count",
        "Per byte of deployment package uploaded to the service, regardless of subsequent execution metrics",
        "A flat monthly fee per deployed function, with no per-invocation or per-duration component",
        "Per GB-second of memory multiplied by duration, plus a per-request charge for each invocation",
      
      ],
      correct: 3,
    },
    {
      q: "Which is true about Azure Functions' Consumption plan vs Premium?",
      a: [
        
        "The Premium plan cannot autoscale at all and is limited to a fixed instance count chosen at deployment time for predictable cost",
        "Consumption supports unlimited execution time per invocation, while Premium hard-caps each invocation at exactly 5 minutes",
        "Consumption scales to zero with cold starts; Premium offers pre-warmed instances and VNet integration",
        "The Premium plan runs exclusively on Linux nodes, while the Consumption plan is available only on Windows-based hosts",
      
      ],
      correct: 2,
    },
    {
      q: "Why is the 'init phase' a hot topic for cold-start optimization?",
      a: [
        
        "It is billed at one hundred times the normal per-second runtime rate, which makes it the dominant cost driver in low-traffic functions",
        "It runs on a separate physical machine from the handler, doubling the network round-trip latency for every first request of a container",
        "It runs after the handler completes execution, charging the caller for cleanup work they did not request explicitly at all",
        "Heavy module imports and connection setup at module scope run once per container and dominate first-invocation latency",
      
      ],
      correct: 3,
    },
    {
      q: "A Lambda triggered by SQS in batch mode partially fails. What's the recommended way to report partial failures?",
      a: [
        "Throw an error so the entire batch is retried, even messages that have already been processed successfully",
        "Return batchItemFailures with the failed messageIds so only those return to the queue for retry",
        "Delete the successful messages manually by calling sqs:DeleteMessage from inside the function handler",
        "Call sqs:DeleteMessage individually for each succeeded message from inside the handler before raising the error",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical serverless anti-pattern?",
      a: [
        "Heavy fan-out from one function to many subsequent functions without bounded concurrency on the downstream invokes",
        "Calling another function synchronously and waiting on the response while both invocations are billed concurrently",
        "Caching connection pools and parsed config in module scope, populated lazily on the first invocation after a cold start",
        "Building an in-memory queue inside one container so other concurrent invocations can pull work from it directly",
      ],
      correct: 2,
    },
    {
      q: "Reserved vs Provisioned concurrency in Lambda differ as follows:",
      a: [
        "Reserved caps the function's maximum concurrency; Provisioned keeps N pre-initialized environments warm",
        "They are synonyms and the AWS documentation uses the two terms interchangeably in current API references",
        "Reserved concurrency adjusts allocated memory; Provisioned concurrency adjusts the function's CPU shares",
        "Only Provisioned concurrency supports throttling; Reserved concurrency has no effect on throttling at all",
      ],
      correct: 0,
    },
  ],

  // Tajikistan — Edge computing with Cloudflare Workers
  "762": [
    {
      q: "Cloudflare Workers achieve sub-ms cold starts because they use...",
      a: [
        "Pre-warmed virtual machines dedicated to each customer at every point of presence in the network",
        "V8 Isolates within a single process at each PoP rather than full containers or virtual machines",
        "Native binaries that are deployed to each edge location through a persistent SSH tunnel from CI",
        "Kubernetes pods running at every edge location with horizontal pod autoscaling tuned aggressively",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT available to a Worker due to the Isolate model?",
      a: [
        
        "Calling the standard fetch() function to make outbound HTTP requests to upstream services and APIs from the Worker code",
        "Reading the request headers from the incoming HTTP request that triggered the Worker invocation at the edge location",
        "Long-lived in-memory state shared across requests served by different isolates or different PoPs",
        "Modifying the response object returned from an upstream fetch before it is sent back to the originating client browser",
      
      ],
      correct: 2,
    },
    {
      q: "Workers KV is best described as...",
      a: [
        
        "A strongly consistent SQL database hosted at every Cloudflare edge location with millisecond writes",
        "A blob storage service like S3, optimized for storing large binary objects with strong consistency",
        "A pub/sub broker that delivers messages between Workers running in different points of presence",
        "An eventually consistent key-value store optimized for high-read, low-write workloads at the edge",
      
      ],
      correct: 3,
    },
    {
      q: "Which edge product provides strong consistency for a single object at a single location?",
      a: [
        "Workers KV, which provides per-key strong consistency at the closest PoP for both reads and writes",
        "R2, which guarantees strong consistency across all replicas of an object stored at edge regions",
        "Durable Objects, which serialize concurrent operations on a single logical entity at one location",
        "Cloudflare Pages, which atomically deploys all static assets to every edge location simultaneously",
      ],
      correct: 2,
    },
    {
      q: "Cloudflare R2 differs from S3 mainly because...",
      a: [
        
        "R2 stores data exclusively in memory and offers no durable on-disk persistence guarantees at all",
        "R2 stores SQL rows in addition to opaque blobs, supporting structured query access from Workers",
        "R2 has no egress fees and is S3-API compatible for the bulk of common bucket operations",
        "R2 enforces strong consistency by synchronously replicating every write across all global PoPs",
      
      ],
      correct: 2,
    },
    {
      q: "Why are CPU time limits per request strict on Workers?",
      a: [
        "TCP framing restrictions impose hard limits on how long a single connection may stay active at the edge",
        "Isolates are co-tenant in one process; a runaway CPU consumer could harm performance for its neighbors",
        "Cloudflare bills the customer per individual CPU cycle, making strict accounting essential for billing",
        "V8 itself imposes a hard limit of one millisecond per request, regardless of platform configuration",
      ],
      correct: 1,
    },
    {
      q: "Which routing model is native to Workers?",
      a: [
        "Workers attach to route patterns (e.g. example.com/api/*) at the edge before traffic reaches the origin",
        "Workers run only behind an nginx reverse proxy that handles all path-based routing decisions per request",
        "Workers can only run on dedicated subdomains that must be created through a separate management API",
        "Workers run only on POST requests, since GET requests must always be served directly from the origin",
      ],
      correct: 0,
    },
    {
      q: "What is a Durable Object's main use case?",
      a: [
        "Storing very large binary blobs with strong consistency and replication across all edge locations",
        "Coordinating concurrent operations on a single logical entity (e.g. chat room, counter) at one PoP",
        "Performing DNS resolution at the edge to avoid additional round trips to authoritative name servers",
        "Terminating TLS connections from clients before forwarding the request to the upstream origin server",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about edge functions vs Lambda?",
      a: [
        "Edge functions typically run physically closer to users at many points of presence around the globe",
        "Edge functions tend to have tighter execution time limits and smaller module size budgets than Lambda",
        "Edge functions support arbitrary Node.js native addons identically to Lambda's Node.js runtime layer",
        "Edge functions often use V8 Isolates as their execution model rather than container-based isolation",
      ],
      correct: 2,
    },
    {
      q: "Why might you put auth/A-B-routing in a Worker rather than the origin?",
      a: [
        "To avoid TLS termination entirely, since Workers can serve responses without negotiating an HTTPS session",
        "To make decisions geographically close to the user with negligible added latency before the origin fetch",
        "Because Workers cannot access fetch(), making them unsuitable for any kind of origin-fetching task",
        "Because Workers run inside the user's browser, sharing the page's memory space with the application",
      ],
      correct: 1,
    },
  ],
};
