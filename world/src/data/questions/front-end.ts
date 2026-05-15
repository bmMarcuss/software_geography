import type { QuestionPool } from "./types";

export const questions: QuestionPool = {
  // 566 — Nigeria — React hooks and custom hooks
  "566": [
    {
        q: "Why must hooks be called in the same order on every render?",
        a: [
        "Performance: re-ordering hooks defeats React's internal per-fiber call-cache",
        "TypeScript narrows them per call site and needs a stable lexical order",
        "React identifies hooks by call index, so reordering breaks state association",
        "The compiler renames them based on declaration order during the build step",
      ],
        correct: 2,
      },
    {
        q: "Calling useState(initialFn) where initialFn is a function:",
        a: [
        "Throws an error at mount unless the initializer is wrapped in useCallback first",
        "Stores the function reference itself as the literal state value to read later",
        "Lazily computes the initial value once on mount, useful for expensive init",
        "Re-invokes the function on every render to refresh the component initial state",
      ],
        correct: 2,
      },
    {
        q: "useEffect(() => {...}, []) runs:",
        a: [
        "Before every render pass, including the very first initial mount commit phase",
        "Only synchronously before the component is first mounted into the live DOM tree",
        "Once after initial commit (twice in dev StrictMode); cleanup on unmount",
        "Only when one of the component's tracked state values has changed this render",
      ],
        correct: 2,
      },
    {
        q: "useLayoutEffect vs useEffect:",
        a: [
        "Both fire at identical times in the React commit lifecycle phase ordering",
        "useEffect blocks the main thread while useLayoutEffect runs on a microtask",
        "useLayoutEffect fires synchronously after DOM mutations, before paint",
        "useLayoutEffect only runs during SSR server-side hydration of marked components",
      ],
        correct: 2,
      },
    {
        q: "A common custom hook naming rule:",
        a: [
        "Must start with 'use' so React's linter and rules-of-hooks apply",
        "Must be PascalCase so React can match it to a component instance",
        "Must end with 'Hook' so React's reconciler can detect the type",
        "Must be declared inside a component body to be valid",
      ],
        correct: 0,
      },
    {
        q: "Stale closure bug in useEffect typically comes from:",
        a: [
        "Capturing an outer variable at first render and not listing it in deps",
        "Using async/await inside the effect callback's body or its cleanup function",
        "Calling setState more than once inside the same effect during a single render",
        "Using React.memo to wrap the parent component that owns the effect's callback",
      ],
        correct: 0,
      },
    {
        q: "useRef returns:",
        a: [
        "A reactive value whose mutations automatically trigger component re-renders",
        "A read-only snapshot of the value captured on the first render of the component",
        "A mutable object whose .current persists without triggering re-renders",
        "A DOM node reference only, usable exclusively for refs on host HTML elements",
      ],
        correct: 2,
      },
    {
        q: "Why useMemo is NOT always a win:",
        a: [
        "It adds memo overhead and equality checks; cheap calcs may run faster raw",
        "It silently disables other hooks declared after it in the same component",
        "It only memoizes primitive values, not objects or computed structures",
        "It causes infinite re-renders unless wrapped in an additional useCallback",
      ],
        correct: 0,
      },
    {
        q: "Best pattern to derive state from props without storing it:",
        a: [
        "Mirror props into useState and sync them via useEffect on each change",
        "Store the derived value in useRef and update it during useEffect cleanup",
        "Compute derived values inline during render, memoizing only if expensive",
        "Use forceUpdate to push the new derived value into the component tree",
      ],
        correct: 2,
      },
    {
        q: "Which is NOT a rule of hooks?",
        a: [
        "Call hooks only at the top level, never inside loops, conditions, or callbacks",
        "Call hooks only from React function components or from other custom hooks",
        "Hooks must be declared alphabetically so React matches them across renders",
        "Custom hooks should start with 'use' so the rules-of-hooks linter can verify",
      ],
        correct: 2,
      },
  ],

  // 231 — Ethiopia — Context API vs external state libs
  "231": [
    {
        q: "A frequent Context performance pitfall:",
        a: [
        "Wrapping every component in a Provider regardless of whether it consumes the value",
        "Using TypeScript generic parameters with Context's createContext factory function",
        "Putting fast-changing values in Context, causing all consumers to re-render",
        "Calling useContext too few times within a single component's render function pass",
      ],
        correct: 2,
      },
    {
        q: "Redux's primary value over plain Context is:",
        a: [
        "Faster overall bundle size since Redux ships less runtime code than React Context",
        "Built-in server-side rendering support that the React Context API lacks by default",
        "Selector subscriptions: components re-render only when the selected slice changes",
        "Automatic structural immutability enforced on every state update across the store",
      ],
        correct: 2,
      },
    {
        q: "Zustand differs from Redux Toolkit by:",
        a: [
        "Requiring action types, reducers, and dispatch calls for any state update",
        "Forcing immer for all updates instead of allowing plain object assignment",
        "Using a hook-based store with shallow selectors and no Provider component",
        "Only working on the server side and not in client browser environments",
      ],
        correct: 2,
      },
    {
        q: "Jotai/Recoil's atom model:",
        a: [
        "Holds one giant store object that every component subscribes to globally",
        "Mirrors Redux exactly with reducers and actions under a different name",
        "Breaks state into small atoms with fine-grained subscriptions per atom",
        "Replaces React's reconciler with a custom dependency-tracking renderer",
      ],
        correct: 2,
      },
    {
        q: "When is Context API a good fit?",
        a: [
        "High-frequency animation state updated multiple times per frame",
        "Per-keystroke form state shared across many descendant input components",
        "Low-frequency, broadly-needed data like theme, auth user, locale",
        "Live multiplayer game state synced with a server via WebSocket events",
      ],
        correct: 2,
      },
    {
        q: "MobX vs Redux philosophically:",
        a: [
        "Both use the same observable-based reactivity model under the hood",
        "MobX requires no library at all and works purely from React internals",
        "MobX is observable/mutation-based with auto-tracking; Redux is immutable",
        "Redux supports observables natively via a built-in RxJS-style stream API",
      ],
        correct: 2,
      },
    {
        q: "Common React-Redux useSelector optimization:",
        a: [
        "Re-render every connected component on every dispatched action regardless",
        "Disable Redux DevTools in production to skip subscription bookkeeping",
        "Use memoized selectors (reselect) so unchanged inputs skip re-renders",
        "Wrap every consumer in React.memo to enforce shallow prop equality checks",
      ],
        correct: 2,
      },
    {
        q: "useContext + useReducer pattern:",
        a: [
        "Replaces Redux entirely for any application size, including large ones",
        "Is functionally identical to Zustand's store with no observable trade-offs",
        "Provides Redux-like flow for small apps but lacks selector-based subs",
        "Forces server-side rendering and breaks if used in a pure client SPA",
      ],
        correct: 2,
      },
    {
        q: "Why do many teams split Context into multiple Providers?",
        a: [
        "Aesthetic preference to keep file boundaries aligned with feature folders",
        "It is required by the React compiler in order to enable auto-memoization",
        "So updates to one slice don't re-render consumers of unrelated slices",
        "It bypasses the garbage collector and reduces overall memory pressure",
      ],
        correct: 2,
      },
    {
        q: "Which is NOT a reasonable trigger to reach for an external state lib?",
        a: [
        "Need selector-based subscriptions across deeply nested component trees",
        "Cross-slice middleware needs like logging, undo/redo, or async sagas",
        "Time-travel debugging support for replaying app state across actions",
        "Sharing a sidebar's open flag between a layout and one nested page",
      ],
        correct: 3,
      },
  ],

  // 818 — Egypt — Virtual DOM diffing and reconciliation
  "818": [
    {
        q: "React's reconciliation reuses a DOM node when:",
        a: [
        "Element type and key both match at the same position in the tree",
        "The rendered text content matches exactly across both render passes",
        "All state values in the component happen to remain unchanged this tick",
        "Any single prop on the element matches its value from the prior render",
      ],
        correct: 0,
      },
    {
        q: "Why are stable keys important in lists?",
        a: [
        "Index keys force unnecessary remounts and lose state when items reorder",
        "Stable keys let the diff hash each subtree so identical children skip work",
        "They mark children as referentially equal so React.memo treats the list as stable",
        "They let React reuse the same fiber node even when the element type changes",
      ],
        correct: 0,
      },
    {
        q: "Fiber's main architectural advantage:",
        a: [
        "DOM writes are coalesced into a single requestAnimationFrame call per commit",
        "Pure components are auto-memoized so equal props skip render without React.memo",
        "Work is split into units that can pause, resume, and be prioritized",
        "Children are diffed by structural identity, removing the need for explicit keys",
      ],
        correct: 2,
      },
    {
        q: "When component types differ at the same position, React:",
        a: [
        "Attempts to merge the props of the old and new component intelligently",
        "Keeps the old component's state intact and reuses it for the new type",
        "Tears down the old subtree and mounts the new one, losing local state",
        "Throws an error and forces the developer to handle the type change manually",
      ],
        correct: 2,
      },
    {
        q: "React.memo:",
        a: [
        "Memoizes the component's children and skips rendering any descendant subtree",
        "Deeply compares props and re-renders only when a nested value has actually changed",
        "Skips re-rendering when props are shallowly equal to the previous render",
        "Replaces useMemo entirely and is preferred for memoizing any computed value",
      ],
        correct: 2,
      },
    {
        q: "Why does inline {() => {}} in JSX cause memoized children to re-render?",
        a: [
        "It's a syntax error that React silently ignores in production builds and dev mode",
        "React.memo deliberately ignores function props in its shallow equality check pass",
        "Arrow functions are slower to invoke than named method references on a prototype",
        "Each render creates a new function reference, breaking shallow equality",
      ],
        correct: 3,
      },
    {
        q: "useMemo's role in reconciliation:",
        a: [
        "It forces a re-render of the component whenever its dependencies change",
        "Skips effect cleanup callbacks when the dependency array is empty",
        "Replaces virtual DOM diffing with a direct dependency tracking model",
        "Stabilizes object/function refs so memoized children can skip work",
      ],
        correct: 3,
      },
    {
        q: "Why does React batch state updates?",
        a: [
        "To avoid multiple commits per event handler or async boundary",
        "To rebuild the full fiber tree once per tick from scratch on every batch",
        "To replay batched updates twice in dev so StrictMode can verify purity",
        "To defer all batched updates to a single low-priority transition by default",
      ],
        correct: 0,
      },
    {
        q: "Render phase vs commit phase:",
        a: [
        "They are the same phase split into logging stages for DevTools display",
        "Commit happens before render so the DOM is ready before diffing begins",
        "Render is always sync while commit is dispatched on the next microtask",
        "Render computes the new tree (pure, may abort); commit mutates the DOM",
      ],
        correct: 3,
      },
    {
        q: "Which is NOT something the reconciler does?",
        a: [
        "Diff the old and new element trees to find structural differences in the tree",
        "Determine which nodes should mount, update, or unmount during this commit",
        "Recompute every parent context value on each child render to stay aligned",
        "Reuse existing fiber nodes where the type and key match position consistently",
      ],
        correct: 2,
      },
  ],

  // 180 — DRC — React Suspense, Concurrent Mode, data fetching
  "180": [
    {
        q: "Suspense for data fetching works by:",
        a: [
        "Catching synchronous Promises thrown during render and showing fallback",
        "Hooking into XMLHttpRequest globally and intercepting every response",
        "Wrapping every fetch call in try/catch so renders can recover gracefully",
        "Replacing useEffect with a server-driven data fetching primitive entirely",
      ],
        correct: 0,
      },
    {
        q: "Concurrent rendering primarily enables:",
        a: [
        "Always-synchronous rendering with stricter ordering of state updates",
        "Compiling React components to WebAssembly for faster reconciliation passes",
        "Background-thread rendering via Web Workers for compute-heavy components",
        "Interrupting low-priority renders for higher-priority updates under load",
      ],
        correct: 3,
      },
    {
        q: "useTransition lets you:",
        a: [
        "Animate components by tweening their styles between two renders smoothly via CSS",
        "Pause hydration on the server until all pending transitions have fully completed",
        "Replace useEffect entirely for one-off side effects after a state change happens",
        "Mark a state update as non-urgent so React can stay responsive while it renders",
      ],
        correct: 3,
      },
    {
        q: "Streaming SSR with Suspense:",
        a: [
        "Sends the entire HTML payload at once after all data has been resolved",
        "Bypasses hydration so the client never needs to attach React event listeners",
        "Requires WebSockets to push incremental DOM updates from server to client",
        "Flushes shells immediately and streams suspended boundaries as data resolves",
      ],
        correct: 3,
      },
    {
        q: "Why is the waterfall pattern bad for data fetching?",
        a: [
        "It forces each Suspense boundary to remount on every parent state change",
        "It defeats React's automatic request deduplication across the same render",
        "It violates StrictMode invariants and triggers double-invocation warnings",
        "It serializes requests; prefer parallel/lifted fetches or route loaders",
      ],
        correct: 3,
      },
    {
        q: "What does useDeferredValue do?",
        a: [
        "Defers a value to non-urgent priority, useful for typeahead inputs",
        "Caches values across renders so repeated reads avoid recomputation",
        "Cancels in-flight Promises associated with the deferred value reference",
        "Replaces useMemo for any value that depends on a slowly-changing input",
      ],
        correct: 0,
      },
    {
        q: "Selective hydration means:",
        a: [
        "Hydrate everything at once after the full HTML payload has streamed in to the page",
        "Run hydration on the server before any HTML is sent to the client browser at all",
        "Skip hydration entirely and rely on browser-native form behavior for any UI events",
        "Hydrate sub-trees on demand or by priority so interaction can begin sooner",
      ],
        correct: 3,
      },
    {
        q: "React Server Components ship to the client:",
        a: [
        "The full JavaScript bundle for each server component plus its dependencies",
        "Only the static HTML markup with no interactivity or hydration metadata",
        "Nothing at all — the client manually reconstructs the tree from HTML alone",
        "Serialized render output plus any nested client component references only",
      ],
        correct: 3,
      },
    {
        q: "Why is naive use of an async function inside useEffect awkward?",
        a: [
        "useEffect's callback can't return a Promise; cleanup contract collides",
        "Async functions are forbidden inside React function components by spec",
        "It causes an infinite loop because async functions never resolve in React",
        "It silently breaks StrictMode and prevents the effect from running at all",
      ],
        correct: 0,
      },
    {
        q: "Which is NOT enabled by Concurrent rendering?",
        a: [
        "Time slicing of rendering work across multiple browser animation frames",
        "Suspense-driven data fetching with declarative loading fallbacks in tree",
        "Automatic memoization of every component so equal props skip re-render",
        "Transition-based prioritization of urgent vs non-urgent state updates",
      ],
        correct: 2,
      },
  ],

  // 710 — South Africa — Angular change detection (OnPush vs Default)
  "710": [
    {
        q: "Default change detection in Angular re-checks:",
        a: [
        "Only components whose @Input bindings have changed reference this tick",
        "Only components explicitly marked dirty through markForCheck invocations",
        "Only the root component, propagating manually via ChangeDetectorRef calls",
        "Every component on every zone.js-triggered asynchronous browser event",
      ],
        correct: 3,
      },
    {
        q: "OnPush triggers a re-check when:",
        a: [
        "Any setTimeout callback fires anywhere in the application root context, unfiltered",
        "The window scroll event fires, regardless of which part of the component tree is hit",
        "Every microtask drains, regardless of which component originally scheduled the task",
        "@Input ref changes, an event fires from the component, or async pipe emits",
      ],
        correct: 3,
      },
    {
        q: "Why does OnPush typically pair with immutable data?",
        a: [
        "Immutability lets reference comparisons detect changes; in-place mutation",
        "Immutability is what enables zone.js to intercept async APIs and trigger CD",
        "It significantly speeds up TypeScript's type checker on Angular templates",
        "Mutability throws a runtime error when components are marked as OnPush",
      ],
        correct: 0,
      },
    {
        q: "ChangeDetectorRef.markForCheck():",
        a: [
        "Stops change detection from running for the component until it is reattached again",
        "Destroys the component and removes its view from the parent's view container ref",
        "Triggers immediate synchronous change detection for the entire root tree right now",
        "Marks this component and its ancestors to be checked in the next CD cycle",
      ],
        correct: 3,
      },
    {
        q: "ChangeDetectorRef.detectChanges():",
        a: [
        "Schedules a check for the next animation frame to coalesce updates",
        "Detaches the view from the change detection tree until reattached again",
        "Marks ancestor components dirty without checking the current view itself",
        "Runs change detection synchronously for this view and its descendants",
      ],
        correct: 3,
      },
    {
        q: "Async pipe with OnPush is special because:",
        a: [
        "It deliberately avoids subscribing to the observable to prevent leaks",
        "It throws on errors instead of propagating them through the template tree",
        "It bypasses zones and runs change detection on a separate worker thread",
        "It auto-subscribes/unsubscribes and triggers markForCheck on emissions",
      ],
        correct: 3,
      },
    {
        q: "Zone.js's role:",
        a: [
        "Compile component templates from HTML into optimized rendering functions",
        "Schedules HTTP requests and prioritizes them according to component depth",
        "Manages DOM rendering and applies the actual DOM mutations during commit",
        "Monkey-patches async APIs so Angular knows when to run change detection",
      ],
        correct: 3,
      },
    {
        q: "Going zone-less in Angular requires:",
        a: [
        "Nothing — it happens automatically when components opt into OnPush mode",
        "Switching the entire codebase to RxJS observables for state management",
        "Disabling templates and using imperative renderer calls in every component",
        "Replacing zone.js with signals or markForCheck patterns to request CD",
      ],
        correct: 3,
      },
    {
        q: "ngDoCheck runs:",
        a: [
        "Exactly once per component lifetime, immediately after the constructor",
        "Only after asynchronous events fire and zone.js triggers a check pass",
        "Only when one of the component's @Input bindings has changed this cycle",
        "Every change detection cycle, even for components marked with OnPush",
      ],
        correct: 3,
      },
    {
        q: "Why might OnPush be widely recommended in large apps?",
        a: [
        "It reduces components re-checked per event, lowering CPU under load",
        "It enables hot module reload of Angular templates during development",
        "It guarantees data immutability across the entire application state tree",
        "It replaces TypeScript's type checker with a faster Angular-specific one",
      ],
        correct: 0,
      },
  ],

  // 834 — Tanzania — Angular modules, services, hierarchical DI
  "834": [
    {
        q: "NgModule declarations vs imports:",
        a: [
        "declarations lists components/directives/pipes; imports lists other NgModules",
        "They are functionally identical and Angular merges them into one list at build",
        "imports lists components and declarations lists NgModules, opposite of intuition",
        "Both fields simply list arbitrary dependencies in no particular categorization",
      ],
        correct: 0,
      },
    {
        q: "providedIn: 'root' on a service:",
        a: [
        "Registers it with the root injector and enables tree-shaking when unused",
        "Creates a fresh singleton per component injector instead of a shared root one",
        "Disables dependency injection entirely for that service across the whole app",
        "Requires manually importing the service in every module that consumes it",
      ],
        correct: 0,
      },
    {
        q: "Hierarchical DI means:",
        a: [
        "One global injector serves the entire application without any nesting per component",
        "Services in Angular cannot be overridden once declared at the root-level injector",
        "Dependency injection runs sequentially through every registered provider in order",
        "Component injectors form a tree mirroring components; children override parents",
      ],
        correct: 3,
      },
    {
        q: "Providing a service in a component's providers array gives:",
        a: [
        "A singleton instance shared across the entire application from that point",
        "A compilation error because component-level providers are no longer supported",
        "A factory function registered at root that lazy-instantiates on first use",
        "A new instance scoped to that component and its descendants in the tree",
      ],
        correct: 3,
      },
    {
        q: "Standalone components:",
        a: [
        "Still require an NgModule wrapper to declare imports and exports correctly",
        "Cannot use providers and must rely on root-level injectors for all services",
        "Are deprecated in modern Angular versions in favor of NgModule-based modules",
        "Declare their own imports and skip NgModule declarations, simplifying setup",
      ],
        correct: 3,
      },
    {
        q: "@Injectable() is required when:",
        a: [
        "Always, for every class declared in an Angular application without exception",
        "Only for HTTP services that interact with the HttpClient module specifically",
        "Never — Angular automatically infers injectability from class usage patterns",
        "A class itself has injected dependencies, so the compiler emits DI metadata",
      ],
        correct: 3,
      },
    {
        q: "Lazy-loaded module's injector:",
        a: [
        "Is the same instance as the root injector and shares all provider tokens",
        "Has its own injector under root; providers in the lazy module scope there",
        "Replaces the root injector while the lazy module is the active route target",
        "Is null until the first component from the lazy module is actually rendered",
      ],
        correct: 1,
      },
    {
        q: "useFactory vs useClass:",
        a: [
        "Both behave identically and are kept as aliases for historical compatibility",
        "useClass instantiates a class; useFactory calls a function to produce instance",
        "useFactory is deprecated in Angular 17+ in favor of standalone class providers",
        "useClass takes no arguments while useFactory requires a full dependency list",
      ],
        correct: 1,
      },
    {
        q: "@Optional and @Self decorators:",
        a: [
        "They skip TypeScript's type checking on the decorated constructor parameter",
        "Optional: don't fail if missing; Self: only look in this component's injector",
        "They behave identically to public/private access modifiers on class members",
        "They replace @Injectable for services that don't need full DI metadata emitted",
      ],
        correct: 1,
      },
    {
        q: "Why is hierarchical DI useful for feature scoping?",
        a: [
        "Each feature owns its state services without polluting global, with overrides",
        "It significantly improves zone.js performance for asynchronous change detection",
        "It removes the need for routing by automatically wiring feature module paths",
        "It eliminates NgModule entirely in favor of fully standalone component trees",
      ],
        correct: 0,
      },
  ],

  // 404 — Kenya — Vue 3 reactive Proxy + Composition API
  "404": [
    {
        q: "Vue 3's reactivity is based on:",
        a: [
        "Dirty-checking the component tree on every animation frame via diff passes",
        "ES Proxy traps tracking get/set on reactive() and ref() values lazily",
        "Worker threads that monitor object mutations and post update messages back",
        "The legacy Object.observe API revived from a withdrawn ECMAScript proposal",
      ],
        correct: 1,
      },
    {
        q: "ref(0) vs reactive({n: 0}):",
        a: [
        "Both produce equivalent reactive containers with identical access patterns",
        "ref wraps a single value with a .value property; reactive proxies an object",
        "reactive only works for primitive values like numbers, strings, and booleans",
        "ref only works for object values; primitives must use the reactive() helper",
      ],
        correct: 1,
      },
    {
        q: "Why must you write counter.value++ in setup() but not in <template>?",
        a: [
        "Templates auto-unwrap top-level refs so .value access is implicit there",
        "Templates use a completely different reactivity system from script setup blocks",
        "The .value property is a Vue 2 holdover that templates have been patched to skip",
        "Refs are read-only outside the template context and writes are silently dropped",
      ],
        correct: 0,
      },
    {
        q: "computed(() => ...) returns:",
        a: [
        "A ref of the computed value, cached until its dependencies change again",
        "A function that recomputes its body on every access without any caching layer",
        "A plain value snapshot captured once at the time computed() was first called",
        "An RxJS-style observable stream that emits whenever dependencies are updated",
      ],
        correct: 0,
      },
    {
        q: "watch vs watchEffect:",
        a: [
        "Both behave identically and are kept as aliases for migration convenience only",
        "watch needs explicit source(s) and gives old/new; watchEffect tracks deps inline",
        "watchEffect needs explicit deps listed; watch infers them from the callback body",
        "watch only works on refs while watchEffect only works on reactive proxy objects",
      ],
        correct: 1,
      },
    {
        q: "Composition API's main motivation:",
        a: [
        "Replace v-for and v-if directives with imperative JavaScript equivalents",
        "Better code reuse and TS support; group related logic vs split by Options",
        "Add server-side rendering capabilities that the Options API could not support",
        "Disable templates entirely in favor of render functions written by hand",
      ],
        correct: 1,
      },
    {
        q: "shallowRef differs from ref in:",
        a: [
        "Tracks .value ref changes but not deep mutations of the wrapped object",
        "It does not track any changes at all and behaves as a plain JS variable",
        "It is asynchronous and updates propagate on the next microtask after assignment",
        "It only works for array values, not arbitrary objects or primitive values",
      ],
        correct: 0,
      },
    {
        q: "Why does Vue prefer Proxies over Object.defineProperty (Vue 2)?",
        a: [
        "Proxies intercept additions/deletions and array index changes uniformly",
        "Proxies are an older, more stable JavaScript feature with better polyfilling",
        "Object.defineProperty is unsupported in the modern target browser baseline",
        "Proxies are SSR-only and Object.defineProperty cannot run on the server",
      ],
        correct: 0,
      },
    {
        q: "toRefs(reactiveObj) is useful when:",
        a: [
        "Destructuring a reactive object while keeping per-property reactivity intact",
        "Removing reactivity entirely from an object to take a frozen snapshot of state",
        "Converting refs back to plain values for serialization across a network boundary",
        "Cloning the underlying object structure deeply without sharing prototype chains",
      ],
        correct: 0,
      },
    {
        q: "Which is NOT true about Vue 3 reactivity?",
        a: [
        "Tracks dependencies lazily during getter access on reactive Proxy traps",
        "Triggers updates via a batched microtask scheduler that coalesces writes",
        "Requires manually subscribing to changes everywhere in user-written code",
        "Distinguishes reactive() (deep) from shallowReactive (shallow) tracking",
      ],
        correct: 2,
      },
  ],

  // 800 — Uganda — Svelte's compiler-driven reactivity
  "800": [
    {
        q: "Svelte's defining trait:",
        a: [
        "Runtime virtual DOM that diffs against a snapshot tree on every state change",
        "Compile-time transformation into imperative DOM update code, no runtime VDOM",
        "Proxy-trap based fine-grained reactivity tracked entirely at runtime per component",
        "Signal-graph reactivity where each cell pushes to subscribers via a runtime scheduler",
      ],
        correct: 1,
      },
    {
        q: "let count = 0; count++ in Svelte triggers a re-render because:",
        a: [
        "Svelte wraps top-level variables in ES Proxies that trap every assignment",
        "The compiler instruments assignments to declared vars to invalidate the DOM",
        "Svelte ships with MobX internally and decorates variables as observables",
        "It listens to property setters via Object.defineProperty during component init",
      ],
        correct: 1,
      },
    {
        q: "$: doubled = count * 2 means:",
        a: [
        "Run the expression only once during the initial component mount lifecycle",
        "A reactive statement that re-runs whenever its dependencies change next",
        "Make count a getter and rewrite all reads as function calls to that getter",
        "Start an asynchronous task that polls count and posts updates to a queue",
      ],
        correct: 1,
      },
    {
        q: "Svelte stores (writable/readable/derived):",
        a: [
        "Are React hooks ported to Svelte's component model with a compat layer",
        "Subscription-based reactive containers; usable outside components via $store",
        "Are thin wrappers around localStorage for client-side persistence by default",
        "Need a Provider component at the application root to inject the store value",
      ],
        correct: 1,
      },
    {
        q: "Why does pushing to an array often fail to update the UI in Svelte?",
        a: [
        "Svelte tracks assignments; arr.push() mutates without re-assigning the binding",
        "Arrays cannot be reactive in Svelte and must always be wrapped in a writable store",
        "The push() method is deprecated in Svelte's compiled output for runtime performance",
        "You must use useReducer-style update functions for any mutation to an array binding",
      ],
        correct: 0,
      },
    {
        q: "Svelte 5's runes ($state, $derived) are:",
        a: [
        "Macros that replace the $: syntax with explicit fine-grained reactive primitives",
        "React hooks renamed under a Svelte-flavored namespace for marketing alignment purposes",
        "A new bundler bundled with Svelte 5 that replaces Vite for development builds entirely",
        "Deprecated already by the Svelte team in favor of returning to the $: reactive syntax",
      ],
        correct: 0,
      },
    {
        q: "Bundle size advantage of Svelte:",
        a: [
        "Ships a tiny runtime; per-component code is generated, no large VDOM library",
        "Always produces bundles larger than React because of generated per-component code",
        "Identical bundle size to Vue 3 because both use Proxy-based reactivity systems",
        "Always 0 KB because Svelte compiles every component to pure HTML strings only",
      ],
        correct: 0,
      },
    {
        q: "SvelteKit is to Svelte as:",
        a: [
        "Bootstrap is to CSS — a styling preset library built on a foundational layer",
        "Next.js is to React — a meta-framework adding routing, SSR, and endpoints",
        "Webpack is to Rollup — a competing bundler with overlapping responsibilities",
        "Babel is to TypeScript — a compiler that transforms a superset of the language",
      ],
        correct: 1,
      },
    {
        q: "A consequence of compile-time reactivity:",
        a: [
        "More runtime checks added to enforce correct dependency tracking at runtime",
        "Deps tracked statically; fewer allocations than VDOM, but scoped to compiler",
        "Cannot do server-side rendering because compilation requires browser globals",
        "Requires a JIT in the browser to interpret the reactive code at runtime safely",
      ],
        correct: 1,
      },
    {
        q: "Which is NOT true about Svelte?",
        a: [
        "It compiles to vanilla JavaScript that updates DOM directly without VDOM",
        "It tracks deps through ES Proxy traps wrapping reactive declarations",
        "It has scoped styles by default in .svelte files via compile-time hashing",
        "It supports server-side rendering via the SvelteKit meta-framework adapters",
      ],
        correct: 1,
      },
  ],

  // 012 — Algeria — State machines (XState)
  "012": [
    {
        q: "A finite state machine consists of:",
        a: [
        "Only events that fire arbitrarily and trigger side effects in handlers",
        "States, events, transitions, and (optionally) actions/guards/context",
        "Random branches selected via probability weights at every transition step",
        "Promises only, chained together with .then() to model sequential phases",
      ],
        correct: 1,
      },
    {
        q: "Why are state machines good for UI?",
        a: [
        "They mandate using Redux as the state container for the entire application",
        "They enumerate valid states and transitions, making bad states unrepresentable",
        "They speed up rendering by skipping reconciliation of components in some states",
        "They eliminate the need for any unit or integration tests of the UI component",
      ],
        correct: 1,
      },
    {
        q: "A 'guard' in XState is:",
        a: [
        "An action triggered as a side effect when a particular transition fires",
        "A predicate that decides whether a particular transition should fire or not",
        "A security boundary preventing unauthorized actors from triggering a transition",
        "A side effect that runs unconditionally after every transition into a new state",
      ],
        correct: 1,
      },
    {
        q: "Statecharts extend FSMs with:",
        a: [
        "Only the ability to render nodes with various colors in the visualizer tool output",
        "Hierarchy (nested states), parallel regions, and history states for re-entry",
        "WebSockets as a built-in transport for syncing state across multiple browser tabs",
        "RxJS only, replacing the standard transition function with observable-based streams",
      ],
        correct: 1,
      },
    {
        q: "An invoked actor/service in XState:",
        a: [
        "Replaces context entirely with a stream-based representation of machine data",
        "Spawns child machines/promises/observables whose lifecycle the parent manages",
        "Runs as a worker thread isolated from the main thread for performance reasons",
        "Is functionally identical to actions and only differs in syntactic placement",
      ],
        correct: 1,
      },
    {
        q: "What does the 'context' represent?",
        a: [
        "The DOM element associated with the visual rendering of the state machine instance",
        "Quantitative state (numbers, objects) living alongside the finite discrete state",
        "An event payload sent into the machine at the moment a particular transition occurred",
        "The browser URL synchronized bidirectionally with the machine's current state output",
      ],
        correct: 1,
      },
    {
        q: "Why prefer XState over ad-hoc booleans like isLoading/isError/isSuccess?",
        a: [
        "It eliminates impossible combinations (both loading and error true) by design",
        "It produces smaller production bundle output than three boolean state variables",
        "It bans the use of TypeScript and forces a JavaScript-only authoring workflow",
        "It auto-fetches data based on the current state and configured endpoint metadata",
      ],
        correct: 0,
      },
    {
        q: "Parallel states allow:",
        a: [
        "Two distinct state machines to interleave their transitions in random order",
        "Multiple orthogonal regions to be active concurrently within a single machine",
        "Asynchronous-only transitions that resolve via promises across multiple regions",
        "Race conditions intentionally exposed to user code for manual conflict resolution",
      ],
        correct: 1,
      },
    {
        q: "A 'history' state lets you:",
        a: [
        "Log analytics events to an external service whenever a transition occurs",
        "Re-enter a compound state where it was last (deep or shallow history mode)",
        "Undo recent actions by replaying previously recorded events in reverse order",
        "Persist machine state to localStorage automatically without any opt-in setup",
      ],
        correct: 1,
      },
    {
        q: "Which is NOT a typical reason to adopt a state machine library?",
        a: [
        "Complex multi-step flows such as wizards, checkout funnels, or onboarding tours",
        "Concurrent UI regions like modals, dropdowns, and tooltips with overlapping rules",
        "A two-step form whose second step is optional and reuses the first step's fields",
        "Long-running orchestration of asynchronous work with retries and cancellation",
      ],
        correct: 2,
      },
  ],

  // 729 — Sudan — Component libraries: MUI, AntD, Tailwind UI
  "729": [
    {
        q: "Material UI (MUI) is based on:",
        a: [
        "Apple's Human Interface Guidelines for native macOS and iOS applications",
        "Google's Material Design specification for cross-platform visual language",
        "Bootstrap's grid-and-component philosophy from the Twitter Bootstrap project",
        "Tailwind CSS utility-first methodology with prebuilt React component wrappers",
      ],
        correct: 1,
      },
    {
        q: "Ant Design is most associated with:",
        a: [
        "Strict adherence to Google's Material Design specification across components",
        "Enterprise-style components and form-heavy UIs with Chinese-origin styling",
        "Headless behavioral primitives with no opinionated visual styling included",
        "Native mobile components for iOS and Android via a React Native bridge layer",
      ],
        correct: 1,
      },
    {
        q: "Tailwind UI differs philosophically by:",
        a: [
        "Shipping pre-styled React components with proprietary themes and themer hooks",
        "Providing copy-pasteable utility-class blocks instead of a component runtime",
        "Replacing CSS entirely with a JavaScript-based styling and theming approach",
        "Being unrelated to Tailwind CSS despite sharing the name and brand identity",
      ],
        correct: 1,
      },
    {
        q: "Headless UI / Radix UI focus on:",
        a: [
        "Pre-styled visual components with built-in themes for rapid prototype delivery",
        "Behavior, accessibility, and keyboard navigation primitives without styling",
        "Backend integration for form validation and submission across multiple frameworks",
        "Mobile-only component primitives optimized for touch interactions exclusively",
      ],
        correct: 1,
      },
    {
        q: "A major MUI runtime cost:",
        a: [
        "Tailwind utility classes loaded eagerly at the start of every component render",
        "Emotion/styled-components CSS-in-JS runtime for theming and dynamic styles",
        "It bundles jQuery internally for legacy event handling in older components",
        "Heavy server requirements due to the bundled SSR rendering pipeline overhead",
      ],
        correct: 1,
      },
    {
        q: "Why might a team pick AntD over MUI?",
        a: [
        "Generally better animation support and motion primitives across its components",
        "Rich enterprise forms (Form, Table) and components like DatePicker out of box",
        "Consistently smaller bundle size than MUI across all use cases and feature sets",
        "Direct compatibility with Tailwind CSS utility classes for theme customization",
      ],
        correct: 1,
      },
    {
        q: "Theming with Tailwind UI uses:",
        a: [
        "MUI's ThemeProvider component combined with createTheme for design tokens",
        "Tailwind's config (tailwind.config) with design tokens and utility classes",
        "Sass variables only, exposed through a global stylesheet imported in main.ts",
        "CSS Modules with per-component scoped variable bindings via PostCSS plugins",
      ],
        correct: 1,
      },
    {
        q: "Accessibility considerations across these libs:",
        a: [
        "MUI enforces ARIA roles via a runtime checker that throws in dev when omitted",
        "Quality varies; headless libs like Radix are strongest, teams should still test",
        "AntD ships with axe-core baked in and refuses to render when violations are found",
        "Tailwind UI components ship pre-wired keyboard focus traps for every dialog by default",
      ],
        correct: 1,
      },
    {
        q: "Tree-shaking and bundle size:",
        a: [
        "MUI/AntD imports must be selective (specific paths) to avoid pulling everything",
        "All libraries ship as one mega bundle regardless of any tree-shaking configuration",
        "Bundle size is irrelevant for component libraries in modern frontend build pipelines",
        "Tree shaking automatically removes every component you forgot to actively reference",
      ],
        correct: 0,
      },
    {
        q: "Which is NOT a typical reason to adopt a component library?",
        a: [
        "Skip building common widgets like buttons, modals, and dropdowns from scratch",
        "Accessibility baseline to ensure components meet WCAG standards out of the box",
        "Consistent design system across teams and products with shared visual tokens",
        "Pixel-perfect rollout of a bespoke design built with a brand agency",
      ],
        correct: 3,
      },
  ],
};
