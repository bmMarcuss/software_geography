import type { QuestionPool } from "./types";

export const questions: QuestionPool = {
  // Australia — Docker containerization best practices (multi-stage builds)
  "036": [
    {
      q: "The PRIMARY benefit of a multi-stage Dockerfile is...",
      a: [
        "Faster CI builds via automatic parallelization across the stages of the Dockerfile",
        "Producing a small runtime image free of build-time tools and intermediate artifacts",
        "Eliminating the need for a .dockerignore file to keep build context small enough",
        "Removing the requirement to push artifacts to any container registry after building",
      ],
      correct: 1,
    },
    {
      q: "Ordering COPY for source files AFTER COPY of package manifests improves...",
      a: [
        "Overall image entropy by mixing layer types more evenly across the Dockerfile build sequence",
        "Layer cache reuse, because dependency layers don't bust when only the source code changes",
        "DNS resolution speed by reducing how often the Docker daemon resolves registry hosts during the build",
        "Container startup latency by reordering when files are unpacked at runtime by the container runtime",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about running containers as non-root?",
      a: [
        "It limits the damage caused by a compromised process inside the container at runtime",
        "The USER directive in the Dockerfile switches the running process's uid for subsequent commands",
        "Ports below 1024 remain bindable without any extra capabilities by default for non-root users",
        "Some images need a writable HOME directory for caches and configuration to function correctly",
      ],
      correct: 2,
    },
    {
      q: "Pinning images by tag 'latest' is risky because...",
      a: [
        "Tags are mutable, so reproducibility is lost; prefer immutable digests or specific version tags",
        "The 'latest' tag historically points to older builds than the explicit semver tags do at any time",
        "The 'latest' tag does not support multi-arch manifests, breaking ARM-based deployment targets",
        "The 'latest' tag is always served encrypted while other tags fall back to plaintext transport",
      ],
      correct: 0,
    },
    {
      q: "Which is the BEST way to inject runtime configuration into a container?",
      a: [
        "Bake configuration values into the image at build time so each environment has its own image",
        "Environment variables, mounted config files, or a config service consulted at runtime startup",
        "Hardcode configuration into the entrypoint script so it is always present on every container run",
        "POST the configuration to the container's HTTP endpoint immediately after the process starts up",
      ],
      correct: 1,
    },
    {
      q: "Why is COPY usually preferred over ADD?",
      a: [
        "ADD has magic behaviors (tar auto-extraction, URL fetch) that obscure intent and surprise readers",
        "ADD has been deprecated since Docker 20 and is scheduled for removal in the next major release",
        "COPY runs significantly faster than ADD when the build host is running Windows containers natively",
        "ADD lacks support for the --chown flag, while COPY supports setting file ownership at copy time",
      ],
      correct: 0,
    },
    {
      q: "Multi-stage builds support COPY --from=<stage> to...",
      a: [
        "Copy a specific file or compiled artifact from a previous stage into the current final image",
        "Add inline comments to the Dockerfile that survive into the runtime container's metadata layer",
        "Skip a stage entirely during the build process by referencing it without copying any files",
        "Mark a particular intermediate layer as cacheable across distinct Dockerfile build invocations",
      ],
      correct: 0,
    },
    {
      q: "Which is the BIGGEST cause of image bloat?",
      a: [
        
        "Tagging the same final image twice with different tags during a single build pipeline run of the CI job",
        "Using ENV variables to expose configuration to the running container at startup time of the process",
        "Adding a HEALTHCHECK directive that the container runtime invokes on a regular interval after startup",
        "Installing build toolchains in the runtime stage and not cleaning apt/yum caches afterward",
      
      ],
      correct: 3,
    },
    {
      q: "A HEALTHCHECK in Dockerfile is used to...",
      a: [
        "Let the runtime know when the container is healthy and ready to receive production traffic",
        "Verify the cryptographic signature of the image before launching any container from it again",
        "Pin the digest of the image so subsequent pulls always retrieve exactly the same bytes from a registry",
        "Enforce CPU limits at the container runtime layer by sampling cgroup statistics periodically",
      ],
      correct: 0,
    },
    {
      q: "Which is true about distroless / scratch base images?",
      a: [
        
        "They cannot run statically-linked binaries due to missing kernel ABI shim layers at runtime",
        "They include glibc and bash by default to make running typical interpreted programs trivial",
        "They have no package manager or shell, reducing attack surface (but making debugging harder)",
        "They are significantly larger than ubuntu:latest because they include extra security tooling",
      
      ],
      correct: 2,
    },
  ],

  // New Zealand — Kubernetes core: Pods, Deployments, Services
  "554": [
    {
      q: "Which is FALSE about Pods?",
      a: [
        "They share a network namespace and can communicate with each other over localhost connections trivially",
        "They are the smallest deployable unit that the Kubernetes scheduler manages and tracks in the cluster",
        "They are guaranteed to be rescheduled onto a new node automatically if the original node fails",
        "They can contain one or more containers that run side by side and share volumes between them in the Pod",
      ],
      correct: 2,
    },
    {
      q: "A Deployment's primary job is to...",
      a: [
        "Manage ReplicaSets to perform declarative rollouts and rollbacks of Pods over the cluster",
        "Provide DNS resolution for service names that other workloads in the cluster can address",
        "Expose ports outside the cluster so external clients can reach the running workload directly",
        "Mount persistent volumes into Pods for use by stateful workloads on dedicated nodes",
      ],
      correct: 0,
    },
    {
      q: "A ClusterIP Service is reachable from...",
      a: [
        "Anywhere on the public internet by default, with no additional ingress configuration needed",
        "Only from inside the cluster, via a stable virtual IP address and an accompanying DNS name",
        "Only from the same node where the backing Pod is currently running and serving requests",
        "Only from the kubectl proxy command running on an authenticated administrator's workstation",
      ],
      correct: 1,
    },
    {
      q: "Which Service type exposes a Pod via a per-node port?",
      a: [
        "ClusterIP, which assigns a virtual IP reachable only inside the cluster from other Pods",
        "NodePort, which opens a port on every node that forwards to the Service's backing Pods",
        "ExternalName, which returns a CNAME record pointing to an external DNS name from within the cluster",
        "Ingress, which provides an HTTP-aware reverse proxy in front of one or more backend Services",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about Deployments vs StatefulSets?",
      a: [
        "Deployments give pods random hashed names that change on every rollout of the workload",
        "StatefulSets give pods stable, predictable identities such as web-0, web-1, and web-2 indefinitely",
        "StatefulSets are the right fit for stateless API replicas that need to scale horizontally on demand",
        "StatefulSets pair each pod with a stable PersistentVolumeClaim for storage that persists across restarts",
      ],
      correct: 2,
    },
    {
      q: "Why does a Service typically not see new Pods immediately?",
      a: [
        "Endpoints and EndpointSlices are updated by the controller only as readiness probes succeed",
        "DNS TTL for service records defaults to a full week in modern Kubernetes installations everywhere",
        "Pods must be SSHed into by a cluster administrator and approved before joining a Service backend",
        "Services do not watch Pods at all and rely on manual configuration of every endpoint backend",
      ],
      correct: 0,
    },
    {
      q: "Which is true about a Pod's IP?",
      a: [
        
        "It is permanent for the entire lifetime of the Pod and never changes for any reason at all even on restart",
        "It can change on every restart or reschedule, so other clients should use the Service DNS instead",
        "It is identical to the IP address of the node where the Pod is currently scheduled to run on the cluster",
        "It is identical to the virtual IP of the Service that selects the Pod via its label selectors at admission",
      
      ],
      correct: 1,
    },
    {
      q: "What does selector matching govern in a Service?",
      a: [
        
        "Which node a Pod is scheduled to run on, based on label affinities defined on the Service",
        "Which container inside a multi-container Pod is considered the main one for traffic forwarding",
        "Which Pods are members of the Service via label match against each Pod's metadata",
        "Which namespace a Deployment lives in once it has been applied through kubectl by the operator",
      
      ],
      correct: 2,
    },
    {
      q: "Which is the role of kube-proxy on each node?",
      a: [
        
        "Scheduling Pods onto specific nodes based on resource requests and current cluster utilization",
        "Implementing Service virtual IPs via iptables, IPVS, or eBPF on the host networking stack",
        "Running the etcd database that stores all the cluster's persistent state for the control plane",
        "Mounting persistent volumes into Pods that request them through PersistentVolumeClaims",
      
      ],
      correct: 1,
    },
    {
      q: "Setting strategy: Recreate on a Deployment causes...",
      a: [
        
        "A blue/green deployment to be performed automatically by the Deployment controller in the cluster",
        "All old Pods to be killed before any new Pods are created, which causes a brief downtime window",
        "A canary deployment to be rolled out automatically with a configurable initial traffic percentage",
        "Pods to be evicted only at midnight in the cluster's local time zone, regardless of the deploy time",
      
      ],
      correct: 1,
    },
  ],

  // Papua New Guinea — Helm chart authoring and versioning
  "598": [
    {
      q: "values.yaml's primary role is to...",
      a: [
        
        "Store sensitive secrets in clear text intentionally so operators can easily review them by hand",
        "Define the cluster's RBAC roles, role bindings, and service account permissions in one place",
        "Track the history of deployed releases of every chart installed into the target cluster",
        "Provide default parameters that templates substitute into the generated Kubernetes manifests",
      
      ],
      correct: 3,
    },
    {
      q: "Which file declares chart name, version, and apiVersion?",
      a: [
        
        "Chart.lock, which records the resolved versions of any dependent subcharts at last update",
        "Chart.yaml, which contains all the top-level metadata about the chart itself",
        "templates/_helpers.tpl, which defines reusable named template fragments used across manifests",
        "values.schema.json, which defines a JSON Schema validating values supplied for the chart",
      
      ],
      correct: 1,
    },
    {
      q: "A 'subchart' is...",
      a: [
        
        "A deprecated chart format from Helm 2 that is no longer supported by the current Helm release branch",
        "A YAML alias used inside templates to refer to a shared block of manifest configuration in the chart",
        "A chart declared as a dependency in Chart.yaml that ships alongside the parent chart in releases",
        "A Helm hook that runs exactly once before any other templates are rendered during the chart install process",
      
      ],
      correct: 2,
    },
    {
      q: "helm upgrade --install differs from helm install by...",
      a: [
        
        "Forcing a brand new release name to be generated each time, regardless of any existing releases",
        "Idempotently installing or upgrading the release based on whether it already exists in the cluster",
        "Skipping schema validation entirely so that invalid values can still be applied to the cluster",
        "Disabling all Helm hooks for the duration of the operation, including pre-install and post-install",
      
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about Helm 3?",
      a: [
        "Tiller has been removed entirely, so Helm now operates as a client-only tool against the cluster",
        "Release information is stored as Kubernetes Secrets in the same namespace as the deployed release",
        "Helm 3 still uses Tiller in the cluster for managing release state and applying chart manifests",
        "Helm 3 supports OCI registries for pushing and pulling chart artifacts the same as container images",
      ],
      correct: 2,
    },
    {
      q: "values.schema.json is used to...",
      a: [
        
        "Compress the chart archive when packaging it for distribution to an internal chart registry server",
        "Validate user-provided values against a JSON Schema at render time before applying any resources",
        "Store sensitive secrets that the chart needs at install time but cannot ship in plaintext templates",
        "Define CustomResourceDefinitions that the chart's templates depend on for their resource schemas",
      
      ],
      correct: 1,
    },
    {
      q: "Which is a typical risk of overusing template helpers?",
      a: [
        
        "TLS between the Helm CLI and the Kubernetes API server stops functioning once helpers are added to any chart",
        "Charts can no longer be packaged into the standard .tgz format used by Helm registries everywhere on the internet",
        "Charts become unreadable, and small infrastructural changes turn into Go-template puzzles to debug",
        "Releases cannot be rolled back to prior revisions once a chart relies on any template helper file at all",
      
      ],
      correct: 2,
    },
    {
      q: "helm rollback restores...",
      a: [
        
        "Container images referenced by the chart back to a previous tag value automatically at the registry",
        "The cluster's etcd snapshot from a point in time, including resources that were never managed by Helm",
        "The state of all PersistentVolumes referenced by the chart to their prior contents and access modes",
        "The previous release revision and its corresponding manifests as they were applied to the cluster",
      
      ],
      correct: 3,
    },
    {
      q: "Chart versioning convention is...",
      a: [
        "Semantic versioning for the chart; appVersion separately tracks the wrapped app's version string",
        "Date-based versioning only, like 2024.01.15, so chart versions correspond directly to release dates",
        "Git SHA values are used as the chart version, with no requirement for monotonic ordering at all",
        "Auto-incremented integers only, starting at one and increasing by one for every released revision",
      ],
      correct: 0,
    },
    {
      q: "A chart hook 'pre-install' runs...",
      a: [
        "Before the main release manifests are applied to the cluster, useful for one-time setup tasks",
        "After the release is deleted from the cluster, performing any cleanup that the chart requires",
        "On every reconciliation loop of the cluster's controllers, even when nothing has actually changed",
        "Only while running helm lint locally on the chart, never against any real Kubernetes cluster instance",
      ],
      correct: 0,
    },
  ],

  // Fiji — Infrastructure as Code (Terraform / ARM)
  "242": [
    {
      q: "Terraform state's most critical property is...",
      a: [
        
        "It speeds up plan operations by caching the latest schema of every provider used in the config",
        "It maps real-world resources to your configuration; if it is lost, hand-recovery is required",
        "It validates HCL syntax before any apply is performed against the configured target cloud platform",
        "It encrypts cloud credentials at rest so they never leave the Terraform working directory unencrypted",
      
      ],
      correct: 1,
    },
    {
      q: "Why is remote state with locking recommended?",
      a: [
        "It prevents concurrent applies from racing and corrupting the shared state file in the backend",
        "It removes the need to configure any cloud credentials at all on the developer's local machine",
        "It enforces semantic versioning across all Terraform modules referenced by the root configuration",
        "It is significantly faster than local state when running terraform plan against a small configuration",
      ],
      correct: 0,
    },
    {
      q: "Terraform 'plan' shows...",
      a: [
        
        "Container image digests for every image referenced by Kubernetes resources in the configuration",
        "Pricing for the resources that would be created if the configuration were applied to the cloud",
        "Cluster autoscaling history for any compute resources that are managed by the configuration",
        "The diff between desired (HCL) and current state, indicating exactly what apply would change",
      
      ],
      correct: 3,
    },
    {
      q: "Which is FALSE about Terraform modules?",
      a: [
        "They package reusable resource bundles that can be invoked multiple times with different inputs",
        "Modules can take input variables and emit outputs consumed by their callers in the configuration",
        "Modules can call provider blocks of arbitrary other clouds without any configuration whatsoever",
        "Modules can be published and versioned in registries for use across teams and organizations",
      ],
      correct: 2,
    },
    {
      q: "ARM / Bicep templates differ from Terraform in that...",
      a: [
        
        "They cannot be used to deploy Azure resources because Microsoft removed support several releases ago",
        "They are Azure-native and deployed by Azure's engine; Terraform is cloud-agnostic with its own state",
        "They use an imperative programming model rather than declarative configuration like Terraform does",
        "They have no parameters and must be regenerated from scratch for every environment in the platform",
      
      ],
      correct: 1,
    },
    {
      q: "terraform import is used to...",
      a: [
        "Bring an existing real resource under Terraform management (state only; HCL must be written separately)",
        "Convert ARM templates into HCL configuration files automatically with no further manual editing required",
        "Generate provider documentation from the configuration files in the current working directory of the user",
        "Push the local Terraform state file to a Git repository for backup and version control purposes",
      ],
      correct: 0,
    },
    {
      q: "Which is a common IaC anti-pattern?",
      a: [
        
        "Using modules to encapsulate reusable patterns across multiple environments and team boundaries cleanly",
        "Manually mutating cloud resources outside Terraform, causing drift between desired and actual state",
        "Pinning provider versions in the configuration so that plans are reproducible across machines and CI runs",
        "Reviewing terraform plan output in pull requests before merging changes to the main branch of the repository",
      
      ],
      correct: 1,
    },
    {
      q: "A drift detection workflow typically...",
      a: [
        
        "Updates the state file from the cloud blindly, accepting any out-of-band changes as the new baseline",
        "Runs terraform apply silently in the background without notifying anyone of the operations performed",
        "Runs terraform plan on a schedule and alerts when current state has diverged from the desired state",
        "Reformats HCL files only, applying the canonical style rules without inspecting any resource state",
      
      ],
      correct: 2,
    },
    {
      q: "Which is TRUE about Bicep vs ARM JSON?",
      a: [
        
        "Bicep is unrelated to ARM and uses its own deployment engine that bypasses ARM entirely on every push",
        "Bicep is a domain-specific language that transpiles to ARM JSON with a much cleaner authoring syntax",
        "Bicep replaces Terraform for deployments into Amazon Web Services across all supported AWS regions",
        "ARM JSON cannot actually be deployed by Azure and exists only as historical documentation reference",
      
      ],
      correct: 1,
    },
    {
      q: "Why are workspaces a sometimes-misused Terraform feature?",
      a: [
        
        "Workspaces have been deprecated since Terraform 1.0 and produce a warning on every use of the command",
        "Treating workspaces as full environments hides per-env configuration behind a single state and config",
        "Workspaces store all cloud credentials in clear text in a globally readable location on the local disk",
        "Workspaces cannot share modules between them, forcing every workspace to maintain its own module copy",
      
      ],
      correct: 1,
    },
  ],

  // Solomon Islands — GitOps with Argo CD or Flux
  "090": [
    {
      q: "The core principle of GitOps is...",
      a: [
        
        "Helm is forbidden because it introduces templating that is incompatible with the GitOps reconciler model anywhere",
        "Kubernetes manifests are generated on-demand by Slack slash commands and applied through chat ops bots in CI",
        "All deployments must use the blue/green deployment strategy regardless of the workload's actual requirements",
        "Git is the source of truth for desired state; an operator reconciles cluster state toward it continuously",
      
      ],
      correct: 3,
    },
    {
      q: "Argo CD's sync mode 'auto-sync with self-heal' means...",
      a: [
        
        "Pull requests targeting the manifests branch are auto-merged after passing the configured status checks",
        "Pods are forcefully restarted every hour to ensure they always pick up the latest configuration values",
        "The cluster autoscaler is triggered on every commit to the git repository regardless of resource needs",
        "Live drift from git is automatically reverted by reapplying the desired manifests from the source repo",
      
      ],
      correct: 3,
    },
    {
      q: "Which is FALSE about GitOps?",
      a: [
        "Rollback is equivalent to a git revert of the offending commit on the manifests branch in the repository for the cluster",
        "Manual kubectl edits on the live cluster are encouraged as a fast way to apply temporary hotfixes in prod",
        "Audit trails come naturally from the git commit history of the repository holding the desired state of the cluster",
        "Pull-based reconciliation avoids the need to expose the cluster API server outwardly to CI pipelines or external hosts",
      ],
      correct: 1,
    },
    {
      q: "Flux's reconciliation is...",
      a: [
        
        "Cron-only and runs nightly, applying any accumulated changes once per day during a configured maintenance window",
        "Push-only from the CI runner via kubectl apply, requiring the cluster API to be reachable from CI hosts everywhere",
        "Pull-based: agents inside the cluster fetch desired state from git, requiring no inbound exposure from CI",
        "Manual and driven entirely through GitHub Issues that maintainers triage and resolve at their own leisure each week",
      
      ],
      correct: 2,
    },
    {
      q: "Sealed Secrets / SOPS solve which GitOps problem?",
      a: [
        
        "Renaming branches automatically when a new convention is adopted across the entire organization's repos",
        "Compressing git repositories so that very large manifest histories take less disk space on developer machines",
        "Storing secrets encrypted in git so that only the target cluster can decrypt them at apply time",
        "Synchronizing time across nodes in the cluster so that reconciler loops run at exactly the same moment",
      
      ],
      correct: 2,
    },
    {
      q: "App-of-apps pattern in Argo CD means...",
      a: [
        "One Argo Application references many other Applications, bootstrapping the entire cluster from one entry",
        "An application running in the cluster calls another application over HTTP using the Argo CD REST API",
        "A circular dependency between two Argo Applications that reference each other endlessly without resolving",
        "A YAML alias inside a single Application manifest that references another field of the same document",
      ],
      correct: 0,
    },
    {
      q: "Which is a TRUE statement about progressive delivery + GitOps?",
      a: [
        
        "They cannot coexist in the same cluster due to fundamental incompatibilities between their reconcilers",
        "GitOps philosophically forbids canary deployments because they introduce out-of-band traffic shaping",
        "Progressive delivery completely replaces GitOps as the source-of-truth model for cluster configuration",
        "Argo Rollouts or Flagger work alongside the GitOps operator to drive canary or blue-green strategies",
      
      ],
      correct: 3,
    },
    {
      q: "GitOps's biggest organizational benefit is...",
      a: [
        
        "Lower cluster bills automatically, because GitOps reconcilers strip unused resources from the cluster nightly",
        "A single auditable changelog: every cluster state change goes through pull request review before applying",
        "Removing the need for TLS everywhere, because git's cryptographic commit hashes substitute for transport security",
        "Skipping all tests in the deployment pipeline, since the git source of truth is assumed to be correct by review",
      
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about repos for GitOps?",
      a: [
        "Splitting the application code from its manifests avoids deploy loops triggered by automated commits to manifests",
        "Maintaining one monorepo per cluster is strictly forbidden by every mainstream GitOps tool's documentation",
        "Environment-per-branch and environment-per-directory are both common, well-documented organizational patterns",
        "Manifests should ultimately come from version-controlled YAML, Kustomize overlays, or Helm chart sources",
      ],
      correct: 1,
    },
    {
      q: "Drift detection differs from sync in that...",
      a: [
        
        "Drift detection applies only to storage resources, while sync applies only to compute resources in the cluster",
        "They are synonyms for the same operation and the Argo CD documentation uses the two terms interchangeably",
        "Drift detection alerts when actual cluster state differs from desired state; sync brings them together",
        "Drift detection runs only after a human operator manually approves it through the management web interface",
      
      ],
      correct: 2,
    },
  ],

  // Vanuatu — CI/CD pipelines
  "548": [
    {
      q: "Which is FALSE about CI/CD?",
      a: [
        "Continuous Integration aims at fast, automatic feedback on every change pushed by every developer",
        "Continuous Delivery makes every change deployable to production, even if it is not auto-deployed",
        "Continuous Deployment requires manual approval before every production release without exception",
        "Trunk-based development pairs well with CI because short-lived branches reduce integration friction",
      ],
      correct: 2,
    },
    {
      q: "Pipeline 'fail fast' typically means...",
      a: [
        
        "Always cancel jobs the moment they are queued, regardless of what they would have done if executed",
        "Run cheap quick checks (lint, unit tests) before expensive ones (e2e, deploy) so failures surface early",
        "Skip running tests entirely on green builds, since green builds are presumed to need no further checking",
        "Use only one self-hosted runner for the entire pipeline so that bottlenecks become immediately visible",
      
      ],
      correct: 1,
    },
    {
      q: "Which is the SAFEST way to handle deploy credentials in CI?",
      a: [
        "Store them in plaintext configuration files inside the repository for easy access by every CI job",
        "Use the CI's secret store or OIDC-issued short-lived workload credentials scoped to each pipeline run",
        "Hardcode them directly in scripts inside the repository so every contributor can run deploys locally",
        "Print them to logs occasionally for traceability, redacting only when an audit comes around the corner",
      ],
      correct: 1,
    },
    {
      q: "A 'monorepo' CI's biggest scaling pain is...",
      a: [
        "Building or testing the whole repo on every change instead of only the impacted projects and their dependents",
        "Cloning the repository is slow at the start of every job, which dominates total pipeline runtime in monorepos",
        "Running tests in parallel becomes impossible because the test runner cannot partition across multiple projects",
        "Deploying any artifact at all becomes impossible because the monorepo build produces too many outputs at once",
      ],
      correct: 0,
    },
    {
      q: "Environments + approvals in pipelines exist to...",
      a: [
        
        "Avoid the use of YAML in pipeline definitions, which is the underlying motivation for the approvals feature",
        "Encrypt the pipeline's job logs so that sensitive build output is hidden from anyone but the pipeline owner",
        "Disable parallelism within the pipeline so that jobs run strictly one at a time in deterministic order",
        "Require explicit human sign-off and gate access to higher-risk environments like staging and production",
      
      ],
      correct: 3,
    },
    {
      q: "Caching dependencies in CI should be keyed by...",
      a: [
        
        "The CI runner's operating system name only, which is too coarse and produces cache poisoning across projects",
        "The current date in a year-month-day format so that caches expire automatically at midnight every day",
        "The branch name alone, which causes every long-lived branch to maintain its own diverging dependency cache",
        "A hash of lockfiles (package-lock.json, yarn.lock, go.sum) for deterministic and safe cache key reuse",
      
      ],
      correct: 3,
    },
    {
      q: "Build reproducibility implies...",
      a: [
        
        "Builds use random seeds for any operation that involves nondeterministic file ordering or randomization",
        "Builds always succeed every time they are run, regardless of the inputs supplied by the source repository",
        "Builds run extremely fast on every machine, well under one minute end-to-end including all setup steps",
        "Same inputs produce the same artifact bit-for-bit (or very close), which aids caching and audit trails",
      
      ],
      correct: 3,
    },
    {
      q: "Which is a typical CD smoke test?",
      a: [
        
        "A black-box penetration test performed by an external security firm during every single deploy to staging or production",
        "A full multi-hour soak test that runs synthetic traffic continuously against production from many geographic regions",
        "Mutation testing that runs after every deploy to confirm that the test suite catches the planted mutations as expected",
        "A small set of high-signal checks against the freshly deployed environment to confirm basic health and readiness",
      
      ],
      correct: 3,
    },
    {
      q: "Flaky tests are MOST damaging because...",
      a: [
        
        "They cause container image bloat by leaving large temporary files around between test invocations in CI",
        "They consistently speed up overall test runtime by allowing the runner to skip them after the first retry",
        "They erode trust in the pipeline and lead developers to merge on red, assuming failures are spurious",
        "They force the team to adopt Helm for deployments, which is the only tool capable of avoiding flaky tests",
      
      ],
      correct: 2,
    },
    {
      q: "Which deploy step is the GREATEST source of post-merge surprise?",
      a: [
        
        "Pushing tagged container images to the internal registry after the build job has successfully completed",
        "Linting commands that run as part of the pipeline and emit warnings about style violations in the source",
        "Running unit tests in parallel across multiple shards on the same CI runner during the build phase of CI",
        "Long-running database migrations that are not gated and run lockstep with the deploy in production",
      
      ],
      correct: 3,
    },
  ],

  // Samoa — Blue-Green, Canary, Rolling updates
  "882": [
    {
      q: "Rolling updates replace Pods...",
      a: [
        "All at once with a single atomic switchover, leaving no period of mixed-version Pods running together",
        "Gradually batch by batch, governed by maxUnavailable and maxSurge settings on the Deployment spec",
        "Only at midnight in the cluster's local timezone, regardless of when the rollout was actually initiated",
        "Only with manual approval per Pod, requiring a cluster admin to click through each replacement individually",
      ],
      correct: 1,
    },
    {
      q: "Blue/green deployments require...",
      a: [
        
        "Half the normal resources of a typical deployment, since blue and green share the same compute footprint exactly",
        "Capacity for both versions to run simultaneously and a routing switch to send traffic to the new environment",
        "No load balancer at all, since the cutover happens at the DNS layer with TTLs reduced to a few seconds for cutover",
        "No database compatibility between versions, since the new schema is created fresh during every cutover automatically",
      
      ],
      correct: 1,
    },
    {
      q: "A canary deploy is BEST when...",
      a: [
        
        "You want to deploy without any health checks at all, relying purely on user complaints to detect any regressions",
        "You want to remove the option of rollback entirely so that the team is forced to fix forward in production",
        "You want both versions of the workload to remain live forever, splitting traffic at a fixed percentage indefinitely",
        "You want to expose a small slice of real traffic to the new version and validate before ramping it up",
      
      ],
      correct: 3,
    },
    {
      q: "Which is FALSE about blue/green?",
      a: [
        "Instant cutover and instant rollback are available because traffic can be switched back to the previous env quickly",
        "Costs roughly 2x resources during the deployment window because both environments run concurrently for some time",
        "Always cheaper than rolling updates because blue/green never requires extra capacity beyond a single environment's",
        "Database schema must remain backwards-compatible across both versions, otherwise rollback is no longer truly instant",
      ],
      correct: 2,
    },
    {
      q: "maxUnavailable in a rolling update controls...",
      a: [
        "How many Pods may be unavailable below the desired replica count at any point during the rollout in progress",
        "How many in-flight client connections may be dropped during the rollout before the deployment is rolled back",
        "How many TLS certificates may be allowed to expire during the rollout window without aborting the deployment",
        "How many separate namespaces are involved in the rollout when the workload spans multiple Kubernetes namespaces",
      ],
      correct: 0,
    },
    {
      q: "Automated canary analysis tools (Flagger, Argo Rollouts) typically...",
      a: [
        
        "Encrypt all the deployment's secrets at rest in the cluster's etcd store before any canary traffic shifting occurs",
        "Run full integration tests against production from CI, executing thousands of scenarios on every canary promotion step",
        "Reformat YAML files in the GitOps repository so that promoted versions follow the team's preferred style consistently",
        "Compare RED/USE metrics or business SLIs between baseline and canary, automatically promoting or aborting the rollout",
      
      ],
      correct: 3,
    },
    {
      q: "Which is the WORST scenario to use blue/green?",
      a: [
        "Stateful services with long-lived persistent connections that do not migrate cleanly across an environment swap",
        "Stateless web applications with fully idempotent endpoints and no in-flight per-request state held in memory",
        "Short-lived worker processes with no in-flight state that simply pick up work items from a shared queue when ready",
        "Static sites with no backend at all that are served as a set of immutable files from an edge CDN cache layer",
      ],
      correct: 0,
    },
    {
      q: "Database changes for safe rollouts typically use...",
      a: [
        
        "Lock the whole database exclusively during the deploy so that no requests can be served while the migration runs",
        "Drop and recreate the table on every deploy so that there is no risk of stale data from previous schemas remaining",
        "Expand-contract: add new columns, deploy code that reads and writes both, then remove old columns after release",
        "Skip migrations entirely and instead let the application detect schema mismatches at runtime and adapt on the fly",
      
      ],
      correct: 2,
    },
    {
      q: "Which is TRUE about canary metrics?",
      a: [
        "They should be high-signal SLIs (error rate, latency) and traffic to the canary must be representative of baseline",
        "Internal team feedback in chat channels is sufficient to gauge whether the canary is healthy enough to promote forward",
        "Any drop in CPU usage on the canary is a clear sign of problems and should trigger an immediate automatic rollback",
        "Testing should only be performed in production with synthetic load generated from inside the same cluster as the canary",
      ],
      correct: 0,
    },
    {
      q: "A common rollback pitfall in rolling updates is...",
      a: [
        
        "Centralized logs are missing from the rollback window because logging was paused during the rollout's first stage",
        "Pods of the new version come back online too quickly, before the load balancer health check has time to verify them",
        "DNS TTLs configured on the Service's external endpoint are set too low, causing clients to resolve to stale addresses",
        "The new version has already written data in an incompatible format, so rolling back the code is not enough by itself",
      
      ],
      correct: 3,
    },
  ],

  // Tonga — Chaos Engineering
  "776": [
    {
      q: "Chaos Engineering's core idea is to...",
      a: [
        "Cause arbitrary outages without warning to punish teams that have been careless with their reliability practices",
        "Inject controlled failures to validate that the system handles them as designed and matches its hypothesis",
        "Run penetration tests against production systems without informing the on-call team about the scope of activity",
        "Replace integration tests entirely with random failure injection as the primary way to gain confidence in the system",
      ],
      correct: 1,
    },
    {
      q: "A 'steady-state hypothesis' is...",
      a: [
        
        "A specific type of incident in which the system's monitoring shows a flat line on the dashboards for an extended period",
        "A static load profile generated by a load testing tool to represent the typical traffic pattern of the system at peak",
        "A configuration file describing the desired baseline of resource utilization across the workloads in the platform",
        "A measurable definition of normal system behavior that the experiment expects to remain unchanged throughout the run",
      
      ],
      correct: 3,
    },
    {
      q: "Blast radius means...",
      a: [
        
        "The physical radius of the data center in meters, used to compute the maximum failure domain of a single incident",
        "The CPU cost of the experiment, measured in core-seconds consumed by the fault injection process during the run",
        "The scope of users or systems exposed to the experiment, which should be minimized before broadening the test",
        "The time it takes for the system to recover from the experiment fully, measured from fault injection to steady state",
      
      ],
      correct: 2,
    },
    {
      q: "Which is FALSE about chaos experiments?",
      a: [
        "They should be repeatable so that the team can re-run them after fixes to validate that the regression is gone",
        "They should have a clear hypothesis that captures the team's prediction of how the system will respond to the fault",
        "They should be run without an abort button or kill switch so that the experiment cannot be stopped mid-execution",
        "They should be paired with rich observability so that the team can tell exactly how the system reacted to the fault",
      ],
      correct: 2,
    },
    {
      q: "Game days are...",
      a: [
        
        "Quarterly performance reviews for site reliability engineers based on incidents they personally handled during the prior period",
        "Office-wide hackathons during which engineers can work on any reliability project they personally like for one or two full days",
        "Marketing events where the product team presents new reliability features to prospective customers in the field at trade shows",
        "Scheduled, scoped sessions where teams practice incident response against intentional faults injected into the system",
      
      ],
      correct: 3,
    },
    {
      q: "Chaos Monkey originally targeted...",
      a: [
        "Randomly terminating EC2 instances in production to enforce resilience against unexpected single-host failures",
        "Encrypting S3 buckets that had been left unencrypted by application teams to enforce baseline data security rules",
        "Throttling SQS queues to test downstream consumer backoff behavior under sustained backpressure on the producer",
        "Disabling DNS resolution on selected nodes in the cluster to test how applications respond to name resolution failures",
      ],
      correct: 0,
    },
    {
      q: "Why is observability a prerequisite?",
      a: [
        
        "Because chaos engineering is regulated by compliance frameworks that mandate detailed observability on every experiment run",
        "Without rich metrics, traces, and logs, you cannot tell if the steady-state hypothesis was violated or what actually changed",
        "Because TLS handshakes during fault injection fail at a higher rate without observability infrastructure being in place first",
        "Because Helm charts that ship the chaos tooling have a hard dependency on the observability stack being installed first",
      
      ],
      correct: 1,
    },
    {
      q: "Which is a SOUND chaos experiment to run first?",
      a: [
        
        "Delete the entire production database without any prior coordination with the on-call team or the data engineering org",
        "Add 50ms of additional latency to a single non-critical downstream dependency inside a small canary in production",
        "Disable IAM globally across every account in the organization at once to validate the failure recovery procedure for IAM",
        "Revoke all TLS certificates issued by the internal CA simultaneously to test whether services can rotate them automatically",
      
      ],
      correct: 1,
    },
    {
      q: "Resilience patterns validated by chaos experiments include...",
      a: [
        
        "Only DNS round-robin between healthy backends, which is presumed to handle every failure mode the system might encounter",
        "Only structured logging at a sufficiently verbose level to capture every operation that the application performs in any state",
        "Timeouts, retries with exponential backoff, circuit breakers, bulkheads, and graceful degradation paths under partial failure",
        "Only TLS pinning between every pair of services in the cluster, which is presumed to prevent every relevant failure mode",
      
      ],
      correct: 2,
    },
    {
      q: "Which best describes the cultural pre-requisite for chaos?",
      a: [
        "Blameless post-incident learning; otherwise teams will hide problems rather than expose them to the rest of the organization",
        "Skipping standups during chaos game days so that engineers have uninterrupted time to focus on running the experiments themselves",
        "Pay-per-incident bonuses that reward engineers individually for the number of incidents they personally resolved during the quarter",
        "Forbidding on-call rotations entirely, since chaos engineering itself is supposed to subsume the need for human operators on call duty",
      ],
      correct: 0,
    },
  ],

  // Kiribati — Prometheus & Grafana
  "296": [
    {
      q: "Prometheus's data collection model is...",
      a: [
        "Push-based: agents inside the workload push metrics to a central Prometheus API at a configurable interval",
        "Pull-based: Prometheus scrapes /metrics endpoints exposed by targets on a configurable interval everywhere",
        "Polling DNS records on each target host periodically and translating their contents into time series data",
        "Tailing kernel ring buffers on each node in the cluster and converting kernel events into stored time series",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about PromQL?",
      a: [
        "It supports rate() over counters to compute per-second rates of increase across a configurable lookback window for queries",
        "histogram_quantile() estimates percentiles from histogram buckets exposed by the instrumented application code during scrapes",
        "Labels enable filtering and aggregation across many dimensions of the same underlying metric in flexible, expressive ways",
        "It can run arbitrary SQL JOINs across remote databases, federating time series data with rows in operational stores",
      ],
      correct: 3,
    },
    {
      q: "Which is the BIGGEST cardinality risk?",
      a: [
        "Using high-cardinality labels (e.g. user_id, request_id) on metrics, which explodes the unique time series count",
        "Using counter metrics instead of gauges, since counters retain more historical data than gauges by default",
        "Scrape intervals over 15 seconds, which leads to gaps in the recorded data and degrades alerting accuracy substantially",
        "Storing all the time-series data in the write-ahead log instead of in the long-term immutable on-disk block format",
      ],
      correct: 0,
    },
    {
      q: "Recording rules in Prometheus are used to...",
      a: [
        "Precompute frequently used (and expensive) PromQL expressions and store the results as new time series for reuse",
        "Encrypt the on-disk metrics database so that sensitive metrics cannot be read by anyone with file system access",
        "Replace alerting rules entirely by automatically translating any defined alert into an equivalent recording rule",
        "Trigger CI build jobs whenever a particular metric exceeds the threshold defined in the recording rule configuration",
      ],
      correct: 0,
    },
    {
      q: "Alertmanager is responsible for...",
      a: [
        "Routing, silencing, deduplicating alerts and dispatching them to receivers (email, Slack, PagerDuty)",
        "Scraping metrics from instrumented applications across the cluster on a configurable interval like Prometheus itself",
        "Running PromQL queries against the live time-series database to generate the data that fills out alert notifications",
        "Drawing the graphs that appear on the Grafana dashboards that users open during incidents and routine reviews",
      ],
      correct: 0,
    },
    {
      q: "Which is true about counters vs gauges?",
      a: [
        
        "Counters can decrease arbitrarily over their lifetime, just like gauges, with no semantic distinction between the two",
        "Counters monotonically increase (resetting only on process restart); gauges may go up and down freely over time",
        "Gauges are strictly monotonic and must only ever increase, while counters can move in either direction at any time",
        "Counters and gauges are the same underlying metric type and the Prometheus library treats them identically in storage",
      
      ],
      correct: 1,
    },
    {
      q: "A histogram in Prometheus stores...",
      a: [
        
        "Just the minimum and maximum observed value over the interval, with no information about the median or percentiles",
        "Just averages across the scrape interval, with no information preserved about the distribution of the observations",
        "Just the most recent observed value, replacing any prior value on every scrape that produces a new observation",
        "Bucket counts plus _count and _sum, enabling percentile estimation via histogram_quantile() at query time later",
      
      ],
      correct: 3,
    },
    {
      q: "Why is rate() preferred over irate() for alerting?",
      a: [
        
        "The irate() function does not exist in PromQL and is just a common misspelling of the rate() function in documentation",
        "rate() smooths over the configured lookback window and is therefore less prone to single-scrape jitter at evaluation time",
        "rate() executes significantly faster than irate() at query time, which matters for evaluating many alerting rules in a row",
        "irate() ignores counter resets, which makes it unsuitable for any workload whose process restarts during the scrape interval",
      
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about Grafana?",
      a: [
        "It supports many distinct data sources, including Prometheus, InfluxDB, Loki, and many SQL and NoSQL databases out of the box",
        "It provides templated variables for dashboards so that one dashboard can be parameterized across many similar services or instances",
        "It replaces the metrics storage backend entirely, so installing Grafana removes the need to run Prometheus at all in any cluster",
        "It supports alerting on queries and annotations on graphs so that operators can mark significant events on the time axis of charts",
      ],
      correct: 2,
    },
    {
      q: "When alerts fire excessively, the FIRST thing to revisit is...",
      a: [
        
        "Disable Alertmanager entirely until the team has fully reorganized its on-call rotation around quieter notification channels",
        "Alert on symptoms (error rate, saturation) instead of low-level causes; tune thresholds based on realistic service SLOs",
        "Increase the scrape interval to 60 minutes so that there are fewer data points available to trigger spurious alerts in a row",
        "Delete all the existing Grafana dashboards so that engineers cannot become distracted by the metrics that drive the alerts",
      
      ],
      correct: 1,
    },
  ],

  // Micronesia — Centralized logging (ELK/EFK)
  "583": [
    {
      q: "EFK differs from ELK by replacing...",
      a: [
        "Elasticsearch with Fluentd as the storage and indexing backend for centralized log data in the cluster",
        "Logstash with Fluentd (or Fluent Bit) for log forwarding and processing between agents and the indexer",
        "Kibana with Fluentd as the visualization and exploration tool for indexed logs across the entire stack",
        "Filebeat with Elasticsearch for the lightweight log shipper component running on each host in the cluster",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about structured logging?",
      a: [
        "Keys and values let you query and aggregate without resorting to fragile regex matching on free-form text",
        "JSON lines are a common format and many log shippers support it natively without additional configuration",
        "Free-form text log messages are easier to query than structured JSON because regex is more expressive than queries",
        "Consistent field names across services are valuable because they let the team build dashboards that work everywhere",
      ],
      correct: 2,
    },
    {
      q: "Index sharding in Elasticsearch should be sized by...",
      a: [
        "Target shard size (typically 10-50 GB) and write/read throughput, not the number of nodes in the cluster alone",
        "One shard per CPU core on every node in the cluster, regardless of the actual data volume that the index will hold",
        "One shard per Pod in the cluster, so that each application Pod has its own dedicated shard for its log data only",
        "One shard per minute of wall-clock time, so that data from each minute is isolated for retention and deletion policies",
      ],
      correct: 0,
    },
    {
      q: "A common production pitfall is...",
      a: [
        
        "Adding correlation IDs to log lines so that a request can be traced through multiple services and stages of execution",
        "Using JSON formatters for all log output, which makes log lines bigger and harder to parse than plain text would be",
        "Logging at DEBUG level in hot paths in production, drowning the cluster's log storage and the team's monthly budget",
        "Setting log retention to a defined window so that old data is automatically expired and disk usage stays predictable",
      
      ],
      correct: 2,
    },
    {
      q: "ILM (Index Lifecycle Management) in Elasticsearch handles...",
      a: [
        "Hot, warm, cold, freeze, and delete phases over time per index pattern, automatically transitioning data through tiers",
        "Encryption at rest of all the data stored on disk on every node that participates in the configured index lifecycle",
        "Cluster scaling decisions, automatically adding or removing data nodes from the cluster based on overall index growth",
        "TLS certificate rotation for the HTTPS endpoints exposed by the Elasticsearch cluster to external authenticated clients",
      ],
      correct: 0,
    },
    {
      q: "Which agent is LIGHTEST and runs as a DaemonSet to ship container logs?",
      a: [
        "Logstash, which is a heavyweight JVM-based aggregation pipeline that includes a rich plugin ecosystem for transformations",
        "Fluent Bit (or Filebeat), which is purpose-built to be a tiny resource footprint log shipper agent for container hosts",
        "Kibana, which is the visualization web application traditionally bundled alongside Elasticsearch in the standard ELK stack",
        "Elasticsearch, which is the underlying search and analytics engine that stores all indexed log data in the deployed stack",
      ],
      correct: 1,
    },
    {
      q: "A grok pattern is used in Logstash to...",
      a: [
        
        "Compress incoming log lines using a streaming compression algorithm before they are written into the on-disk indices",
        "Encrypt the contents of specific fields within a log document before indexing it into Elasticsearch for storage at rest",
        "Parse unstructured text into structured fields using regex-based patterns with named capture groups for each field",
        "Mask password and PII values inside the indexed log documents based on a configurable set of detection rules in the pipeline",
      
      ],
      correct: 2,
    },
    {
      q: "Which is the BEST way to correlate logs to a request across services?",
      a: [
        
        "Match timestamps approximately across services and hope that clock skew between hosts is small enough not to confuse the join",
        "Propagate a trace or correlation ID in request headers and emit that same ID in every log line written by each service",
        "Sort the logs from each service by the user agent string that appeared in the request and group entries that match exactly",
        "Compare the source IP address of the request across each service and assume that identical addresses mean the same request",
      
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about Kibana?",
      a: [
        "It can build dashboards and visualizations on indices stored in Elasticsearch with rich aggregations and filters in the UI",
        "It supports Discover, an interactive interface for exploring log documents and building queries directly from observed fields",
        "It is the storage layer for logs and replaces Elasticsearch entirely whenever it is deployed alongside it in the same cluster",
        "It supports alerting on queries that match newly indexed documents matching a particular filter or aggregation in real time",
      ],
      correct: 2,
    },
    {
      q: "Log retention should be driven by...",
      a: [
        "Operational, security, and legal/regulatory requirements, not just by how much spare disk space the cluster happens to have",
        "Whatever the default retention setting happens to be in the log storage system's installation manifests for this release",
        "The CI runtime expectations of the team responsible for the workloads producing the logs in the cluster across environments",
        "The TLS certificate lifetime configured on the log shipper agents, which serves as a natural rotation boundary for archive data",
      ],
      correct: 0,
    },
  ],

  // Palau — Secrets management
  "585": [
    {
      q: "Why are short-lived dynamic credentials preferred over long-lived static ones?",
      a: [
        "They auto-expire, so leaked credentials have a small blast radius and rotation is automatic by design of the system",
        "They are encrypted in transit while static credentials are sent in plaintext over every available network connection always",
        "They use significantly fewer characters than static credentials, which makes them easier to handle in configuration files",
        "Only short-lived dynamic credentials support being checked against the IAM service for the corresponding cloud provider",
      ],
      correct: 0,
    },
    {
      q: "Which is the SAFEST way for an app in Kubernetes to access a secret store?",
      a: [
        "Hardcode root tokens directly in environment variables that are set on the Pod's spec at the time of deployment to the cluster",
        "Workload identity (IRSA, Workload Identity) authenticates the Pod via its service account, requiring no static credentials",
        "Mount the secret manager's master key into the Pod via a hostPath volume that is shared with every workload in the namespace",
        "Embed the credentials directly inside the container image during the build process so they travel with the image to deployment",
      ],
      correct: 1,
    },
    {
      q: "Vault's 'dynamic secrets' for databases work by...",
      a: [
        "Issuing per-request short-lived database credentials and revoking them automatically when the lease expires",
        "Storing a single shared database password forever and rotating it manually whenever the security team decides to do so",
        "Encrypting the entire database at rest with a Vault-managed key and intercepting all reads and writes through Vault itself",
        "Tunneling all database traffic through a Vault-managed proxy so that the application never sees the raw database connection",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about secrets in git?",
      a: [
        "They should never be committed in plaintext, regardless of how short the secret is or how soon it will be rotated",
        "Sealed and encrypted approaches such as SOPS or Sealed Secrets make committing them tolerable for many practical workflows",
        "Running git rm on a leaked secret fully erases its history from the repository and from every clone that anyone has made",
        "Pre-commit hooks can scan for known secret patterns and block commits that match before they ever reach a remote server",
      ],
      correct: 2,
    },
    {
      q: "Envelope encryption uses...",
      a: [
        "A data encryption key (DEK) to encrypt the data, and a key encryption key (KEK) in a KMS to encrypt the DEK",
        "Two passwords concatenated together with a colon separator, with one half stored locally and the other half in a vault",
        "Public-key cryptography only, with no symmetric encryption involved at any stage of the data protection pipeline at all",
        "Plain symmetric encryption with a single key and no key hierarchy, relying on the storage backend's access control alone",
      ],
      correct: 0,
    },
    {
      q: "Auto-rotation in a managed key vault means...",
      a: [
        
        "Keys are rotated on every individual request to the vault, regardless of how short the time since the previous rotation was",
        "The system periodically generates new key versions and re-references them in the configured policies that consume the keys",
        "Vault transparently encrypts arbitrary plaintext data as a side effect of every request that arrives at the rotation endpoint",
        "Old key versions are immediately destroyed the moment a new version becomes available, breaking any in-flight decryption work",
      
      ],
      correct: 1,
    },
    {
      q: "Which is a major SECURITY risk when injecting secrets via environment variables?",
      a: [
        
        "They are simply too slow to access at runtime, which causes application startup to take significantly longer than necessary",
        "They are visible in process listings and may leak through crash dumps, child processes, or logs that capture the environment",
        "They cannot be read by the application at all, which forces the application to fall back on a less secure secret retrieval method",
        "Environment variables are encrypted at rest by the kernel automatically, which makes auditing impossible for compliance teams",
      
      ],
      correct: 1,
    },
    {
      q: "Which is the WORST place to keep a long-lived API key?",
      a: [
        "Encrypted at rest inside a managed secrets store that is accessible only to authenticated workloads with the proper IAM grants",
        "Bundled into the JavaScript of a frontend single-page application that is served as static assets to anonymous browsers globally",
        "Stored as an environment variable on a server that is part of a workload running inside a private network with restricted access",
        "Stored inside a CI secret store that injects the value into the build environment only when the corresponding pipeline runs",
      ],
      correct: 1,
    },
    {
      q: "Which capability is uniquely useful in Vault for sensitive data at rest?",
      a: [
        
        "Hosting authoritative DNS zones for the organization's internal domains as part of the same configuration the secrets live in",
        "Storing the application's sensitive data in plaintext as a backup for disaster recovery purposes after the primary store is lost",
        "Email delivery integration that sends notifications whenever a sensitive value is read by any service account in the cluster",
        "The transit secrets engine, which provides encryption-as-a-service without itself storing the application's plaintext data",
      
      ],
      correct: 3,
    },
    {
      q: "Secret rotation is most painful when...",
      a: [
        
        "Rotation is fully automated by the secrets store, which removes the need for any human intervention in the rotation process at all",
        "Applications cache credentials and never refresh them on rotation, causing cascading authentication failures across the platform",
        "Rotation is frequent (e.g. every hour), which means there is rarely a long window during which a stale credential could remain in use",
        "Rotation is thoroughly logged to a central audit trail so that the security team can review which workloads rotated when",
      
      ],
      correct: 1,
    },
  ],

  // Marshall Islands — Cloud cost optimization
  "584": [
    {
      q: "Which is FALSE about rightsizing?",
      a: [
        "It typically uses observed CPU and memory utilization to recommend smaller instance types over time",
        "It applies to compute resources, RDS instances, and many other managed services that scale by size",
        "It guarantees that there will be no performance impact whatsoever in every case where it is applied automatically",
        "It is one of the highest-leverage cost levers available to most teams running workloads in the major cloud providers",
      ],
      correct: 2,
    },
    {
      q: "Spot/Preemptible instances are appropriate when...",
      a: [
        "Workloads can tolerate interruption gracefully through checkpointing or replay of work that has been lost mid-flight",
        "Workloads must never restart under any condition because they hold long-lived in-memory state critical to operations",
        "Stateful databases require continuous uptime guarantees that match the SLA expected by every consumer of the database",
        "Latency-sensitive payment APIs need to provide zero downtime to merchants regardless of any compute infrastructure events",
      ],
      correct: 0,
    },
    {
      q: "Reservations / Savings Plans trade...",
      a: [
        
        "Performance characteristics for lower overall cost, with reserved instances running slower than on-demand equivalents",
        "Higher unit prices for greater workload flexibility, allowing customers to change instance types whenever they wish",
        "Commitment to a usage level over a term in exchange for a discounted unit rate on the consumed compute resources",
        "Region availability for a tighter SLA, restricting workloads to regions where the cloud provider offers the strongest uptime guarantee",
      
      ],
      correct: 2,
    },
    {
      q: "Tagging strategy is most important for...",
      a: [
        
        "Pod scheduling decisions in the Kubernetes cluster across nodes that have specific labels matching workload affinities",
        "Driving TLS certificate expiry monitoring so that certificates are rotated well before their declared end-of-life date",
        "Allocating cost to teams and products and identifying orphaned resources that no longer have a clear business owner",
        "DNS resolution for service endpoints across the organization's resources hosted in the major cloud providers' regions",
      
      ],
      correct: 2,
    },
    {
      q: "Which is a typical 'hidden' cost?",
      a: [
        "Inter-AZ and inter-region data transfer, especially through NAT gateways whose egress is billed per gigabyte processed",
        "The version of kubectl installed on developer laptops, which has no impact on the bill from any cloud provider whatsoever",
        "The total count of Helm charts deployed into the cluster, which is unrelated to cloud spending in any practical sense at all",
        "The total number of Kubernetes namespaces in the cluster, which does not factor into compute or storage billing in any way",
      ],
      correct: 0,
    },
    {
      q: "Storage tiering means...",
      a: [
        
        "Encrypting each storage tier separately so that the keys for cold data are managed by a different team from warm data",
        "Replicating data to additional tiers of storage to improve overall read performance from latency-sensitive clients",
        "Moving cold data to cheaper storage tiers (e.g. S3 IA or Glacier) as access patterns to that data decrease over time",
        "Sharding storage tiers by region so that each region holds its own copy of every tier independently of the others",
      
      ],
      correct: 2,
    },
    {
      q: "Autoscaling can BACKFIRE on cost when...",
      a: [
        
        "It uses time-based schedules to scale workloads in anticipation of known peaks, like business hours or daily campaigns",
        "It is enabled with sane defaults, which is generally the recommended configuration for most production workloads in the cloud",
        "It uses both CPU and memory metrics together when making scaling decisions about whether to add or remove replicas",
        "Scaling targets cause oscillation or chronic over-provisioning, or scale-down floors are set too high to ever be useful",
      
      ],
      correct: 3,
    },
    {
      q: "Idle resource hunts most often turn up...",
      a: [
        
        "Active production workloads that are serving real customer traffic at the moment the audit happens to be running",
        "Unattached EBS volumes, idle load balancers, stopped instances still holding Elastic IPs, and very old snapshots",
        "Spot instances that are healthily handling background batch jobs without any interruption from the cloud provider yet",
        "Container registries that hold the platform team's set of approved base images used across every workload in the cluster",
      
      ],
      correct: 1,
    },
    {
      q: "FinOps's MOST important cultural insight is...",
      a: [
        "Engineering teams need cost visibility and ownership; the finance team alone cannot meaningfully optimize cloud spending",
        "Engineers should never see cost data at all, since exposing them to it would lead to suboptimal architectural choices long term",
        "Only the CFO has the authority to make cost optimization decisions, and engineering should defer to finance in every case",
        "Costs should be ignored entirely until the company has reached massive scale, at which point optimization becomes possible",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about serverless cost?",
      a: [
        "Pay-per-invocation and per-duration billing scales naturally with traffic, which keeps idle costs effectively at zero for most workloads",
        "Idle endpoints cost essentially nothing in most serverless platforms because there is no instance running while the endpoint is idle anywhere",
        "Serverless is always cheaper than equivalent virtual-machine deployments, regardless of the workload's traffic pattern in production",
        "Cold-start optimizations can shift cost in different directions, such as enabling provisioned concurrency to reduce per-request latency",
      ],
      correct: 2,
    },
  ],

  // Nauru — Autoscaling vs serverless scaling
  "520": [
    {
      q: "Which is FALSE about HPA (Horizontal Pod Autoscaler)?",
      a: [
        "It scales by CPU, memory, or custom metrics that are exposed to the Kubernetes metrics API by the cluster's adapter",
        "It cannot scale a Deployment below its configured minReplicas value, regardless of how low the observed load drops",
        "It reacts within milliseconds to sudden traffic spikes by spinning up new replicas immediately as the load increases",
        "It works alongside the Cluster Autoscaler, which separately adds nodes when scheduled Pods cannot fit on existing nodes",
      ],
      correct: 2,
    },
    {
      q: "Serverless scaling differs from VM autoscaling MOST in...",
      a: [
        
        "The use of cookies for session affinity, which is required by every serverless platform and forbidden in VM-based platforms",
        "The use of TLS between the function and its caller, which is mandatory for serverless and optional for VM-based deployments",
        "Per-request scale with cold-start latency cost, and no instance lifecycle for the customer to manage explicitly themselves",
        "The use of DNS resolution at invocation time, which is bypassed entirely by serverless and required by VM-based workloads",
      
      ],
      correct: 2,
    },
    {
      q: "Which is a typical cause of an autoscaling LAG?",
      a: [
        
        "The DNS TTL on the Service is set to one full second, which makes resolving the backend's address slow during sudden scaling events on the cluster",
        "The Pods themselves are configured to be too small, which prevents the autoscaler from making any scaling decisions at all in either direction",
        "Metric collection interval plus the decision interval plus the boot time exceeds the spike duration before scaling responds",
        "The TLS handshake between the autoscaler and the metrics API is too slow, which delays the autoscaler's decision loops in production deployments",
      
      ],
      correct: 2,
    },
    {
      q: "Vertical Pod Autoscaler does what HPA doesn't?",
      a: [
        
        "Adds extra containers to each Pod automatically when one of the existing containers becomes a bottleneck in steady state",
        "Adds entirely new nodes to the cluster when the existing nodes do not have enough capacity to satisfy current demand",
        "Adds completely new availability zones to the cluster when the existing zones are at full capacity in their current state",
        "Resizes a Pod's CPU and memory requests and limits over time instead of changing the replica count of the workload",
      
      ],
      correct: 3,
    },
    {
      q: "Provisioned concurrency in Lambda is used to...",
      a: [
        
        "Cap the function's concurrency at a fixed value of N invocations so that no more than N concurrent executions ever happen",
        "Keep N execution environments warm to eliminate cold starts on latency-critical paths in production at a steady rate of traffic",
        "Force the function to run single-threaded in each execution environment, regardless of how many invocations arrive at once",
        "Make the function significantly cheaper than equivalent Spot-priced compute on EC2, which is the main motivation for the feature",
      
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about queue-based scaling?",
      a: [
        "Workers scale based on queue depth or message age, which smooths sudden bursts by buffering work between producers and consumers over time",
        "Producers and consumers naturally decouple in time, since the queue absorbs the difference between production and consumption rates seamlessly",
        "It is the same as immediate autoscaling for synchronous APIs, since the queue provides no buffering or temporal decoupling at all",
        "KEDA can drive a Kubernetes HPA from queue-depth metrics so that workers scale up automatically when the queue grows beyond a threshold",
      ],
      correct: 2,
    },
    {
      q: "Predictive / scheduled scaling is appropriate when...",
      a: [
        
        "There is no traffic at all most of the time, in which case predictive scaling can ensure the workload is always scaled to zero",
        "Traffic is purely random and has no detectable pattern of any kind, which is the case for most internet-facing workloads today",
        "Traffic is highly periodic (e.g. business hours, weekly campaigns) and reactive scaling lag is unacceptable to the business",
        "Costs are irrelevant for the workload's operation, in which case any scaling decision is acceptable regardless of how expensive",
      
      ],
      correct: 2,
    },
    {
      q: "A common autoscaling anti-pattern is...",
      a: [
        "Scaling on a leading indicator that lags the actual workload, like averaging CPU on asynchronous workers driven by a queue",
        "Setting reasonable minimum and maximum replica bounds so that the autoscaler cannot scale wildly out of expected operating ranges",
        "Using custom metrics that are directly relevant to the workload, like queue depth or in-flight requests, rather than raw CPU usage",
        "Watching p95 request latency on the service and combining it with traffic rate to make finely tuned autoscaling decisions over time",
      ],
      correct: 0,
    },
    {
      q: "Which is true about cluster autoscaler vs HPA?",
      a: [
        
        "HPA scales the number of nodes in the cluster up and down based on the observed scheduling pressure on the workloads scheduled",
        "They are synonyms for the same operator, and the Kubernetes documentation uses the two terms interchangeably across releases",
        "The Cluster Autoscaler scales the Pods of a Deployment up and down based on the configured CPU and memory utilization targets",
        "HPA scales Pods within the existing nodes, while Cluster Autoscaler scales the node count when Pods cannot be scheduled",
      
      ],
      correct: 3,
    },
    {
      q: "Serverless concurrency limits matter because...",
      a: [
        
        "They speed up cold starts of new execution environments by reserving a small pool of pre-initialized workers for every function",
        "They cap simultaneous invocations to protect downstream dependencies and the account from runaway costs during traffic spikes",
        "They reduce the number of TLS handshakes that the platform must perform on behalf of the function on each new invocation request",
        "They eliminate the need to configure IAM roles for the function entirely because concurrency limits substitute for fine-grained policies",
      
      ],
      correct: 1,
    },
  ],

  // Tuvalu — Policy as Code with OPA
  "798": [
    {
      q: "OPA evaluates policies written in which language?",
      a: [
        "JavaScript, the same language used by most modern web applications and many backend services in the cloud",
        "Rego, a purpose-built declarative policy language designed specifically for OPA's policy evaluation engine",
        "Python, which is widely used for general scripting and is the most common language for cloud automation tooling",
        "Lua, an embeddable scripting language widely used inside other tools like NGINX modules and game engines today",
      ],
      correct: 1,
    },
    {
      q: "OPA is decoupled from app code because...",
      a: [
        "Apps call OPA with a JSON input and OPA returns a decision; policies live and version independently from app source",
        "OPA modifies application binaries at deployment time to weave policy checks into the application's compiled code in place",
        "OPA runs in the kernel of the host operating system, where it can intercept every system call made by the application directly",
        "OPA replaces the application entirely with a policy engine that handles every incoming request and returns the right response",
      ],
      correct: 0,
    },
    {
      q: "Gatekeeper integrates OPA into Kubernetes by...",
      a: [
        
        "Replacing the Kubernetes API server entirely with a Gatekeeper-aware drop-in that handles every API request from clients",
        "Modifying the kubelet binary on every node in the cluster to add a policy evaluation step before any pod is started locally",
        "Running as a validating admission webhook that evaluates Rego policies on resources as they are admitted to the cluster",
        "Editing CustomResourceDefinitions at runtime as they are admitted, mutating them so they comply with the configured policies",
      
      ],
      correct: 2,
    },
    {
      q: "Which is FALSE about Rego?",
      a: [
        "It is a declarative language designed for expressing policies over structured input documents in a concise rule-based style",
        "It supports rules that build up over packages and modules, allowing policies to be composed from smaller building blocks at scale",
        "It is Turing-complete in the same way that general-purpose languages like Python or JavaScript are Turing-complete by design",
        "Policies are typically authored in many small composable rules, each of which evaluates an aspect of the overall decision",
      ],
      correct: 2,
    },
    {
      q: "A policy-as-code best practice is...",
      a: [
        
        "Hand-edit the policy files directly on the production OPA agents whenever a new policy needs to be applied to the platform",
        "Version policies in git, test them with unit tests via opa test, and deploy them through a continuous-integration pipeline",
        "Hardcode the policies into the source code of every application that needs to enforce them, recompiling them when they change",
        "Use policies only at admission time and never in CI, since CI evaluation is too slow to be useful for any practical workflow",
      
      ],
      correct: 1,
    },
    {
      q: "Decision logs from OPA are useful to...",
      a: [
        
        "Speed up Rego evaluation significantly by caching the most recent decisions for reuse on subsequent identical inputs to the engine",
        "Encrypt all the payloads that the application sends to OPA during evaluation so that they cannot be read by an attacker on the wire",
        "Audit which inputs produced which decisions across every service that called OPA, supporting later compliance review",
        "Replace the distributed tracing system that the platform team uses to debug cross-service request flows and latencies in production",
      
      ],
      correct: 2,
    },
    {
      q: "Which is a typical use case for OPA?",
      a: [
        
        "Replacing Kubernetes entirely as the workload orchestrator for a cluster of nodes running container-based microservices",
        "Compiling C++ source code into optimized native binaries for production deployment across the organization's compute fleet",
        "Issuing TLS certificates from an internal certificate authority for every workload that participates in mutual TLS connections",
        "Authorization decisions of the form 'can subject S perform action A on resource R?' for a wide variety of platform services",
      
      ],
      correct: 3,
    },
    {
      q: "What is the benefit of running policies in CI before production?",
      a: [
        "Shift-left: catch policy violations during pull requests (missing labels, disallowed base images) before any deployment to the cluster",
        "Skip prod-time policy checks entirely, since CI evaluation provides enough confidence that production-time enforcement is no longer necessary at all",
        "Avoid using YAML in the policy authoring workflow, since CI evaluation translates the authored policies into a different intermediate format on disk",
        "Disable kubectl access for cluster users entirely, since policies evaluated in CI completely replace the role-based access controls of the API server",
      ],
      correct: 0,
    },
    {
      q: "External data in Rego can be provided via...",
      a: [
        
        "DNS TXT records published in the organization's authoritative zone, which OPA agents poll periodically to refresh their data sets from the network",
        "Bundles (periodically synced data sets) or as part of the input document sent to OPA on each evaluation request the agent receives",
        "TLS session metadata captured by a sidecar proxy during the handshake between the application and OPA's evaluation endpoint inside the mesh",
        "kubelet log files harvested from each node in the cluster, which OPA tails continuously to build its view of the available external data sets",
      
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about Gatekeeper's ConstraintTemplate model?",
      a: [
        "Templates define reusable parameterized policies that can be applied across the cluster with different parameter values per constraint",
        "Constraints instantiate templates with concrete parameter values that specify exactly how the template's policy applies to the cluster",
        "It is a hardcoded list of built-in policies that cannot be extended or customized by users beyond the initial set shipped at install time",
        "Audit functionality shows existing violations of any constraint across the cluster, even those that pre-date the constraint's installation",
      ],
      correct: 2,
    },
  ],

  // Cook Islands — Service mesh observability (Istio telemetry)
  "184": [
    {
      q: "Service mesh sidecars typically emit which telemetry without app changes?",
      a: [
        
        "Application-specific business metrics, such as the number of orders placed per minute or revenue collected during a time window",
        "JVM heap statistics from each workload, which is uniquely useful for tuning Java-based applications running in the mesh",
        "Disk IOPS metrics from each node that the workloads happen to be scheduled on, regardless of the application's actual storage usage",
        "L7 request rate, error rate, and duration metrics, plus optional access logs and distributed traces between services",
      
      ],
      correct: 3,
    },
    {
      q: "RED metrics stand for...",
      a: [
        
        "Reads, Errors, and Density, where density measures how tightly packed the requests are over a configurable rolling time window",
        "Rate, Errors, and Duration, which together summarize the request-level health of a service-to-service edge in the mesh",
        "Requests, Endpoints, and Delivery, which together describe the volume and reliability of the service's outgoing message delivery",
        "Routing, Egress, and Discovery, which describe the mesh's underlying mechanisms for moving requests between participating services",
      
      ],
      correct: 1,
    },
    {
      q: "USE metrics stand for...",
      a: [
        "Utilization, Saturation, and Errors, which together summarize the health and capacity of a resource consumed by a workload",
        "Use, Speed, and Endpoint, which together describe how quickly individual endpoints respond when called during normal operation",
        "Uptime, Scaling, and Errors, which together describe the long-term availability of a workload as it responds to varying load",
        "User, Sessions, and Events, which together describe the user-facing experience of an application during normal operation in prod",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about mesh-emitted traces?",
      a: [
        "Sidecars can propagate trace context headers and start spans for inter-service calls without modifying the application's source code",
        "Applications must still propagate the trace context within their own internal logic, especially across asynchronous boundaries and queues",
        "Sidecars automatically trace internal application function calls without any instrumentation in the application's source code at all",
        "Sampling rate controls the volume of recorded trace data and therefore the cost of storing and querying traces across the platform",
      ],
      correct: 2,
    },
    {
      q: "Istio's access logs are useful for...",
      a: [
        
        "Replacing Prometheus metrics entirely, since access logs contain richer per-request information than aggregated metric counters provide",
        "L7 visibility per request, including response codes, latency, source identity, and destination identity for every call in the mesh",
        "Storing application state across requests that are processed by the same workload over the lifetime of a long-running connection in the mesh",
        "Replacing the TLS certificates used for mesh-internal mutual TLS connections between every pair of communicating workloads across the cluster",
      
      ],
      correct: 1,
    },
    {
      q: "Why does mesh observability NOT replace APM?",
      a: [
        "The mesh sees only at the boundary between services, not inside the application's internal call graph or function-level behavior",
        "The mesh is fundamentally too fast at recording telemetry, which makes it impossible for APM tools to correlate with mesh signals",
        "The mesh emits no usable telemetry data at all once it has been installed, since it focuses exclusively on traffic routing decisions",
        "The mesh is restricted by design to HTTP/1.0 traffic, which means it cannot generate any telemetry for modern protocol use cases",
      ],
      correct: 0,
    },
    {
      q: "Which dashboard typically shows error rate per service edge in a mesh?",
      a: [
        
        "Argo CD, which is a GitOps continuous-delivery controller and has no role in displaying mesh telemetry data of any kind whatsoever",
        "Grafana Loki, which is the log aggregation backend that is sometimes deployed alongside the mesh for centralized log storage and search",
        "Tekton, which is a continuous-integration system for cloud-native applications and has no role in displaying mesh telemetry data at all",
        "Kiali, or any of the similar mesh topology dashboards that visualize the service graph and per-edge metrics across the entire mesh",
      
      ],
      correct: 3,
    },
    {
      q: "mTLS-aware telemetry helps because...",
      a: [
        
        "It hides recorded error responses from the observability stack so that incidents do not pollute the historical dashboards on the team",
        "It encrypts the metrics data in memory inside the sidecar before they are flushed to the metrics backend over the network",
        "Metrics and logs can include the verified peer identity (e.g. SPIFFE ID), not just opaque IP addresses captured from the connection",
        "It eliminates the need for Prometheus by storing every metric directly inside the TLS session ticket on every request handled in the mesh",
      
      ],
      correct: 2,
    },
    {
      q: "Which is the BIGGEST cost of always-on mesh tracing?",
      a: [
        
        "Loss of mTLS between workloads because the tracing infrastructure overwrites the SPIFFE identities on every traced request span",
        "Loss of TLS for every workload that participates in the mesh because tracing somehow interferes with the certificate validation chain",
        "Trace storage and ingestion volume, which forces the operations team to configure sampling to keep costs reasonable at scale",
        "Loss of DNS resolution in the cluster because tracing somehow consumes all the DNS query bandwidth available to the cluster's CoreDNS",
      
      ],
      correct: 2,
    },
    {
      q: "Which is TRUE about combining mesh telemetry with SLOs?",
      a: [
        
        "SLOs require only log data and never need any time-series metric data of any kind to be useful or actionable for the operations team in production",
        "SLOs cannot use mesh-derived data at all, since the mesh is a proxy layer and proxy data is unsuitable for service-level objectives in any case",
        "RED metrics map naturally to availability and latency SLOs without any application-level instrumentation, providing a strong baseline",
        "SLOs entirely replace alerting once they are configured, since the SLO machinery handles every aspect of paging and notifications without input",
      
      ],
      correct: 2,
    },
  ],
};
