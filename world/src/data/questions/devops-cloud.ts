import type { QuestionPool } from "./types";

export const questions: QuestionPool = {
  // Australia — Docker containerization best practices (multi-stage builds)
  "036": [
    {
      q: "The PRIMARY benefit of a multi-stage Dockerfile is...",
      a: [
        "Faster CI builds via parallelization across stages",
        "Producing a small runtime image free of build-time tools and intermediate artifacts",
        "Eliminating the need for .dockerignore",
        "Removing the need for a registry",
      ],
      correct: 1,
    },
    {
      q: "Ordering COPY for source files AFTER COPY of package manifests improves...",
      a: [
        "Image entropy",
        "Layer cache reuse: dependency layers don't bust when only source changes",
        "DNS resolution",
        "Container startup time",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about running containers as non-root?",
      a: [
        "It limits damage from compromised processes",
        "USER directive switches the running uid",
        "Ports below 1024 are still bindable without capabilities by default",
        "Some images need a writable HOME for caches",
      ],
      correct: 2,
    },
    {
      q: "Pinning images by tag 'latest' is risky because...",
      a: [
        "Tags are mutable: reproducibility is gone; prefer digests or specific versions",
        "Latest is older",
        "Latest doesn't support multi-arch",
        "Latest is encrypted",
      ],
      correct: 0,
    },
    {
      q: "Which is the BEST way to inject runtime configuration into a container?",
      a: [
        "Bake config into the image at build time",
        "Environment variables, mounted config files, or a config service at runtime",
        "Hardcode in the entrypoint script",
        "POST it via HTTP at start",
      ],
      correct: 1,
    },
    {
      q: "Why is COPY usually preferred over ADD?",
      a: [
        "ADD has magic behaviors (tar extraction, URL fetch) that obscure intent",
        "ADD is deprecated since Docker 20",
        "COPY is faster on Windows",
        "ADD lacks --chown",
      ],
      correct: 0,
    },
    {
      q: "Multi-stage builds support COPY --from=<stage> to...",
      a: [
        "Copy a specific file/artifact from a previous stage into the final image",
        "Add comments to the Dockerfile",
        "Skip a layer",
        "Mark a layer as cacheable",
      ],
      correct: 0,
    },
    {
      q: "Which is the BIGGEST cause of image bloat?",
      a: [
        "Installing build toolchains in the runtime stage and not cleaning apt/yum caches",
        "Using ENV variables",
        "Adding HEALTHCHECK",
        "Tagging twice",
      ],
      correct: 0,
    },
    {
      q: "A HEALTHCHECK in Dockerfile is used to...",
      a: [
        "Let the runtime know when the container is healthy and ready to receive traffic",
        "Verify the image signature",
        "Pin the image digest",
        "Enforce CPU limits",
      ],
      correct: 0,
    },
    {
      q: "Which is true about distroless / scratch base images?",
      a: [
        "They have no package manager or shell, reducing attack surface (but harder to debug)",
        "They include glibc and bash by default",
        "They cannot run statically-linked binaries",
        "They are larger than ubuntu:latest",
      ],
      correct: 0,
    },
  ],

  // New Zealand — Kubernetes core: Pods, Deployments, Services
  "554": [
    {
      q: "Which is FALSE about Pods?",
      a: [
        "They share a network namespace and can communicate via localhost",
        "They are the smallest deployable unit in Kubernetes",
        "They are guaranteed to be rescheduled to a new node if killed",
        "They can contain one or more containers",
      ],
      correct: 2,
    },
    {
      q: "A Deployment's primary job is to...",
      a: [
        "Manage ReplicaSets to perform declarative rollouts and rollbacks of Pods",
        "Provide DNS",
        "Expose ports outside the cluster",
        "Mount persistent volumes",
      ],
      correct: 0,
    },
    {
      q: "A ClusterIP Service is reachable from...",
      a: [
        "Anywhere on the internet by default",
        "Only inside the cluster, via a stable virtual IP and DNS name",
        "Only from the same node",
        "Only from the kubectl proxy",
      ],
      correct: 1,
    },
    {
      q: "Which Service type exposes a Pod via a per-node port?",
      a: ["ClusterIP", "NodePort", "ExternalName", "Ingress"],
      correct: 1,
    },
    {
      q: "Which is FALSE about Deployments vs StatefulSets?",
      a: [
        "Deployments give pods random hashed names",
        "StatefulSets give pods stable identities (web-0, web-1)",
        "StatefulSets are the right fit for stateless API replicas",
        "StatefulSets pair pods with stable PVCs",
      ],
      correct: 2,
    },
    {
      q: "Why does a Service typically not see new Pods immediately?",
      a: [
        "Endpoints/EndpointSlices are updated by the controller as readiness probes pass",
        "DNS TTL is one week",
        "Pods must be SSHed into first",
        "Services don't watch Pods",
      ],
      correct: 0,
    },
    {
      q: "Which is true about a Pod's IP?",
      a: [
        "It can change on every restart/reschedule, so other clients should use the Service DNS instead",
        "It is permanent for the Pod's life",
        "It is the same as its node IP",
        "It is the same as the Service IP",
      ],
      correct: 0,
    },
    {
      q: "What does selector matching govern in a Service?",
      a: [
        "Which Pods are members of the Service via label match",
        "Which container is the main one in a Pod",
        "Which node a Pod runs on",
        "Which namespace a Deployment lives in",
      ],
      correct: 0,
    },
    {
      q: "Which is the role of kube-proxy on each node?",
      a: [
        "Implement Service virtual IPs via iptables/IPVS or eBPF",
        "Schedule Pods to nodes",
        "Run the etcd database",
        "Mount persistent volumes",
      ],
      correct: 0,
    },
    {
      q: "Setting strategy: Recreate on a Deployment causes...",
      a: [
        "All old Pods to be killed before new Pods are created — incurs downtime",
        "A blue/green deploy automatically",
        "A canary deploy automatically",
        "Pods to be evicted only at midnight",
      ],
      correct: 0,
    },
  ],

  // Papua New Guinea — Helm chart authoring and versioning
  "598": [
    {
      q: "values.yaml's primary role is to...",
      a: [
        "Provide default parameters that templates substitute into manifests",
        "Define cluster RBAC",
        "Track deployed releases",
        "Store secrets in clear text intentionally",
      ],
      correct: 0,
    },
    {
      q: "Which file declares chart name, version, and apiVersion?",
      a: ["Chart.yaml", "Chart.lock", "templates/_helpers.tpl", "values.schema.json"],
      correct: 0,
    },
    {
      q: "A 'subchart' is...",
      a: [
        "A chart declared as a dependency in Chart.yaml that ships alongside the parent",
        "A YAML alias",
        "A deprecated chart format",
        "A helm hook",
      ],
      correct: 0,
    },
    {
      q: "helm upgrade --install differs from helm install by...",
      a: [
        "Idempotently installing or upgrading the release based on whether it exists",
        "Forcing a new release name each time",
        "Skipping schema validation",
        "Disabling hooks",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about Helm 3?",
      a: [
        "Tiller has been removed",
        "Release information is stored as Secrets in the target namespace",
        "Helm 3 uses Tiller in the cluster",
        "Helm 3 supports OCI registries",
      ],
      correct: 2,
    },
    {
      q: "values.schema.json is used to...",
      a: [
        "Validate user-provided values against a JSON Schema at render time",
        "Compress the chart",
        "Store secrets",
        "Define CRDs",
      ],
      correct: 0,
    },
    {
      q: "Which is a typical risk of overusing template helpers?",
      a: [
        "Charts become unreadable; small infrastructural changes turn into Go-template puzzles",
        "Charts cannot be packaged",
        "TLS breaks",
        "Releases cannot be rolled back",
      ],
      correct: 0,
    },
    {
      q: "helm rollback restores...",
      a: [
        "The previous release revision and its manifests",
        "The cluster's etcd snapshot",
        "PersistentVolumes to the prior state",
        "Container images to a previous tag automatically",
      ],
      correct: 0,
    },
    {
      q: "Chart versioning convention is...",
      a: [
        "SemVer; appVersion separately tracks the wrapped app's version",
        "Date-based only",
        "Git SHAs as the chart version",
        "Auto-incremented integers only",
      ],
      correct: 0,
    },
    {
      q: "A chart hook 'pre-install' runs...",
      a: [
        "Before the main release manifests are applied; useful for one-time setup",
        "After the release is deleted",
        "Every reconciliation loop",
        "Only on chart linting",
      ],
      correct: 0,
    },
  ],

  // Fiji — Infrastructure as Code (Terraform / ARM)
  "242": [
    {
      q: "Terraform state's most critical property is...",
      a: [
        "It maps real-world resources to your configuration; corrupt or lost state means hand-recovery",
        "It speeds up plans",
        "It validates HCL syntax",
        "It encrypts credentials",
      ],
      correct: 0,
    },
    {
      q: "Why is remote state with locking recommended?",
      a: [
        "It prevents concurrent applies from racing and corrupting state",
        "It removes the need for credentials",
        "It enforces SemVer",
        "It is faster than local",
      ],
      correct: 0,
    },
    {
      q: "Terraform 'plan' shows...",
      a: [
        "The diff between desired (HCL) and current state, indicating what would change",
        "Pricing for resources",
        "Cluster autoscaling history",
        "Container image digests",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about Terraform modules?",
      a: [
        "They package reusable resource bundles",
        "Modules can take input variables and emit outputs",
        "Modules can call provider blocks of arbitrary other clouds without configuration",
        "Modules can be published and versioned in registries",
      ],
      correct: 2,
    },
    {
      q: "ARM / Bicep templates differ from Terraform in that...",
      a: [
        "They are Azure-native, deployed by Azure's engine; Terraform is cloud-agnostic with a separate state",
        "They cannot deploy Azure resources",
        "They are imperative",
        "They have no parameters",
      ],
      correct: 0,
    },
    {
      q: "terraform import is used to...",
      a: [
        "Bring an existing real resource under Terraform management (state only; HCL must be written separately or generated)",
        "Convert ARM templates to HCL",
        "Generate provider docs",
        "Push state to git",
      ],
      correct: 0,
    },
    {
      q: "Which is a common IaC anti-pattern?",
      a: [
        "Manually mutating cloud resources outside Terraform, causing drift",
        "Using modules for reuse",
        "Pinning provider versions",
        "Reviewing plan output in PRs",
      ],
      correct: 0,
    },
    {
      q: "A drift detection workflow typically...",
      a: [
        "Runs plan on a schedule and alerts when current state diverges from desired",
        "Runs apply silently",
        "Updates the state file from the cloud blindly",
        "Reformats HCL only",
      ],
      correct: 0,
    },
    {
      q: "Which is TRUE about Bicep vs ARM JSON?",
      a: [
        "Bicep is a DSL that transpiles to ARM JSON with a much cleaner syntax",
        "Bicep is unrelated to ARM",
        "Bicep replaces Terraform for AWS",
        "ARM JSON cannot be deployed",
      ],
      correct: 0,
    },
    {
      q: "Why are workspaces a sometimes-misused Terraform feature?",
      a: [
        "Treating workspaces as environments hides per-env config behind a single state and configuration",
        "They are deprecated",
        "They store secrets in clear text",
        "They cannot share modules",
      ],
      correct: 0,
    },
  ],

  // Solomon Islands — GitOps with Argo CD or Flux
  "090": [
    {
      q: "The core principle of GitOps is...",
      a: [
        "Git is the source of truth for desired state; an operator reconciles cluster state to it",
        "Kubernetes manifests are generated only on-demand by Slack commands",
        "All deployments are blue/green",
        "Helm is forbidden",
      ],
      correct: 0,
    },
    {
      q: "Argo CD's sync mode 'auto-sync with self-heal' means...",
      a: [
        "Live drift from git is automatically reverted by reapplying the desired manifests",
        "Pods restart themselves every hour",
        "Cluster autoscales on commit",
        "PRs are auto-merged",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about GitOps?",
      a: [
        "Rollback equals git revert",
        "Manual kubectl edits are encouraged for quick fixes",
        "Audit trails come from git history",
        "Pull-based reconciliation avoids exposing the cluster API to CI",
      ],
      correct: 1,
    },
    {
      q: "Flux's reconciliation is...",
      a: [
        "Pull-based: agents in the cluster fetch from git, no inbound exposure from CI",
        "Push-only from CI via kubectl",
        "Cron-only nightly",
        "Manual through GitHub Issues",
      ],
      correct: 0,
    },
    {
      q: "Sealed Secrets / SOPS solve which GitOps problem?",
      a: [
        "Storing secrets encrypted in git so only the cluster can decrypt them",
        "Compressing repos",
        "Renaming branches",
        "Synchronizing time",
      ],
      correct: 0,
    },
    {
      q: "App-of-apps pattern in Argo CD means...",
      a: [
        "One Argo Application references many other Applications, bootstrapping a whole cluster from one entry",
        "An app calls another app over HTTP",
        "A circular dependency",
        "A YAML alias",
      ],
      correct: 0,
    },
    {
      q: "Which is a TRUE statement about progressive delivery + GitOps?",
      a: [
        "Argo Rollouts/Flagger work alongside the GitOps operator to drive canary/blue-green strategies",
        "GitOps forbids canaries",
        "Progressive delivery replaces GitOps",
        "They cannot coexist",
      ],
      correct: 0,
    },
    {
      q: "GitOps's biggest organizational benefit is...",
      a: [
        "A single auditable changelog: every cluster state change goes through PR review",
        "Lower cluster bills automatically",
        "Removal of TLS",
        "Skipping all tests",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about repos for GitOps?",
      a: [
        "Splitting app code from manifests avoids deploy loops",
        "One mono-repo per cluster is forbidden",
        "Environment-per-branch and environment-per-directory are both common patterns",
        "Manifests should ultimately come from version-controlled YAML/Kustomize/Helm",
      ],
      correct: 1,
    },
    {
      q: "Drift detection differs from sync in that...",
      a: [
        "Drift detection alerts when actual differs from desired; sync brings them together",
        "They are synonyms",
        "Drift is for storage; sync for compute",
        "Drift runs only after manual approval",
      ],
      correct: 0,
    },
  ],

  // Vanuatu — CI/CD pipelines
  "548": [
    {
      q: "Which is FALSE about CI/CD?",
      a: [
        "Continuous Integration aims at fast, automatic feedback on every change",
        "Continuous Delivery makes every change deployable, even if not auto-deployed",
        "Continuous Deployment requires manual approval before every prod release",
        "Trunk-based development pairs well with CI",
      ],
      correct: 2,
    },
    {
      q: "Pipeline 'fail fast' typically means...",
      a: [
        "Run cheap quick checks (lint, unit tests) before expensive ones (e2e, deploy)",
        "Always cancel jobs",
        "Skip tests on green builds",
        "Use only one runner",
      ],
      correct: 0,
    },
    {
      q: "Which is the SAFEST way to handle deploy credentials in CI?",
      a: [
        "Store them in plaintext config",
        "Use the CI's secret store or OIDC-issued short-lived workload credentials",
        "Hardcode in scripts",
        "Print them to logs for traceability",
      ],
      correct: 1,
    },
    {
      q: "A 'monorepo' CI's biggest scaling pain is...",
      a: [
        "Building or testing the whole repo on every change instead of only impacted projects",
        "Cloning is slow only",
        "Cannot run tests in parallel",
        "Cannot deploy",
      ],
      correct: 0,
    },
    {
      q: "Environments + approvals in pipelines exist to...",
      a: [
        "Require explicit sign-off and gate access to higher-risk environments like prod",
        "Encrypt logs",
        "Disable parallelism",
        "Avoid using YAML",
      ],
      correct: 0,
    },
    {
      q: "Caching dependencies in CI should be keyed by...",
      a: [
        "A hash of lockfiles (package-lock.json, yarn.lock, go.sum) for deterministic reuse",
        "The current date",
        "The branch name only",
        "The runner OS name only",
      ],
      correct: 0,
    },
    {
      q: "Build reproducibility implies...",
      a: [
        "Same inputs produce the same artifact bit-for-bit (or very close), aiding caching and audit",
        "Builds always succeed",
        "Builds are fast",
        "Builds use random seeds",
      ],
      correct: 0,
    },
    {
      q: "Which is a typical CD smoke test?",
      a: [
        "A small set of high-signal checks against the freshly deployed environment to confirm basic health",
        "Full multi-hour soak test",
        "Mutation testing",
        "Penetration test",
      ],
      correct: 0,
    },
    {
      q: "Flaky tests are MOST damaging because...",
      a: [
        "They erode trust in the pipeline and lead to merging on red",
        "They speed up tests",
        "They cause container image bloat",
        "They force you to use Helm",
      ],
      correct: 0,
    },
    {
      q: "Which deploy step is the GREATEST source of post-merge surprise?",
      a: [
        "Long-running DB migrations not gated, run lockstep with the deploy in production",
        "Linting",
        "Running unit tests",
        "Pushing tagged images",
      ],
      correct: 0,
    },
  ],

  // Samoa — Blue-Green, Canary, Rolling updates
  "882": [
    {
      q: "Rolling updates replace Pods...",
      a: [
        "All at once",
        "Gradually batch by batch governed by maxUnavailable/maxSurge",
        "Only at midnight",
        "Only with manual approval per Pod",
      ],
      correct: 1,
    },
    {
      q: "Blue/green deployments require...",
      a: [
        "Capacity for both versions simultaneously and a switch to route traffic to the new env",
        "Half the resources of a normal deploy",
        "No load balancer",
        "No database compatibility",
      ],
      correct: 0,
    },
    {
      q: "A canary deploy is BEST when...",
      a: [
        "You want to expose a small slice of traffic to the new version and validate before ramping",
        "You want zero rollback option",
        "You want both versions live forever",
        "You want to deploy without health checks",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about blue/green?",
      a: [
        "Instant cutover and instant rollback (switch back)",
        "Costs roughly 2x resources during the window",
        "Always cheaper than rolling",
        "Database schema must remain backwards-compatible across both versions",
      ],
      correct: 2,
    },
    {
      q: "maxUnavailable in a rolling update controls...",
      a: [
        "How many Pods may be unavailable below the desired replica count during the rollout",
        "How many connections may drop",
        "How many TLS certs may expire",
        "How many namespaces are involved",
      ],
      correct: 0,
    },
    {
      q: "Automated canary analysis tools (Flagger, Argo Rollouts) typically...",
      a: [
        "Compare RED/USE metrics or business SLIs between baseline and canary, promoting or aborting automatically",
        "Run integration tests against prod",
        "Reformat YAML",
        "Encrypt secrets",
      ],
      correct: 0,
    },
    {
      q: "Which is the WORST scenario to use blue/green?",
      a: [
        "Stateful services with persistent connections that don't migrate cleanly across env swap",
        "Stateless web app with idempotent endpoints",
        "Short-lived workers with no in-flight state",
        "Static sites",
      ],
      correct: 0,
    },
    {
      q: "Database changes for safe rollouts typically use...",
      a: [
        "Expand-contract: add columns, deploy code that reads/writes both, then remove old after release",
        "Drop and recreate the table on every deploy",
        "Lock the whole DB exclusively",
        "Skip migrations entirely",
      ],
      correct: 0,
    },
    {
      q: "Which is TRUE about canary metrics?",
      a: [
        "They should be high-signal SLIs (error rate, latency) and traffic must be representative of baseline",
        "Internal team feedback is enough",
        "Any drop in CPU is bad",
        "Test in prod with synthetic load only",
      ],
      correct: 0,
    },
    {
      q: "A common rollback pitfall in rolling updates is...",
      a: [
        "The new version already wrote incompatible data, so rolling back code is not enough",
        "Pods come back too fast",
        "DNS TTLs are too low",
        "Logs are missing",
      ],
      correct: 0,
    },
  ],

  // Tonga — Chaos Engineering
  "776": [
    {
      q: "Chaos Engineering's core idea is to...",
      a: [
        "Cause arbitrary outages without warning to punish careless teams",
        "Inject controlled failures to validate that the system handles them as designed",
        "Run penetration tests in production",
        "Replace integration tests entirely",
      ],
      correct: 1,
    },
    {
      q: "A 'steady-state hypothesis' is...",
      a: [
        "A measurable definition of normal system behavior that the experiment expects to remain unchanged",
        "A static load profile",
        "A configuration file",
        "A type of incident",
      ],
      correct: 0,
    },
    {
      q: "Blast radius means...",
      a: [
        "The scope of users/systems exposed to the experiment; minimize before broadening",
        "The CPU cost of the experiment",
        "The radius of the data center",
        "The time it takes to recover",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about chaos experiments?",
      a: [
        "They should be repeatable",
        "They should have a clear hypothesis",
        "They should be run without an abort button or kill switch",
        "They should be paired with observability",
      ],
      correct: 2,
    },
    {
      q: "Game days are...",
      a: [
        "Scheduled, scoped sessions where teams practice incident response against intentional faults",
        "Office-wide hackathons",
        "Marketing events",
        "Quarterly performance reviews",
      ],
      correct: 0,
    },
    {
      q: "Chaos Monkey originally targeted...",
      a: [
        "Randomly terminating EC2 instances in production to enforce resilience",
        "Encrypting S3 buckets",
        "Throttling SQS queues",
        "Disabling DNS",
      ],
      correct: 0,
    },
    {
      q: "Why is observability a prerequisite?",
      a: [
        "Without rich metrics/traces/logs, you can't tell if the steady-state was violated and what changed",
        "Because chaos is illegal",
        "Because TLS handshakes fail",
        "Because Helm needs it",
      ],
      correct: 0,
    },
    {
      q: "Which is a SOUND chaos experiment to run first?",
      a: [
        "Add 50ms latency to a single non-critical downstream in a small canary",
        "Delete the entire production database",
        "Disable IAM globally",
        "Revoke all TLS certs",
      ],
      correct: 0,
    },
    {
      q: "Resilience patterns validated by chaos experiments include...",
      a: [
        "Timeouts, retries with backoff, circuit breakers, bulkheads, graceful degradation",
        "Only logging",
        "Only DNS round-robin",
        "Only TLS pinning",
      ],
      correct: 0,
    },
    {
      q: "Which best describes the cultural pre-requisite for chaos?",
      a: [
        "Blameless post-incident learning; otherwise teams hide problems rather than expose them",
        "Skipping standups",
        "Pay-per-incident bonuses",
        "Forbidding on-call rotations",
      ],
      correct: 0,
    },
  ],

  // Kiribati — Prometheus & Grafana
  "296": [
    {
      q: "Prometheus's data collection model is...",
      a: [
        "Push-based: agents push metrics to a central API",
        "Pull-based: Prometheus scrapes /metrics endpoints",
        "Polling DNS records",
        "Tailing kernel logs",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about PromQL?",
      a: [
        "It supports rate() over counters",
        "histogram_quantile estimates percentiles from buckets",
        "Labels enable filtering and aggregation",
        "It can run arbitrary SQL JOINs across remote databases",
      ],
      correct: 3,
    },
    {
      q: "Which is the BIGGEST cardinality risk?",
      a: [
        "Using high-cardinality labels (e.g. user_id, request_id) on metrics",
        "Using counters",
        "Scrape intervals over 15s",
        "Storing data in WAL",
      ],
      correct: 0,
    },
    {
      q: "Recording rules in Prometheus are used to...",
      a: [
        "Precompute frequently used (and expensive) PromQL expressions and store them as new time series",
        "Encrypt metrics",
        "Replace alerts",
        "Trigger CI builds",
      ],
      correct: 0,
    },
    {
      q: "Alertmanager is responsible for...",
      a: [
        "Routing/silencing/deduping alerts and dispatching to receivers (email, Slack, PagerDuty)",
        "Scraping metrics",
        "Running PromQL",
        "Drawing graphs",
      ],
      correct: 0,
    },
    {
      q: "Which is true about counters vs gauges?",
      a: [
        "Counters monotonically increase; gauges go up and down",
        "Counters can decrease arbitrarily",
        "Gauges are monotonic",
        "Counters and gauges are the same type",
      ],
      correct: 0,
    },
    {
      q: "A histogram in Prometheus stores...",
      a: [
        "Bucket counts plus _count and _sum, enabling percentile estimation via histogram_quantile",
        "Just averages",
        "Just last value",
        "Just min/max",
      ],
      correct: 0,
    },
    {
      q: "Why is rate() preferred over irate() for alerting?",
      a: [
        "rate() smooths over the window, less prone to single-scrape jitter",
        "irate() doesn't exist",
        "rate() is faster",
        "irate() ignores counters",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about Grafana?",
      a: [
        "Supports many data sources (Prometheus, InfluxDB, Loki, etc.)",
        "Provides templated variables for dashboards",
        "Replaces the metrics storage backend",
        "Supports alerting and annotations",
      ],
      correct: 2,
    },
    {
      q: "When alerts fire excessively, the FIRST thing to revisit is...",
      a: [
        "Alert on symptoms (error rate, saturation) instead of low-level causes; tune thresholds with realistic SLOs",
        "Disable Alertmanager",
        "Increase scrape interval to 60 minutes",
        "Delete dashboards",
      ],
      correct: 0,
    },
  ],

  // Micronesia — Centralized logging (ELK/EFK)
  "583": [
    {
      q: "EFK differs from ELK by replacing...",
      a: [
        "Elasticsearch with Fluentd",
        "Logstash with Fluentd (or Fluent Bit) for log forwarding",
        "Kibana with Fluentd",
        "Filebeat with Elasticsearch",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about structured logging?",
      a: [
        "Keys + values let you query and aggregate without regex",
        "JSON lines are a common format",
        "Free-form text log messages are easier to query than structured JSON",
        "Consistent field names across services are valuable",
      ],
      correct: 2,
    },
    {
      q: "Index sharding in Elasticsearch should be sized by...",
      a: [
        "Target shard size (typically 10–50 GB) and write/read throughput, not the number of nodes alone",
        "One shard per CPU",
        "One shard per Pod",
        "One shard per minute",
      ],
      correct: 0,
    },
    {
      q: "A common production pitfall is...",
      a: [
        "Logging at DEBUG in hot paths in prod, drowning the cluster and the wallet",
        "Using JSON formatters",
        "Adding correlation IDs",
        "Setting log retention",
      ],
      correct: 0,
    },
    {
      q: "ILM (Index Lifecycle Management) in Elasticsearch handles...",
      a: [
        "Hot/warm/cold/freeze and delete phases over time per index pattern",
        "Encryption at rest",
        "Cluster scaling",
        "TLS certificate rotation",
      ],
      correct: 0,
    },
    {
      q: "Which agent is LIGHTEST and runs as a DaemonSet to ship container logs?",
      a: ["Logstash", "Fluent Bit (or Filebeat)", "Kibana", "Elasticsearch"],
      correct: 1,
    },
    {
      q: "A grok pattern is used in Logstash to...",
      a: [
        "Parse unstructured text into structured fields via regex-based patterns",
        "Encrypt fields",
        "Compress logs",
        "Mask passwords",
      ],
      correct: 0,
    },
    {
      q: "Which is the BEST way to correlate logs to a request across services?",
      a: [
        "Propagate a trace/correlation ID in headers and emit it in every log line",
        "Match timestamps approximately",
        "Sort by user agent",
        "Compare IPs",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about Kibana?",
      a: [
        "It can build dashboards and visualizations on indices",
        "It supports Discover for log exploration",
        "It is the storage layer for logs",
        "It supports alerting on queries",
      ],
      correct: 2,
    },
    {
      q: "Log retention should be driven by...",
      a: [
        "Operational, security, and legal/regulatory requirements; not just disk space",
        "Whatever the default is",
        "The CI runtime",
        "The TLS cert lifetime",
      ],
      correct: 0,
    },
  ],

  // Palau — Secrets management
  "585": [
    {
      q: "Why are short-lived dynamic credentials preferred over long-lived static ones?",
      a: [
        "They auto-expire, so leaked credentials have a small blast radius and rotation is automatic",
        "They are encrypted in transit; static aren't",
        "They use fewer characters",
        "Only short-lived ones support IAM",
      ],
      correct: 0,
    },
    {
      q: "Which is the SAFEST way for an app in Kubernetes to access a secret store?",
      a: [
        "Hardcode root tokens in env vars",
        "Workload identity (IRSA, Workload Identity) authenticates the Pod via its service account, no static creds",
        "Mount the secret manager's master key into the Pod",
        "Embed credentials in the container image",
      ],
      correct: 1,
    },
    {
      q: "Vault's 'dynamic secrets' for databases work by...",
      a: [
        "Issuing per-request short-lived DB credentials and revoking them on lease expiry",
        "Storing a single shared password forever",
        "Encrypting the entire DB",
        "Tunneling all DB traffic",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about secrets in git?",
      a: [
        "They should never be committed in plaintext",
        "Sealed/encrypted approaches (SOPS, Sealed Secrets) make committing them tolerable",
        "git rm fully erases history of a leaked secret",
        "Pre-commit hooks can scan for secret patterns",
      ],
      correct: 2,
    },
    {
      q: "Envelope encryption uses...",
      a: [
        "A data encryption key (DEK) to encrypt data, and a key encryption key (KEK) in a KMS to encrypt the DEK",
        "Two passwords concatenated",
        "Public-only RSA",
        "Plain symmetric encryption with no key hierarchy",
      ],
      correct: 0,
    },
    {
      q: "Auto-rotation in a managed key vault means...",
      a: [
        "The system periodically generates new key versions and re-references them per policy",
        "Keys rotate every request",
        "Vault encrypts plaintext as a side effect",
        "Old keys are immediately destroyed",
      ],
      correct: 0,
    },
    {
      q: "Which is a major SECURITY risk when injecting secrets via environment variables?",
      a: [
        "They are visible in process listings and may leak via crash dumps, child processes, or logs",
        "They are too slow",
        "They can't be read by the app",
        "Env vars are encrypted at rest by the kernel",
      ],
      correct: 0,
    },
    {
      q: "Which is the WORST place to keep a long-lived API key?",
      a: [
        "Encrypted in a managed secrets store",
        "A frontend SPA's bundled JavaScript",
        "An environment variable on a server",
        "A CI secret store",
      ],
      correct: 1,
    },
    {
      q: "Which capability is uniquely useful in Vault for sensitive data at rest?",
      a: [
        "Transit secrets engine for encryption-as-a-service without storing the data",
        "Storing the data in plaintext as a backup",
        "Email delivery",
        "DNS zones",
      ],
      correct: 0,
    },
    {
      q: "Secret rotation is most painful when...",
      a: [
        "Apps cache credentials and don't refresh on rotation, causing cascading auth failures",
        "Rotation is automated",
        "Rotation is frequent",
        "Rotation is logged",
      ],
      correct: 0,
    },
  ],

  // Marshall Islands — Cloud cost optimization
  "584": [
    {
      q: "Which is FALSE about rightsizing?",
      a: [
        "It typically uses observed CPU/memory utilization to recommend smaller instances",
        "It applies to compute, RDS, and other resources",
        "It guarantees no performance impact in all cases",
        "It is one of the highest-leverage cost levers",
      ],
      correct: 2,
    },
    {
      q: "Spot/Preemptible instances are appropriate when...",
      a: [
        "Workloads can tolerate interruption with checkpointing or replay",
        "Workloads must never restart",
        "Stateful databases need persistent uptime",
        "Latency-sensitive payment APIs need zero downtime",
      ],
      correct: 0,
    },
    {
      q: "Reservations / Savings Plans trade...",
      a: [
        "Commitment to a usage level over a term for a discounted rate",
        "Higher prices for flexibility",
        "Performance for cost",
        "Region availability for SLA",
      ],
      correct: 0,
    },
    {
      q: "Tagging strategy is most important for...",
      a: [
        "Allocating cost to teams/products and identifying orphan resources",
        "TLS certificate expiry",
        "Pod scheduling",
        "DNS resolution",
      ],
      correct: 0,
    },
    {
      q: "Which is a typical 'hidden' cost?",
      a: [
        "Inter-AZ / inter-region data transfer (especially NAT gateway egress)",
        "kubectl version",
        "Helm chart count",
        "Number of namespaces",
      ],
      correct: 0,
    },
    {
      q: "Storage tiering means...",
      a: [
        "Moving cold data to cheaper tiers (S3 IA / Glacier) as access patterns decrease",
        "Replicating to more storage tiers for speed",
        "Encrypting tiers separately",
        "Sharding tiers by region",
      ],
      correct: 0,
    },
    {
      q: "Autoscaling can BACKFIRE on cost when...",
      a: [
        "Targets cause oscillation/over-provisioning, or scale-down floors are too high",
        "It is enabled with sane defaults",
        "It uses CPU and memory together",
        "It uses time-based schedules",
      ],
      correct: 0,
    },
    {
      q: "Idle resource hunts most often turn up...",
      a: [
        "Unattached EBS volumes, idle load balancers, stopped instances with EIPs, old snapshots",
        "Active production workloads",
        "Spot instances",
        "Container registries",
      ],
      correct: 0,
    },
    {
      q: "FinOps's MOST important cultural insight is...",
      a: [
        "Engineering teams need cost visibility and ownership; finance alone cannot optimize",
        "Engineers should not see costs",
        "Only the CFO can fix costs",
        "Costs should be ignored before scale",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about serverless cost?",
      a: [
        "Pay-per-invocation and duration scales naturally with usage",
        "Idle endpoints cost nothing",
        "Serverless is always cheaper than equivalent VMs",
        "Cold-start optimizations can shift cost (provisioned concurrency)",
      ],
      correct: 2,
    },
  ],

  // Nauru — Autoscaling vs serverless scaling
  "520": [
    {
      q: "Which is FALSE about HPA (Horizontal Pod Autoscaler)?",
      a: [
        "Scales by CPU/memory or custom metrics",
        "Cannot scale below minReplicas",
        "Reacts within milliseconds to traffic spikes",
        "Works alongside Cluster Autoscaler that adds nodes",
      ],
      correct: 2,
    },
    {
      q: "Serverless scaling differs from VM autoscaling MOST in...",
      a: [
        "Per-request scale with cold-start cost; no instance lifecycle to manage",
        "Use of TLS",
        "Use of cookies",
        "Use of DNS",
      ],
      correct: 0,
    },
    {
      q: "Which is a typical cause of an autoscaling LAG?",
      a: [
        "Metric collection interval + decision interval + boot time exceeds the spike duration",
        "Pods are too small",
        "DNS TTL is 1 second",
        "TLS handshake is too slow",
      ],
      correct: 0,
    },
    {
      q: "Vertical Pod Autoscaler does what HPA doesn't?",
      a: [
        "Resizes the Pod's CPU/memory requests/limits rather than the replica count",
        "Adds nodes",
        "Adds zones",
        "Adds containers",
      ],
      correct: 0,
    },
    {
      q: "Provisioned concurrency in Lambda is used to...",
      a: [
        "Keep N execution environments warm to eliminate cold starts on critical paths",
        "Cap concurrency at N",
        "Force functions to single-threaded",
        "Make functions cheaper than Spot",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about queue-based scaling?",
      a: [
        "Workers scale on queue depth or age, smoothing bursts",
        "Producers and consumers decouple in time",
        "It is the same as immediate autoscaling for synchronous APIs",
        "KEDA can drive HPA from queue metrics",
      ],
      correct: 2,
    },
    {
      q: "Predictive / scheduled scaling is appropriate when...",
      a: [
        "Traffic is highly periodic (e.g. office hours, daily campaigns) and reactive lag is unacceptable",
        "Traffic is purely random",
        "There is no traffic",
        "Costs are irrelevant",
      ],
      correct: 0,
    },
    {
      q: "A common autoscaling anti-pattern is...",
      a: [
        "Scaling on a leading indicator that lags the actual workload (e.g. average CPU on async workers)",
        "Setting reasonable min/max replicas",
        "Using custom metrics relevant to the workload",
        "Watching p95 latency",
      ],
      correct: 0,
    },
    {
      q: "Which is true about cluster autoscaler vs HPA?",
      a: [
        "HPA scales Pods within nodes; Cluster Autoscaler scales node count when Pods can't schedule",
        "They are synonyms",
        "Cluster Autoscaler scales Pods",
        "HPA scales nodes",
      ],
      correct: 0,
    },
    {
      q: "Serverless concurrency limits matter because...",
      a: [
        "They cap simultaneous invocations to protect downstream (and the account from runaway costs)",
        "They speed up cold starts",
        "They reduce TLS handshakes",
        "They eliminate IAM",
      ],
      correct: 0,
    },
  ],

  // Tuvalu — Policy as Code with OPA
  "798": [
    {
      q: "OPA evaluates policies in...",
      a: [
        "JavaScript", "Rego", "Python", "Lua",
      ],
      correct: 1,
    },
    {
      q: "OPA is decoupled from app code because...",
      a: [
        "Apps call OPA with a JSON input and OPA returns a decision; policies live and version independently",
        "OPA modifies app binaries",
        "OPA runs in the kernel",
        "OPA replaces the app",
      ],
      correct: 0,
    },
    {
      q: "Gatekeeper integrates OPA into Kubernetes by...",
      a: [
        "Running as a validating admission webhook that evaluates Rego policies on admitted resources",
        "Modifying kubelet binaries",
        "Replacing kube-apiserver",
        "Editing CRDs at runtime",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about Rego?",
      a: [
        "It is declarative",
        "It supports rules that build up over packages",
        "It is Turing-complete in the same way as general-purpose languages",
        "Policies are typically authored in small composable rules",
      ],
      correct: 2,
    },
    {
      q: "A policy-as-code best practice is...",
      a: [
        "Version policies in git, test them with unit tests (opa test), and deploy via CI",
        "Hand-edit on production agents",
        "Hardcode in apps",
        "Use only at admission, never in CI",
      ],
      correct: 0,
    },
    {
      q: "Decision logs from OPA are useful to...",
      a: [
        "Audit which inputs produced which decisions across services",
        "Encrypt payloads",
        "Speed up Rego",
        "Replace tracing",
      ],
      correct: 0,
    },
    {
      q: "Which is a typical use case for OPA?",
      a: [
        "Authorization decisions: 'can subject S do action A on resource R?'",
        "Compiling C++",
        "TLS certificate issuance",
        "Replacing Kubernetes",
      ],
      correct: 0,
    },
    {
      q: "What is the benefit of running policies in CI before production?",
      a: [
        "Shift-left: catch violations on PRs (e.g. missing labels, disallowed images) before deployment",
        "Skip prod checks",
        "Avoid using YAML",
        "Disable kubectl",
      ],
      correct: 0,
    },
    {
      q: "External data in Rego can be provided via...",
      a: [
        "Bundles (periodically synced data sets) or data sent in the input",
        "DNS records",
        "TLS sessions",
        "kubelet logs",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about Gatekeeper's ConstraintTemplate model?",
      a: [
        "Templates define reusable parameterized policies",
        "Constraints instantiate templates with parameters",
        "It is a hardcoded list of policies that cannot be extended",
        "Audit shows existing violations on the cluster",
      ],
      correct: 2,
    },
  ],

  // Cook Islands — Service mesh observability (Istio telemetry)
  "184": [
    {
      q: "Service mesh sidecars typically emit which telemetry without app changes?",
      a: [
        "L7 request rate, error rate, duration, plus optional access logs and traces",
        "JVM heap statistics",
        "Disk IOPS",
        "App-specific business metrics",
      ],
      correct: 0,
    },
    {
      q: "RED metrics stand for...",
      a: [
        "Rate, Errors, Duration",
        "Reads, Errors, Density",
        "Requests, Endpoints, Delivery",
        "Routing, Egress, Discovery",
      ],
      correct: 0,
    },
    {
      q: "USE metrics stand for...",
      a: [
        "Utilization, Saturation, Errors",
        "Use, Speed, Endpoint",
        "Uptime, Scaling, Errors",
        "User, Sessions, Events",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about mesh-emitted traces?",
      a: [
        "Sidecars can propagate trace headers and start spans for inter-service calls",
        "Apps must still propagate trace context within their own internal logic",
        "Sidecars automatically trace internal app function calls without instrumentation",
        "Sampling rate controls volume and cost",
      ],
      correct: 2,
    },
    {
      q: "Istio's access logs are useful for...",
      a: [
        "L7 visibility per request with response codes, latency, source/destination identities",
        "Replacing Prometheus metrics",
        "Storing app state",
        "Replacing TLS certificates",
      ],
      correct: 0,
    },
    {
      q: "Why does mesh observability NOT replace APM?",
      a: [
        "Mesh sees only at the boundary between services, not inside the app's internal call graph",
        "Mesh is too fast",
        "Mesh emits no data",
        "Mesh is only for HTTP/1.0",
      ],
      correct: 0,
    },
    {
      q: "Which dashboard typically shows error rate per service edge in a mesh?",
      a: [
        "Kiali (or similar mesh topology dashboards)",
        "Grafana Loki",
        "Tekton",
        "Argo CD",
      ],
      correct: 0,
    },
    {
      q: "mTLS-aware telemetry helps because...",
      a: [
        "Metrics and logs include the verified peer identity, not just IPs",
        "It encrypts metrics in memory",
        "It hides errors",
        "It eliminates Prometheus",
      ],
      correct: 0,
    },
    {
      q: "Which is the BIGGEST cost of always-on mesh tracing?",
      a: [
        "Trace storage and ingestion volume; sampling is essential for scale",
        "Loss of TLS",
        "Loss of mTLS",
        "Loss of DNS",
      ],
      correct: 0,
    },
    {
      q: "Which is TRUE about combining mesh telemetry with SLOs?",
      a: [
        "RED metrics map naturally to availability/latency SLOs without app instrumentation",
        "SLOs cannot use mesh data",
        "SLOs require only logs",
        "SLOs replace alerting",
      ],
      correct: 0,
    },
  ],
};
