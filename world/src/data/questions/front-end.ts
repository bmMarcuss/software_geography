import type { QuestionPool } from "./types";

export const questions: QuestionPool = {
  // 566 — Nigeria — React hooks and custom hooks
  "566": [
    {
      q: "Why must hooks be called in the same order on every render?",
      a: [
        "Performance reasons only",
        "React identifies hooks by call index, not by name; reordering breaks state association",
        "TypeScript narrows them that way",
        "The compiler renames them at build time",
      ],
      correct: 1,
    },
    {
      q: "Calling useState(initialFn) where initialFn is a function:",
      a: [
        "Throws unless wrapped in useCallback",
        "Lazily computes the initial value once on mount, useful for expensive initializers",
        "Sets state to the function itself",
        "Re-runs the function on every render",
      ],
      correct: 1,
    },
    {
      q: "useEffect(()=>{...}, []) runs:",
      a: [
        "On every render",
        "Once after the initial commit (and on unmount for cleanup) — but twice on mount under StrictMode in dev",
        "Before mounting",
        "Only when state changes",
      ],
      correct: 1,
    },
    {
      q: "useLayoutEffect vs useEffect:",
      a: [
        "Identical timing",
        "useLayoutEffect fires synchronously after DOM mutations but before paint; useEffect fires after paint",
        "useEffect blocks the main thread; useLayoutEffect doesn't",
        "useLayoutEffect only runs server-side",
      ],
      correct: 1,
    },
    {
      q: "A common custom hook naming rule:",
      a: [
        "Must start with 'use' so React's linter and rules-of-hooks apply",
        "Must be in PascalCase",
        "Must end with 'Hook'",
        "Must be declared inside a component",
      ],
      correct: 0,
    },
    {
      q: "Stale closure bug in useEffect typically comes from:",
      a: [
        "An outer variable captured at first render, then read inside an effect without listing it in deps",
        "Using async/await",
        "Calling setState",
        "Using React.memo",
      ],
      correct: 0,
    },
    {
      q: "useRef returns:",
      a: [
        "A reactive value that triggers re-renders",
        "A mutable object whose .current persists across renders without causing re-renders on change",
        "A read-only snapshot",
        "A DOM node only",
      ],
      correct: 1,
    },
    {
      q: "Why useMemo is NOT always a win:",
      a: [
        "It allocates a memo entry and runs equality checks; for cheap computations it can be slower than recomputing",
        "It silently disables hooks",
        "It only works with primitives",
        "It causes infinite re-renders",
      ],
      correct: 0,
    },
    {
      q: "Best pattern to derive state from props without storing it:",
      a: [
        "Mirror props into useState in useEffect",
        "Compute derived values inline during render (memoize with useMemo if expensive)",
        "Store in useRef",
        "Use forceUpdate",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a rule of hooks?",
      a: [
        "Call hooks only at the top level (not in loops/conditions)",
        "Call hooks only from React functions / custom hooks",
        "Hooks must always be wrapped in try/catch",
        "Custom hooks should start with 'use'",
      ],
      correct: 2,
    },
  ],

  // 231 — Ethiopia — Context API vs external state libs
  "231": [
    {
      q: "A frequent Context performance pitfall:",
      a: [
        "Wrapping every component in a Provider",
        "Putting fast-changing values in Context — every consumer re-renders on any change",
        "Using TypeScript with Context",
        "Calling useContext too few times",
      ],
      correct: 1,
    },
    {
      q: "Redux's primary value over plain Context is:",
      a: [
        "Faster bundle size",
        "Selector subscriptions: components only re-render when the selected slice changes",
        "Server-side rendering",
        "Automatic immutability",
      ],
      correct: 1,
    },
    {
      q: "Zustand differs from Redux Toolkit by:",
      a: [
        "Requiring action types and reducers",
        "Using a hook-based store with shallow selectors and no Provider needed",
        "Forcing immer for all updates",
        "Only working on the server",
      ],
      correct: 1,
    },
    {
      q: "Jotai/Recoil's atom model:",
      a: [
        "Holds one giant store object",
        "Breaks state into small atoms with fine-grained subscriptions per atom",
        "Mirrors Redux exactly",
        "Replaces React's reconciler",
      ],
      correct: 1,
    },
    {
      q: "When is Context API a good fit?",
      a: [
        "High-frequency animation state",
        "Low-frequency, broadly-needed data like theme, auth user, i18n locale",
        "Per-keystroke form state",
        "Live game state",
      ],
      correct: 1,
    },
    {
      q: "MobX vs Redux philosophically:",
      a: [
        "Same model",
        "MobX is observable/mutation-based with auto tracking; Redux is immutable + explicit actions",
        "MobX requires no library",
        "Redux supports observables natively",
      ],
      correct: 1,
    },
    {
      q: "Common React-Redux 'connect' or useSelector optimization:",
      a: [
        "Re-render every component on every action",
        "Use selector reference-equality + memoized selectors (reselect) to avoid renders on irrelevant changes",
        "Disable Redux DevTools",
        "Wrap with React.memo always",
      ],
      correct: 1,
    },
    {
      q: "useContext + useReducer pattern:",
      a: [
        "Replaces Redux entirely for any app",
        "Provides Redux-like flow for small/medium apps but lacks selector-based fine subscriptions",
        "Is the same as Zustand",
        "Forces SSR",
      ],
      correct: 1,
    },
    {
      q: "Why do many teams split Context into multiple Providers?",
      a: [
        "Aesthetic preference",
        "So updates to one slice don't re-render consumers of unrelated slices",
        "Required by the React compiler",
        "It bypasses the GC",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a reasonable trigger to reach for an external state lib?",
      a: [
        "Need selector-based subscriptions",
        "Cross-slice middleware (logging, undo/redo, async sagas)",
        "Time-travel debugging",
        "Storing a single boolean toggle for one component",
      ],
      correct: 3,
    },
  ],

  // 818 — Egypt — Virtual DOM diffing and reconciliation
  "818": [
    {
      q: "React's reconciliation reuses a DOM node when:",
      a: [
        "Type and key match at the same position",
        "Only when content matches",
        "Only when state is unchanged",
        "Whenever any prop matches",
      ],
      correct: 0,
    },
    {
      q: "Why are stable keys important in lists?",
      a: [
        "Index keys force unnecessary remounts and lose state when items reorder",
        "They speed up Babel",
        "They are required by ESLint",
        "They enable SSR",
      ],
      correct: 0,
    },
    {
      q: "Fiber's main architectural advantage:",
      a: [
        "It runs JS on a worker thread",
        "Work is split into units that can be paused, resumed, and prioritized — enabling concurrent rendering",
        "It eliminates the VDOM",
        "It removes the need for keys",
      ],
      correct: 1,
    },
    {
      q: "When component types differ at the same position, React:",
      a: [
        "Tries to merge props",
        "Tears down the old subtree and mounts the new one (loses state)",
        "Keeps old state for the new type",
        "Throws an error",
      ],
      correct: 1,
    },
    {
      q: "React.memo:",
      a: [
        "Memoizes the component's children",
        "Skips re-rendering when props are shallowly equal to the previous render",
        "Caches network requests",
        "Replaces useMemo",
      ],
      correct: 1,
    },
    {
      q: "Why does inline {()=>{}} in JSX cause child re-renders even with React.memo?",
      a: [
        "It's a syntax error",
        "Each render creates a new function reference, breaking shallow equality on memoized children",
        "Arrow functions are slower",
        "React.memo doesn't check function props",
      ],
      correct: 1,
    },
    {
      q: "useMemo's role in reconciliation:",
      a: [
        "Forces re-render",
        "Stabilizes object/function references so memoized children can skip work",
        "Replaces VDOM diffing",
        "Skips effect cleanup",
      ],
      correct: 1,
    },
    {
      q: "Why does React batch state updates?",
      a: [
        "To avoid multiple commits per event handler / async boundary",
        "To delay rendering until idle",
        "It doesn't",
        "Only in legacy mode",
      ],
      correct: 0,
    },
    {
      q: "A 'commit phase' vs 'render phase' is:",
      a: [
        "The same thing",
        "Render phase computes the new tree (pure, may pause/abort); commit phase applies DOM mutations and effects",
        "Render is sync, commit is async",
        "Commit happens before render",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT something the reconciler does?",
      a: [
        "Diff old vs new element trees",
        "Determine mount/update/unmount per node",
        "Run effects synchronously between every keypress",
        "Reuse existing fibers where possible",
      ],
      correct: 2,
    },
  ],

  // 180 — DRC — React Suspense, Concurrent Mode, data fetching
  "180": [
    {
      q: "Suspense for data fetching works by:",
      a: [
        "Catching synchronous Promises thrown during render and showing a fallback until they resolve",
        "Hooking into XHR globally",
        "Wrapping fetch in try/catch",
        "Replacing useEffect",
      ],
      correct: 0,
    },
    {
      q: "Concurrent rendering primarily enables:",
      a: [
        "Always synchronous rendering",
        "Interrupting low-priority rendering for higher-priority updates (responsive UI under load)",
        "Background threads",
        "WebAssembly",
      ],
      correct: 1,
    },
    {
      q: "useTransition lets you:",
      a: [
        "Animate components",
        "Mark a state update as non-urgent so React can keep the UI responsive while it renders",
        "Replace useEffect",
        "Pause hydration",
      ],
      correct: 1,
    },
    {
      q: "Streaming SSR with Suspense:",
      a: [
        "Sends the entire HTML at once",
        "Flushes shells immediately and streams in suspended boundaries as their data resolves",
        "Requires WebSockets",
        "Bypasses hydration",
      ],
      correct: 1,
    },
    {
      q: "Why is the waterfall pattern (parent fetches → child fetches) bad?",
      a: [
        "It's required by Suspense",
        "It serializes requests; prefer parallel/lifted fetches or route-level data loaders",
        "It violates StrictMode",
        "It can't be batched",
      ],
      correct: 1,
    },
    {
      q: "What does useDeferredValue do?",
      a: [
        "Defers a value to be processed at non-urgent priority, useful for typeahead inputs",
        "Caches values across renders",
        "Cancels in-flight Promises",
        "Replaces useMemo",
      ],
      correct: 0,
    },
    {
      q: "Selective hydration means:",
      a: [
        "Hydrate everything at once",
        "Hydrate sub-trees on demand (or by priority) so interaction can begin before full hydration",
        "Skip hydration entirely",
        "Run hydration on the server",
      ],
      correct: 1,
    },
    {
      q: "React Server Components ship to the client:",
      a: [
        "Their full JS bundle",
        "Serialized output (and any nested client component references), not the server component code itself",
        "Nothing at all",
        "Only HTML",
      ],
      correct: 1,
    },
    {
      q: "Why is naive use of an async function inside useEffect awkward?",
      a: [
        "useEffect's callback can't return a Promise; the cleanup contract collides with await",
        "Async functions are forbidden in React",
        "It infinitely loops",
        "It breaks StrictMode",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT enabled by Concurrent rendering?",
      a: [
        "Time slicing of rendering work",
        "Suspense-driven data fetching",
        "Automatic cancellation of HTTP requests at the network layer",
        "Transition-based prioritization",
      ],
      correct: 2,
    },
  ],

  // 710 — South Africa — Angular change detection (OnPush vs Default)
  "710": [
    {
      q: "Default change detection in Angular re-checks:",
      a: [
        "Only components with @Input changes",
        "Every component on every zone.js-triggered async event",
        "Only the root component",
        "Components marked dirty",
      ],
      correct: 1,
    },
    {
      q: "OnPush triggers a re-check when:",
      a: [
        "Any setTimeout fires",
        "@Input reference changes, an event fires from the component, or an async pipe emits",
        "Every microtask",
        "Window scroll occurs",
      ],
      correct: 1,
    },
    {
      q: "Why does OnPush typically pair with immutable data?",
      a: [
        "Immutability lets reference comparisons detect changes; mutating objects in place won't trigger checks",
        "It enables zone.js",
        "It speeds up TS",
        "Mutability throws under OnPush",
      ],
      correct: 0,
    },
    {
      q: "ChangeDetectorRef.markForCheck():",
      a: [
        "Stops change detection",
        "Marks the component and its ancestors to be checked in the next CD cycle",
        "Triggers immediate detection synchronously",
        "Destroys the component",
      ],
      correct: 1,
    },
    {
      q: "ChangeDetectorRef.detectChanges():",
      a: [
        "Schedules a check",
        "Runs CD synchronously for this view and its descendants",
        "Marks ancestors dirty",
        "Detaches the view",
      ],
      correct: 1,
    },
    {
      q: "Async pipe with OnPush is special because:",
      a: [
        "It doesn't subscribe",
        "It auto-subscribes/unsubscribes and triggers markForCheck on emissions",
        "It bypasses zones",
        "It throws on errors",
      ],
      correct: 1,
    },
    {
      q: "Zone.js's role:",
      a: [
        "Compile templates",
        "Monkey-patches async APIs so Angular knows when to run change detection",
        "Manages DOM",
        "Schedules HTTP requests",
      ],
      correct: 1,
    },
    {
      q: "Going zone-less in Angular requires:",
      a: [
        "Nothing — it's automatic",
        "Replacing zone.js change detection with signals/markForCheck patterns to manually request CD",
        "Disabling templates",
        "Switching to RxJS",
      ],
      correct: 1,
    },
    {
      q: "ngDoCheck runs:",
      a: [
        "Once per component lifetime",
        "Every change detection cycle, even with OnPush",
        "Only on input changes",
        "Only on async events",
      ],
      correct: 1,
    },
    {
      q: "Why might OnPush be widely recommended in large apps?",
      a: [
        "It reduces the number of components re-checked per event, dramatically lowering CPU under load",
        "It enables hot reload",
        "It guarantees immutability",
        "It replaces TypeScript",
      ],
      correct: 0,
    },
  ],

  // 834 — Tanzania — Angular modules, services, hierarchical DI
  "834": [
    {
      q: "NgModule declarations vs imports:",
      a: [
        "declarations lists components/directives/pipes that belong to the module; imports lists other NgModules to use",
        "Identical",
        "imports lists components; declarations lists modules",
        "Both list dependencies arbitrarily",
      ],
      correct: 0,
    },
    {
      q: "providedIn: 'root' on a service:",
      a: [
        "Registers the service with the root injector and enables tree-shaking when unused",
        "Makes it a singleton per component",
        "Disables DI",
        "Requires manual import in every module",
      ],
      correct: 0,
    },
    {
      q: "Hierarchical DI means:",
      a: [
        "One global injector",
        "Component injectors form a tree mirroring the component tree; child injectors override parents",
        "DI is sequential",
        "Services can't be overridden",
      ],
      correct: 1,
    },
    {
      q: "Providing a service in a component's providers array gives:",
      a: [
        "A singleton across the app",
        "A new instance scoped to that component and its descendants",
        "A factory at root",
        "An error",
      ],
      correct: 1,
    },
    {
      q: "Standalone components:",
      a: [
        "Require an NgModule wrapper",
        "Declare their own imports and skip NgModule declarations, simplifying composition",
        "Are deprecated",
        "Can't use providers",
      ],
      correct: 1,
    },
    {
      q: "@Injectable() is required when:",
      a: [
        "Always, for every class",
        "A class itself has injected dependencies (so the compiler emits metadata for DI)",
        "Never",
        "Only for HTTP services",
      ],
      correct: 1,
    },
    {
      q: "Lazy-loaded module's injector:",
      a: [
        "Is the same as root",
        "Has its own injector under root; providers declared in the lazy module are scoped there",
        "Replaces root",
        "Is null",
      ],
      correct: 1,
    },
    {
      q: "useFactory vs useClass:",
      a: [
        "Same",
        "useClass instantiates a class; useFactory calls a function (often with deps) to produce the instance",
        "useFactory is deprecated",
        "useClass takes no args",
      ],
      correct: 1,
    },
    {
      q: "@Optional and @Self decorators:",
      a: [
        "Skip type checking",
        "Optional: don't fail if missing; Self: only look in this component's injector, not ancestors",
        "Identical to public/private",
        "Replace @Injectable",
      ],
      correct: 1,
    },
    {
      q: "Why is hierarchical DI useful for feature scoping?",
      a: [
        "It lets a feature module own its own state services without polluting global state, with overrides per feature",
        "It improves zone.js",
        "It removes the need for routing",
        "It eliminates NgModule",
      ],
      correct: 0,
    },
  ],

  // 404 — Kenya — Vue 3 reactive Proxy + Composition API
  "404": [
    {
      q: "Vue 3's reactivity is based on:",
      a: [
        "Dirty-checking",
        "ES Proxy traps tracking get/set on reactive() / ref() values",
        "Worker threads",
        "Object.observe",
      ],
      correct: 1,
    },
    {
      q: "ref(0) vs reactive({n:0}):",
      a: [
        "Same",
        "ref wraps a single value with a .value property; reactive proxies an object",
        "reactive is for primitives only",
        "ref is for objects only",
      ],
      correct: 1,
    },
    {
      q: "Why must you write counter.value++ in setup() but not in <template>?",
      a: [
        "Template auto-unwraps top-level refs",
        "Templates use a different reactivity system",
        ".value is a Vue 2 holdover",
        "Refs are read-only outside template",
      ],
      correct: 0,
    },
    {
      q: "computed(()=>...) returns:",
      a: [
        "A ref of the computed value, cached until dependencies change",
        "A function called each access",
        "A plain value snapshot",
        "An observable",
      ],
      correct: 0,
    },
    {
      q: "watch vs watchEffect:",
      a: [
        "Identical",
        "watch needs explicit source(s) and gives old/new; watchEffect tracks dependencies inferred from its body",
        "watchEffect needs explicit deps",
        "watch only works on refs",
      ],
      correct: 1,
    },
    {
      q: "Composition API's main motivation:",
      a: [
        "Replace v-for",
        "Better code reuse and TS support; group related logic together instead of split by Options",
        "Add SSR",
        "Disable templates",
      ],
      correct: 1,
    },
    {
      q: "shallowRef differs from ref in:",
      a: [
        "Tracks .value reference changes but not deep property mutations of the wrapped object",
        "Doesn't track at all",
        "Is asynchronous",
        "Is for arrays only",
      ],
      correct: 0,
    },
    {
      q: "Why does Vue prefer Proxies over Object.defineProperty (Vue 2)?",
      a: [
        "Proxies can intercept additions/deletions and array index changes without per-property setup",
        "Proxies are older",
        "defineProperty is unsupported",
        "Proxies are SSR-only",
      ],
      correct: 0,
    },
    {
      q: "toRefs(reactiveObj) is useful when:",
      a: [
        "Destructuring while keeping reactivity per property",
        "Removing reactivity",
        "Converting refs to values",
        "Cloning the object",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT true about Vue 3 reactivity?",
      a: [
        "Tracks dependencies lazily during getter access",
        "Triggers updates via batched microtask scheduler",
        "Requires manually subscribing to changes everywhere",
        "Distinguishes reactive() (deep) from shallowReactive (shallow)",
      ],
      correct: 2,
    },
  ],

  // 800 — Uganda — Svelte's compiler-driven reactivity
  "800": [
    {
      q: "Svelte's defining trait:",
      a: [
        "Runtime VDOM",
        "Compile-time transformation of components into imperative DOM update code (no runtime VDOM)",
        "Worker-thread rendering",
        "Server-only rendering",
      ],
      correct: 1,
    },
    {
      q: "let count = 0; count++ in Svelte triggers a re-render because:",
      a: [
        "Svelte uses Proxies under the hood",
        "The compiler instruments assignments to declared variables to invalidate dependent DOM",
        "It uses MobX",
        "It listens to property setters",
      ],
      correct: 1,
    },
    {
      q: "$: doubled = count * 2 means:",
      a: [
        "Run only once",
        "A reactive statement: re-runs whenever its dependencies change",
        "Make count a getter",
        "Start an async task",
      ],
      correct: 1,
    },
    {
      q: "Svelte stores (writable/readable/derived):",
      a: [
        "Are React hooks",
        "Are subscription-based reactive containers usable outside components via $store auto-subscription syntax",
        "Are localStorage wrappers",
        "Need a Provider component",
      ],
      correct: 1,
    },
    {
      q: "Why does pushing to an array often fail to update the UI in Svelte?",
      a: [
        "Svelte tracks assignments to the variable; arr.push() mutates in place without re-assigning — write arr = [...arr, x]",
        "Arrays can't be reactive",
        "push() is deprecated",
        "Need useReducer",
      ],
      correct: 0,
    },
    {
      q: "Svelte 5's runes ($state, $derived) are:",
      a: [
        "Macros that replace the special $: syntax with explicit, fine-grained reactive primitives",
        "React hooks renamed",
        "A new bundler",
        "Deprecated already",
      ],
      correct: 0,
    },
    {
      q: "Bundle size advantage of Svelte:",
      a: [
        "It ships a tiny runtime; per-component code is generated, no large VDOM library bundled",
        "Bigger bundles than React",
        "Same as Vue 3",
        "Always 0 KB",
      ],
      correct: 0,
    },
    {
      q: "SvelteKit is to Svelte as:",
      a: [
        "Bootstrap is to CSS",
        "Next.js is to React — a meta-framework adding routing, SSR, endpoints, etc.",
        "Webpack is to Rollup",
        "Babel is to TypeScript",
      ],
      correct: 1,
    },
    {
      q: "A consequence of compile-time reactivity:",
      a: [
        "More runtime checks",
        "Dependencies tracked statically; fewer runtime allocations than VDOM diffing, but reactivity is scoped to the compiler's view",
        "Cannot do SSR",
        "Requires JIT in the browser",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT true about Svelte?",
      a: [
        "It compiles to vanilla JS that updates DOM directly",
        "It uses a runtime VDOM like React",
        "It has scoped styles by default in .svelte files",
        "It supports SSR via SvelteKit",
      ],
      correct: 1,
    },
  ],

  // 012 — Algeria — State machines (XState)
  "012": [
    {
      q: "A finite state machine consists of:",
      a: [
        "Only events",
        "States, events, transitions, and (optionally) actions/guards/contexts",
        "Random branches",
        "Promises only",
      ],
      correct: 1,
    },
    {
      q: "Why are state machines good for UI?",
      a: [
        "They mandate Redux",
        "They enumerate valid states/transitions, making impossible states unrepresentable",
        "They speed up rendering",
        "They eliminate the need for tests",
      ],
      correct: 1,
    },
    {
      q: "A 'guard' in XState is:",
      a: [
        "An action",
        "A predicate that decides whether a transition should fire",
        "A security boundary",
        "A side effect",
      ],
      correct: 1,
    },
    {
      q: "Statecharts extend FSMs with:",
      a: [
        "Only color",
        "Hierarchy (nested states), parallel regions, and history states",
        "WebSockets",
        "RxJS only",
      ],
      correct: 1,
    },
    {
      q: "An invoked actor/service in XState:",
      a: [
        "Replaces context",
        "Spawns child machines/promises/observables whose lifecycle is managed by the parent state",
        "Runs as a worker thread",
        "Is the same as actions",
      ],
      correct: 1,
    },
    {
      q: "What does the 'context' represent?",
      a: [
        "The DOM",
        "Quantitative state (numbers, objects) that lives alongside the finite (discrete) state",
        "An event payload only",
        "The browser URL",
      ],
      correct: 1,
    },
    {
      q: "Why prefer XState over ad-hoc booleans like isLoading/isError/isSuccess?",
      a: [
        "It eliminates impossible combinations (both loading and error true) by construction",
        "It's smaller",
        "It bans TypeScript",
        "It auto-fetches data",
      ],
      correct: 0,
    },
    {
      q: "Parallel states allow:",
      a: [
        "Two state machines to interleave randomly",
        "Multiple orthogonal regions to be active concurrently within one machine",
        "Async transitions only",
        "Race conditions on purpose",
      ],
      correct: 1,
    },
    {
      q: "A 'history' state lets you:",
      a: [
        "Log analytics",
        "Re-enter a compound state where it was last (deep or shallow history)",
        "Undo actions",
        "Persist to localStorage automatically",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical reason to adopt a state machine library?",
      a: [
        "Complex multi-step flows (wizards, checkouts)",
        "Concurrent UI regions (modals, dropdowns)",
        "A single boolean toggle for one button",
        "Long-running orchestration of async work",
      ],
      correct: 2,
    },
  ],

  // 729 — Sudan — Component libraries: MUI, AntD, Tailwind UI
  "729": [
    {
      q: "Material UI (MUI) is based on:",
      a: [
        "Apple's HIG",
        "Google's Material Design spec",
        "Bootstrap",
        "Tailwind CSS",
      ],
      correct: 1,
    },
    {
      q: "Ant Design is most associated with:",
      a: [
        "Material Design",
        "Enterprise-style components and forms with Chinese origins",
        "Headless components",
        "Native mobile",
      ],
      correct: 1,
    },
    {
      q: "Tailwind UI differs philosophically by:",
      a: [
        "Shipping pre-styled React components with proprietary themes",
        "Providing copy-pasteable utility-class blocks instead of an opinionated component runtime",
        "Replacing CSS",
        "Being unrelated to Tailwind CSS",
      ],
      correct: 1,
    },
    {
      q: "Headless UI / Radix UI focus on:",
      a: [
        "Pre-styled visual components",
        "Behavior, accessibility, and keyboard navigation primitives with no enforced styling",
        "Backend integration",
        "Mobile only",
      ],
      correct: 1,
    },
    {
      q: "A major MUI runtime cost:",
      a: [
        "Tailwind classes",
        "Emotion/styled-components runtime CSS-in-JS for theming and dynamic styles",
        "It uses jQuery",
        "Heavy server requirements",
      ],
      correct: 1,
    },
    {
      q: "Why might a team pick AntD over MUI?",
      a: [
        "Better animation",
        "Rich enterprise forms (Form, Table) and components like DatePicker out of the box",
        "Smaller bundle always",
        "Tailwind compatibility",
      ],
      correct: 1,
    },
    {
      q: "Theming with Tailwind UI uses:",
      a: [
        "MUI's ThemeProvider",
        "Tailwind's config (tailwind.config) with design tokens and utility classes",
        "Sass variables only",
        "CSS Modules",
      ],
      correct: 1,
    },
    {
      q: "Accessibility (a11y) considerations across these libs:",
      a: [
        "All ship perfect a11y out of the box",
        "Quality varies; headless libs (Radix) are often strongest for primitives; teams still need to test",
        "Only Tailwind has a11y",
        "Accessibility is irrelevant for component libs",
      ],
      correct: 1,
    },
    {
      q: "Tree-shaking and bundle size:",
      a: [
        "MUI/AntD imports must be selective (e.g. specific paths) or sideEffects/Tree-shaking config to avoid pulling everything",
        "All libs ship as one mega bundle no matter what",
        "Bundle size is irrelevant",
        "Tree shaking removes all components automatically",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a typical reason to adopt a component library?",
      a: [
        "Skip building common widgets",
        "Accessibility baseline",
        "Consistent design system",
        "Maximize unique, brand-specific visual identity at any cost",
      ],
      correct: 3,
    },
  ],
};
