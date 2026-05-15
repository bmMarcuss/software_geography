import type { QuestionPool } from "./types";

export const questions: QuestionPool = {
  // Mozambique — Centralized structured logging
  "508": [
    {
      q: "Structured logging means:",
      a: [
        "Logs are written to disk in chronological order",
        "Logs have named fields (e.g., JSON) that can be indexed and queried",
        "Logs include stack traces always",
        "Logs are encrypted at rest",
      ],
      correct: 1,
    },
    {
      q: "Which is the biggest disadvantage of free-text logs vs. structured logs?",
      a: [
        "They take more disk",
        "They require regex parsing to extract values reliably",
        "They cannot include timestamps",
        "They cannot be sent to remote stores",
      ],
      correct: 1,
    },
    {
      q: "Message templates (e.g., 'User {UserId} did {Action}') help because:",
      a: [
        "They allow sinks to index parameter values while keeping message identity",
        "They compress faster",
        "They prevent log injection automatically",
        "They include stack traces",
      ],
      correct: 0,
    },
    {
      q: "Which field is most useful for distributed log correlation?",
      a: [
        "hostname",
        "traceId / correlation id",
        "log level",
        "thread name",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical log enrichment?",
      a: [
        "Trace id",
        "Build version",
        "User agent for HTTP requests",
        "Disk free percentage",
      ],
      correct: 3,
    },
    {
      q: "Logging PII like raw credit cards is dangerous because:",
      a: [
        "It crashes loggers",
        "Stores typically retain logs and grant broad access, expanding compliance scope",
        "JSON cannot represent numbers",
        "Encryption gets broken",
      ],
      correct: 1,
    },
    {
      q: "A common antipattern is logging at:",
      a: [
        "INFO for normal events",
        "ERROR for handled, expected validation failures",
        "DEBUG for verbose diagnostics",
        "WARN for retried operations",
      ],
      correct: 1,
    },
    {
      q: "Seq's log-event server is best paired with:",
      a: [
        "Free-text strings",
        ".NET ILogger / Serilog structured pipelines for property-based search",
        "Binary protobuf",
        "Syslog only",
      ],
      correct: 1,
    },
    {
      q: "Log shipping with at-least-once delivery means:",
      a: [
        "Duplicates can occur during failover; consumers must tolerate them",
        "Logs are sent exactly once",
        "Logs may be lost",
        "Logs must be encrypted",
      ],
      correct: 0,
    },
    {
      q: "Which sampling strategy keeps long-tail errors visible?",
      a: [
        "Random uniform sampling at 1%",
        "Tail-based or error-biased sampling that preserves all errors",
        "Disable sampling entirely",
        "Sample only successes",
      ],
      correct: 1,
    },
  ],

  // Namibia — Distributed tracing
  "516": [
    {
      q: "A span represents:",
      a: [
        "A single unit of work in a service with start/end times and attributes",
        "A log line",
        "A metric point",
        "A trace context propagator",
      ],
      correct: 0,
    },
    {
      q: "W3C traceparent header carries:",
      a: [
        "Trace id, parent span id, trace flags, version",
        "User identity",
        "Service name only",
        "Tenant id only",
      ],
      correct: 0,
    },
    {
      q: "Head-based sampling decides:",
      a: [
        "At the root span whether the whole trace is sampled",
        "Per-span after completion",
        "Based on errors only",
        "Only at the collector",
      ],
      correct: 0,
    },
    {
      q: "Tail-based sampling is useful because:",
      a: [
        "It can keep all error or slow traces while sampling the rest",
        "It is cheaper than head-based always",
        "It avoids needing collectors",
        "It removes traceparent",
      ],
      correct: 0,
    },
    {
      q: "OpenTelemetry SDK exporters typically send to:",
      a: [
        "Direct UI dashboards",
        "Collectors or vendor endpoints via OTLP",
        "Browser localStorage",
        "Kernel ring buffers",
      ],
      correct: 1,
    },
    {
      q: "A 'span link' is used to:",
      a: [
        "Relate a span to other causally related spans (e.g., batch processing of multiple traces)",
        "Increase span priority",
        "Trigger an alert",
        "Replace parent-child relationships",
      ],
      correct: 0,
    },
    {
      q: "Why are high-cardinality attributes risky?",
      a: [
        "They explode index size and cost in backends",
        "They reduce sampling rates",
        "They corrupt traceparent",
        "They break OTLP",
      ],
      correct: 0,
    },
    {
      q: "Jaeger ingests via:",
      a: [
        "OTLP and legacy Jaeger protocols",
        "Only Zipkin v1",
        "Only syslog",
        "Only OpenMetrics",
      ],
      correct: 0,
    },
    {
      q: "Context propagation across async boundaries requires:",
      a: [
        "Carrying the active context through callbacks/queues (e.g., AsyncLocal, ActivitySource)",
        "Synchronous code only",
        "Disabling tracing",
        "Manually copying headers in logs only",
      ],
      correct: 0,
    },
    {
      q: "A trace shows long total latency but no obvious slow span. Likely cause:",
      a: [
        "Missing instrumentation in an intermediate hop (gap between spans)",
        "Tracing is disabled",
        "Sampling is too high",
        "OTLP version mismatch",
      ],
      correct: 0,
    },
  ],

  // Niger — Metrics exposition (Prometheus client libraries)
  "562": [
    {
      q: "Counters are intended to:",
      a: [
        "Monotonically increase (resetting only on process restart)",
        "Increase and decrease over time",
        "Sample latency distributions",
        "Record string values",
      ],
      correct: 0,
    },
    {
      q: "Histograms expose:",
      a: [
        "Bucket counts plus sum and count for quantile estimation",
        "Mean only",
        "Percentiles only",
        "Random samples",
      ],
      correct: 0,
    },
    {
      q: "Summaries differ from histograms because:",
      a: [
        "Summaries compute quantiles client-side, making aggregation across instances inaccurate",
        "Summaries support aggregation perfectly",
        "Summaries are deprecated",
        "Summaries store strings",
      ],
      correct: 0,
    },
    {
      q: "Which label choice is dangerous?",
      a: [
        "method=GET",
        "status_code=200",
        "user_id (unbounded)",
        "endpoint=/orders",
      ],
      correct: 2,
    },
    {
      q: "The Prometheus exposition endpoint is typically:",
      a: [
        "/metrics on the application returning text/plain",
        "/health returning JSON",
        "/api/v1/log",
        "/debug/pprof",
      ],
      correct: 0,
    },
    {
      q: "rate(http_requests_total[5m]) computes:",
      a: [
        "The per-second average increase over the past 5 minutes",
        "The current value",
        "The maximum",
        "The 95th percentile",
      ],
      correct: 0,
    },
    {
      q: "Gauges are best for:",
      a: [
        "Values that go up and down (queue length, memory usage)",
        "Strictly monotonic counts",
        "Latency distributions",
        "Log lines",
      ],
      correct: 0,
    },
    {
      q: "Native histograms in Prometheus help because:",
      a: [
        "They store exponential buckets dynamically to give high-res quantiles at low cost",
        "They remove the need for labels",
        "They are deprecated",
        "They eliminate counters",
      ],
      correct: 0,
    },
    {
      q: "Pull-based scraping suits Prometheus because:",
      a: [
        "Targets are discovered and scraped on Prometheus' schedule, simplifying ownership",
        "Pushes are forbidden",
        "It works only on Kubernetes",
        "Targets cannot use TLS",
      ],
      correct: 0,
    },
    {
      q: "A counter's rate is preferred to its raw value because:",
      a: [
        "Raw counts depend on process uptime and reset on restart",
        "Counters can't be added",
        "Raw counts include errors",
        "Rate uses fewer bytes",
      ],
      correct: 0,
    },
  ],

  // Rwanda — Dashboard design and alerting
  "646": [
    {
      q: "The RED method for services tracks:",
      a: [
        "Rate, Errors, Duration",
        "Read, Encrypt, Delete",
        "Resources, Events, Demand",
        "Requests, Egress, Disk",
      ],
      correct: 0,
    },
    {
      q: "The USE method targets resources via:",
      a: [
        "Utilization, Saturation, Errors",
        "Uptime, Speed, Errors",
        "Usage, Storage, Encryption",
        "Users, Sessions, Events",
      ],
      correct: 0,
    },
    {
      q: "Alerting on symptoms vs. causes means:",
      a: [
        "Alert on user-visible problems (latency, errors) so root causes can be many",
        "Alert only on CPU and memory",
        "Alert on logs only",
        "Alert before deploying",
      ],
      correct: 0,
    },
    {
      q: "A noisy alert that pages frequently without action is best:",
      a: [
        "Silenced permanently",
        "Tuned via threshold, duration, grouping, or removed if not actionable",
        "Escalated to engineering manager",
        "Replaced by emails",
      ],
      correct: 1,
    },
    {
      q: "Runbook links on alerts help by:",
      a: [
        "Reducing MTTR through quick context and steps for on-call responders",
        "Disabling the alert",
        "Storing tokens",
        "Replacing dashboards",
      ],
      correct: 0,
    },
    {
      q: "Dashboards designed for incident response should:",
      a: [
        "Lead with high-level SLI panels, then drill-down details",
        "Maximize panel count",
        "Hide error rate",
        "Avoid colors",
      ],
      correct: 0,
    },
    {
      q: "Choosing a p99 alert over a mean alert helps because:",
      a: [
        "Mean hides tail latency and user impact",
        "Mean is more precise",
        "p99 is always more sensitive than p50",
        "Mean is forbidden by Grafana",
      ],
      correct: 0,
    },
    {
      q: "Alert fatigue is mitigated by:",
      a: [
        "Reducing alert volume, deduplication, and ensuring each alert is actionable",
        "Increasing alert thresholds randomly",
        "Adding more channels",
        "Removing on-call",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a typical Grafana data source?",
      a: [
        "Prometheus",
        "Loki",
        "Tempo",
        "DHCP",
      ],
      correct: 3,
    },
    {
      q: "SLO-based alerting fires when:",
      a: [
        "Error budget is being burned faster than allowed for sustained windows",
        "CPU goes above 50%",
        "Disk exceeds 10%",
        "Any error occurs",
      ],
      correct: 0,
    },
  ],

  // Sierra Leone — Liveness/readiness probes
  "694": [
    {
      q: "A liveness probe failure causes Kubernetes to:",
      a: [
        "Restart the container",
        "Remove the pod from Service endpoints",
        "Delete the deployment",
        "Scale the deployment up",
      ],
      correct: 0,
    },
    {
      q: "A readiness probe failure causes Kubernetes to:",
      a: [
        "Restart the container",
        "Remove the pod from Service endpoints until ready",
        "Mark the node unhealthy",
        "Delete the pod",
      ],
      correct: 1,
    },
    {
      q: "Coupling liveness to a database check is dangerous because:",
      a: [
        "It can cause restart loops when the database is briefly unhealthy",
        "Liveness can't run TCP checks",
        "It violates RFC 7231",
        "Probes can't see ports",
      ],
      correct: 0,
    },
    {
      q: "A startup probe is best used to:",
      a: [
        "Delay liveness checks for slow-starting apps so they aren't killed during init",
        "Replace readiness",
        "Run only once",
        "Roll back deployments",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about probe endpoints?",
      a: [
        "They should be lightweight",
        "They should respond quickly",
        "They must include all dependency checks",
        "They should not require auth",
      ],
      correct: 2,
    },
    {
      q: "Readiness probes for graceful shutdown should:",
      a: [
        "Start failing early so traffic drains before SIGTERM processing completes",
        "Always succeed during shutdown",
        "Trigger a restart",
        "Run only at boot",
      ],
      correct: 0,
    },
    {
      q: "Which probe is appropriate for warming a JVM-based app?",
      a: [
        "Aggressive liveness with periodSeconds=1",
        "Startup probe with generous failureThreshold",
        "Readiness only at 0 seconds delay",
        "No probe",
      ],
      correct: 1,
    },
    {
      q: "Probes can use which check types?",
      a: [
        "HTTP, TCP, exec, and gRPC",
        "HTTP only",
        "ICMP only",
        "UDP only",
      ],
      correct: 0,
    },
    {
      q: "If readiness depends on a remote dependency, a partial outage of that dependency may cause:",
      a: [
        "All pods to be marked not-ready, taking the service offline",
        "Faster recovery",
        "No effect",
        "Automatic scale-up",
      ],
      correct: 0,
    },
    {
      q: "Best practice for production probes:",
      a: [
        "Separate liveness (process health) from readiness (dependency/traffic readiness)",
        "Same endpoint for both",
        "Liveness checks all downstream services",
        "Disable both",
      ],
      correct: 0,
    },
  ],

  // Somalia — Application Performance Monitoring
  "706": [
    {
      q: "APM auto-instrumentation typically captures:",
      a: [
        "Requests, dependencies, exceptions, and traces with minimal code changes",
        "Source code only",
        "Database schemas",
        "Container images",
      ],
      correct: 0,
    },
    {
      q: "Why is sampling important in APM?",
      a: [
        "It controls cost and overhead at high request rates",
        "It improves the signature algorithm",
        "It encrypts data",
        "It compresses payloads",
      ],
      correct: 0,
    },
    {
      q: "operationId / trace id in APM is used to:",
      a: [
        "Stitch logs, traces, and dependency calls into the same request flow",
        "Identify the JVM version",
        "Encrypt span data",
        "Manage SDK versions",
      ],
      correct: 0,
    },
    {
      q: "Application Insights' Live Metrics is most useful for:",
      a: [
        "Real-time troubleshooting during deploys with second-level visibility",
        "Long-term retention",
        "Generating SBOM",
        "Database tuning",
      ],
      correct: 0,
    },
    {
      q: "Dependency maps are derived from:",
      a: [
        "Observed traces and connections between instrumented services",
        "Manually drawn architecture diagrams",
        "DNS lookups only",
        "Kernel modules",
      ],
      correct: 0,
    },
    {
      q: "Custom telemetry should typically be:",
      a: [
        "Validated for cardinality and named consistently",
        "Free-form strings",
        "Mixed with PII",
        "Only at DEBUG",
      ],
      correct: 0,
    },
    {
      q: "Adaptive sampling adjusts:",
      a: [
        "The proportion of telemetry kept based on volume and budgets",
        "Encryption keys",
        "Authentication tokens",
        "Build IDs",
      ],
      correct: 0,
    },
    {
      q: "Which is a LIMITATION of APM auto-instrumentation?",
      a: [
        "It cannot see custom in-memory work without manual spans",
        "It always requires source code changes",
        "It blocks deployments",
        "It cannot record exceptions",
      ],
      correct: 0,
    },
    {
      q: "Synthetic transactions in APM are:",
      a: [
        "Scripted requests to verify availability and performance from probe locations",
        "Heap dumps",
        "Profiler captures",
        "Logging endpoints",
      ],
      correct: 0,
    },
    {
      q: "When migrating between APM vendors, OpenTelemetry helps by:",
      a: [
        "Providing a vendor-neutral instrumentation API and OTLP exporters",
        "Removing the need for tracing",
        "Encrypting metrics",
        "Replacing the SDK",
      ],
      correct: 0,
    },
  ],

  // South Sudan — Correlation ID propagation
  "728": [
    {
      q: "A correlation ID is best generated:",
      a: [
        "At each service independently",
        "At the edge or entry point, then propagated through all hops",
        "Inside the database",
        "Inside the logger only",
      ],
      correct: 1,
    },
    {
      q: "Propagating correlation IDs over a message queue requires:",
      a: [
        "Headers/metadata on the message capable of carrying the ID through the broker",
        "Embedding the ID in the body always",
        "Disabling the broker",
        "Using TLS",
      ],
      correct: 0,
    },
    {
      q: "If the upstream caller did not send a correlation ID, the service should:",
      a: [
        "Reject the request",
        "Generate one and propagate it downstream",
        "Use a fixed constant",
        "Use the database primary key",
      ],
      correct: 1,
    },
    {
      q: "W3C traceparent already carries a trace ID. A separate correlation ID is useful when:",
      a: [
        "You need IDs that survive sampling decisions and exist in non-traced systems",
        "Tracing is disabled",
        "You don't have logging",
        "Production traffic is small",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a typical correlation ID format?",
      a: [
        "UUID v4",
        "32-hex W3C trace ID",
        "Snowflake-like ID",
        "Email address of the user",
      ],
      correct: 3,
    },
    {
      q: "Logging correlation IDs at every service hop helps because:",
      a: [
        "You can stitch logs across services to reconstruct a request's history",
        "Logs become smaller",
        "It encrypts logs",
        "It removes need for tracing",
      ],
      correct: 0,
    },
    {
      q: "Which is a common source of correlation ID loss?",
      a: [
        "Async work picked up without copying context (e.g., background tasks)",
        "TLS handshake",
        "JSON serialization",
        "HTTP/2 multiplexing",
      ],
      correct: 0,
    },
    {
      q: "Including correlation IDs in error responses helps:",
      a: [
        "Support staff and users provide a precise pointer when reporting issues",
        "Reduce CPU usage",
        "Speed up TLS",
        "Replace stack traces",
      ],
      correct: 0,
    },
    {
      q: "A poor practice is:",
      a: [
        "Sending correlation IDs as standard headers like X-Correlation-ID",
        "Generating per-incoming request when missing",
        "Storing them on every log entry as a field",
        "Using user PII as the correlation ID",
      ],
      correct: 3,
    },
    {
      q: "Correlation IDs improve which most directly?",
      a: [
        "Time-to-diagnose by reducing search scope across logs and services",
        "Latency of database",
        "Throughput of REST",
        "Disk usage",
      ],
      correct: 0,
    },
  ],

  // Eswatini — Log sampling, retention, and archival policies
  "748": [
    {
      q: "Hot/warm/cold tiers describe:",
      a: [
        "Storage classes balancing cost vs. query latency for different log ages",
        "CPU governor settings",
        "Network bandwidth tiers",
        "Authentication levels",
      ],
      correct: 0,
    },
    {
      q: "Log retention is most often driven by:",
      a: [
        "Compliance and regulatory requirements plus operational needs",
        "Disk type",
        "Hostname format",
        "Container runtime",
      ],
      correct: 0,
    },
    {
      q: "Sampling DEBUG/INFO logs in hot paths:",
      a: [
        "Reduces volume and cost while preserving relevant signals",
        "Removes all errors",
        "Improves TLS handshakes",
        "Disables alerting",
      ],
      correct: 0,
    },
    {
      q: "Which is the safest sampling rule?",
      a: [
        "Sample everything uniformly at 50%",
        "Keep all errors and a fraction of successful events",
        "Drop only error logs",
        "Sample only after midnight",
      ],
      correct: 1,
    },
    {
      q: "Archival to object storage (e.g., S3 Glacier) is appropriate when:",
      a: [
        "Older logs are needed for audits but queried rarely with acceptable retrieval delay",
        "Logs must be queried in milliseconds",
        "Logs must be encrypted in hot tier only",
        "There is no compliance need",
      ],
      correct: 0,
    },
    {
      q: "Retention pitfalls include:",
      a: [
        "Forgetting derived indexes/backups have different retention than the primary",
        "Using JSON",
        "Including timestamps",
        "Storing logs locally",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a typical reason to lower retention?",
      a: [
        "Cost savings",
        "Privacy minimization",
        "Faster index performance",
        "Audit requirements",
      ],
      correct: 3,
    },
    {
      q: "Tail-based sampling is preferred over head-based when:",
      a: [
        "You want to keep all error/slow traces with low overall volume",
        "You need lowest infra cost",
        "You can't run a collector",
        "You sample 100%",
      ],
      correct: 0,
    },
    {
      q: "Encrypting logs at rest is important because:",
      a: [
        "Logs frequently contain sensitive context useful to attackers",
        "It compresses logs",
        "It boosts ingestion rates",
        "It is required by HTTP",
      ],
      correct: 0,
    },
    {
      q: "A sound retention policy includes:",
      a: [
        "Documented duration per data class, deletion procedure, and audit",
        "An unwritten rule per team",
        "Retention forever",
        "Deletion only on incident",
      ],
      correct: 0,
    },
  ],

  // Zambia — Chaos experiment metrics and evaluation
  "894": [
    {
      q: "A steady-state hypothesis is:",
      a: [
        "A measurable definition of normal behavior used as baseline for chaos experiments",
        "A static config file",
        "An immutable image",
        "A type of probe",
      ],
      correct: 0,
    },
    {
      q: "Blast radius in chaos engineering refers to:",
      a: [
        "The scope of impact of an injected failure",
        "The CPU temperature",
        "The diameter of the data center",
        "The encryption strength",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a typical chaos experiment fault?",
      a: [
        "Node termination",
        "Latency injection",
        "Network partition",
        "Database schema migration",
      ],
      correct: 3,
    },
    {
      q: "MTTR measured during chaos experiments helps:",
      a: [
        "Quantify recovery speed and validate runbook changes",
        "Encrypt logs",
        "Improve compile time",
        "Replace SLOs",
      ],
      correct: 0,
    },
    {
      q: "Game days complement automated chaos by:",
      a: [
        "Letting humans practice incident response with realistic scenarios",
        "Removing automation",
        "Disabling alerts",
        "Skipping postmortems",
      ],
      correct: 0,
    },
    {
      q: "Why begin chaos in production-like staging?",
      a: [
        "To control blast radius until automation and abort conditions are trusted",
        "Because production is forbidden",
        "Because staging is identical to production",
        "To avoid metrics",
      ],
      correct: 0,
    },
    {
      q: "Abort conditions in a chaos experiment are:",
      a: [
        "Pre-defined safety thresholds that stop the experiment if exceeded",
        "Encryption keys",
        "Database indices",
        "GitHub branches",
      ],
      correct: 0,
    },
    {
      q: "A successful chaos experiment may produce no incidents but still:",
      a: [
        "Validate that resilience controls worked or surface latent risks via metrics",
        "Be considered a waste",
        "Trigger a rollback",
        "Reset SLOs",
      ],
      correct: 0,
    },
    {
      q: "Reporting on chaos experiments should include:",
      a: [
        "Hypothesis, results, mitigations validated, and follow-up actions",
        "Only success or failure",
        "Code coverage",
        "Bundle size",
      ],
      correct: 0,
    },
    {
      q: "Which metric most directly captures user impact during chaos?",
      a: [
        "Service-level indicators (SLIs) like success rate and latency",
        "Disk IOPS",
        "Number of pods",
        "Cluster CPU",
      ],
      correct: 0,
    },
  ],

  // Zimbabwe — Synthetic monitoring and uptime checks
  "716": [
    {
      q: "Synthetic monitoring complements RUM because:",
      a: [
        "It catches outages even when no real users are active and uses consistent baselines",
        "It replaces RUM entirely",
        "It is cheaper than logs",
        "It is required for HTTPS",
      ],
      correct: 0,
    },
    {
      q: "Multi-region probes help by:",
      a: [
        "Detecting regional failures and DNS/CDN regressions",
        "Reducing CPU",
        "Generating SBOMs",
        "Validating WCAG AA",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a typical synthetic check type?",
      a: [
        "ICMP/ping",
        "HTTP availability",
        "Scripted browser journey",
        "Garbage collection pause",
      ],
      correct: 3,
    },
    {
      q: "Setting alert thresholds on synthetic checks requires:",
      a: [
        "Tolerance for transient probe failures (e.g., N of M failures) to avoid false alarms",
        "Single failure paging",
        "Removing all retries",
        "Probing once per day",
      ],
      correct: 0,
    },
    {
      q: "A scripted login synthetic should:",
      a: [
        "Use dedicated test accounts and rotate credentials safely",
        "Use a real customer account",
        "Skip MFA assertions",
        "Send password in URL",
      ],
      correct: 0,
    },
    {
      q: "Why is RUM essential alongside synthetics?",
      a: [
        "It captures real distribution of devices, geographies, and network conditions",
        "It runs in the data center only",
        "It replaces server logs",
        "It bypasses CSP",
      ],
      correct: 0,
    },
    {
      q: "Uptime SLIs are typically:",
      a: [
        "Fraction of successful synthetic probes over a window",
        "Average request latency",
        "Pod count",
        "Build duration",
      ],
      correct: 0,
    },
    {
      q: "Synthetic transactions for critical user flows should:",
      a: [
        "Cover end-to-end value (login, search, purchase), not just home page",
        "Just check 200 OK on root",
        "Be private to QA",
        "Run only nightly",
      ],
      correct: 0,
    },
    {
      q: "A probe firing alerts only after sustained failure (e.g., 5 minutes):",
      a: [
        "Helps reduce noise from transient blips",
        "Hides real incidents",
        "Violates SLO targets",
        "Requires HTTPS",
      ],
      correct: 0,
    },
    {
      q: "Synthetic monitoring blind spots include:",
      a: [
        "Cases that depend on real-user state, devices, or third-party scripts not exercised by the probe",
        "Public endpoints",
        "JSON APIs",
        "Login pages",
      ],
      correct: 0,
    },
  ],
};
