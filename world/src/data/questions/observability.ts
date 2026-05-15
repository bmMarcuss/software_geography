import type { QuestionPool } from "./types";

export const questions: QuestionPool = {
  // Mozambique — Centralized structured logging
  "508": [
    {
      q: "Structured logging means:",
      a: [
        "Logs are written to disk in strict chronological order without any duplication",
        "Logs always include a stack trace alongside each emitted message and timestamp",
        "Logs have named fields (e.g., JSON) that can be indexed and queried directly",
        "Logs are encrypted at rest by the runtime before being persisted to local disk",
      ],
      correct: 2,
    },
    {
      q: "Which is the biggest disadvantage of free-text logs vs. structured logs?",
      a: [
        "Free-text logs require regex parsing to extract values reliably for queries and dashboards",
        "Free-text logs typically take noticeably more disk space than structured equivalents",
        "Free-text logs cannot include timestamps because the format lacks any field convention",
        "Free-text logs cannot be sent to remote stores without an additional shipping process",
      ],
      correct: 0,
    },
    {
      q: "Message templates (e.g., 'User {UserId} did {Action}') help because:",
      a: [
        "They prevent log injection automatically by quoting any user-controlled substring inserted",
        "They compress more efficiently than raw strings when stored in columnar log databases",
        "They allow sinks to index parameter values while preserving the message-template identity",
        "They include a full stack trace each time the template is rendered against new values",
      ],
      correct: 2,
    },
    {
      q: "Which field is most useful for distributed log correlation?",
      a: [
        "hostname — useful for identifying the source machine but not for cross-service correlation",
        "log level — categorizes severity (INFO/WARN/ERROR) but does not link records together",
        "traceId / correlation id — uniquely identifies a request across every service it touches",
        "thread name — local concurrency identifier, not shared across service boundaries cleanly",
      ],
      correct: 2,
    },
    {
      q: "Which is NOT a typical log enrichment?",
      a: [
        "Trace id — added so individual log lines can be joined into a distributed trace later",
        "Free disk percentage on the host at the moment the log line was emitted by the process",
        "User agent for HTTP requests — helpful when triaging client-side issues from log data",
        "Build version — added so a regression can be traced back to a specific release tag fast",
      ],
      correct: 1,
    },
    {
      q: "Logging PII like raw credit card numbers is dangerous because:",
      a: [
        "Log stores retain entries for months and grant broad read access, expanding compliance scope to PCI DSS",
        "Logs are routinely shipped to third-party SaaS vendors whose contractual controls are weaker than yours",
        "Indexed search makes leaked values trivially queryable by anyone with access to the operations UI",
        "Backups of the log store often live in cheaper tiers with different retention and weaker access audit",
      ],
      correct: 0,
    },
    {
      q: "A common antipattern is logging at:",
      a: [
        "ERROR for handled and expected validation failures that occur thousands of times a day",
        "INFO for normal operational events such as request start, completion, and shutdown",
        "DEBUG for verbose diagnostics that engineers can enable temporarily while investigating",
        "WARN for retried operations where the retry succeeded and impact was bounded promptly",
      ],
      correct: 0,
    },
    {
      q: "Seq's log-event server is best paired with:",
      a: [
        "Free-text strings shipped from many languages without any structured pipeline in place",
        "Binary protobuf transport configured by hand because Seq parses arbitrary protobuf streams",
        ".NET ILogger / Serilog structured pipelines so property-based search works out of the box",
        "Syslog-only ingestion because Seq is optimized exclusively for the legacy syslog protocol",
      ],
      correct: 2,
    },
    {
      q: "Log shipping with at-least-once delivery means:",
      a: [
        "Some log entries may be lost during normal operation but never duplicated in any case",
        "Logs are guaranteed to be delivered exactly once even when the shipper crashes mid-flight",
        "Duplicate entries may occur during failover, and downstream consumers must tolerate them",
        "Logs must be encrypted in transit, because at-least-once requires a secure delivery path",
      ],
      correct: 2,
    },
    {
      q: "Which sampling strategy keeps long-tail errors visible?",
      a: [
        "Error-biased sampling that preserves every error event and keeps a fraction of successful ones",
        "Random uniform sampling applied across every category at the same fixed percentage rate",
        "Head-based sampling where the decision is made at the trace root and propagated downstream",
        "Reservoir sampling that stores a fixed-size random sample of all recent events for replay",
      ],
      correct: 0,
    },
  ],

  // Namibia — Distributed tracing
  "516": [
    {
      q: "A span represents:",
      a: [
        "A single log line emitted by the service at a specific moment during request handling",
        "A single unit of work in a service with start/end times and attributes describing it",
        "A single metric data point recorded at one point in time on the service's metrics endpoint",
        "A trace-context propagator that carries identifiers across service network boundaries",
      ],
      correct: 1,
    },
    {
      q: "W3C traceparent header carries:",
      a: [
        "Tenant id only, useful for multi-tenant accounting but not for cross-service correlation",
        "User identity claims encoded as a JWT payload for downstream authorization decisions",
        "Service name only, allowing each service to record where the request originated from",
        "Trace id, parent span id, trace flags, and the protocol version number used for parsing",
      ],
      correct: 3,
    },
    {
      q: "Head-based sampling decides:",
      a: [
        "At the root span whether the entire trace is sampled, propagating the decision downstream",
        "Per-span after the work completes, allowing each service to record its own contribution",
        "Based on whether the trace contains any errors at the end of the request lifecycle",
        "Only at the collector after spans have been buffered and assembled into complete traces",
      ],
      correct: 0,
    },
    {
      q: "Tail-based sampling is useful because:",
      a: [
        "It removes the need for the traceparent header by carrying decisions in span attributes",
        "It is cheaper than head-based sampling under every workload, regardless of trace volume",
        "It avoids needing collectors because the decision can be made entirely inside the SDK",
        "It can keep all error or slow traces in full while sampling the unremarkable rest at a low rate",
      ],
      correct: 3,
    },
    {
      q: "OpenTelemetry SDK exporters typically send to:",
      a: [
        "Direct UI dashboards rendered by the backend without any intermediate collection layer",
        "Collectors or vendor endpoints via OTLP, the wire protocol defined by the project",
        "Browser localStorage so traces persist across page reloads in single-page applications",
        "Kernel ring buffers exposed via Linux's eBPF subsystem for low-overhead observability",
      ],
      correct: 1,
    },
    {
      q: "A 'span link' is used to:",
      a: [
        "Replace parent-child relationships when the parent span did not propagate a context header",
        "Increase span priority so the collector retains it through tail-based sampling decisions",
        "Trigger an alert when the linked span exceeds a configured latency or error threshold",
        "Relate a span to other causally related spans (e.g., batch processing of multiple traces)",
      ],
      correct: 3,
    },
    {
      q: "Why are high-cardinality attributes risky on spans?",
      a: [
        "They reduce the effective sampling rate by saturating the SDK's per-process attribute buffer",
        "They explode index size and storage cost in tracing backends, especially over long windows",
        "They corrupt the traceparent header when serialized into outgoing HTTP requests downstream",
        "They break OTLP compatibility because the protocol cannot encode strings above a fixed size",
      ],
      correct: 1,
    },
    {
      q: "Jaeger ingests via:",
      a: [
        "Only syslog — every span is converted into a syslog line at the SDK before being sent",
        "Only Zipkin v1 wire format — Jaeger uses Zipkin internally and rejects native exporters",
        "OTLP and the legacy Jaeger protocols (Thrift/gRPC), with OTLP being the recommended path",
        "Only the OpenMetrics scrape format that Prometheus uses for metric collection endpoints",
      ],
      correct: 2,
    },
    {
      q: "Context propagation across async boundaries requires:",
      a: [
        "Carrying the active context through callbacks and queues (e.g., AsyncLocal, ActivitySource)",
        "Synchronous code only — async code is incompatible with distributed-tracing context carrying",
        "Disabling tracing on async paths because the OS thread changes and context is unrecoverable",
        "Manually copying the trace id into log fields only, since spans cannot cross any async hop",
      ],
      correct: 0,
    },
    {
      q: "A trace shows long total latency but no obvious slow span. Likely cause:",
      a: [
        "Tracing is disabled entirely on this path and only stub spans are produced by the SDK",
        "Missing instrumentation in an intermediate hop, producing a gap between recorded spans",
        "Sampling is set too high, causing the collector to drop spans randomly before storage",
        "An OTLP version mismatch between the SDK and the collector that corrupts span timing",
      ],
      correct: 1,
    },
  ],

  // Niger — Metrics exposition (Prometheus client libraries)
  "562": [
    {
      q: "Counters are intended to:",
      a: [
        "Monotonically increase only (resetting only when the process restarts after a deployment)",
        "Increase and decrease over time as the underlying quantity fluctuates with system load",
        "Sample latency distributions by recording observed values into per-bucket counters",
        "Record string-valued labels associated with high-cardinality identifiers in the metric",
      ],
      correct: 0,
    },
    {
      q: "Histograms expose:",
      a: [
        "The mean of observed values only, with no per-bucket detail or quantile information",
        "Bucket counts plus sum and count for quantile estimation from server-side aggregation",
        "Pre-computed percentile values only, with no buckets the backend can re-aggregate",
        "Random samples of recent observations stored in a fixed reservoir on the process side",
      ],
      correct: 1,
    },
    {
      q: "Summaries differ from histograms because:",
      a: [
        "Summaries can store string-valued observations while histograms can only store doubles",
        "Summaries support cross-instance aggregation perfectly using the per-process quantile data",
        "Summaries are formally deprecated in the Prometheus specification and removed from clients",
        "Summaries compute quantiles client-side, which makes aggregation across instances inaccurate",
      ],
      correct: 3,
    },
    {
      q: "Which label choice is dangerous?",
      a: [
        "method — one series per HTTP verb across the small standard set of methods used by the API",
        "status_code — one series per response code observed across the small finite HTTP status space",
        "user_id — one series per active user, growing with the user base over the metric's retention",
        "endpoint — one series per route declared in the application's route table at build time",
      ],
      correct: 2,
    },
    {
      q: "The Prometheus exposition endpoint is typically:",
      a: [
        "/metrics on the application returning text/plain in the standard exposition format",
        "/health returning JSON with status and dependency check details for the load balancer",
        "/api/v1/log which streams structured log events to a central observability backend",
        "/debug/pprof which exposes the Go runtime's CPU and memory profilers over HTTP",
      ],
      correct: 0,
    },
    {
      q: "rate(http_requests_total[5m]) computes:",
      a: [
        "The per-second average increase of the counter over the past 5 minutes of samples",
        "The current value of the counter at the most recent scrape regardless of the window",
        "The maximum value reached by the counter over the 5-minute lookback window selected",
        "The 95th percentile of request counts seen across the 5-minute window of samples",
      ],
      correct: 0,
    },
    {
      q: "Gauges are best for:",
      a: [
        "Latency distributions where you need quantile estimation from per-bucket sample counts",
        "Strictly monotonic counts that only ever increase, like total bytes served by a process",
        "Values that go up and down over time (queue length, memory usage, in-flight requests)",
        "Free-form log lines emitted by the application during request handling and shutdown",
      ],
      correct: 2,
    },
    {
      q: "Native histograms in Prometheus help because:",
      a: [
        "They are deprecated in favor of summaries and should not be adopted in new deployments",
        "They remove the need for labels entirely, simplifying the metric naming convention used",
        "They store exponential buckets dynamically to give high-resolution quantiles at low cost",
        "They eliminate counters by absorbing all counter use cases into a single histogram type",
      ],
      correct: 2,
    },
    {
      q: "Pull-based scraping suits Prometheus because:",
      a: [
        "It works only on Kubernetes, which is the only platform Prometheus officially supports",
        "Push-based ingestion is forbidden in the Prometheus specification and the Pushgateway",
        "Targets are discovered and scraped on Prometheus' schedule, simplifying ownership of timing",
        "Scrape targets cannot use TLS, which simplifies certificate handling at the operations layer",
      ],
      correct: 2,
    },
    {
      q: "A counter's rate is preferred to its raw value because:",
      a: [
        "Counters cannot be added across instances at all, while rate values can be safely summed",
        "Raw counts depend on process uptime and reset to zero on every restart of the process",
        "Raw counts include all errors mixed in, while rate excludes errors from the calculation",
        "Rate uses fewer bytes on the wire because it is sent as a smaller floating-point value",
      ],
      correct: 1,
    },
  ],

  // Rwanda — Dashboard design and alerting
  "646": [
    {
      q: "The RED method for services tracks:",
      a: [
        "Rate, Errors, Duration — three signals that characterize request-driven service health",
        "Read, Encrypt, Delete — a data-handling lifecycle unrelated to service-health monitoring",
        "Resources, Events, Demand — capacity planning terms, not real-time service observability",
        "Requests, Egress, Disk — network and storage metrics that don't form a coherent method",
      ],
      correct: 0,
    },
    {
      q: "The USE method targets resources via:",
      a: [
        "Uptime, Speed, Errors — uptime is availability, not a per-resource observability signal",
        "Utilization, Saturation, Errors — three signals applied to every resource on a host",
        "Usage, Storage, Encryption — encryption is a security property, not a resource health one",
        "Users, Sessions, Events — user-facing analytics, not a method for resource monitoring",
      ],
      correct: 1,
    },
    {
      q: "Alerting on symptoms vs. causes means:",
      a: [
        "Alert only on CPU and memory because they are the leading indicators of every problem",
        "Alert on user-visible problems like latency and errors, since root causes can be many",
        "Alert on log volume only because logs are the most truthful signal during incidents",
        "Alert before deploying so the team is paged about every release that goes to production",
      ],
      correct: 1,
    },
    {
      q: "A noisy alert that pages frequently without any action is best:",
      a: [
        "Silenced permanently in the alerting tool so it does not interrupt on-call rotations",
        "Tuned via threshold, duration, grouping, or removed entirely if it is not actionable",
        "Escalated to the engineering manager so they can take responsibility for the workload",
        "Replaced by email-only notifications so the on-call rotation is not disrupted at night",
      ],
      correct: 1,
    },
    {
      q: "Runbook links on alerts help by:",
      a: [
        "Replacing dashboards entirely because the runbook contains everything needed at 3am",
        "Disabling the underlying alert until the runbook has been fully approved by leadership",
        "Storing API tokens that the responder may need to execute mitigations on production",
        "Reducing MTTR through quick context and steps for the on-call responder to follow",
      ],
      correct: 3,
    },
    {
      q: "Dashboards designed for incident response should:",
      a: [
        "Maximize panel count so every possible signal is visible on one page at the same time",
        "Lead with high-level SLI panels at the top, then drill-down details below them in order",
        "Hide error rate by default, since error spikes are obvious from pages and don't need panels",
        "Avoid colors entirely so the dashboard renders identically on monochrome legacy monitors",
      ],
      correct: 1,
    },
    {
      q: "Choosing a p99 alert over a mean alert helps because:",
      a: [
        "The mean is forbidden by Grafana's default panel templates for service-health dashboards",
        "The mean is more precise mathematically and gives a tighter signal than any quantile",
        "p99 is always more sensitive than p50 regardless of the underlying latency distribution",
        "The mean hides tail latency, where the worst user impact tends to be concentrated",
      ],
      correct: 3,
    },
    {
      q: "Alert fatigue is mitigated by:",
      a: [
        "Reducing alert volume, deduplicating related signals, and ensuring each alert is actionable",
        "Paging only the primary on-call so the secondary is reserved for escalations during incidents",
        "Auto-resolving alerts that flap within a five-minute window so transient noise stays out of the queue",
        "Lowering page severity to email for any alert that has not fired in the previous quarter's data",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a typical Grafana data source?",
      a: [
        "Prometheus — first-class data source used widely for time-series metric queries",
        "Loki — Grafana Labs' log aggregator, integrated tightly with Grafana visualizations",
        "Tempo — Grafana Labs' tracing backend, also integrated as a first-class data source",
        "systemd-journald — local journal on Linux hosts queried directly by Grafana via a JournalQL endpoint",
      ],
      correct: 3,
    },
    {
      q: "SLO-based alerting fires when:",
      a: [
        "CPU on any node goes above 50% utilization for a sustained period of one full minute",
        "Error budget is being burned faster than allowed for sustained windows of measured time",
        "Disk usage exceeds 10% on the primary instance, even before any user impact is observed",
        "Any error occurs in any code path, regardless of severity or end-user impact at the time",
      ],
      correct: 1,
    },
  ],

  // Sierra Leone — Liveness/readiness probes
  "694": [
    {
      q: "A liveness probe failure causes Kubernetes to:",
      a: [
        "Scale the deployment up to compensate for the apparent loss of capacity in the cluster",
        "Remove the pod from the Service's endpoints but keep the container running for inspection",
        "Delete the entire deployment object so the controller will reconcile it on the next pass",
        "Restart the container by killing the current process and starting a new one in its place",
      ],
      correct: 3,
    },
    {
      q: "A readiness probe failure causes Kubernetes to:",
      a: [
        "Remove the pod from Service endpoints until ready again, draining traffic temporarily",
        "Restart the container, which is what liveness probe failures do, not readiness failures",
        "Mark the node as unhealthy, which is a node-level concern rather than a pod-level one",
        "Delete the pod entirely so the deployment controller recreates it from the template",
      ],
      correct: 0,
    },
    {
      q: "Coupling liveness checks to a database probe is dangerous because:",
      a: [
        "Probes cannot see TCP ports owned by other namespaces in the same cluster network",
        "Liveness probes are not allowed to run TCP-style checks against external dependencies",
        "It violates RFC 7231 which forbids GET endpoints from touching backing database systems",
        "It can cause restart loops across many pods when the database is briefly unhealthy",
      ],
      correct: 3,
    },
    {
      q: "A startup probe is best used to:",
      a: [
        "Delay liveness checks for slow-starting apps so they are not killed during initialization",
        "Replace readiness probes entirely once the app has been running for at least one minute",
        "Run exactly once at boot and then never again for the entire lifetime of that container",
        "Roll back a deployment automatically when the first pod fails to start within a window",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about probe endpoints?",
      a: [
        "They should be lightweight so they don't add measurable load to the running application",
        "They should respond quickly to avoid timing out and being misinterpreted as failures",
        "They must return a JSON body so the kubelet can parse health details from the response",
        "They should not require authentication so the kubelet can call them without credentials",
      ],
      correct: 2,
    },
    {
      q: "Readiness probes during graceful shutdown should:",
      a: [
        "Start failing early so that traffic drains from the pod before SIGTERM processing completes",
        "Always succeed during shutdown to avoid spurious endpoint removal during scale-down events",
        "Trigger a container restart to speed up shutdown and let the scheduler relocate workload",
        "Run only at boot time and never during shutdown to keep the pod listed in Service endpoints",
      ],
      correct: 0,
    },
    {
      q: "Which probe is appropriate for warming up a JVM-based app?",
      a: [
        "An aggressive liveness check with periodSeconds=1 and a very low failureThreshold",
        "Readiness only configured at zero seconds initial delay, treating warm-up as not ready",
        "A startup probe with a generous failureThreshold to allow warm-up before liveness begins",
        "No probe at all, since Kubernetes will eventually consider any container healthy enough",
      ],
      correct: 2,
    },
    {
      q: "Probes can use which check types?",
      a: [
        "UDP only — probes use UDP for low overhead during scrape-style health verification",
        "HTTP only — the only protocol supported for probes since the v1.0 release of Kubernetes",
        "ICMP only — probes use ping at the network layer to determine container reachability",
        "HTTP, TCP, exec, and gRPC — four built-in probe handler types supported by kubelet",
      ],
      correct: 3,
    },
    {
      q: "If readiness depends on a remote dependency, a partial outage of that dependency may cause:",
      a: [
        "All pods to be marked not-ready simultaneously, taking the entire service offline at once",
        "Faster recovery, since the platform routes traffic away from degraded backend instances",
        "No effect, because readiness checks are advisory and Kubernetes ignores them on outages",
        "Automatic scale-up of the deployment to compensate for the perceived loss of capacity",
      ],
      correct: 0,
    },
    {
      q: "Best practice for production probes:",
      a: [
        "Use the same endpoint for both so the application has a single health code path to maintain",
        "Separate liveness (process health) from readiness (dependency or traffic readiness) cleanly",
        "Make liveness probes check every downstream dependency to catch issues as early as possible",
        "Disable both probe types entirely and rely on external monitoring for container restarts",
      ],
      correct: 1,
    },
  ],

  // Somalia — Application Performance Monitoring
  "706": [
    {
      q: "APM auto-instrumentation typically captures:",
      a: [
        "Source code only — auto-instrumentation analyzes static source files and reports findings",
        "Requests, dependencies, exceptions, and traces with minimal explicit code changes by the team",
        "Database schemas — auto-instrumentation extracts table definitions from running connections",
        "Container images — auto-instrumentation inspects layer hashes and reports drift over time",
      ],
      correct: 1,
    },
    {
      q: "Why is sampling important in APM?",
      a: [
        "It encrypts telemetry data by reducing the volume that needs to be encrypted by the SDK",
        "It improves the cryptographic signature algorithm used to sign telemetry batches in transit",
        "It controls cost and overhead at high request rates while preserving useful signals",
        "It compresses payloads on the wire by reducing the entropy of repeated trace identifiers",
      ],
      correct: 2,
    },
    {
      q: "operationId / trace id in APM is used to:",
      a: [
        "Encrypt span data end-to-end between the application and the APM ingestion backend",
        "Identify the JVM version of the host where the request was processed by the runtime",
        "Stitch logs, traces, and dependency calls into a single request flow visualization",
        "Manage the SDK version used by the application so older versions can be retired safely",
      ],
      correct: 2,
    },
    {
      q: "Application Insights' Live Metrics is most useful for:",
      a: [
        "Database tuning by analyzing slow-query patterns recorded by the backing data store",
        "Long-term retention of historical telemetry across months of release activity over time",
        "Generating a Software Bill of Materials (SBOM) for the deployed application binaries",
        "Real-time troubleshooting during deploys with second-level visibility into request flow",
      ],
      correct: 3,
    },
    {
      q: "Dependency maps are derived from:",
      a: [
        "Observed traces and connections recorded between instrumented services during real traffic",
        "Manually drawn architecture diagrams imported into the APM tool by the platform team",
        "DNS lookups only — every service-to-service call is identified purely by hostname resolution",
        "Kernel modules loaded on the host where the application is running at the time of capture",
      ],
      correct: 0,
    },
    {
      q: "Custom telemetry should typically be:",
      a: [
        "Emitted as resource attributes on the SDK rather than as per-span attributes for cost reasons",
        "Buffered locally and flushed in a single batch at process shutdown via the SDK's shutdown hook",
        "Validated for cardinality and named consistently across services using a shared convention",
        "Stripped of attribute names and shipped as positional values to keep wire payloads compact",
      ],
      correct: 2,
    },
    {
      q: "Adaptive sampling adjusts:",
      a: [
        "The authentication tokens used by the SDK to authorize against the APM backend ingestion API",
        "The encryption keys used to protect telemetry data while it is being transmitted on the wire",
        "The proportion of telemetry kept based on volume and budget targets configured by the team",
        "The build identifiers attached to outgoing telemetry so the backend can group by release",
      ],
      correct: 2,
    },
    {
      q: "Which is a LIMITATION of APM auto-instrumentation?",
      a: [
        "It hooks well-known libraries via bytecode or runtime injection but ships no instrumentation source",
        "It cannot see custom in-memory work without manually added spans wrapping the code paths",
        "It captures fewer attributes than manual spans because the runtime cannot read local variable names",
        "It cannot instrument code that runs before the agent attaches, which can miss bootstrap activity",
      ],
      correct: 1,
    },
    {
      q: "Synthetic transactions in APM are:",
      a: [
        "Logging endpoints exposed by the application for the APM agent to scrape continuously",
        "Heap dumps captured periodically by the runtime and uploaded for offline analysis later",
        "Profiler captures taken at randomly selected intervals during normal request processing",
        "Scripted requests used to verify availability and performance from configured probe locations",
      ],
      correct: 3,
    },
    {
      q: "When migrating between APM vendors, OpenTelemetry helps by:",
      a: [
        "Providing a vendor-neutral instrumentation API and OTLP exporters for many backends",
        "Removing the need for distributed tracing entirely during the migration cutover period",
        "Encrypting metrics on the wire so vendors cannot read them during the transition window",
        "Replacing the application's SDK with a runtime agent that requires no code at all to deploy",
      ],
      correct: 0,
    },
  ],

  // South Sudan — Correlation ID propagation
  "728": [
    {
      q: "A correlation ID is best generated:",
      a: [
        "At the API gateway only, so the gateway acts as the authoritative source for the identifier",
        "At the first authenticated layer, so unauthenticated traffic is excluded from the correlation graph",
        "At the edge or entry point of the request, then propagated through every downstream hop",
        "At each service if the upstream did not provide one, with each hop preferring its locally generated id",
      ],
      correct: 2,
    },
    {
      q: "Propagating correlation IDs over a message queue requires:",
      a: [
        "Embedding the identifier in the message body always, because brokers strip all headers",
        "Message headers or metadata that can carry the identifier through the broker untouched",
        "Disabling the broker's persistence so messages do not lose context during durable replay",
        "Using TLS between the producer and the broker, because correlation IDs are sensitive data",
      ],
      correct: 1,
    },
    {
      q: "If the upstream caller did not send a correlation ID, the service should:",
      a: [
        "Reject the request with a 400 response so the caller knows to add the missing header",
        "Use a fixed constant value so all uncorrelated requests group together in the log search",
        "Generate one at the entry point and propagate it downstream to every dependency it calls",
        "Use the database primary key of the resulting record as a stand-in for the correlation ID",
      ],
      correct: 2,
    },
    {
      q: "W3C traceparent already carries a trace ID. A separate correlation ID is useful when:",
      a: [
        "Production traffic is small enough that traces and correlation IDs would be redundant data",
        "Tracing is disabled in the runtime and no spans are emitted by any service in the cluster",
        "You don't have logging configured at all, so the correlation ID becomes the only telemetry",
        "You need IDs that survive sampling decisions and exist in non-traced systems alongside them",
      ],
      correct: 3,
    },
    {
      q: "Which is NOT a typical correlation ID format?",
      a: [
        "UUID v4 — random 128-bit identifier with negligible collision probability across services",
        "Email address of the requesting user, reused across all requests originating from that account",
        "Snowflake-like ID — time-ordered 64-bit identifier popular in high-throughput systems",
        "32-hex W3C trace ID — the 16-byte trace identifier defined by the W3C Trace Context spec",
      ],
      correct: 1,
    },
    {
      q: "Logging correlation IDs at every service hop helps because:",
      a: [
        "It removes the need for distributed tracing entirely, since the ID alone reconstructs flow",
        "Logs become smaller because the correlation ID compresses other fields by reference table",
        "The logger encrypts entries automatically when a correlation ID is present in the metadata",
        "You can stitch logs across services to reconstruct a request's history during investigation",
      ],
      correct: 3,
    },
    {
      q: "Which is a common source of correlation ID loss?",
      a: [
        "HTTP/2 multiplexing, which interleaves frames and strips per-request header information",
        "TLS handshake renegotiation between the load balancer and the application server tier",
        "JSON serialization, which drops fields whose values are longer than 36 characters by default",
        "Async work picked up without copying request context (e.g., background tasks, thread pools)",
      ],
      correct: 3,
    },
    {
      q: "Including correlation IDs in error responses helps:",
      a: [
        "Replace stack traces, since the correlation ID alone is sufficient context for debugging",
        "Reduce CPU usage on the backend by short-circuiting common error response code paths",
        "Speed up TLS handshakes by allowing the load balancer to skip certificate verification",
        "Support staff and users provide a precise pointer when reporting an issue for triage",
      ],
      correct: 3,
    },
    {
      q: "A poor practice for correlation IDs is:",
      a: [
        "Reusing user identifiers such as account number or email address as the correlation ID value",
        "Generating one per incoming request only when the caller has not already supplied an identifier",
        "Storing them in the message body of internal RPCs in addition to the header for resilience",
        "Sending them as both a standard header and a body field so consumers can read either one",
      ],
      correct: 0,
    },
    {
      q: "Correlation IDs improve which the most directly?",
      a: [
        "Time-to-diagnose during incidents by reducing search scope across services and stores",
        "Database query latency because the storage engine can use the ID as a partitioning hint",
        "REST throughput because servers can route by correlation ID to keep affinity across pools",
        "Disk usage on log shippers because the correlation ID compresses other fields by reference",
      ],
      correct: 0,
    },
  ],

  // Eswatini — Log sampling, retention, and archival policies
  "748": [
    {
      q: "Hot/warm/cold tiers describe:",
      a: [
        "Authentication strength levels applied to the search UI of the central log aggregation tool",
        "CPU governor settings on the log-shipper hosts that influence forwarding throughput rates",
        "Network bandwidth tiers offered by cloud providers for inbound and outbound log traffic",
        "Storage classes that balance cost vs. query latency for different ages of logs over time",
      ],
      correct: 3,
    },
    {
      q: "Log retention is most often driven by:",
      a: [
        "The container runtime in use, since Docker and containerd produce slightly different log formats",
        "The disk type used by the log-storage cluster, since SSDs and HDDs have different lifetimes",
        "The hostname naming format adopted by the platform team for the underlying log-shipper hosts",
        "Compliance and regulatory requirements combined with operational debugging needs in practice",
      ],
      correct: 3,
    },
    {
      q: "Sampling DEBUG/INFO logs in hot paths:",
      a: [
        "Disables downstream alerting because alert rules can no longer find their source records",
        "Removes all error-level logs from the pipeline, which is an unsafe trade-off in any context",
        "Improves TLS handshake performance by reducing the amount of data on each connection",
        "Reduces volume and cost while preserving enough signal for typical debugging workflows",
      ],
      correct: 3,
    },
    {
      q: "Which is the safest sampling rule?",
      a: [
        "Priority sampling by service tier, with tier-1 services kept at 100% and tier-3 sampled at a fixed rate",
        "Deterministic sampling keyed on trace ID, so the same trace is consistently kept or dropped end-to-end",
        "Keep every error and warning event, and a fixed fraction of routine success events on hot paths",
        "Per-tenant sampling that caps the volume each tenant contributes regardless of the event's level",
      ],
      correct: 2,
    },
    {
      q: "Archival to object storage (e.g., S3 Glacier) is appropriate when:",
      a: [
        "There is no compliance requirement at all, in which case retention should simply be zero",
        "Logs must be queried in milliseconds because the operator needs interactive search latency",
        "Logs must be encrypted in the hot tier only, leaving the cold tier in plaintext for cost reasons",
        "Older logs are needed for audits but queried rarely with acceptable retrieval delay times",
      ],
      correct: 3,
    },
    {
      q: "Retention pitfalls include:",
      a: [
        "Including high-resolution timestamps, which inflate index size beyond what cold tiers handle",
        "Using JSON as the log format, which prevents long-term retention due to schema evolution",
        "Forgetting that derived indexes and backups have different retention than the primary store",
        "Storing logs locally on the originating host before shipping them centrally to the aggregator",
      ],
      correct: 2,
    },
    {
      q: "Which is NOT a typical reason to lower retention?",
      a: [
        "Cost savings on storage and indexing infrastructure across the log aggregation pipeline",
        "Privacy minimization to reduce the window in which sensitive data is held by the platform",
        "Faster index performance, since smaller corpora are typically faster to search interactively",
        "Regulatory audit requirements binding the organization's retention policy for the data class",
      ],
      correct: 3,
    },
    {
      q: "Tail-based sampling is preferred over head-based sampling when:",
      a: [
        "You sample 100% of traces and do not need any sampling decision at the collector at all",
        "You need the lowest possible infrastructure cost regardless of trace fidelity or completeness",
        "You cannot run a collector and must make sampling decisions entirely inside the SDK process",
        "You want to keep every error or slow trace in full while reducing the overall volume kept",
      ],
      correct: 3,
    },
    {
      q: "Encrypting logs at rest is important because:",
      a: [
        "It is mandated by common compliance frameworks such as SOC 2, PCI DSS, and ISO 27001 for log stores",
        "Logs often hold sensitive context — tokens, identifiers, payload fragments — useful to a reader who exfiltrates them",
        "It limits the blast radius of a stolen backup tape or snapshot taken from the underlying storage layer",
        "It separates duties between operators who can read live indexes and those who hold the key material",
      ],
      correct: 1,
    },
    {
      q: "A sound retention policy includes:",
      a: [
        "A single org-wide retention horizon applied uniformly to every log, metric, and trace source",
        "Per-service durations chosen by each team and documented in that service's README file only",
        "Documented duration per data class, a defined deletion procedure, and audit of execution",
        "Tiered retention that moves all data to cold storage at the same age regardless of data class",
      ],
      correct: 2,
    },
  ],

  // Zambia — Chaos experiment metrics and evaluation
  "894": [
    {
      q: "A steady-state hypothesis is:",
      a: [
        "A static configuration file checked into the repository alongside the chaos automation code",
        "A measurable definition of normal behavior that serves as the baseline for chaos experiments",
        "An immutable container image used by the experiment runner to apply faults consistently",
        "A type of Kubernetes probe specifically introduced for chaos experiments on services",
      ],
      correct: 1,
    },
    {
      q: "Blast radius in chaos engineering refers to:",
      a: [
        "The scope of impact of an injected failure, bounded carefully when planning the experiment",
        "The CPU temperature of the hosts where the experiment is being conducted at runtime",
        "The physical diameter of the data center hosting the workload targeted by the experiment",
        "The encryption strength applied to traffic between the chaos controller and target services",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a typical chaos experiment fault?",
      a: [
        "Node termination — abruptly removing capacity to test workload rescheduling and recovery",
        "Latency injection — adding delay to dependencies to test timeout and retry behaviors",
        "Database schema migration applied during normal business hours via the deployment pipeline",
        "Network partition — splitting the cluster to test split-brain handling and quorum failures",
      ],
      correct: 2,
    },
    {
      q: "MTTR measured during chaos experiments helps:",
      a: [
        "Improve the application's compile time by surfacing bottlenecks in build infrastructure",
        "Encrypt log entries emitted by the application services during the experiment window",
        "Quantify recovery speed and validate runbook changes against realistic failure scenarios",
        "Replace service-level objectives (SLOs) with a single composite metric for the platform",
      ],
      correct: 2,
    },
    {
      q: "Game days complement automated chaos by:",
      a: [
        "Producing recorded video walkthroughs of incident response that the team reuses during onboarding",
        "Letting humans practice incident response with realistic scenarios designed jointly by the team",
        "Generating fresh alert candidates from observed signals that engineers add to the runbook afterwards",
        "Creating a tested rollback playbook validated by walking it through under controlled conditions",
      ],
      correct: 1,
    },
    {
      q: "Why begin chaos in a production-like staging environment?",
      a: [
        "Because conducting any chaos in production is explicitly forbidden by industry standards",
        "To control blast radius until automation and abort conditions are trusted in production",
        "Because staging is byte-for-byte identical to production, making results perfectly transferable",
        "To avoid recording metrics entirely, since metrics are not yet trusted in lower environments",
      ],
      correct: 1,
    },
    {
      q: "Abort conditions in a chaos experiment are:",
      a: [
        "GitHub branches reserved for the experiment automation tooling that runs in the cluster",
        "Encryption keys used by the experiment runner to authenticate against target service APIs",
        "Database indices created in advance to speed up the queries used by experiment dashboards",
        "Pre-defined safety thresholds that automatically stop the experiment when they are exceeded",
      ],
      correct: 3,
    },
    {
      q: "A successful chaos experiment may produce no incidents but still:",
      a: [
        "Be considered a waste of engineering time, since nothing failed during the exercise window",
        "Validate that resilience controls worked as expected or surface latent risks via metrics",
        "Trigger a rollback of the most recent deployment to compensate for the perceived disruption",
        "Reset the team's service-level objectives downward because the experiment used some budget",
      ],
      correct: 1,
    },
    {
      q: "Reporting on chaos experiments should include:",
      a: [
        "Hypothesis, observed results, mitigations validated, and follow-up actions for the team",
        "Only the binary outcome of success or failure, with no further detail about what occurred",
        "Code coverage numbers from the application's test suite at the time of the experiment",
        "Bundle size of the deployed front-end, since user-perceived performance was being tested",
      ],
      correct: 0,
    },
    {
      q: "Which metric most directly captures user impact during chaos?",
      a: [
        "Service-level indicators like success rate and latency measured on critical user journeys",
        "Bounce rate captured by the real-user monitoring beacon across sessions in the experiment window",
        "p99 backend latency aggregated across every endpoint exposed by the affected service tier",
        "Error budget burn computed from the rolling 28-day SLO window for the entire product surface",
      ],
      correct: 0,
    },
  ],

  // Zimbabwe — Synthetic monitoring and uptime checks
  "716": [
    {
      q: "Synthetic monitoring complements RUM because:",
      a: [
        "It replaces real-user monitoring entirely once enough synthetic probe locations are configured",
        "It catches outages even when no real users are active and uses consistent baselines over time",
        "It is cheaper than log-based monitoring in every deployment topology and traffic pattern observed",
        "It is required by the HTTPS specification for any service that handles user authentication flows",
      ],
      correct: 1,
    },
    {
      q: "Multi-region synthetic probes help by:",
      a: [
        "Detecting regional failures and DNS/CDN regressions that single-region probes would miss entirely",
        "Reducing CPU consumption on the application servers compared to single-region probes elsewhere",
        "Generating a Software Bill of Materials (SBOM) for the deployed application binaries automatically",
        "Validating WCAG AA accessibility compliance for the rendered pages exercised by each probe run",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a typical synthetic check type?",
      a: [
        "ICMP / ping — basic reachability check, useful for detecting hard network-layer outages",
        "Garbage collection pause duration — internal runtime metric, not an externally observable probe",
        "Scripted browser journey — runs a real browser through a login or purchase flow end-to-end",
        "HTTP availability — fetches a URL and checks status, headers, or a simple response assertion",
      ],
      correct: 1,
    },
    {
      q: "Setting alert thresholds on synthetic checks requires:",
      a: [
        "Paging after any three consecutive failures across any combination of probe regions in the run",
        "Tolerance for transient failures (e.g., N of M failures across regions) to avoid noisy pages",
        "Using a one-minute evaluation window uniformly across every probe regardless of expected duration",
        "Paging on any single region's failure so localized outages surface even when others stay healthy",
      ],
      correct: 1,
    },
    {
      q: "A scripted login synthetic should:",
      a: [
        "Use a dedicated test account and rotate its credentials safely through a secret manager",
        "Use a real customer account that has full access to verify production scenarios accurately",
        "Skip multi-factor authentication assertions because they are too brittle for synthetic probes",
        "Send the password in the URL query string so the probe is simpler to write and maintain over time",
      ],
      correct: 0,
    },
    {
      q: "Why is RUM essential alongside synthetics?",
      a: [
        "It captures the real distribution of devices, geographies, and network conditions that users see",
        "It runs only inside the data center, providing a complementary view of internal network health",
        "It replaces server-side logs because the browser already records every action the user takes",
        "It bypasses Content Security Policy so any beacon payload can be sent to the analytics backend",
      ],
      correct: 0,
    },
    {
      q: "Uptime SLIs are typically:",
      a: [
        "The number of pods running across the cluster at any given moment in the time window selected",
        "The average request latency measured server-side across every endpoint the service exposes",
        "The fraction of successful synthetic probes (or qualifying user requests) over a defined window",
        "The build pipeline duration for the most recent deployment of the application under monitoring",
      ],
      correct: 2,
    },
    {
      q: "Synthetic transactions for critical user flows should:",
      a: [
        "Run only nightly to minimize cost, even though outages during business hours go undetected",
        "Just verify a 200 OK on the root URL, since deeper paths are already covered by unit tests",
        "Be private to QA only, since synthetic results are too noisy to share with on-call engineers",
        "Cover end-to-end user value (login, search, purchase), not just a 200 OK on the home page",
      ],
      correct: 3,
    },
    {
      q: "A probe that fires alerts only after sustained failure (e.g., 5 minutes):",
      a: [
        "Violates SLO targets because any sustained-window alert necessarily burns error budget",
        "Hides real incidents because by 5 minutes the customer-facing impact is already widespread",
        "Helps reduce noise from transient blips that recover on their own without operator action",
        "Requires HTTPS — sustained-window alerting is a protocol feature available only over TLS",
      ],
      correct: 2,
    },
    {
      q: "Synthetic monitoring blind spots include:",
      a: [
        "JSON API endpoints, which produce machine-readable responses easy for probes to validate",
        "Public endpoints accessible without authentication, which probes are perfectly suited to test",
        "Cases that depend on real-user state, devices, or third-party scripts not exercised by the probe",
        "Login pages with stable selectors that scripted browser probes can drive reliably every cycle",
      ],
      correct: 2,
    },
  ],
};
