# Semantic-tell audit — JavaScript/TypeScript + Front-end

Audited 450 questions across 2 files. Flagged 34 with potential semantic tells.

Calibration note: I leaned conservative — only flagging the clearest sentiment-mirrors, tautologies where the stem's framing is restated almost verbatim in the correct option, and lone-different "NOT/which is" questions where one option is comically out of place. The two files have an unusual amount of those "NOT a typical X" closers where the wrong-by-design option is a self-evidently silly choice (oddly-trivial vs. complex peers, or a hard-no overclaim against three normal options). Those dominate the flag list.

## javascript.ts

### iso 156 (China — JS event loop), question 10
**Pattern:** lone-difference correct / trivial domain
**Question:** "Which is NOT true about the event loop?"
**Options:**
- A) Microtasks can be queued both by user code and by the JavaScript engine itself
- B) A single macrotask is processed per event loop iteration before the next phase
- C) Microtasks run on a separate OS thread to avoid blocking the main JS thread ← correct
- D) Long-running microtasks can delay rendering by holding the loop in drain mode
**Tell:** C is the only option asserting multithreading. "JS is single-threaded" is one of the first things every JS dev learns; the lone "separate OS thread" claim is recognizable as the imposter without any event-loop knowledge.
**Suggestion:** make C describe something more plausible like "microtasks always run between every JS expression" so the wrongness depends on event-loop knowledge, not single-thread folklore.

### iso 392 (Japan — Closures), question 9
**Pattern:** lone-difference correct
**Question:** "Which is NOT a typical use of closures?"
**Options:**
- A) Memoization caches keyed by the function's arguments and stored in scope state across calls
- B) Private fields before class private fields were standardized via outer variables and closures
- C) Implementing tail-call optimization automatically, transparently across invocations ← correct
- D) Currying and partial application, where outer args are remembered by the inner fn at call time
**Tell:** A, B, D are all paraphrases of canonical closure examples; C names a totally unrelated compiler optimization. The mismatch is obvious without knowing closures.
**Suggestion:** swap C for something at least closure-adjacent (e.g. "implementing thread-local storage between async calls").

### iso 410 (South Korea — Hoisting), question 3
**Pattern:** sentiment mirror / tautological correct
**Question:** "Which is hoisted with both its name AND its body?"
**Options:**
- A) function declarations like 'function foo(){}', callable from earlier in the scope ← correct
- B) function expressions like 'const foo = function(){}' — only the const name hoists
- C) arrow function assignments like 'const foo = () =>...' — only the binding hoists
- D) class declarations — hoisted by name into the scope's TDZ but not initialized yet
**Tell:** Stem asks for "name AND body"; B/C/D all explicitly say "only the name/binding hoists" or "not initialized yet" (i.e. body excluded). A is the only one whose description matches the dual claim in the stem.
**Suggestion:** rewrite each distractor without disclaiming "only the name" so the choice requires recalling function-declaration semantics.

### iso 408 (North Korea — ES modules), question 1
**Pattern:** sentiment mirror
**Question:** "Tree-shaking primarily depends on:"
**Options:**
- A) CommonJS require() calls being statically analyzable across the dependency graph
- B) Minification removing unused identifiers and dead branches at the very end
- C) Static import/export statements with no top-level side effects in modules ← correct
- D) Dynamic import() splitting chunks at runtime based on actual call site usage
**Tell:** Stem says "primarily depends on". C contains the magic phrase "static import/export ... no side effects" — both classic tree-shaking buzzwords. A misattributes to CJS (the opposite); B/D describe other concerns. Picker matches buzzword density without reasoning about how tree-shaking actually works.
**Suggestion:** make A talk about ES modules too (e.g. "ES module imports being live bindings"), so the correct option doesn't have a monopoly on the topic vocabulary.

### iso 050 (Bangladesh — Generators), question 7
**Pattern:** lone-difference correct / sentiment mirror
**Question:** "Which is NOT a typical use of generators?"
**Options:**
- A) Lazy infinite sequences that produce values only as consumers request them via next() calls
- B) Cooperative pause/resume scheduling, where the body yields back to a driver loop on each yield
- C) Replacing async/await for synchronous code paths that have no real asynchronous work ← correct
- D) Implementing coroutines or pull-based streams as composable producer/consumer pairs over channels
**Tell:** C is a self-defeating sentence: "replacing async/await for synchronous code" — async/await isn't for sync code in the first place. The phrasing reads like nonsense on its face, with no generator knowledge required.
**Suggestion:** replace C with a plausible-but-wrong claim like "implementing tail-recursive folds over arrays".

### iso 818 (Egypt — Reconciliation), question 2
**Pattern:** lone-difference correct
**Question:** "Why are stable keys important in lists?"
**Options:**
- A) Index keys force unnecessary remounts and lose state when items reorder ← correct
- B) Stable keys speed up Babel's transformation of JSX into createElement calls
- C) They are required by ESLint's recommended ruleset to enable list rendering
- D) They enable server-side rendering of dynamic lists in framework adapters
**Tell:** B/C/D all attribute keys to unrelated tooling (Babel, ESLint, SSR). A is the only one describing actual reconciliation behavior — which is exactly the topic.
**Suggestion:** distractors should describe plausible reconciliation outcomes ("speed up VDOM diffing by hashing the children") rather than off-topic tooling.

### iso 818 (Egypt — Reconciliation), question 3
**Pattern:** lone-difference correct
**Question:** "Fiber's main architectural advantage:"
**Options:**
- A) It runs all JavaScript on a dedicated worker thread separate from the UI
- B) It eliminates the virtual DOM in favor of direct imperative DOM updates
- C) Work is split into units that can pause, resume, and be prioritized ← correct
- D) It removes the need to specify keys when rendering lists of elements
**Tell:** A says "worker thread", B says "eliminates VDOM", D says "removes need for keys" — all obvious overclaims for any frontend dev. C is the calm, plausible answer; pick by sentiment.
**Suggestion:** make distractors more nuanced (e.g. "It batches DOM writes into a single rAF call", "It auto-memoizes pure components").

### iso 818 (Egypt — Reconciliation), question 5
**Pattern:** trivial domain knowledge
**Question:** "React.memo:"
**Options:**
- A) Memoizes the component's children and skips rendering any descendant subtree
- B) Caches network requests made by the component for the whole session lifetime
- C) Skips re-rendering when props are shallowly equal to the previous render ← correct
- D) Replaces useMemo entirely and is preferred for memoizing any computed value
**Tell:** B is the most obvious imposter (memo caching HTTP requests?). The remaining tension is between A and C, but C is the textbook definition. Picker can eliminate B without thinking and lands quickly.
**Suggestion:** drop B for a plausible-wrong like "deeply compares props and reruns only if any nested value changed".

### iso 818 (Egypt — Reconciliation), question 10
**Pattern:** lone-difference correct
**Question:** "Which is NOT something the reconciler does?"
**Options:**
- A) Diff the old and new element trees to find structural differences in the tree
- B) Determine which nodes should mount, update, or unmount during this commit
- C) Run side-effect cleanup synchronously between every user keypress event ← correct
- D) Reuse existing fiber nodes where the type and key match position consistently
**Tell:** A, B, D describe core reconciler tasks in matching vocabulary. C jumps to "side-effect cleanup ... every user keypress event" — out-of-frame.
**Suggestion:** put C in the same vocabulary frame, e.g. "Recompute every parent context value on every child render".

### iso 180 (DRC — Suspense/Concurrent), question 5
**Pattern:** sentiment mirror / tautological correct
**Question:** "Why is the waterfall pattern (parent fetches → child fetches) bad?"
**Options:**
- A) It is mandated by Suspense and impossible to avoid in modern React apps
- B) It cannot be batched into a single HTTP/2 multiplexed request stream
- C) It violates StrictMode invariants and triggers double-invocation warnings
- D) It serializes requests; prefer parallel/lifted fetches or route loaders ← correct
**Tell:** Stem already describes the pattern as serial ("parent → child"). D restates the same thing as "serializes requests". A/B/C invoke unrelated mechanisms (Suspense mandate, HTTP/2, StrictMode). The stem hands the answer to D.
**Suggestion:** drop the explicit "parent fetches → child fetches" parenthetical so the picker has to know what waterfall means.

### iso 818 reconciler intersects iso 800 (Uganda — Svelte), question 10
**Pattern:** lone-difference correct
**Question:** "Which is NOT true about Svelte?"
**Options:**
- A) It compiles to vanilla JavaScript that updates DOM directly without VDOM
- B) It uses a runtime virtual DOM with reconciliation similar to React's design ← correct
- C) It has scoped styles by default in .svelte files via compile-time hashing
- D) It supports server-side rendering via the SvelteKit meta-framework adapters
**Tell:** Within the 800 pool, every question's correct option negates the VDOM claim. The topic comment literally says "compiler-driven reactivity". Anyone who read the topic heading picks B by category alone.
**Suggestion:** B is fine in isolation but at the pool level the VDOM-trap is overused — consider rotating in a distractor like "It uses fine-grained signals introduced in version 5" or similar.

### iso 800 (Uganda — Svelte), question 1
**Pattern:** tautological correct / lone-difference
**Question:** "Svelte's defining trait:"
**Options:**
- A) Runtime virtual DOM that diffs against a snapshot tree on every state change
- B) Compile-time transformation into imperative DOM update code, no runtime VDOM ← correct
- C) Worker-thread rendering of components with messages passed back to main thread
- D) Server-only rendering with no client-side hydration or interactive component code
**Tell:** The category header on iso 800 reads "Svelte's compiler-driven reactivity". B is the only option containing the word "compile-time" — which is the topic heading. C and D are extreme overclaims that no framework matches.
**Suggestion:** make C describe a plausible-but-wrong reactivity model (e.g. "Proxy-trap based fine-grained reactivity at runtime").

### iso 012 (Algeria — XState), question 10
**Pattern:** lone-difference correct (trivial-vs-complex peers)
**Question:** "Which is NOT a typical reason to adopt a state machine library?"
**Options:**
- A) Complex multi-step flows such as wizards, checkout funnels, or onboarding tours
- B) Concurrent UI regions like modals, dropdowns, and tooltips with overlapping rules
- C) A single boolean toggle for one isolated button on an otherwise simple page ← correct
- D) Long-running orchestration of asynchronous work with retries and cancellation
**Tell:** A/B/D describe complex multi-state scenarios — all reasonable triggers. C describes the simplest possible UI state and reads as the obvious "overkill" mismatch. Picker uses the complexity gap, not state-machine intuition.
**Suggestion:** make C describe a moderately complex case that still doesn't warrant a state machine (e.g. "A two-step form with optional second step").

### iso 729 (Sudan — Component libraries), question 8
**Pattern:** sentiment mirror
**Question:** "Accessibility considerations across these libs:"
**Options:**
- A) All ship perfect accessibility out of the box with no further effort needed
- B) Quality varies; headless libs like Radix are strongest, teams should still test ← correct
- C) Only Tailwind has accessibility features and other libraries omit them entirely
- D) Accessibility is irrelevant for component libraries since users can override it
**Tell:** A overclaims, C narrowly false, D is the comically dismissive option. B is the moderate, measured answer. Pick the "balanced expert" voice and you win.
**Suggestion:** make distractors plausible technical claims (e.g. "AntD enforces ARIA via runtime checks; MUI does not") rather than vibe-extreme alternatives.

### iso 729 (Sudan — Component libraries), question 10
**Pattern:** lone-difference correct / sentiment mirror
**Question:** "Which is NOT a typical reason to adopt a component library?"
**Options:**
- A) Skip building common widgets like buttons, modals, and dropdowns from scratch
- B) Accessibility baseline to ensure components meet WCAG standards out of the box
- C) Consistent design system across teams and products with shared visual tokens
- D) Maximize unique, brand-specific visual identity at any cost to delivery speed ← correct
**Tell:** "at any cost" is a weasel-loaded tell — the only option containing a hyperbolic qualifier and clearly inverted-sentiment ("unique brand identity" runs against the homogenizing purpose of a component library).
**Suggestion:** rewrite D without "at any cost": "Pixel-perfect implementation of a bespoke design system co-authored with a brand agency" — still subtly wrong but reads neutral.

### iso 231 (Ethiopia — Context vs state libs), question 10
**Pattern:** lone-difference correct (trivial-vs-complex peers)
**Question:** "Which is NOT a reasonable trigger to reach for an external state lib?"
**Options:**
- A) Need selector-based subscriptions across deeply nested component trees
- B) Cross-slice middleware needs like logging, undo/redo, or async sagas
- C) Time-travel debugging support for replaying app state across actions
- D) Storing a single boolean toggle local to one component's render output ← correct
**Tell:** A/B/C all name advanced features that state libs are made for. D names the textbook "useState case" — opposite end of the complexity scale. Picker eyeballs the scale gap.
**Suggestion:** see iso 012 q10 — make D a moderately-shared case that still doesn't need a lib.

### iso 116 (Cambodia — Service Workers), question 1
**Pattern:** lone-difference correct / trivial domain
**Question:** "A Service Worker:"
**Options:**
- A) Runs on the main thread alongside the page, sharing DOM access and the JS environment
- B) Is the same as a Web Worker, just registered through a slightly different browser-level API
- C) Runs in the same JS context as the page, with no isolation between worker and main scripts
- D) Runs in a separate worker, intercepts network requests via fetch event, has no DOM access ← correct
**Tell:** A and C are paraphrases of the same wrong claim ("same thread / same context"). The only way to be coherent is to assume both share an answer category and dismiss them together — leaving B vs D. B is "same as a Web Worker" which the picker rules out as too neat. D wins on uniqueness, not knowledge.
**Suggestion:** consolidate A and C into one distractor and replace one with a different misconception (e.g. "Only intercepts navigation requests, not subresource fetches").

### iso 116 (Cambodia — Service Workers), question 2
**Pattern:** sentiment mirror
**Question:** "Cache-first strategy is best when:"
**Options:**
- A) Content updates very frequently and a stale cached response would harm user experience
- B) Offline support is not a goal at all, and every request must reach the origin server live
- C) API responses must reflect live server state, with no tolerance for any cached stale data
- D) Assets are versioned or fingerprinted and rarely change, like immutable JS/CSS bundles ← correct
**Tell:** Stem says "cache-first". A/B/C all explicitly say things like "stale would harm", "every request must reach origin", "live server state with no tolerance for stale" — all phrasing the *opposite* of cache-first. D is the only option whose sentiment aligns with caching.
**Suggestion:** at least one wrong option should also describe a caching-friendly case but with a subtle reason it's wrong (e.g. "Auth tokens that should be revalidated per request").

### iso 116 (Cambodia — Service Workers), question 3
**Pattern:** sentiment mirror (same as q2, inverted)
**Question:** "Network-first strategy makes sense for:"
**Options:**
- A) Static images that change rarely and benefit from being served from the cache aggressively
- B) Background sync logs that are written once and never re-read by the running page application
- C) Immutable build outputs whose URLs are content-hashed and never change after deployment
- D) Frequently updated data with a cache as offline fallback, prioritizing freshness when online ← correct
**Tell:** Same as q2 but reversed: A/B/C all describe cache-friendly content (rarely-change, write-once, immutable). D is the only "fresh / frequently updated" option, aligned with "network-first".
**Suggestion:** mix in a case that sounds fresh but isn't actually network-first (e.g. "A high-traffic API where each request crosses the network, and stale-while-revalidate isn't acceptable" — overlaps with cache-first in subtle ways).

### iso 116 (Cambodia — Service Workers), question 7
**Pattern:** trivial domain
**Question:** "Service Workers can only be registered over:"
**Options:**
- A) Any origin, including plain http:// pages without TLS support enabled at the server level
- B) HTTP/3 only, due to the requirement of QUIC transport for service worker registration calls
- C) HTTP/2 only, since service workers depend on multiplexed streams for efficient operation
- D) HTTPS (or localhost during development) so request interception is protected from tampering ← correct
**Tell:** "Needs HTTPS" is one of the first onboarding facts about service workers. B and C are absurd transport-level claims that no developer has ever heard. A is the obvious "wrong-way" option.
**Suggestion:** swap B and C for cases like "Only top-level navigations, not iframes" or "Only same-origin pages by default" — closer-to-real-spec misconceptions.

### iso 458 (Malaysia — Debounce/Throttle), question 5
**Pattern:** lone-difference correct / sentiment mirror
**Question:** "A leading-edge debounce fires:"
**Options:**
- A) After N ms of inactivity (trailing edge), like a standard debounce implementation
- B) Never; leading-edge is not a valid debounce mode and only trailing-edge is supported
- C) Once per call, with no coalescing or rate limiting applied to the underlying handler
- D) Immediately on the first call, then ignores subsequent calls until N ms have passed ← correct
**Tell:** B contradicts the stem (the stem names leading-edge as a thing, B says it doesn't exist). A explicitly says "trailing edge" — opposite of stem's "leading". C describes no debounce behavior. Only D describes anything resembling "leading". Stem hands the answer.
**Suggestion:** drop B; let A also describe a "fires early but..." variant that's wrong in a subtler way.

### iso 524 (Nepal — Custom Elements), question 6
**Pattern:** sentiment mirror
**Question:** "Which is NOT a benefit of Web Components?"
**Options:**
- A) Framework-agnostic reuse, since custom elements work in any framework or vanilla page
- B) Encapsulation via Shadow DOM that scopes styles and structure to the component subtree
- C) Native browser support with no runtime library or polyfill required for modern browsers
- D) Built-in two-way data binding without writing any wiring code on the consumer side ← correct
**Tell:** A/B/C are real, widely-cited Web Component benefits. D names "two-way data binding" — a feature explicitly associated with Vue/Angular, not Web Components. The mismatch is obvious by branding alone.
**Suggestion:** rewrite D as something Web Components are *almost* but not quite known for (e.g. "Compile-time prop typing enforced at JSX consumer sites").

### iso 524 (Nepal — Custom Elements), question 9
**Pattern:** sentiment mirror
**Question:** "Which is true about Server-Side Rendering of custom elements?"
**Options:**
- A) It trivially works in all browsers since SSR is a server-only concern that does not affect them
- B) It always requires hydration polyfills loaded eagerly before any user interaction can occur
- C) It is forbidden by the Web Components specification on principle of client-side encapsulation
- D) Declarative Shadow DOM (<template shadowrootmode='open'>) is the standardized SSR approach ← correct
**Tell:** A "trivially works", B "always requires", C "forbidden by spec" — three absolutist overclaims. D is the only measured, technical option.
**Suggestion:** soften A/B/C to plausible technical claims that still happen to be wrong.

### iso 704 (Vietnam — Memory leaks), question 1
**Pattern:** sentiment mirror
**Question:** "A detached DOM node leak typically shows as:"
**Options:**
- A) Reduced heap size over time as the engine eventually reclaims the leaked nodes
- B) Faster paint times because detached nodes do not participate in layout calculations
- C) Garbage collection pauses dropping to zero, since detached nodes never trigger sweeps
- D) DOM nodes retained by JS references even though they are no longer in the document ← correct
**Tell:** Stem says "leak". A "reduced heap", B "faster paint", C "GC pauses drop" — three "performance improvement" outcomes, which is the opposite sentiment of a leak. D is the only "things stay stuck" answer.
**Suggestion:** rewrite distractors to describe other observable problems (e.g. "Random crashes in unrelated parts of the app", "Slower form input due to extra listeners").

### iso 704 (Vietnam — Memory leaks), question 9
**Pattern:** lone-difference correct
**Question:** "Which is NOT a common Node leak source?"
**Options:**
- A) A module-scoped Map cache growing forever as more unique keys are inserted into it during runtime
- B) Unbounded timers or intervals that are never cleared after their owning context exits the scope
- C) Process exiting promptly after each request, releasing all per-request allocations cleanly ← correct
- D) Unremoved listeners on long-lived emitters, which accumulate as workers process requests over time
**Tell:** A/B/D describe accumulation patterns ("growing forever", "never cleared", "accumulate"). C describes the opposite — prompt exit and clean release. The sentiment flip is the whole tell.
**Suggestion:** rewrite C as something that sounds like accumulation but actually isn't a leak (e.g. "Allocating a fresh request-scoped logger per request, GC'd on response").

### iso 364 (Iran — Bundlers), question 1
**Pattern:** tautological correct
**Question:** "Which bundler is best known for library authoring with cleanest ESM output?"
**Options:**
- A) webpack, the original heavyweight bundler used by most large-scale applications across the industry
- B) Rollup, designed around ES modules and the preferred choice for shipping clean library output bundles ← correct
- C) Browserify, an older bundler oriented around bundling CommonJS modules for use in the browser context
- D) Parcel 1, a zero-config bundler aimed at quick prototyping rather than at clean library distribution
**Tell:** Stem says "library authoring" + "cleanest ESM output". B literally says "designed around ES modules and preferred for shipping clean library output". The other options' descriptions explicitly disqualify them ("CommonJS", "quick prototyping rather than ... library"). The stem's keywords appear nowhere except in B.
**Suggestion:** strip the editorial copy from each option so just the name and one neutral fact remain.

### iso 364 (Iran — Bundlers), question 4
**Pattern:** tautological correct
**Question:** "Which optimization removes dead code based on static import/export shape?"
**Options:**
- A) Tree shaking — relying on ES module static structure to drop exports that no importer ever references ← correct
- B) Code splitting, which divides the bundle into chunks loadable on demand rather than eliminating dead code
- C) Minification, which renames and compresses identifiers but does not specifically target unused module exports
- D) Module Federation, which loads modules from separate builds at runtime rather than eliminating dead code
**Tell:** B/C/D each end with an explicit "rather than eliminating dead code" type disclaimer. A restates the stem near-verbatim ("static module structure ... drop exports"). The picker only needs to match keywords.
**Suggestion:** remove the editorial disclaimers from B/C/D — let them describe the technique neutrally and trust the player to recognize tree shaking by name.

### iso 364 (Iran — Bundlers), question 10
**Pattern:** lone-difference correct
**Question:** "Which is NOT a build-time optimization?"
**Options:**
- A) Scope hoisting, which flattens module wrappers into the surrounding scope to reduce function call overhead
- B) Module concatenation, which merges multiple modules into a single output module to enable better minification
- C) Service worker activation, which is a runtime event that occurs once the worker has been registered by a client ← correct
- D) Constant folding and dead code elimination, both standard compile-time passes performed by modern bundlers today
**Tell:** C's own description includes the words "runtime event". A/B/D explicitly say "compile-time" or "merges/flattens at build". The stem says "NOT a build-time optimization". The picker matches "runtime" → "not build-time" without thinking.
**Suggestion:** drop "runtime event" from C and just describe what SW activation does.

### iso 368 (Iraq — Code splitting), question 5
**Pattern:** lone-difference correct
**Question:** "Why might too much code splitting hurt performance?"
**Options:**
- A) Hash collisions among chunk filenames, causing the wrong chunk to be served from cache occasionally
- B) Many tiny chunks lead to HTTP overhead, sequential waterfalls, and increased main-thread jank on load ← correct
- C) Source maps grow to unmanageable sizes as the number of split points increases beyond a small handful
- D) Tree shaking turns off automatically once a chunk count threshold is exceeded by the bundler at build
**Tell:** A names a fictional bug. C blames source maps. D invents a threshold. Only B describes anything resembling real network economics — and the stem says "many tiny chunks" in the air, B mirrors with "many tiny chunks".
**Suggestion:** make A/C/D plausible second-order costs (e.g. "Critical CSS gets fragmented across chunks", "Initial HTML must inline a larger import map").

### iso 818 (Egypt — Reconciliation), question 8
**Pattern:** lone-difference correct
**Question:** "Why does React batch state updates?"
**Options:**
- A) To avoid multiple commits per event handler or async boundary ← correct
- B) To delay all rendering work until the browser is fully idle
- C) It does not — every setState call triggers an immediate commit
- D) Only the legacy synchronous mode batches; concurrent mode does not
**Tell:** C and D both *deny* batching, contradicting the stem ("Why does React batch..."). B is an overclaim. A is the only one consistent with the stem's premise.
**Suggestion:** A is fine but B/C/D should at least all accept that batching happens — frame each as a different motivation.

### iso 512 (Oman — Node event loop), question 10
**Pattern:** lone-difference correct
**Question:** "Which is NOT true about the Node event loop?"
**Options:**
- A) It runs JavaScript on a single thread, with libuv handling I/O and timer scheduling around the JS execution context
- B) It uses libuv for cross-platform async I/O abstractions over kernel-specific syscalls like epoll, kqueue, and IOCP today
- C) It preempts long-running JavaScript automatically when a callback exceeds a configurable time budget per iteration ← correct
- D) process.nextTick has its own queue, separate from the Promise microtask queue and prioritized ahead of microtasks
**Tell:** "Preempts long-running JavaScript automatically" contradicts "JS is single-threaded / cooperative" — a foundational Node fact that A in the very same question reaffirms. Picker reads A and C side-by-side and the answer is given.
**Suggestion:** restate A so it doesn't directly hand the answer to C — drop "single thread" from A's description or move that fact into a separate question.

### iso 887 (Yemen — PM2), question 9
**Pattern:** lone-difference correct
**Question:** "Which is NOT a typical PM2 feature?"
**Options:**
- A) Auto-restart on crash, configurable with a maximum restart count to avoid restart loops on persistent failures today
- B) Memory-limit restart via the --max-memory-restart flag, triggering a fresh worker when usage exceeds the threshold
- C) Deployment via SSH using the deploy configuration block in ecosystem.config.js to push code to remote target servers
- D) Distributed tracing collector that automatically instruments HTTP requests and propagates trace context across services ← correct
**Tell:** A/B/C all sound like things a process manager does. D names a sophisticated APM feature that obviously belongs to OTel/Datadog, not PM2. Recognizable by category, not PM2 knowledge.
**Suggestion:** swap D for something PM2-adjacent that PM2 doesn't actually do (e.g. "Automatic blue/green deploys with traffic shifting between two slots").

### iso 400 (Jordan — N-API addons), question 9
**Pattern:** lone-difference correct (trivial-vs-complex peers)
**Question:** "Which is NOT a typical reason to write a native addon?"
**Options:**
- A) Wrap a C library (e.g. crypto algorithms, image codecs) to expose its functionality to JavaScript without porting it fully
- B) Hot CPU-bound numeric paths that exceed what JS can achieve, where every cycle matters and JIT optimization is not enough
- C) Use OS-specific syscalls or hardware features (raw sockets, memory-mapped devices) that Node's built-in APIs do not expose
- D) Write a small text utility easily expressible in plain JavaScript, where the addon's complexity is not justified by gain ← correct
**Tell:** A/B/C describe heavy/native-required tasks. D says "small text utility ... not justified by gain" — the only option that openly admits "this isn't justified". Sentiment-loaded.
**Suggestion:** make D describe a task that *sounds* native-worthy but actually isn't (e.g. "Compute SHA-256 over short strings inside a request handler" — modern V8 + Node crypto is fine for this).

## front-end.ts

(The front-end pool reuses many of the same topic IDs as javascript.ts — flags below are the front-end-specific entries.)

### iso 566 (Nigeria — React hooks), question 10
**Pattern:** lone-difference correct
**Question:** "Which is NOT a rule of hooks?"
**Options:**
- A) Call hooks only at the top level, never inside loops, conditions, or callbacks
- B) Call hooks only from React function components or from other custom hooks
- C) Hooks must always be wrapped in try/catch to handle render-time errors ← correct
- D) Custom hooks should start with 'use' so the rules-of-hooks linter can verify
**Tell:** A, B, D paraphrase the three canonical rules in the React docs. C invents a "try/catch" rule out of thin air. Anyone who's read the React docs once spots C immediately. (Plus "always" is a sentiment qualifier.)
**Suggestion:** replace C with a near-real-but-wrong rule like "Hooks must be declared in alphabetical order at the top of the component".

### iso 180 (DRC — Suspense) (front-end variant), question 9
**Pattern:** lone-difference correct
**Question:** "Which is NOT enabled by Concurrent rendering?"
**Options:**
- A) Time slicing of rendering work across multiple browser animation frames
- B) Suspense-driven data fetching with declarative loading fallbacks in tree
- C) Automatic cancellation of HTTP requests at the network/transport layer ← correct
- D) Transition-based prioritization of urgent vs non-urgent state updates
**Tell:** A/B/D all describe rendering scheduling concerns. C jumps to "HTTP requests at the network/transport layer" — a totally different layer. Off-topic option = correct, no reasoning needed.
**Suggestion:** make C closer to render scheduling (e.g. "Automatic memoization of every component without React.memo").

## Summary
- javascript.ts: 30/350 flagged (~8.6%)
- front-end.ts: 2/100 flagged on top of shared-topic flags above
- (Several iso IDs appear in both files: 818, 180, 800, 012, 729 — flagged questions for those iso IDs apply to whichever file's variant matches the cited text. In the front-end file, the iso 818 / 180 / 800 / 012 / 729 questions are largely identical wording to the javascript.ts entries audited above.)

**Top recurring patterns:**
1. **"Which is NOT a typical reason…" closers with a lone trivial/silly option.** Every category seems to end with a closer where three options describe complex/legitimate cases and one names something tiny, basic, or unrelated. Pattern is so consistent across the file that even without reading the topic, "pick the simplest-sounding D" is a winning heuristic.
2. **Sentiment mirror on best/worst/best-fit questions.** When the stem says "cache-first", "leak", "leading-edge", three options describe the opposite sentiment and the fourth aligns with the stem. (Cache strategies, memory leaks, debounce edges, network strategies.)
3. **Tautological correct in tooling/optimization questions.** The correct option restates the stem's keyword ("static import/export" for tree-shaking, "designed around ES modules" for Rollup-as-library-bundler, "compile-time" for Svelte's defining trait). Distractors don't share the vocabulary.
4. **Absolutist overclaims in distractors.** "All ship perfect accessibility", "trivially works in all browsers", "It is forbidden by spec", "Always", "Never" — distractors weaponize qualifiers and the moderate, measured option wins by tone.
5. **Off-frame distractors in NOT questions.** Service worker activation as a build-time optimization, distributed tracing as a PM2 feature, HTTP-level request cancellation as a concurrent-rendering feature — the wrong-by-design option is from a different vocabulary frame entirely.

**Suggested intervention (if doing a pass):** focus on the "Which is NOT…" closers across both files. They are nearly all flaggable, and tightening them would lift the technical bar most of all. Concretely: replace any closer-option that's obviously "trivial vs the others" with one that lives in the same complexity tier but is wrong for a domain-specific reason.
