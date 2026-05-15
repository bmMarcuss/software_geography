import type { QuestionPool } from "./types";

export const questions: QuestionPool = {
  // Argentina — OWASP Top Ten vulnerabilities overview
  "032": [
    {
      q: "Which OWASP Top 10 (2021) category absorbed the older 'Sensitive Data Exposure' label?",
      a: [
        "Security Misconfiguration — defaults, headers, or hardening gaps in deployments",
        "Cryptographic Failures — flaws in encryption choice, key handling, or transport",
        "Insecure Design — architectural flaws no clean implementation can patch over",
        "Vulnerable and Outdated Components — known-CVE libraries left unpatched",
      ],
      correct: 1,
    },
    {
      q: "What is the #1 risk in the OWASP Top 10 (2021)?",
      a: [
        "Injection — once #1, now demoted to a lower spot in the list",
        "Broken Access Control — most prevalent serious risk across tested apps",
        "Cryptographic Failures — formerly known as Sensitive Data Exposure",
        "Server-Side Request Forgery — promoted in 2021 due to cloud metadata risks",
      ],
      correct: 1,
    },
    {
      q: "A new category in 2021 focuses on flaws that no amount of clean implementation can fix. Which is it?",
      a: [
        "Identification and Authentication Failures — weak session or credential handling",
        "Software and Data Integrity Failures — untrusted updates and unsigned artifacts",
        "Insecure Design — missing or flawed control design at the architecture level",
        "Security Logging and Monitoring Failures — missing visibility for detection",
      ],
      correct: 2,
    },
    {
      q: "Which is NOT considered a Broken Access Control symptom?",
      a: [
        "Insecure direct object references — accessing /users/123 when you should not",
        "Missing function-level checks — admin endpoints reachable by ordinary users",
        "Force browsing to admin URLs — discovering unprotected privileged pages",
        "Predictable session tokens — falls under Identification/Authentication Failures",
      ],
      correct: 3,
    },
    {
      q: "SSRF was promoted into the Top 10 primarily because:",
      a: [
        "Browsers stopped blocking cross-origin reads, so any URL fetch became risky",
        "Cloud metadata endpoints turned internal callouts into credential-leak gadgets",
        "TLS 1.3 made internal east-west traffic transparently decryptable by attackers",
        "Container networking removed all firewall layers, exposing every backend",
      ],
      correct: 1,
    },
    {
      q: "An app uses an outdated JS library with a known CVE. Which Top 10 category fits best?",
      a: [
        "Vulnerable and Outdated Components — known CVE in a dependency you ship",
        "Software and Data Integrity Failures — focused on unsigned updates and CI/CD",
        "Insecure Design — the architectural choice to use any third-party code at all",
        "Cryptographic Failures — outdated libraries often have weak crypto bundled",
      ],
      correct: 0,
    },
    {
      q: "Logging passwords accidentally in error traces falls under which Top 10 entry?",
      a: [
        "Cryptographic Failures — sensitive data exposure via insecure storage or transit",
        "Security Logging and Monitoring Failures — about missing logs, not over-logging",
        "Identification and Authentication Failures — weak credential handling protocols",
        "Security Misconfiguration — default verbosity left enabled in production builds",
      ],
      correct: 0,
    },
    {
      q: "Which statement about the OWASP Top 10 is most accurate?",
      a: [
        "It is a complete checklist that proves an app is secure once each is satisfied",
        "It is a regulatory standard maintained by NIST with formal compliance audits",
        "It is an awareness document highlighting common risks, not a full standard",
        "It only applies to enterprise Java applications and ignores other ecosystems",
      ],
      correct: 2,
    },
    {
      q: "A CI pipeline pulls dependencies but does not verify signatures. Which category is most directly implicated?",
      a: [
        "Vulnerable and Outdated Components — using a library with a published CVE",
        "Software and Data Integrity Failures — trusting unsigned updates or artifacts",
        "Security Misconfiguration — pipeline defaults left without hardening applied",
        "Insecure Design — architecture lacks a threat model for supply chain risk",
      ],
      correct: 1,
    },
    {
      q: "Which pair is most commonly confused but represents distinct Top 10 entries?",
      a: [
        "Insecure Design and Security Misconfiguration — design flaw vs. operational gap",
        "Cryptographic Failures and Security Misconfiguration — both about config hygiene",
        "Injection and SSRF — both involve crafted input but target different sinks",
        "Broken Access Control and Authentication Failures — who you are vs. what you can do",
      ],
      correct: 0,
    },
  ],

  // Bolivia — SQL Injection prevention via parameterized queries
  "068": [
    {
      q: "Why are parameterized queries safer than string concatenation?",
      a: [
        "They encode characters such as quotes before sending the SQL to the server",
        "The driver sends the SQL text and parameter values separately, never mixed",
        "They cache the query plan so injection cannot affect the compiled statement",
        "They auto-escape values based on the destination column's declared data type",
      ],
      correct: 1,
    },
    {
      q: "Which call style is fundamentally vulnerable even if all variables look 'sanitized'?",
      a: [
        "PreparedStatement.setString in JDBC bound to a placeholder in the SQL text",
        "Building the SQL with template literals that interpolate user-supplied data",
        "ADO.NET SqlCommand.Parameters.Add with typed parameter objects passed in",
        "Dapper QueryAsync(sql, new { id }) with named parameters in the SQL text",
      ],
      correct: 1,
    },
    {
      q: "A stored procedure executes EXEC(@sql + @user). Is this safe?",
      a: [
        "Yes — stored procedures always parameterize input regardless of body content",
        "Yes — SQL Server validates input syntactically before any EXEC call runs",
        "No — dynamic SQL built inside the procedure body can still be injected",
        "Yes — as long as the procedure owner is dbo and callers have only EXECUTE",
      ],
      correct: 2,
    },
    {
      q: "Which input is the hardest to safely parameterize?",
      a: [
        "Integer ID used in a WHERE clause to filter rows by primary key value",
        "String value used as the right-hand operand of a LIKE pattern expression",
        "Date value used as a bound for a BETWEEN range against a datetime column",
        "Column or table name interpolated into ORDER BY / FROM — not bindable",
      ],
      correct: 3,
    },
    {
      q: "An ORM exposes a raw() escape hatch. When is using it acceptable?",
      a: [
        "When the SQL is fully hardcoded with no user-controlled interpolation present",
        "Never — always use the query builder regardless of the SQL you need to write",
        "When the calling user is authenticated as an admin role with elevated rights",
        "When the result set is small enough that any injection has limited blast radius",
      ],
      correct: 0,
    },
    {
      q: "Which claim about prepared statements is FALSE?",
      a: [
        "Plans can be cached and reused, reducing parsing overhead on repeated calls",
        "They automatically prevent second-order SQL injection from stored values",
        "Parameters are typed by the driver, which can catch many type-mismatch bugs",
        "They eliminate first-order SQL injection when used consistently throughout",
      ],
      correct: 1,
    },
    {
      q: "Second-order SQL injection occurs when:",
      a: [
        "The attacker injects via HTTP headers instead of the request body or query",
        "An ORM caches a malicious query plan from an earlier authenticated session",
        "Previously stored data is later concatenated unsafely into a different query",
        "The application uses synchronous queries instead of async pipelined drivers",
      ],
      correct: 2,
    },
    {
      q: "A LIKE search uses LIKE @pattern. To match the literal string '50%' the user typed, you should:",
      a: [
        "Escape % and _ before binding and add an ESCAPE clause naming the char used",
        "Reject any inputs that contain % or _ characters before binding the parameter",
        "Wrap the user's value in single quotes manually before binding it to the query",
        "Switch to a regex operator like REGEXP and let the engine handle the escaping",
      ],
      correct: 0,
    },
    {
      q: "Which is the strongest defense in depth alongside parameterization?",
      a: [
        "Least-privilege database accounts so each service can do only what it needs",
        "Encoding all output to HTML to prevent characters from being interpreted",
        "Disabling SQL comments in the driver so '--' style payloads cannot be parsed",
        "Forcing TLS 1.2 minimum on database connections to prevent network tampering",
      ],
      correct: 0,
    },
    {
      q: "Which scenario is still vulnerable despite using prepared statements?",
      a: [
        "ORDER BY $columnName where the column name comes from a request header",
        "INSERT INTO t(name) VALUES(?) with a string value bound via setString()",
        "WHERE id = ? with integer input bound by setInt() before execution runs",
        "SELECT name FROM users WHERE email = ? with a string parameter bound in",
      ],
      correct: 0,
    },
  ],

  // Brazil — XSS mitigation and Content Security Policy (CSP)
  "076": [
    {
      q: "Which CSP directive most directly prevents inline event handlers like onclick=...?",
      a: [
        "script-src without 'unsafe-inline' — blocks inline scripts and event handlers",
        "script-src 'unsafe-eval' — disables eval() but still permits inline scripts",
        "default-src 'self' — restricts where resources may load from broadly",
        "form-action 'self' — restricts the targets allowed for form submissions only",
      ],
      correct: 0,
    },
    {
      q: "Output encoding must be chosen based on:",
      a: [
        "The context in which the value is inserted (HTML, attribute, JS, URL, CSS)",
        "The user's locale and their preferred language for error message display",
        "The HTTP method of the request that originally produced the input value",
        "The age of the framework — older frameworks need different encoding rules",
      ],
      correct: 0,
    },
    {
      q: "Reflected XSS differs from stored XSS primarily because:",
      a: [
        "Reflected is more dangerous in all cases because it bypasses CSP enforcement",
        "Reflected payloads come from the current request; stored payloads come from storage",
        "Stored XSS only affects mobile browsers due to differences in cookie handling",
        "Reflected XSS requires the victim to already be logged in to fire successfully",
      ],
      correct: 1,
    },
    {
      q: "What does nonce-based CSP scripting require?",
      a: [
        "A unique per-response nonce on each script tag matching the CSP header value",
        "A static nonce shared between the origin server and any CDN it depends on",
        "A short-lived token sent in a Set-Cookie header and reflected in the markup",
        "Disabling all external scripts and serving every dependency from same origin",
      ],
      correct: 0,
    },
    {
      q: "Why is the HttpOnly cookie flag insufficient to stop XSS impact?",
      a: [
        "HttpOnly blocks JavaScript reads but does not block CSS injection vectors",
        "Injected scripts can still call APIs as the user via fetch from the same origin",
        "HttpOnly only protects against cross-site request forgery, not against XSS",
        "Browsers ignore HttpOnly entirely on cross-origin pages and embedded frames",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a safe sink for user-controlled input?",
      a: [
        "element.textContent — sets text and does not parse HTML or run scripts",
        "JSON.stringify before embedding inside a script tag (with proper escaping)",
        "element.setAttribute('href', 'javascript:' + userInput) — runs as script on click",
        "DOMPurify.sanitize(userInput) when inserting HTML — strips dangerous markup",
      ],
      correct: 2,
    },
    {
      q: "DOM-based XSS occurs when:",
      a: [
        "The server returns previously stored user input in the HTML response body",
        "A WebSocket frame contains malicious payloads that the server fails to filter",
        "The DOM is mutated by a service worker after the initial page response loads",
        "Client-side JS reads a source like location.hash and writes it to a dangerous sink",
      ],
      correct: 3,
    },
    {
      q: "Strict-Dynamic in CSP means:",
      a: [
        "Inline scripts are automatically allowed once any external script is loaded",
        "Eval is replaced with a sandboxed alternative that runs in a separate realm",
        "All same-origin scripts are trusted regardless of nonce or hash attribution",
        "Scripts loaded by a trusted (nonced/hashed) script can load further scripts",
      ],
      correct: 3,
    },
    {
      q: "Which header complements CSP for legacy browsers but does NOT replace it?",
      a: [
        "X-XSS-Protection — legacy browser filter, deprecated in modern browsers",
        "X-Content-Type-Options — prevents MIME sniffing, unrelated to XSS payloads",
        "Referrer-Policy — controls Referer leakage, unrelated to script execution",
        "Strict-Transport-Security — forces HTTPS, unrelated to inline-script policy",
      ],
      correct: 0,
    },
    {
      q: "Trusted Types in browsers help by:",
      a: [
        "Encrypting DOM mutations so injected scripts cannot read sensitive content",
        "Allowing eval() only when CSP is enabled and a nonce is present on the page",
        "Replacing CSP entirely with a TypeScript-based runtime enforcement library",
        "Forcing dangerous sinks to accept only policy-vetted objects, not raw strings",
      ],
      correct: 3,
    },
  ],

  // Chile — CSRF protection patterns
  "152": [
    {
      q: "Which is the strongest single CSRF mitigation for a session cookie?",
      a: [
        "Setting the Secure flag — limits the cookie to HTTPS, unrelated to CSRF",
        "Setting HttpOnly — blocks JS read access, not cross-site request inclusion",
        "Setting Path=/ — only narrows scope; does not affect cross-site sending",
        "Setting SameSite=Strict — blocks cross-site sending in nearly every context",
      ],
      correct: 3,
    },
    {
      q: "Why does double-submit cookie work without server-side state?",
      a: [
        "Modern browsers refuse to send cookies on cross-site requests of any kind",
        "The server signs both cookie and body and validates each before responding",
        "Browsers refuse mismatched header and body values during request submission",
        "An attacker cannot read the cookie to copy its value into a body parameter",
      ],
      correct: 3,
    },
    {
      q: "A pure JSON API with a custom Content-Type header is naturally somewhat protected because:",
      a: [
        "Browsers refuse non-GET methods with credentials by default on cross-site calls",
        "JSON cannot be parsed by HTML forms and is silently dropped by the browser",
        "Custom content types require a CORS preflight, which a cross-site form cannot trigger",
        "Per the HTTP spec, tokens are required by default for any JSON request body",
      ],
      correct: 2,
    },
    {
      q: "SameSite=Lax allows which cross-site requests with cookies?",
      a: [
        "All requests, including images, XHR, and form submissions of any HTTP verb",
        "Only XHR/fetch with credentials: 'include' explicitly set in the call site",
        "Top-level GET navigations only — link clicks, not embedded sub-resources",
        "All POSTs from the same eTLD+1 even if the initiating origin differs entirely",
      ],
      correct: 2,
    },
    {
      q: "The synchronizer token pattern requires:",
      a: [
        "A nonce generated by the CDN edge and stamped into every cacheable response",
        "A short-lived token signed by the browser using an Origin-bound private key",
        "A token bound to the user session, sent in each unsafe request and validated server-side",
        "An OAuth refresh token redeemed on each navigation to grant a new access token",
      ],
      correct: 2,
    },
    {
      q: "Which is NOT a CSRF vector against a banking site?",
      a: [
        "An <img> tag whose src triggers a GET-based state-changing endpoint as the victim",
        "An HTML form submitted via JavaScript on attacker.com targeting the bank origin",
        "A hidden iframe POSTing to the bank with the victim's session cookies attached",
        "A reflected XSS payload running on the bank's own origin (this is XSS, not CSRF)",
      ],
      correct: 3,
    },
    {
      q: "Why is XSS often considered to defeat CSRF defenses?",
      a: [
        "XSS forces cookies to be sent on cross-origin requests by changing fetch settings",
        "XSS bypasses TLS encryption by hooking into the browser's certificate validation",
        "XSS disables SameSite enforcement at runtime by tampering with the cookie store",
        "XSS runs in the victim's origin, so it can read tokens and send authenticated requests",
      ],
      correct: 3,
    },
    {
      q: "Token leakage risk is highest when CSRF tokens are placed in:",
      a: [
        "Hidden form fields — kept in the body of POST requests, not in URLs or logs",
        "Request headers added via JS — not logged by intermediaries or proxies by default",
        "The query string of a GET URL — logged by servers, proxies, browser history",
        "The request body of a POST — not visible in URLs, history, or referrer chains",
      ],
      correct: 2,
    },
    {
      q: "For an SPA with cookie auth, which combination is recommended?",
      a: [
        "SameSite=None with the session cookie scoped to the API origin and CORS preflight required",
        "SameSite=Lax or Strict on the session cookie plus a per-request CSRF token sent in a header",
        "HttpOnly Secure session cookie and a strict Origin allowlist enforced at the gateway tier",
        "JWT stored in localStorage and sent via Authorization header on each fetch from the SPA",
      ],
      correct: 1,
    },
    {
      q: "GET requests that mutate state are dangerous because:",
      a: [
        "They cannot use CSRF tokens at all because tokens must travel in the body",
        "They can be triggered by image tags, links, and prefetch without preflight",
        "Browsers cache the response, leaking sensitive data to disk for any user",
        "They bypass TLS due to how older browsers downgrade idempotent verbs silently",
      ],
      correct: 1,
    },
  ],

  // Guyana — Authentication vs. Authorization (RBAC vs. ABAC)
  "328": [
    {
      q: "Which best distinguishes authentication from authorization?",
      a: [
        "AuthN issues tokens; AuthZ refreshes them when they approach their expiry",
        "AuthN is enforced server-side, while AuthZ is enforced client-side in the UI layer",
        "AuthN verifies who you are; AuthZ decides which actions you are allowed to perform",
        "AuthN relies on TLS for secrecy; AuthZ relies on JWT signatures for trust",
      ],
      correct: 2,
    },
    {
      q: "RBAC scales poorly when:",
      a: [
        "Very few users exist, since defining roles per user becomes redundant overhead",
        "All users share the same role, which reduces matrix complexity dramatically",
        "Permissions depend on dynamic resource attributes (ownership, time, geography)",
        "Roles are stored in a database rather than baked into compiled code modules",
      ],
      correct: 2,
    },
    {
      q: "ABAC policies typically evaluate:",
      a: [
        "Only the user's role assigned in the central identity provider's directory",
        "Attributes of subject, action, resource, and environment together as inputs",
        "A static role-to-permission map maintained by an administrator manually",
        "The HTTP method alone — GET allowed for all, mutations require a flag set",
      ],
      correct: 1,
    },
    {
      q: "Role explosion is a sign that:",
      a: [
        "Authentication is failing and users are creating accounts to bypass identity",
        "JWTs are too short and need additional claims to express delegated authority",
        "RBAC may need to be combined with or replaced by ABAC for finer-grained rules",
        "The database is overloaded by joins against very large role-membership tables",
      ],
      correct: 2,
    },
    {
      q: "Which is NOT a typical authentication factor?",
      a: [
        "Something you know — a password, passphrase, or PIN held in the user's memory",
        "Something you have — a hardware token, a phone, or a smartcard the user carries",
        "Something you are — biometrics such as a fingerprint or face used for matching",
        "Something you can do — not a standard category; behavioral signals are biometrics",
      ],
      correct: 3,
    },
    {
      q: "ReBAC (relationship-based access control) is most useful when:",
      a: [
        "Sessions are short and revocation can be handled entirely by token expiration",
        "Users are static and never change roles after their account is first provisioned",
        "Permissions follow object graphs (e.g., folder contains file, team owns project)",
        "Auth is delegated entirely to a SAML IdP that returns a flat list of group claims",
      ],
      correct: 2,
    },
    {
      q: "Putting authorization checks only in the UI is dangerous because:",
      a: [
        "Attackers can call APIs directly, bypassing the UI controls entirely with curl",
        "Browsers ignore JavaScript on slow connections, leaving the page un-protected",
        "UI checks slow the page render because each component needs a permission probe",
        "JavaScript code is encrypted in transit only, not at rest in the browser cache",
      ],
      correct: 0,
    },
    {
      q: "Where should the principle of least privilege apply?",
      a: [
        "Primarily at the network edge, where an API gateway can enforce one canonical policy",
        "Primarily at the audit layer, so any over-broad access is at least visible after the fact",
        "Primarily at the IdP, where group membership decisions cascade to every downstream system",
        "Across every layer — users, services, processes, and the tokens that are issued to each one",
      ],
      correct: 3,
    },
    {
      q: "Which best describes 'authorization in depth'?",
      a: [
        "Letting the gateway handle all checks so backends can stay simple and trust calls",
        "Enforcing checks at gateway, service, and data layers so a single bypass is not fatal",
        "Using TLS at every hop so traffic cannot be replayed across network segments",
        "Issuing multiple tokens per user — one for each backend service they may call",
      ],
      correct: 1,
    },
    {
      q: "A claim 'role: admin' inside a JWT is:",
      a: [
        "Only trustworthy after signature verification and against an expected issuer and audience",
        "Always trustworthy because JWTs are encrypted end-to-end between client and server",
        "Trustworthy whenever it is sent over TLS, since transport prevents tampering en route",
        "Equivalent to ABAC by default because role is one attribute of the calling subject",
      ],
      correct: 0,
    },
  ],

  // Paraguay — JWT security, token expiration, and rotation
  "600": [
    {
      q: "Why is alg: none a critical risk in JWTs?",
      a: [
        "It signals 'no signature', so a forged token passes validation if accepted",
        "It disables payload encryption, exposing claims to anyone on the network",
        "It uses a deprecated hash function that has been broken by recent research",
        "It allows token replay only, not full forgery, but is still considered risky",
      ],
      correct: 0,
    },
    {
      q: "A refresh token is typically:",
      a: [
        "An opaque, longer-lived credential redeemed at the auth server for new access tokens",
        "A short-lived JWT identical in shape and lifetime to the access token issued",
        "A hashed copy of the user's password kept server-side for re-authentication",
        "A signed nonce stored in the URL fragment so it survives across page reloads",
      ],
      correct: 0,
    },
    {
      q: "Which claim binds a token to its intended API audience?",
      a: [
        "aud — names the intended recipient(s), letting verifiers reject misrouted tokens",
        "sub — identifies the subject (user), not the audience that should accept it",
        "iss — names the issuer of the token, not the API it is meant to be sent to",
        "jti — a unique token ID used for revocation tracking, not audience binding",
      ],
      correct: 0,
    },
    {
      q: "Key rotation via JWKS works because:",
      a: [
        "All signing keys are derived deterministically from the user's password material",
        "Clients sign tokens with multiple keys at once so verifiers can pick any of them",
        "JWTs embed both public and private keys in the header for portable verification",
        "Verifiers select the public key by the token's kid header from a published key set",
      ],
      correct: 3,
    },
    {
      q: "Why should secrets NOT be placed in JWT payload claims?",
      a: [
        "Payload fields cannot store arbitrary JSON, only short string values are allowed",
        "Claims expire too quickly for secrets to remain useful in downstream services",
        "The payload is signed but not encrypted, so anyone with the token can read it",
        "The JWT standard explicitly forbids private values in any registered claim name",
      ],
      correct: 2,
    },
    {
      q: "A common JWT pitfall is accepting tokens signed with HS256 when the verifier expected RS256, because:",
      a: [
        "HS256 is faster, so attackers exploit performance differences to evade detection",
        "Verifiers may use the RSA public key as an HMAC secret if they trust the alg header",
        "RS256 truncates the payload when the key size is too small for the claim count",
        "JWTs always use HS256 internally, regardless of which alg header is set publicly",
      ],
      correct: 1,
    },
    {
      q: "Refresh-token rotation with reuse detection means:",
      a: [
        "Refresh tokens never expire as long as the user keeps using the application daily",
        "Refresh tokens are bound to a specific TLS session and break when the session ends",
        "Each refresh token is signed twice — once by the IdP and once by the resource API",
        "Each refresh invalidates the previous token; reusing an old one revokes the session",
      ],
      correct: 3,
    },
    {
      q: "Which storage option for access tokens in a browser SPA has the worst XSS exposure?",
      a: [
        "HttpOnly Secure cookie — attached automatically by the browser on every same-origin call",
        "IndexedDB — same-origin keyed object store the page reads via an asynchronous API",
        "An in-memory variable held by the SPA's auth module for the lifetime of the page",
        "localStorage — same-origin synchronous string store read via window.localStorage by any script",
      ],
      correct: 3,
    },
    {
      q: "Why are JWTs hard to revoke?",
      a: [
        "They cannot be parsed without the signing key, so verifiers cannot inspect them",
        "TLS termination at proxies prevents the auth server from doing revocation lookups",
        "They lack a kid claim by default, which prevents key-based revocation strategies",
        "They are typically validated statelessly until expiry, so revocation needs a blocklist",
      ],
      correct: 3,
    },
    {
      q: "Which is the most defensible access-token lifetime for most web APIs?",
      a: [
        "24 hours — long enough that revocation lookups are rarely needed during a day",
        "5–15 minutes paired with a refresh flow — limits blast radius if a token leaks",
        "Until the user explicitly logs out — convenient but creates large revocation lists",
        "30 days — typical for refresh tokens, far too long for access tokens themselves",
      ],
      correct: 1,
    },
  ],

  // Peru — Secure storage of secrets and credentials
  "604": [
    {
      q: "Which practice is the MOST harmful?",
      a: [
        "Committing a .env with production credentials to a private repository readable by all developers",
        "Rotating a long-lived API key once a quarter without revoking the prior key for a grace period",
        "Issuing workload-identity tokens with a one-hour TTL bound to the pod's service account",
        "Encrypting secrets at rest in a managed KMS where any developer role can request a decrypt",
      ],
      correct: 0,
    },
    {
      q: "Why is workload identity (IRSA, Managed Identity) preferred over static keys?",
      a: [
        "Workload identity works only on Linux, simplifying audit by reducing the attack surface",
        "Workload identity is free of any infrastructure cost, while static keys require KMS billing",
        "Workload identity uses MD5 hashing internally, which is faster than HMAC-SHA-256",
        "There is no long-lived credential to leak; short-lived tokens are minted from platform trust",
      ],
      correct: 3,
    },
    {
      q: "A secret accidentally pushed and immediately force-deleted from history is:",
      a: [
        "Safe, since rewriting git history makes the value unreachable to readers cloning later",
        "Safe if push protection is enabled, since the host blocks the value from propagating",
        "Safe as long as the repository is private and only company employees have access",
        "Likely compromised; rotate the secret immediately and assume copies have been taken",
      ],
      correct: 3,
    },
    {
      q: "Dynamic secrets in Vault are useful because:",
      a: [
        "They are minted per request with a short TTL and can be revoked centrally on demand",
        "They are randomly generated dictionary words that are easier to remember in incidents",
        "They never expire, which removes the operational burden of credential rotation events",
        "They are stored directly in source code repositories, encrypted with deploy-time keys",
      ],
      correct: 0,
    },
    {
      q: "Storing secrets in environment variables is acceptable when:",
      a: [
        "The deployment system reads the value from a config file checked into the same private repository",
        "The variable is loaded once at boot via /proc/self/environ and then process-dumps are disabled",
        "The orchestrator templates the value into a Kubernetes Secret and mounts it as an env var",
        "A secret manager injects them at startup, processes don't dump environment to logs, and the runtime clears them after read",
      ],
      correct: 3,
    },
    {
      q: "Encrypting secrets in git with a tool like SOPS is best paired with:",
      a: [
        "A single long shared passphrase rotated yearly by the platform team and used across all repositories",
        "KMS-backed keys plus least-privilege IAM policies that scope decrypt rights per secret and per role",
        "A HashiCorp Vault token persisted in the CI service's environment so workflows can decrypt at build",
        "Age recipient keys generated on each developer's laptop and committed to the repo for portability",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a secret-scanning best practice?",
      a: [
        "Pre-commit hook scanning to catch leaks before they reach the central repository",
        "Storing scan results in a public bucket for transparency about your security posture",
        "Periodic full history scans to find secrets committed before scanning was rolled out",
        "Server-side push protection that rejects pushes containing detected credentials",
      ],
      correct: 1,
    },
    {
      q: "Hardcoded credentials in container images are dangerous because:",
      a: [
        "Containers cannot use environment variables to inject runtime configuration at start",
        "Images cannot be rebuilt to remove a credential once it is baked into a published layer",
        "Image layers are immutable and cached in registries that many internal teams can read",
        "Docker rejects images on push when it detects credentials, breaking the release pipeline",
      ],
      correct: 2,
    },
    {
      q: "A 'break-glass' admin credential should be:",
      a: [
        "Held offline in a sealed envelope with audited retrieval and rotation immediately after each use",
        "Issued just-in-time by the IdP on quorum approval, with audit and TTL but no offline copy at all",
        "Stored in the team's password manager with MFA required and a documented incident-only policy",
        "Pre-provisioned as a long-lived account in the cloud IAM with logging enabled and SSO bypassed",
      ],
      correct: 0,
    },
    {
      q: "Which control most reduces blast radius if one service is compromised?",
      a: [
        "Cluster-wide network policy that allows any pod to call any other pod over an mTLS overlay",
        "Centralized audit logging that ships every API call to an immutable store reviewed weekly",
        "Per-service identities with permissions scoped narrowly to that service's own data and APIs",
        "A shared platform IAM role assumed by every workload, with calls tagged by service for audit",
      ],
      correct: 2,
    },
  ],

  // Suriname — TLS/SSL certificate lifecycle and HSTS
  "740": [
    {
      q: "Which HSTS configuration meets the requirements for HSTS preload?",
      a: [
        "max-age=3600; includeSubDomains — max-age far too short to qualify for preload",
        "max-age=31536000; includeSubDomains; preload — one year, subdomains, preload directive",
        "max-age=0; preload — explicitly tells browsers to drop the pin, not eligible for preload",
        "max-age=86400 — one day with no includeSubDomains and no preload directive present",
      ],
      correct: 1,
    },
    {
      q: "ACME protocol primarily automates:",
      a: [
        "Domain validation and certificate issuance via challenge-response with the certificate authority",
        "Certificate revocation only — issuance must still be performed via manual CSR submission",
        "DNS zone hosting and apex record management for domains used in TLS deployments",
        "Browser trust store updates that propagate root certificate changes to clients automatically",
      ],
      correct: 0,
    },
    {
      q: "Why might OCSP stapling be preferred over plain OCSP?",
      a: [
        "It hides revocation status from clients, simplifying the TLS handshake significantly",
        "It eliminates the need for the server to hold its private key during connection setup",
        "It is required by TLS 1.3 — handshakes without stapling are rejected by modern clients",
        "The server fetches and 'staples' the OCSP response, removing client-to-CA calls and a privacy leak",
      ],
      correct: 3,
    },
    {
      q: "Setting HSTS max-age=0 does what?",
      a: [
        "Enables HSTS for one year (the most common default duration used in practice today)",
        "Forces HTTPS forever — combined with preload, this becomes a permanent commitment",
        "Tells browsers to remove the existing HSTS pin, effectively disabling HSTS for that host",
        "Is invalid syntax that browsers ignore, leaving any prior HSTS pin in place unchanged",
      ],
      correct: 2,
    },
    {
      q: "Certificate pinning in mobile apps creates which risk?",
      a: [
        "Slower handshakes only, because the app must compare the pin against the chain every time",
        "The app becomes unreachable if the pinned cert is rotated and the app is not updated in time",
        "Reduced security overall because pinning weakens the chain-of-trust model on each request",
        "Browser warnings shown to users whenever the app launches after a routine certificate renewal",
      ],
      correct: 1,
    },
    {
      q: "An expired intermediate certificate typically causes:",
      a: [
        "Only old browsers to break, since modern clients tolerate one chain hop expiring late",
        "A slight latency increase as clients fall back to alternate trust paths during validation",
        "Full chain validation failures across most clients because the path becomes untrusted",
        "Renegotiation loops where the client and server alternate proposing different chain hops",
      ],
      correct: 2,
    },
    {
      q: "Which TLS version should new deployments START with?",
      a: [
        "TLS 1.0 — broadly compatible but deprecated due to known cryptographic weaknesses today",
        "TLS 1.2 as a minimum, preferring TLS 1.3 where the stack and clients both support it",
        "TLS 1.1 — still seen in legacy stacks but considered deprecated by the IETF and major vendors",
        "SSL 3.0 — historical baseline removed from browsers more than a decade ago due to POODLE",
      ],
      correct: 1,
    },
    {
      q: "Wildcard certificates are most appropriate when:",
      a: [
        "All subdomains are operated within a single trust boundary by one operations team",
        "Every subdomain runs on independently owned servers across separate organizational owners",
        "You need Extended Validation (EV) — wildcard certs are commonly used in EV deployments",
        "You want OCSP turned off entirely because wildcard certs do not require revocation checks",
      ],
      correct: 0,
    },
    {
      q: "Why are short-lived certificates (e.g., 90 days) a security improvement?",
      a: [
        "They tighten the CRL/OCSP cadence so revocation lists never grow large enough to skip refreshes",
        "They force ECDSA over RSA, narrowing the cipher surface available to the server's TLS stack",
        "They require hardware-bound private keys because no CA will issue short-lived certs to soft keys",
        "They shrink the leak window if a key is compromised, and force renewal automation that catches drift",
      ],
      correct: 3,
    },
    {
      q: "Certificate Transparency (CT) helps detect:",
      a: [
        "Weak cipher suites configured on servers by inspecting handshake offers continuously",
        "Expired certificates left in production by alerting before the not-after date is reached",
        "Mis-issued certificates by logging publicly every cert issued by any participating CA",
        "TLS downgrade attacks where the client falls back to a weaker protocol mid-handshake",
      ],
      correct: 2,
    },
  ],

  // Uruguay — CAPTCHA/bot protection strategies
  "858": [
    {
      q: "Which is the main downside of visible image CAPTCHAs?",
      a: [
        "They are free to use, which means anyone can deploy them without any vendor lock-in",
        "They block legitimate same-origin crawlers like Googlebot from indexing the public site",
        "They are too easy to deploy, leading teams to over-rely on them as the only bot defense",
        "Accessibility and user friction, plus modern ML models can solve many image puzzles automatically",
      ],
      correct: 3,
    },
    {
      q: "Invisible/risk-based challenges like Turnstile rely primarily on:",
      a: [
        "Behavioral signals and device telemetry used to score risk before issuing a challenge",
        "Pixel patterns the user identifies in a grid of distorted images on the screen",
        "Email verification via a one-time link clicked from the inbox before submission",
        "Two-factor authentication using a one-time code generated by an authenticator app",
      ],
      correct: 0,
    },
    {
      q: "A proof-of-work bot challenge increases attacker cost by:",
      a: [
        "Asking each request to complete a Google login flow before reaching the protected endpoint",
        "Slowing the TLS handshake artificially by injecting delays into the certificate verification",
        "Sending an SMS one-time code to a phone number that must be entered before the submit",
        "Requiring CPU-bound computation per request that legitimate clients absorb but bots find costly",
      ],
      correct: 3,
    },
    {
      q: "Rate limiting alone is insufficient against bots because:",
      a: [
        "Bots cannot send fewer requests, since the protocol forces minimum traffic per second",
        "Rate limiters are illegal in some jurisdictions when applied to anonymous traffic flows",
        "Distributed botnets evade per-IP limits, so device and behavior signals are also needed",
        "TLS encryption prevents the server from accurately counting requests during a session",
      ],
      correct: 2,
    },
    {
      q: "A 'honeypot' field works by:",
      a: [
        "Tracking the user's geolocation via the browser's permission-gated geolocation API",
        "Logging the requesting IP address for later manual review by a security analyst on call",
        "Asking trivia questions tailored to the application's domain, which bots cannot easily answer",
        "Including a hidden form field that humans never fill but auto-filling bots populate by default",
      ],
      correct: 3,
    },
    {
      q: "Which is NOT a typical signal in bot scoring?",
      a: [
        "Compiler version of the client OS — not observable from the network or the browser",
        "TLS fingerprint (ja3/ja4) — clients reveal much through their handshake parameters",
        "User-Agent header value — easily spoofed but still useful as one signal among many",
        "Mouse movement entropy — humans produce noisy mouse paths, automation often does not",
      ],
      correct: 0,
    },
    {
      q: "Adaptive challenges balance friction by:",
      a: [
        "Showing a CAPTCHA to every user on every request to maximize bot-catching effectiveness",
        "Only challenging requests above a risk threshold, leaving low-risk traffic uninterrupted",
        "Disabling JavaScript challenges so the experience is purely server-side and consistent",
        "Blocking all traffic originating from a VPN regardless of any other behavioral signal",
      ],
      correct: 1,
    },
    {
      q: "Why is blocking by IP problematic at scale?",
      a: [
        "Many legitimate users share NAT'd IPs (carrier-grade NAT, corporate networks, public Wi-Fi gateways)",
        "Attackers can rent residential proxy pools by the hour, so any single-IP block is trivially rotated",
        "IPv6 address space is so large that blocklists cannot enumerate every host an attacker may use",
        "Geo-IP databases lag real allocations by weeks, so country-level blocks misclassify roaming users",
      ],
      correct: 0,
    },
    {
      q: "A 'verify with phone' step protects against:",
      a: [
        "All bots — phone verification is the only reliable signal for human presence on the internet",
        "TLS downgrade attacks against the login endpoint by requiring an out-of-band second channel",
        "Cheap throwaway accounts but not against SIM-farm operations that hold thousands of numbers",
        "Credential stuffing only — phone verification is irrelevant for any other class of bot abuse",
      ],
      correct: 2,
    },
    {
      q: "Which combination provides the strongest bot defense?",
      a: [
        "An invisible CAPTCHA on signup combined with a curated deny list of known-bad ASN identifiers",
        "Behavioral scoring, request rate limits, step-up authentication on risky actions, and WAF rules",
        "JavaScript obfuscation of the client bundle combined with periodic anti-bot script rotation",
        "Email confirmation on signup combined with phone verification before any state-changing action",
      ],
      correct: 1,
    },
  ],

  // Aruba — Dependency vulnerability scanning
  "533": [
    {
      q: "Why is scanning lockfiles preferred over scanning manifests like package.json?",
      a: [
        "Lockfiles are faster to parse because they use a compact binary format on most ecosystems",
        "Manifests are encrypted by default, so scanners cannot read them without a project key",
        "Lockfiles list transitive resolved versions actually installed, not just the version ranges",
        "Manifests do not include licensing information, while lockfiles carry full SPDX identifiers",
      ],
      correct: 2,
    },
    {
      q: "SBOM formats commonly used today include:",
      a: [
        "SARIF and SAML — static-analysis result format and federation assertion format respectively",
        "PKCS#12 and X.509 — cryptographic key bundle and certificate formats, unrelated to SBOM",
        "JWT and OIDC — authentication token format and identity-layer protocol, unrelated to SBOM",
        "SPDX and CycloneDX — two widely adopted standards for software bill of materials output",
      ],
      correct: 3,
    },
    {
      q: "A CVE rated 9.8 in a dev-only dependency should typically be treated:",
      a: [
        "With context — assess actual exploitability in the usage path before prioritizing remediation",
        "Identically to a runtime CVE of equal CVSS score because the score reflects severity alone",
        "Always ignored, since dev-only code is not shipped to customers and cannot be exploited",
        "As a trigger for an automatic production rollback even though the code does not run there",
      ],
      correct: 0,
    },
    {
      q: "Dependabot / Renovate automate which key step?",
      a: [
        "Generating a full SBOM for each repository on every push to the main branch automatically",
        "Opening pull requests to upgrade dependencies with known vulnerabilities or new versions",
        "Running automated penetration tests against the deployed staging environment after merge",
        "Issuing TLS certificates for any new subdomain referenced in the repository's config files",
      ],
      correct: 1,
    },
    {
      q: "Reachability analysis improves SCA signal-to-noise by:",
      a: [
        "Removing test code from the analyzed set so coverage numbers do not skew the SCA results",
        "Increasing the CVE severity score automatically based on which language ecosystem you use",
        "Checking whether the vulnerable function is actually invoked from any of your code paths",
        "Encrypting vulnerability metadata so attackers cannot read the database of known issues",
      ],
      correct: 2,
    },
    {
      q: "Pinning exact versions vs. allowing ranges trades:",
      a: [
        "Authentication for authorization — pinned versions enforce who can change deps, not what",
        "Latency for throughput — pinned dependencies improve runtime but cost build time on CI",
        "Disk usage for memory — pinned dependencies pre-cache the whole tree to local disk",
        "Stability for automatic patch uptake — pinned versions don't move; ranges absorb fixes",
      ],
      correct: 3,
    },
    {
      q: "Typosquatting in package registries refers to:",
      a: [
        "CVE identifiers being misspelled in published advisories due to vendor data-entry mistakes",
        "Outdated lockfiles that still reference yanked versions long after the maintainer removed them",
        "Malicious packages published with names visually similar to popular libraries to fool users",
        "Wrong CVSS scores published by the maintainer that overstate or understate real severity",
      ],
      correct: 2,
    },
    {
      q: "Which is NOT a typical SCA limitation?",
      a: [
        "False positives on unused code where the vulnerable function is never actually invoked",
        "Missing CVEs for very new vulnerabilities that have not yet been published to advisory feeds",
        "Inability to read JSON — every SCA tool can parse JSON-based package manifests fine",
        "Inability to detect dynamic plugin loading where the dependency is resolved at runtime",
      ],
      correct: 2,
    },
    {
      q: "Why is signing artifacts (e.g., Sigstore/cosign) complementary to SCA?",
      a: [
        "It validates that a package's listed dependencies match the lockfile the SCA scanner consumed",
        "It establishes provenance so you can verify the artifact the SCA tool scanned is the one running",
        "It prevents the registry from serving a substituted tarball under the same version identifier",
        "It attests the signer's identity, which the SCA tool can correlate with maintainer reputation data",
      ],
      correct: 1,
    },
    {
      q: "Pull request gating on critical CVEs is most effective when:",
      a: [
        "Every CVE blocks merges regardless of severity, ensuring developers cannot ignore findings",
        "Combined with an allowlist for known false positives and a clear SLA for fixes on real issues",
        "It only runs nightly, so PR authors see results the morning after they opened the change",
        "It is enabled on docs-only repositories where there are no runtime dependencies present",
      ],
      correct: 1,
    },
  ],
};
