import type { QuestionPool } from "./types";

export const questions: QuestionPool = {
  // Argentina — OWASP Top Ten vulnerabilities overview
  "032": [
    {
      q: "Which OWASP Top 10 (2021) category absorbed the older 'Sensitive Data Exposure' label?",
      a: [
        "Cryptographic Failures",
        "Security Misconfiguration",
        "Insecure Design",
        "Vulnerable and Outdated Components",
      ],
      correct: 0,
    },
    {
      q: "What is the #1 risk in the OWASP Top 10 (2021)?",
      a: [
        "Injection",
        "Broken Access Control",
        "Cryptographic Failures",
        "Server-Side Request Forgery",
      ],
      correct: 1,
    },
    {
      q: "A new category in 2021 focuses on flaws that no amount of clean implementation can fix. Which is it?",
      a: [
        "Identification and Authentication Failures",
        "Software and Data Integrity Failures",
        "Insecure Design",
        "Security Logging and Monitoring Failures",
      ],
      correct: 2,
    },
    {
      q: "Which is NOT considered a Broken Access Control symptom?",
      a: [
        "Insecure direct object references",
        "Missing function-level checks",
        "Force browsing to admin URLs",
        "Predictable session tokens generated from time",
      ],
      correct: 3,
    },
    {
      q: "SSRF was promoted into the Top 10 primarily because:",
      a: [
        "Cloud metadata endpoints made internal callouts dangerous",
        "Browsers stopped blocking cross-origin reads",
        "TLS 1.3 made internal traffic decryptable",
        "Container networking removed all firewall layers",
      ],
      correct: 0,
    },
    {
      q: "An app uses an outdated JS library with a CVE. Which Top 10 category fits best?",
      a: [
        "Insecure Design",
        "Software and Data Integrity Failures",
        "Vulnerable and Outdated Components",
        "Cryptographic Failures",
      ],
      correct: 2,
    },
    {
      q: "Logging passwords accidentally in error traces falls under which Top 10 entry?",
      a: [
        "Security Logging and Monitoring Failures",
        "Cryptographic Failures",
        "Identification and Authentication Failures",
        "Security Misconfiguration",
      ],
      correct: 1,
    },
    {
      q: "Which statement about the OWASP Top 10 is most accurate?",
      a: [
        "It is a complete checklist that proves an app is secure",
        "It is a regulatory standard maintained by NIST",
        "It is an awareness document, not a comprehensive standard",
        "It only applies to enterprise Java applications",
      ],
      correct: 2,
    },
    {
      q: "A CI pipeline pulls dependencies but does not verify signatures. Which category is most directly implicated?",
      a: [
        "Software and Data Integrity Failures",
        "Vulnerable and Outdated Components",
        "Security Misconfiguration",
        "Insecure Design",
      ],
      correct: 0,
    },
    {
      q: "Which pair is most commonly confused but represents distinct Top 10 entries?",
      a: [
        "Injection and SSRF",
        "Cryptographic Failures and Security Misconfiguration",
        "Insecure Design and Security Misconfiguration",
        "Broken Access Control and Authentication Failures",
      ],
      correct: 2,
    },
  ],

  // Bolivia — SQL Injection prevention via parameterized queries
  "068": [
    {
      q: "Why are parameterized queries safer than string concatenation?",
      a: [
        "They encode characters such as quotes before sending",
        "The driver sends the SQL text and parameter values separately",
        "They cache the query plan so injection cannot affect it",
        "They auto-escape based on the column data type",
      ],
      correct: 1,
    },
    {
      q: "Which call style is fundamentally vulnerable even if all variables are 'sanitized'?",
      a: [
        "PreparedStatement.setString",
        "Building the SQL with template literals containing user data",
        "ADO.NET SqlCommand.Parameters.Add",
        "Dapper QueryAsync(sql, new { id })",
      ],
      correct: 1,
    },
    {
      q: "A stored procedure builds SQL with EXEC(@sql + @user). Is this safe?",
      a: [
        "Yes, stored procedures always parameterize input",
        "No, dynamic SQL inside the proc can still be injected",
        "Yes, SQL Server validates input before EXEC",
        "Yes, as long as the proc owner is dbo",
      ],
      correct: 1,
    },
    {
      q: "Which input is the hardest to safely parameterize?",
      a: [
        "Integer ID for a WHERE clause",
        "String value for a LIKE pattern",
        "Column or table name used in ORDER BY",
        "Date for a BETWEEN range",
      ],
      correct: 2,
    },
    {
      q: "An ORM exposes a raw() method. When is using it acceptable?",
      a: [
        "Never; always use the query builder",
        "When the entire SQL is hardcoded with no user-controlled interpolation",
        "When the user is authenticated as admin",
        "When the result set is small",
      ],
      correct: 1,
    },
    {
      q: "Which claim about prepared statements is FALSE?",
      a: [
        "Plans can be cached and reused",
        "Parameters are typed, helping catch errors",
        "They prevent second-order SQL injection automatically",
        "They eliminate first-order SQLi when used consistently",
      ],
      correct: 2,
    },
    {
      q: "Second-order SQL injection occurs when:",
      a: [
        "The attacker injects via HTTP headers instead of body",
        "Stored data is later concatenated into another query",
        "An ORM caches a malicious query plan",
        "The application uses synchronous queries",
      ],
      correct: 1,
    },
    {
      q: "A LIKE search uses LIKE @pattern. To match the literal string 50% the user types, you should:",
      a: [
        "Reject inputs containing % or _",
        "Escape % and _ before binding and use ESCAPE clause",
        "Wrap the value in single quotes manually",
        "Switch to a regex operator",
      ],
      correct: 1,
    },
    {
      q: "Which is the strongest defense in depth alongside parameterization?",
      a: [
        "Encoding all output to HTML",
        "Least-privilege database accounts per service",
        "Disabling SQL comments in the driver",
        "Forcing TLS 1.2 on database connections",
      ],
      correct: 1,
    },
    {
      q: "Which scenario is still vulnerable despite using prepared statements?",
      a: [
        "WHERE id = ? with integer input",
        "INSERT INTO t(name) VALUES(?)",
        "ORDER BY $columnName built from a request header",
        "SELECT name FROM users WHERE email = ?",
      ],
      correct: 2,
    },
  ],

  // Brazil — XSS mitigation and Content Security Policy (CSP)
  "076": [
    {
      q: "Which CSP directive most directly prevents inline event handlers like onclick=...?",
      a: [
        "default-src 'self'",
        "script-src 'unsafe-eval'",
        "script-src without 'unsafe-inline'",
        "form-action 'self'",
      ],
      correct: 2,
    },
    {
      q: "Output encoding must be chosen based on:",
      a: [
        "The user's locale",
        "The context where the value is inserted",
        "The HTTP method",
        "The age of the framework",
      ],
      correct: 1,
    },
    {
      q: "Reflected XSS differs from stored XSS primarily because:",
      a: [
        "Reflected is more dangerous because it bypasses CSP",
        "Reflected payloads come from the current request, stored payloads come from the database",
        "Stored XSS only works on mobile browsers",
        "Reflected XSS requires the user to be logged in",
      ],
      correct: 1,
    },
    {
      q: "What does CSP nonce-based scripting require?",
      a: [
        "A static nonce shared between server and CDN",
        "A unique per-response nonce on the script tag matching the CSP header",
        "A token sent only in cookies",
        "Disabling all external scripts",
      ],
      correct: 1,
    },
    {
      q: "Why is HttpOnly insufficient to stop XSS?",
      a: [
        "Attackers can still call APIs as the user via fetch from the page",
        "HttpOnly blocks JS but not CSS injections",
        "HttpOnly only protects against CSRF",
        "Browsers ignore it on cross-origin pages",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a safe sink for user input?",
      a: [
        "element.textContent",
        "element.setAttribute('href', javascript:userInput)",
        "JSON.stringify before embedding inside a script tag",
        "DOMPurify.sanitize(userInput) for HTML",
      ],
      correct: 1,
    },
    {
      q: "DOM-based XSS occurs when:",
      a: [
        "Server returns user input in HTML",
        "Client-side JS reads a source like location.hash and writes it to a sink like innerHTML",
        "The DOM is mutated by a service worker",
        "A WebSocket frame contains malicious payloads",
      ],
      correct: 1,
    },
    {
      q: "Strict-Dynamic in CSP means:",
      a: [
        "Inline scripts are allowed automatically",
        "Scripts loaded by a trusted (nonced/hashed) script can load further scripts without explicit allowlisting",
        "All same-origin scripts are trusted",
        "Eval is replaced with a sandboxed alternative",
      ],
      correct: 1,
    },
    {
      q: "Which header complements CSP for legacy browsers but does NOT replace it?",
      a: [
        "X-XSS-Protection",
        "X-Content-Type-Options",
        "Referrer-Policy",
        "Strict-Transport-Security",
      ],
      correct: 0,
    },
    {
      q: "Trusted Types in browsers help by:",
      a: [
        "Encrypting DOM mutations",
        "Forcing dangerous sinks to accept only policy-vetted objects, not raw strings",
        "Replacing CSP entirely with TypeScript",
        "Allowing eval only when CSP is enabled",
      ],
      correct: 1,
    },
  ],

  // Chile — CSRF protection patterns
  "152": [
    {
      q: "Which is the strongest single CSRF mitigation for a session cookie?",
      a: [
        "Setting Secure flag",
        "Setting SameSite=Strict",
        "Setting Path=/",
        "Setting HttpOnly",
      ],
      correct: 1,
    },
    {
      q: "Why does double-submit cookie work without server-side state?",
      a: [
        "Cookies are not sent cross-site in modern browsers",
        "An attacker cannot read the cookie to copy its value into a body parameter",
        "Browsers refuse mismatched headers",
        "The server signs both cookie and body",
      ],
      correct: 1,
    },
    {
      q: "A pure JSON API with custom Content-Type header is naturally somewhat protected because:",
      a: [
        "Custom content types require CORS preflight, which a cross-site form cannot trigger",
        "JSON cannot be parsed by HTML forms",
        "Browsers refuse non-GET with credentials by default",
        "Token tokens are required by spec",
      ],
      correct: 0,
    },
    {
      q: "SameSite=Lax allows which cross-site requests with cookies?",
      a: [
        "All requests",
        "Top-level GET navigations only",
        "Only XHR/fetch with credentials: include",
        "All POSTs from same eTLD+1",
      ],
      correct: 1,
    },
    {
      q: "Synchronizer token pattern requires:",
      a: [
        "A token bound to the user session, sent in each unsafe request and validated server-side",
        "A short-lived token signed by the browser",
        "A nonce generated by the CDN",
        "An OAuth refresh token",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a CSRF vector against a banking site?",
      a: [
        "An <img> tag whose src triggers GET-based state changes",
        "An HTML form submitted via JavaScript on attacker.com",
        "A reflected XSS payload running in the bank's own origin",
        "A hidden iframe POST",
      ],
      correct: 2,
    },
    {
      q: "Why is XSS often considered to defeat CSRF defenses?",
      a: [
        "XSS runs in the victim's origin, so it can read tokens and send authenticated requests",
        "XSS bypasses TLS",
        "XSS disables SameSite enforcement",
        "XSS forces cookies to be sent on cross-origin requests",
      ],
      correct: 0,
    },
    {
      q: "Token leakage risk is highest when CSRF tokens are placed in:",
      a: [
        "Hidden form fields",
        "Request headers via JS",
        "Query string of a GET URL",
        "Request body of a POST",
      ],
      correct: 2,
    },
    {
      q: "For SPA + cookie auth, which combination is recommended?",
      a: [
        "SameSite=None + no token",
        "SameSite=Lax/Strict + per-request CSRF token in a header",
        "HttpOnly only",
        "JWT in localStorage without any cookie",
      ],
      correct: 1,
    },
    {
      q: "GET requests that mutate state are dangerous because:",
      a: [
        "They cannot use CSRF tokens at all",
        "Browsers cache the response",
        "They can be triggered by image tags, links, and prefetch without preflight",
        "They bypass TLS",
      ],
      correct: 2,
    },
  ],

  // Guyana — Authentication vs. Authorization (RBAC vs. ABAC)
  "328": [
    {
      q: "Which best distinguishes authentication from authorization?",
      a: [
        "AuthN issues tokens, AuthZ refreshes them",
        "AuthN verifies identity; AuthZ decides allowed actions",
        "AuthN is server-side, AuthZ is client-side",
        "AuthN uses TLS, AuthZ uses JWT",
      ],
      correct: 1,
    },
    {
      q: "RBAC scales poorly when:",
      a: [
        "Few users exist",
        "Permissions depend on dynamic resource attributes (e.g. ownership, time)",
        "All users share the same role",
        "Roles are stored in a database",
      ],
      correct: 1,
    },
    {
      q: "ABAC policies typically evaluate:",
      a: [
        "Only the user's role",
        "Attributes of subject, action, resource, and environment",
        "A static role-to-permission map",
        "The HTTP method only",
      ],
      correct: 1,
    },
    {
      q: "Role explosion is a sign that:",
      a: [
        "Authentication is failing",
        "RBAC may need to be combined with or replaced by ABAC for finer rules",
        "JWTs are too short",
        "The database is overloaded",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical authentication factor?",
      a: [
        "Something you know",
        "Something you have",
        "Something you are",
        "Something you can do",
      ],
      correct: 3,
    },
    {
      q: "ReBAC (relationship-based access control) is most useful when:",
      a: [
        "Permissions follow object graphs (e.g., folder contains file, team owns project)",
        "Users are static",
        "Sessions are short",
        "Auth is delegated to a SAML IdP",
      ],
      correct: 0,
    },
    {
      q: "Putting authorization checks only in the UI is dangerous because:",
      a: [
        "Browsers ignore JavaScript on slow connections",
        "Attackers can call APIs directly, bypassing the UI",
        "UI checks slow the page",
        "JS code is encrypted",
      ],
      correct: 1,
    },
    {
      q: "Where should the principle of least privilege apply?",
      a: [
        "Only to admins",
        "Only at the database layer",
        "At every layer: users, services, processes, and tokens",
        "Only to production",
      ],
      correct: 2,
    },
    {
      q: "Which best describes 'authorization in depth'?",
      a: [
        "Letting the gateway handle all checks",
        "Enforcing at gateway, service, and data layers in case one is bypassed",
        "Using TLS at multiple hops",
        "Issuing multiple tokens per user",
      ],
      correct: 1,
    },
    {
      q: "A claim 'role: admin' inside a JWT is:",
      a: [
        "Always trustworthy because JWTs are encrypted",
        "Only trustworthy after signature verification and against an expected issuer",
        "Trustworthy when sent over TLS",
        "Equivalent to ABAC by default",
      ],
      correct: 1,
    },
  ],

  // Paraguay — JWT security, token expiration, and rotation
  "600": [
    {
      q: "Why is alg: none a critical risk in JWTs?",
      a: [
        "It disables encryption",
        "It signals no signature, so a forged token can pass validation if the verifier accepts it",
        "It uses a deprecated hash",
        "It allows replays only",
      ],
      correct: 1,
    },
    {
      q: "A refresh token is typically:",
      a: [
        "A short-lived JWT identical to the access token",
        "An opaque, longer-lived credential redeemed for new access tokens",
        "A user password hash",
        "A signed nonce stored in the URL",
      ],
      correct: 1,
    },
    {
      q: "Which claim binds a token to its intended API audience?",
      a: [
        "iss",
        "sub",
        "aud",
        "jti",
      ],
      correct: 2,
    },
    {
      q: "Key rotation via JWKS works because:",
      a: [
        "Verifiers select the public key by the token's kid header from a published key set",
        "Clients sign with multiple keys at once",
        "JWTs embed both public and private keys",
        "All keys are derived from the user password",
      ],
      correct: 0,
    },
    {
      q: "Why should secrets NOT be placed in JWT payload claims?",
      a: [
        "The payload is signed but not encrypted, so anyone with the token can read it",
        "Claims expire too quickly",
        "Payloads cannot store JSON",
        "The standard forbids it",
      ],
      correct: 0,
    },
    {
      q: "A common JWT pitfall is accepting tokens signed with HS256 when the verifier expected RS256, because:",
      a: [
        "Verifiers may use the RSA public key as an HMAC secret if they trust the alg header",
        "HS256 is faster",
        "RS256 truncates the payload",
        "JWTs always use HS256 internally",
      ],
      correct: 0,
    },
    {
      q: "Refresh-token rotation with reuse detection means:",
      a: [
        "Tokens never expire",
        "When a refresh is exchanged, the old one is invalidated; reuse triggers session revocation",
        "Tokens are signed twice",
        "Tokens are bound to TLS sessions only",
      ],
      correct: 1,
    },
    {
      q: "Which storage option for access tokens in a browser SPA has the worst XSS exposure?",
      a: [
        "HttpOnly Secure cookie",
        "localStorage",
        "In-memory variable only",
        "IndexedDB with encrypted blob",
      ],
      correct: 1,
    },
    {
      q: "Why are JWTs hard to revoke?",
      a: [
        "They cannot be parsed",
        "They are typically validated statelessly until expiry, so revocation needs a server-side blocklist or short lifetimes",
        "They lack a kid claim",
        "TLS prevents revocation lookups",
      ],
      correct: 1,
    },
    {
      q: "Which is the most defensible access-token lifetime in most web APIs?",
      a: [
        "24 hours",
        "5–15 minutes paired with a refresh flow",
        "Until the user logs out",
        "30 days",
      ],
      correct: 1,
    },
  ],

  // Peru — Secure storage of secrets and credentials
  "604": [
    {
      q: "Which practice is the MOST harmful?",
      a: [
        "Committing a .env with production credentials to a private repo",
        "Rotating an API key quarterly",
        "Issuing short-lived workload-identity tokens",
        "Encrypting secrets at rest",
      ],
      correct: 0,
    },
    {
      q: "Why is workload identity (IRSA, Managed Identity) preferred over static keys?",
      a: [
        "No long-lived credential to leak; short-lived tokens are issued from platform trust",
        "Workload identity is free",
        "It uses MD5 hashing",
        "It works only on Linux",
      ],
      correct: 0,
    },
    {
      q: "A secret accidentally pushed and immediately force-deleted from history is:",
      a: [
        "Safe, since git history is rewritten",
        "Likely compromised; rotate the secret immediately",
        "Safe if the repo is private",
        "Safe if push protection is enabled",
      ],
      correct: 1,
    },
    {
      q: "Dynamic secrets in Vault are useful because:",
      a: [
        "They are random words",
        "They are minted per request with a short TTL and can be revoked centrally",
        "They never expire",
        "They are stored in code",
      ],
      correct: 1,
    },
    {
      q: "Storing secrets in environment variables is acceptable when:",
      a: [
        "Always, on any platform",
        "Combined with a secret manager that injects them at runtime and the process is not dumped to logs",
        "Only on Windows",
        "Only with HTTP",
      ],
      correct: 1,
    },
    {
      q: "Encrypting secrets in git with a tool like SOPS is best paired with:",
      a: [
        "Plaintext key files in the same repo",
        "KMS-backed keys and least-privilege IAM",
        "Public S3 buckets for backups",
        "A 4-digit PIN",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a secret-scanning best practice?",
      a: [
        "Pre-commit hook scanning",
        "Server-side push protection",
        "Periodic full history scans",
        "Storing scan results in a public bucket",
      ],
      correct: 3,
    },
    {
      q: "Hardcoded credentials in container images are dangerous because:",
      a: [
        "Layers are immutable and may be cached in registries readable by many",
        "Images cannot be rebuilt",
        "Containers cannot use env vars",
        "Docker rejects them on push",
      ],
      correct: 0,
    },
    {
      q: "A 'break-glass' admin credential should be:",
      a: [
        "Shared in a wiki",
        "Stored offline, audited on use, and rotated immediately afterward",
        "Used for daily ops",
        "Embedded in deployment YAML",
      ],
      correct: 1,
    },
    {
      q: "Which control most reduces blast radius if one service is compromised?",
      a: [
        "Per-service identities with scoped permissions",
        "A single shared service account",
        "Disabling audit logs",
        "Longer secret TTLs",
      ],
      correct: 0,
    },
  ],

  // Suriname — TLS/SSL certificate lifecycle and HSTS
  "740": [
    {
      q: "Which HSTS configuration meets the requirements for HSTS preload?",
      a: [
        "max-age=3600; includeSubDomains",
        "max-age=31536000; includeSubDomains; preload",
        "max-age=0; preload",
        "max-age=86400",
      ],
      correct: 1,
    },
    {
      q: "ACME protocol primarily automates:",
      a: [
        "Certificate revocation only",
        "Domain validation and certificate issuance",
        "DNS hosting",
        "Browser trust store updates",
      ],
      correct: 1,
    },
    {
      q: "Why might OCSP stapling be preferred over OCSP?",
      a: [
        "It hides revocation status from clients",
        "The server periodically fetches and 'staples' the OCSP response, removing a client-to-CA call and privacy leak",
        "It is required for TLS 1.3",
        "It eliminates the need for a private key",
      ],
      correct: 1,
    },
    {
      q: "Setting HSTS max-age=0 does what?",
      a: [
        "Enables HSTS for a year",
        "Tells browsers to remove the HSTS pin (effectively disabling HSTS for that host)",
        "Forces HTTPS forever",
        "Is invalid and ignored",
      ],
      correct: 1,
    },
    {
      q: "Certificate pinning in mobile apps creates which risk?",
      a: [
        "Slower handshakes only",
        "App becomes unreachable if the pinned cert is rotated and the app isn't updated",
        "Reduced security",
        "Browser warnings",
      ],
      correct: 1,
    },
    {
      q: "An expired intermediate certificate typically causes:",
      a: [
        "Only old browsers to break",
        "Full chain validation failures across most clients",
        "Slight latency increase",
        "Renegotiation loops",
      ],
      correct: 1,
    },
    {
      q: "Which TLS version should new deployments START with?",
      a: [
        "TLS 1.0",
        "TLS 1.1",
        "TLS 1.2 minimum, prefer TLS 1.3",
        "SSL 3.0",
      ],
      correct: 2,
    },
    {
      q: "Wildcard certificates are most appropriate when:",
      a: [
        "Every subdomain runs on independently owned servers",
        "All subdomains are operated by one trust boundary",
        "You need EV validation",
        "You want OCSP off",
      ],
      correct: 1,
    },
    {
      q: "Why is short-lived certificates (e.g., 90 days) a security improvement?",
      a: [
        "Smaller files transfer faster",
        "Shorter exposure if a key is compromised and forces automation",
        "Browsers prefer them visually",
        "They use smaller key sizes",
      ],
      correct: 1,
    },
    {
      q: "Certificate Transparency (CT) helps detect:",
      a: [
        "Weak ciphers",
        "Mis-issued certificates by logging publicly all certs issued by participating CAs",
        "Expired certs",
        "TLS downgrade attacks",
      ],
      correct: 1,
    },
  ],

  // Uruguay — CAPTCHA/bot protection strategies
  "858": [
    {
      q: "Which is the main downside of visible image CAPTCHAs?",
      a: [
        "They are free",
        "Accessibility and user friction, plus ML models now solve many",
        "They are too easy to deploy",
        "They block crawlers from the same origin",
      ],
      correct: 1,
    },
    {
      q: "Invisible/risk-based challenges like Turnstile rely primarily on:",
      a: [
        "Pixel patterns the user identifies",
        "Behavioral signals and device telemetry to score risk before issuing a challenge",
        "Email verification",
        "Two-factor authentication",
      ],
      correct: 1,
    },
    {
      q: "A proof-of-work bot challenge increases attacker cost by:",
      a: [
        "Asking for a Google login",
        "Requiring CPU-bound computation per request",
        "Sending an SMS",
        "Slowing TLS handshakes",
      ],
      correct: 1,
    },
    {
      q: "Rate limiting alone is insufficient against bots because:",
      a: [
        "Bots cannot send fewer requests",
        "Distributed botnets evade per-IP limits; need device or behavior signals",
        "Rate limiters are illegal",
        "TLS prevents counting",
      ],
      correct: 1,
    },
    {
      q: "A 'honeypot' field works by:",
      a: [
        "Tracking the user's location",
        "Including a hidden field that humans don't fill but bots auto-fill",
        "Asking trivia questions",
        "Logging the IP only",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical signal in bot scoring?",
      a: [
        "Mouse movement entropy",
        "TLS fingerprint",
        "User-Agent",
        "Compiler version of the client OS",
      ],
      correct: 3,
    },
    {
      q: "Adaptive challenges balance friction by:",
      a: [
        "Showing CAPTCHA to every user",
        "Only challenging requests above a risk threshold",
        "Disabling JavaScript",
        "Blocking all VPNs",
      ],
      correct: 1,
    },
    {
      q: "Why is blocking by IP problematic at scale?",
      a: [
        "IPs are encrypted",
        "Many users share NAT'd IPs (carrier-grade NAT, corporate networks)",
        "Browsers no longer expose IP",
        "IP changes break TLS",
      ],
      correct: 1,
    },
    {
      q: "A 'verify with phone' step protects against:",
      a: [
        "All bots, perfectly",
        "Cheap throwaway accounts but not SIM-farm operations",
        "TLS downgrade attacks",
        "Credential stuffing only",
      ],
      correct: 1,
    },
    {
      q: "Which combination provides the best layered defense?",
      a: [
        "CAPTCHA + a single static deny list",
        "Behavioral scoring + rate limits + step-up auth + WAF rules",
        "JavaScript obfuscation only",
        "Email confirmation only",
      ],
      correct: 1,
    },
  ],

  // Aruba — Dependency vulnerability scanning
  "533": [
    {
      q: "Why is scanning lockfiles preferred over scanning manifests like package.json?",
      a: [
        "Lockfiles list transitive resolved versions actually installed",
        "Manifests are encrypted",
        "Lockfiles are faster to parse",
        "Manifests do not include licenses",
      ],
      correct: 0,
    },
    {
      q: "SBOM formats commonly used today include:",
      a: [
        "SPDX and CycloneDX",
        "PKCS#12 and X.509",
        "JWT and OIDC",
        "SARIF and SAML",
      ],
      correct: 0,
    },
    {
      q: "A CVE rated 9.8 in a dev-only dependency should typically be treated:",
      a: [
        "Identically to a runtime CVE of equal score",
        "With context: assess exploitability in the actual usage path",
        "Always ignored",
        "Triggers automatic production rollback",
      ],
      correct: 1,
    },
    {
      q: "Dependabot/Renovate automate which key step?",
      a: [
        "Generating SBOMs",
        "Opening PRs to upgrade dependencies with known vulnerabilities",
        "Running pen tests",
        "Issuing certificates",
      ],
      correct: 1,
    },
    {
      q: "Reachability analysis improves SCA noise by:",
      a: [
        "Checking if the vulnerable function is actually invoked from your code paths",
        "Increasing CVE severity",
        "Removing test code",
        "Encrypting vulnerabilities",
      ],
      correct: 0,
    },
    {
      q: "Pinning exact versions vs. ranges trades:",
      a: [
        "Stability for automatic patch uptake",
        "Latency for throughput",
        "Disk for memory",
        "Authentication for authorization",
      ],
      correct: 0,
    },
    {
      q: "Typosquatting in package registries refers to:",
      a: [
        "CVEs being mis-spelled",
        "Malicious packages with names similar to popular ones",
        "Outdated lockfiles",
        "Wrong CVSS scores",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical SCA limitation?",
      a: [
        "False positives on unused code",
        "Missing CVEs for very new vulnerabilities",
        "Inability to detect dynamic plugin loading",
        "Inability to read JSON",
      ],
      correct: 3,
    },
    {
      q: "Why is signing artifacts (e.g., Sigstore/cosign) complementary to SCA?",
      a: [
        "It detects CVEs automatically",
        "It establishes provenance/integrity so you know the artifact you scanned is the one deployed",
        "It rotates tokens",
        "It replaces SBOM",
      ],
      correct: 1,
    },
    {
      q: "Pull request gating on critical CVEs is most effective when:",
      a: [
        "Combined with an allowlist for false positives and clear SLA for fixes",
        "All CVEs block merges regardless of severity",
        "It only runs nightly",
        "It is enabled on docs-only repos",
      ],
      correct: 0,
    },
  ],
};
