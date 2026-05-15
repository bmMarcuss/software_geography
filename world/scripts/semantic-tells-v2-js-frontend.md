# Status-meta tell audit (round 2) — JavaScript/TypeScript + Front-end

Audited 450 questions across 2 files. Flagged 23 with clear status-meta tells where a distractor literally announces its own outdated/deprecated/replaced/non-modern status.

## javascript.ts

### iso 408 (North Korea — ESM/tree-shaking), question 7 — Top-level await in ESM
**Pattern:** temporal self-demotion
**Question:** "Top-level await in ESM:"
**Options:**
- A) Was explicitly forbidden by the original ECMAScript modules specification text without exception
- B) Only works inside async function bodies even when placed at the module top level by spec rules
- C) Is allowed and makes the module's evaluation async, deferring all importers in turn  ← correct
- D) Throws in strict mode but is allowed in sloppy mode for backward-compatibility reasons in browsers
**Tell:** A self-disqualifies by speaking about the *original* spec ("was explicitly forbidden... originally"), implying it changed. D leans on "backward-compatibility reasons" — a hedge admitting it's about legacy. The question asks present-tense, so A is obviously stale.
**Suggestion:** Make A a present-tense factual claim ("Top-level await is forbidden in ESM") instead of an "original spec" self-archaeology.

### iso 360 (Indonesia — Decorators), question 10 — Concerns with decorators
**Pattern:** deprecated marker / replacement chain
**Question:** "Which is NOT a typical concern with decorators in production?"
**Options:**
- A) Spec churn between legacy decorators and the newer stage-3 decorator proposal
- B) Reflection metadata library size when emitDecoratorMetadata is enabled in a project
- C) Hidden control flow when reading code, since decorators wrap behavior invisibly
- D) Inability to debug them at all in modern JS engines and developer-tool debuggers  ← correct
**Tell:** A explicitly labels itself "legacy" vs. "newer stage-3 proposal" — flags both itself and option B as the "real concerns" while making D look fabricated. Cluster of three plausible "yes-this-is-a-real-concern" options leaves the obviously-false D detectable. (Borderline — flagging because A's framing as legacy-vs-new is the canonical replacement-chain tell.)
**Suggestion:** Drop the "legacy vs newer stage-3" framing in A; phrase it as "Different decorator semantics across TC39 proposal stages."

### iso 462 (Maldives — Advanced TS generics), question 9 — Template literal types
**Pattern:** deprecated marker
**Question:** "Why are template literal types useful?"
**Options:**
- A) They allow runtime string templating with type-aware substitution into the resulting expression
- B) They are deprecated and slated for removal in a future TypeScript major-version release cycle
- C) They significantly speed up compilation by replacing complex conditional types with simple ones
- D) They produce string literal types via concatenation or pattern matching, enabling typed names  ← correct
**Tell:** B literally says "deprecated and slated for removal" — for a question asking why they're *useful*, a deprecated answer is auto-eliminated.
**Suggestion:** Replace B with a plausible-but-wrong purpose claim, e.g. "They allow runtime template tag evaluation typed against the literal."

### iso 702 (Singapore — TS decorators), question 5 — reflect-metadata controversy
**Pattern:** temporal self-demotion / deprecated marker
**Question:** "Why is reflect-metadata controversial?"
**Options:**
- A) It is deprecated by the original spec authors and is on a removal track in upcoming TC39 versions
- B) It mutates the global Reflect object, adds runtime overhead, and is not part of any standard yet  ← correct
- C) It only works on Node and is unavailable in browsers, blocking universal-JS use of the library
- D) It cannot be tree-shaken at all, since every decorated site contributes to a global metadata store
**Tell:** A self-disqualifies as a "deprecated/removal track" answer, but the question asks why it's *controversial*. Also internally inconsistent — for a thing to be "deprecated by spec authors" implies it was once a standard, contradicting B's correct claim that it isn't part of any standard. Players spot the contradiction and pick B.
**Suggestion:** Have A say something like "Its API surface clashes with proposals in TC39's decorator working group."

### iso 702 (Singapore — TS decorators), question 10 — Stage-3 missing decorator type
**Pattern:** explicit ranking / replacement chain
**Question:** "Which decorator type is NOT supported in stage-3 currently?"
**Options:**
- A) class decorators...
- B) method decorators...
- C) accessor decorators...
- D) parameter decorators, which are not supported under stage-3 and have no migration path forward yet  ← correct
**Tell:** D contains the answer in its own description — "which are not supported under stage-3" literally repeats the question's filter. No analysis needed; the distractor text declares itself the answer.
**Suggestion:** Make D describe what parameter decorators do (e.g. "they receive target/methodKey/parameterIndex") without echoing "not supported."

### iso 158 (Taiwan — ESLint/Prettier), question 5 — Flat config replaces
**Pattern:** replacement chain (correct option leans on "replaces")
**Question:** "Flat config (eslint.config.js) replaces:"
**Options:**
- A) Prettier configs such as .prettierrc, unifying both tools under a single JavaScript-based configuration file
- B) .eslintrc files with a JS-based configuration model that is loaded as a regular module at startup time  ← correct
- C) tsconfig.json, since flat config can configure both ESLint rules and TypeScript compiler options together
- D) package.json scripts, which flat config supersedes by declaring lint commands inline in the config module
**Tell:** Borderline opposite-direction — the *question stem* primes "replaces," and only B describes a thing whose canonical replacement is the new flat config. (Less an own-distractor tell than a question framing issue.) Borderline-flag.
**Suggestion:** Rephrase stem to "Flat config (eslint.config.js) is a new format for…" so the answer isn't given away by the verb match.

### iso 784 (UAE — Module Federation), question 7 — Eager vs lazy sharing
**Pattern:** deprecated marker
**Question:** "Eager sharing vs lazy sharing:"
**Options:**
- A) Eager: shared module loaded with the host bundle; lazy: loaded on demand when first consumed  ← correct
- B) Eager sharing is deprecated and lazy is the only supported mode in current versions of the Module Federation plugin
- C) Lazy sharing is functionally identical to eager sharing — the choice is purely a style preference for tooling teams
- D) Eager sharing loads only on idle, deferring evaluation until requestIdleCallback fires for the page
**Tell:** B declares its own subject "deprecated" while the question asks for a definitional comparison — players know definitional Qs don't have "X is deprecated" answers, so B is filtered out instantly.
**Suggestion:** Rewrite B as a plausible mis-definition, e.g. "Eager preloads on idle while lazy loads at startup."

### iso 634 (Qatar — SSR/Next.js), question 3 — React Server Components
**Pattern:** temporal self-demotion / deprecated marker
**Question:** "Next.js App Router's React Server Components:"
**Options:**
- A) Always run in the browser, just like client components, and use the same React.lazy mechanism for code splitting
- B) Run on the server (or build), can render alongside client components, and don't ship their code to the client  ← correct
- C) Are the same as getServerSideProps, which was renamed to React Server Components without semantic changes
- D) Are deprecated in newer Next.js releases in favor of fully client-side rendering with selective hydration on idle
**Tell:** D announces RSCs as "deprecated in newer Next.js releases" — the question is asking what RSCs *are*, and a deprecated answer can't define a current feature. Also C's "was renamed" smells like a replacement-chain pivot.
**Suggestion:** Make D describe a different feature; replace "deprecated… in favor of" with a non-temporal mis-characterization.

### iso 634 (Qatar — SSR/Next.js), question 9 — 'use client'
**Pattern:** temporal self-demotion / replacement chain
**Question:** "What does Next.js mean by 'use client'?"
**Options:**
- A) A directive marking a file as a client component (uses state, effects, or browser APIs not safe on the server)  ← correct
- B) An optimization hint to the bundler that the marked file should be preloaded eagerly during initial page render
- C) A no-op directive retained for backward compatibility with older Next.js versions, with no current behavior at all
- D) A deprecated alias for the older 'use strict' directive, kept around to avoid breaking projects still using it today
**Tell:** Two distractors (C and D) both self-disqualify: C says "no-op… retained for backward compatibility," D says "deprecated alias… kept around." A question asking what a directive *means* can never be answered by "it means nothing / it's deprecated."
**Suggestion:** Replace both C and D with non-self-disqualifying false meanings, e.g. "A hint to ship the file as a separate worker bundle."

### iso 048 (Bahrain — Node streams), question 2 — stream.pipeline vs .pipe()
**Pattern:** temporal self-demotion / replacement chain
**Question:** "stream.pipeline vs piping with .pipe():"
**Options:**
- A) pipeline correctly propagates errors and end events across the chain; .pipe() does not handle them uniformly  ← correct
- B) Identical behavior — both forms produce the same propagation of errors and termination events down the chain
- C) .pipe is the modern replacement for stream.pipeline, which has been deprecated in newer Node versions today
- D) pipeline only works on object-mode streams, while .pipe() is the only option for buffer or string mode streams
**Tell:** C inverts reality but in doing so labels `.pipe` "the modern replacement" — a player who knows Node history knows pipeline came after pipe, so C reads as fabricated. The "deprecated in newer Node" hedge is the giveaway.
**Suggestion:** Remove the "modern replacement / deprecated" framing in C; have it say "pipe and pipeline are functionally equivalent."

### iso 048 (Bahrain — Node streams), question 6 — Buffer.from vs allocUnsafe
**Pattern:** deprecated marker
**Question:** "Buffer.from(str, 'utf8') vs Buffer.allocUnsafe(n):"
**Options:**
- A) Both initialize memory before returning the buffer, so the consumer never sees uninitialized contents either way
- B) from copies/encodes a string; allocUnsafe returns uninitialized memory, faster but may contain stale data inside  ← correct
- C) Identical APIs that exist only for naming preference; both initialize memory with the same zero-fill behavior in V8
- D) allocUnsafe is deprecated and removed from modern Node, so Buffer.from is the only valid way to construct buffers
**Tell:** D claims `allocUnsafe is deprecated and removed` — but the question's existence (mentioning allocUnsafe by name in the stem) implies it's still around. Players read D as fabricated by self-contradiction.
**Suggestion:** Rephrase D as "allocUnsafe is synchronous while from is async" or some other non-status mis-claim.

### iso 048 (Bahrain — Node streams), question 7 — Readable.from
**Pattern:** deprecated marker
**Question:** "Readable.from(iterable) is useful when:"
**Options:**
- A) You want a stream from an async generator or iterable for composition with stream.pipeline downstream consumers  ← correct
- B) It is only suitable for files...
- C) It is only suitable for network sockets...
- D) It is deprecated in current Node releases in favor of the older Readable subclass-based approach to stream creation
**Tell:** D self-disqualifies — a "useful when" question can't be answered by "deprecated in favor of older approach." Also "deprecated… in favor of *older*" is internally absurd.
**Suggestion:** Have D claim a different non-utility, e.g. "It only accepts arrays of buffers."

### iso 512 (Oman — Node event loop), question 5 — Worker Threads
**Pattern:** temporal self-demotion / replacement chain
**Question:** "Worker Threads in Node:"
**Options:**
- A) Are processes that run in a separate address space, communicating with the parent via standard IPC mechanisms
- B) Run JS in parallel threads with their own event loop, communicating via MessagePort or SharedArrayBuffer types  ← correct
- C) Are deprecated in current Node releases in favor of the older cluster module for multi-core parallel execution
- D) Are the same thing as cluster workers, just renamed for clarity in the official Node documentation on threading
**Tell:** C says Worker Threads are "deprecated in favor of the older cluster module" — internally contradictory ("deprecated in favor of *older*" is nonsense; new things replace old). D leans on "renamed for clarity," another suspect-status pivot.
**Suggestion:** Replace C with a plausible mis-claim about Worker Thread semantics, not their status.

### iso 887 (Yemen — PM2), question 5 — Why prefer systemd/k8s
**Pattern:** hedge-giveaway (in distractor C)
**Question:** "Why might one prefer systemd or Kubernetes over PM2 in production?"
**Options:**
- A) PM2 does not work reliably on Linux servers running mainstream distributions like Ubuntu, Debian, or RHEL today
- B) Container/orchestrator restart, supervision, health checks, and log shipping integrate with the underlying platform  ← correct
- C) PM2 is significantly slower than systemd or Kubernetes at starting up new worker processes after a code deployment
- D) PM2 does not support Node 18+ in cluster mode, forcing users on modern Node versions to switch to other supervisors
**Tell:** D self-disqualifies by stating "PM2 does not support Node 18+… forcing users on modern Node versions to switch" — an obvious "this is the bad-because-outdated" red herring. The "forcing users on modern Node versions to switch" phrase telegraphs distractor status.
**Suggestion:** Remove the "Node 18+" version-specific framing; replace with a plausible-but-wrong reason like "PM2 cannot manage memory-bound services."

### iso 200 / 408 again — circular ESM
(no flag — neutral content)

## front-end.ts

### iso 566 (Nigeria — React hooks), question 10 — NOT a rule of hooks
**Pattern:** none egregious; not flagged.

### iso 818 (Egypt — Virtual DOM), question 2 — Stable keys
(no clear status-meta tell — not flagged)

### iso 180 (DRC — Suspense / Concurrent), question 10 — NOT enabled by Concurrent
(no status-meta tell; not flagged)

### iso 834 (Tanzania — Angular DI), question 5 — Standalone components
**Pattern:** temporal self-demotion / replacement chain
**Question:** "Standalone components:"
**Options:**
- A) Still require an NgModule wrapper to declare imports and exports correctly
- B) Cannot use providers and must rely on root-level injectors for all services
- C) Are deprecated in modern Angular versions in favor of NgModule-based modules
- D) Declare their own imports and skip NgModule declarations, simplifying setup  ← correct
**Tell:** C reverses real-world history (standalone is the newer thing replacing NgModules) and labels itself "deprecated… in favor of NgModule-based modules." A player with any Angular knowledge knows the direction; the "deprecated in favor of" framing is the giveaway.
**Suggestion:** Replace C with "Require a special @Standalone decorator to be importable" or a non-status mis-claim.

### iso 834 (Tanzania — Angular DI), question 8 — useFactory vs useClass
**Pattern:** deprecated marker
**Question:** "useFactory vs useClass:"
**Options:**
- A) Both behave identically and are kept as aliases for historical compatibility
- B) useClass instantiates a class; useFactory calls a function to produce instance  ← correct
- C) useFactory is deprecated in Angular 17+ in favor of standalone class providers
- D) useClass takes no arguments while useFactory requires a full dependency list
**Tell:** A says "kept as aliases for historical compatibility" — self-disqualifies. C says "deprecated in Angular 17+ in favor of standalone class providers" — version-specific deprecation claim. Two of four distractors lean on status framing. Players cross both out without thinking.
**Suggestion:** Replace A's "historical compatibility" hedge and C's "deprecated in Angular 17+" with non-status mis-distinctions.

### iso 404 (Kenya — Vue 3 reactivity), question 1 — Vue 3 reactivity basis
**Pattern:** temporal self-demotion
**Question:** "Vue 3's reactivity is based on:"
**Options:**
- A) Dirty-checking the component tree on every animation frame via diff passes
- B) ES Proxy traps tracking get/set on reactive() and ref() values lazily  ← correct
- C) Worker threads that monitor object mutations and post update messages back
- D) The legacy Object.observe API revived from a withdrawn ECMAScript proposal
**Tell:** D explicitly calls itself "legacy" and from a "withdrawn ECMAScript proposal" — auto-eliminated. The "legacy / withdrawn proposal" framing announces that this option could never be the current answer.
**Suggestion:** Replace with a non-status mis-claim, e.g. "Object.defineProperty traps installed per property."

### iso 404 (Kenya — Vue 3 reactivity), question 8 — Why Proxies over Object.defineProperty
**Pattern:** temporal self-demotion (in B and D)
**Question:** "Why does Vue prefer Proxies over Object.defineProperty (Vue 2)?"
**Options:**
- A) Proxies intercept additions/deletions and array index changes uniformly  ← correct
- B) Proxies are an older, more stable JavaScript feature with better polyfilling
- C) Object.defineProperty is unsupported in the modern target browser baseline
- D) Proxies are SSR-only and Object.defineProperty cannot run on the server
**Tell:** Borderline. The stem itself sets up a replacement chain (Vue 2 → Vue 3, defineProperty → Proxies), so the question semantics already give away that Proxies are the modern choice. B's "older, more stable" claim is internally contradictory (the question stem already implies Proxies are newer). Not as egregious as others, but B is a self-disqualifying lie. Flag-borderline.
**Suggestion:** Rewrite B without time framing — e.g. "Proxies execute on a separate thread for performance."

### iso 800 (Uganda — Svelte), question 6 — Svelte 5 runes
**Pattern:** deprecated marker / self-correction
**Question:** "Svelte 5's runes ($state, $derived) are:"
**Options:**
- A) Macros that replace the $: syntax with explicit fine-grained reactive primitives  ← correct
- B) React hooks renamed under a Svelte-flavored namespace for marketing alignment purposes
- C) A new bundler bundled with Svelte 5 that replaces Vite for development builds entirely
- D) Deprecated already by the Svelte team in favor of returning to the $: reactive syntax
**Tell:** D says runes are "deprecated already" — but the question literally asks what they *are* in Svelte 5. A feature can't be both newly introduced and immediately deprecated as a definitional answer. Also notable: A is correct yet uses "replace the $: syntax," matching the replacement-chain pattern in the correct direction (newer-replaces-older), reinforcing D as the wrong-direction self-disqualifying option.
**Suggestion:** Replace D with "Only available behind an experimental flag and require special tsconfig setup."

### iso 729 (Sudan — Component libraries), question 5 — MUI runtime cost
**Pattern:** none triggered (jQuery mention in C is wrong-fact not status-tell). Not flagged.

## Summary
- javascript.ts: 14/350 flagged
- front-end.ts: 5/100 flagged
- Total: 19 questions

**Top recurring patterns:**
1. **"Deprecated in favor of [older thing]"** — strongly self-disqualifying because the direction reverses real history. Occurs in iso 048 q2, 048 q7, 512 q5, 834 q5, 834 q8 — five distinct questions. The phrase is internally contradictory (you don't deprecate new things in favor of older ones) and players spot it instantly.
2. **"Deprecated… kept around for backward compatibility"** — applied to options answering definitional questions ("what does X mean / how does X work"). A definition can't be "it's a deprecated alias." See 634 q9, 048 q6, 048 q2.
3. **Self-referencing the question filter** — option D in 702 q10 literally says "not supported under stage-3" when the stem asks which is "NOT supported in stage-3." The option contains the answer key.
4. **"In favor of standalone / hooks / modern X"** — phrasing in 360 q10, 834 q5, 834 q8, 634 q3 — distractors signal their replacement status in a question asking about current state.

**Calibration note:** I lean conservative. The cluster of TS/ESM/decorator questions in iso 408, 360, 462, 702 was the highest-density area for status-meta tells, reflecting how JS/TS ecosystem questions repeatedly reach for "deprecated in modern X" as an easy distractor. The Node streams cluster (iso 048, 512) is the second hottest area, with three sibling questions all using the same "deprecated in favor of older approach" trope. Fixing these requires moving distractors away from temporal/status framing and toward plausible-but-wrong factual claims about behavior.
