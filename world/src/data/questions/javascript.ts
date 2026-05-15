import type { QuestionPool } from "./types";

export const questions: QuestionPool = {
  // 156 — China — JS event loop: microtasks vs. macrotasks
  "156": [
    {
        q: "Inside a setTimeout you queueMicrotask(A) then Promise.resolve().then(B). A vs B order?",
        a: [
        "B runs first — promise reactions are flushed before queueMicrotask callbacks in this turn",
        "Indeterminate — the engine may reorder microtasks of differing source types at any moment",
        "A runs first — both are microtasks and drain FIFO in the order they were queued",
        "Neither runs until the next macrotask tick after the current timer fully exits to its caller",
      ],
        correct: 2,
      },
    {
        q: "Which of these is a macrotask source rather than a microtask source?",
        a: [
        "queueMicrotask, which enqueues a callback to run before the next macrotask",
        "Promise.then callback, scheduled as a microtask after the promise settles",
        "MutationObserver callback, batched as a microtask after DOM mutations occur",
        "setImmediate in Node, scheduled in the libuv check phase as a macrotask",
      ],
        correct: 3,
      },
    {
        q: "When does the browser typically render between event loop iterations?",
        a: [
        "Between each macrotask, after the microtask queue has fully drained to empty",
        "After every microtask is dequeued so each promise resolution paints separately",
        "Only when requestAnimationFrame is explicitly used by application code at runtime",
        "Immediately after any DOM mutation, regardless of microtask or task boundaries",
      ],
        correct: 0,
      },
    {
        q: "A microtask schedules another microtask. What happens before the next macrotask runs?",
        a: [
        "Only the originally queued microtask runs; the new one waits for the next turn",
        "The newly queued microtask is deferred to the next event loop iteration entirely",
        "Both run, because the microtask queue keeps draining until it is fully empty",
        "The engine throws an error to prevent infinite microtask scheduling starvation",
      ],
        correct: 2,
      },
    {
        q: "Why can a long chain of awaited Promises starve rendering?",
        a: [
        "Each resolution queues a microtask; the loop drains all microtasks before paint",
        "await yields to a fresh macrotask each time so paints happen between awaits",
        "Promises are synchronous when already resolved and so block the calling thread",
        "Rendering is blocked only by setInterval timers, not promise resolutions at all",
      ],
        correct: 0,
      },
    {
        q: "In Node.js, what runs first after the current operation finishes?",
        a: [
        "process.nextTick callbacks, then any pending Promise microtasks afterward",
        "setImmediate callbacks, queued during the check phase of the libuv loop run",
        "setTimeout(fn, 0) callbacks scheduled in the timers phase ahead of others",
        "I/O poll phase callbacks for any sockets and file descriptors awaiting data",
      ],
        correct: 0,
      },
    {
        q: "Which statement about requestAnimationFrame (rAF) is correct?",
        a: [
        "It is a microtask drained eagerly after every Promise.then callback resolves",
        "It fires before any pending microtasks at the start of each animation frame",
        "It runs just before the rendering step, after microtasks have drained fully",
        "It is exactly equivalent to setTimeout(fn, 16) on a 60Hz display refresh rate",
      ],
        correct: 2,
      },
    {
        q: "setTimeout(()=>log('t')) and Promise.resolve().then(()=>log('p')) at top level prints:",
        a: [
        "p then t, because microtasks drain before the next macrotask timer can run",
        "t then p, because setTimeout(0) is scheduled before the promise even resolves",
        "Order is unspecified and may differ across engines or even across separate runs",
        "Only p prints — t is dropped because setTimeout(0) is coalesced into the microtask",
      ],
        correct: 0,
      },
    {
        q: "Practical effect of queueMicrotask vs Promise.resolve().then for the same callback?",
        a: [
        "queueMicrotask runs strictly earlier in the queue than any pending promise reactions",
        "Promise.then runs in a separate microtask queue that drains after queueMicrotask",
        "Both enqueue a microtask; Promise.then wraps in a promise reaction with overhead",
        "queueMicrotask defers to the next macrotask tick instead of running in this turn",
      ],
        correct: 2,
      },
    {
        q: "Which is NOT true about the event loop?",
        a: [
        "Microtasks can be queued both by user code and by the JavaScript engine itself",
        "A single macrotask is processed per event loop iteration before the next phase",
        "A fresh microtask checkpoint runs between every JS expression in user code",
        "Long-running microtasks can delay rendering by holding the loop in drain mode",
      ],
        correct: 2,
      },
  ],

  // 356 — India — Prototypal inheritance and the prototype chain
  "356": [
    {
        q: "What does Object.create(null) produce that {} does not?",
        a: [
        "An object whose prototype chain ultimately terminates at Object.prototype",
        "A frozen object whose properties cannot be reassigned after initial creation",
        "An object with no prototype at all — no hasOwnProperty, no toString inherited",
        "A Proxy wrapping a null target with default forwarding traps for every operation",
      ],
        correct: 2,
      },
    {
        q: "Given class B extends A {}, what is B.__proto__ equal to?",
        a: [
        "A.prototype, mirroring what new B() instances inherit from in the standard prototype chain",
        "Object.prototype, since classes are objects that all inherit from the Object root by default",
        "A itself, the parent constructor — class inheritance links constructors directly",
        "Function.prototype, since every class declaration is a function under the hood at runtime",
      ],
        correct: 2,
      },
    {
        q: "obj.hasOwnProperty('x') is false but 'x' in obj is true. Why?",
        a: [
        "'x' is a Symbol-keyed property that hasOwnProperty refuses to detect by design",
        "'x' is non-enumerable, which hasOwnProperty treats as if the property is missing",
        "'x' lives on the prototype chain, not as an own property of the instance object",
        "The 'in' operator ignores property descriptors and reports a phantom positive hit",
      ],
        correct: 2,
      },
    {
        q: "Safest way to check a property exists only on the instance itself?",
        a: [
        "obj.x !== undefined, which skips inherited and explicit-undefined own properties",
        "'x' in obj, which walks the prototype chain to confirm presence at any level",
        "Object.hasOwn(obj, 'x'), the recommended way to check own properties only",
        "Reflect.has(obj, 'x'), which is identical to the in operator and chain-walking",
      ],
        correct: 2,
      },
    {
        q: "If you assign to a property whose prototype has it as a getter only:",
        a: [
        "The prototype's setter is invoked, overriding the missing setter declaration",
        "An own data property is always created regardless of prototype configuration",
        "If no setter exists, assignment is silently ignored, and throws in strict mode",
        "The prototype's getter is overwritten for every other inheriting object instance",
      ],
        correct: 2,
      },
    {
        q: "Difference between Function.prototype and an instance's __proto__?",
        a: [
        "They are the same object reference, just exposed under two different property names",
        "Function.prototype only exists for arrow functions, not regular function declarations",
        "Function.prototype is the object new'd instances inherit from; __proto__ is the link",
        "__proto__ is set only when explicitly assigned by user code via setPrototypeOf calls",
      ],
        correct: 2,
      },
    {
        q: "Why do arrow functions lack a prototype property?",
        a: [
        "They are not constructible — they cannot be invoked with the new operator",
        "They share Function.prototype directly without their own prototype property",
        "The engine elides the prototype property as a runtime performance optimization",
        "Their prototype is set to null by spec but remains accessible to consumers anyway",
      ],
        correct: 0,
      },
    {
        q: "Which is true about Object.setPrototypeOf?",
        a: [
        "It is effectively free in modern engines and incurs no hidden allocation cost",
        "It only works on plain object literals, never on instances of user-defined classes",
        "It deoptimizes the object because the engine's hidden class assumptions change",
        "It is identical in performance cost to using Object.create at object creation time",
      ],
        correct: 2,
      },
    {
        q: "class A {} class B extends A {} console.log(new B() instanceof A) prints:",
        a: [
        "true, because B inherits from A and instanceof walks the full prototype chain",
        "false, because B has no own constructor that explicitly chains to A's constructor",
        "Throws, because B has no own constructor body and cannot satisfy instanceof rules",
        "Depends on whether A has explicitly defined a prototype property at class declaration",
      ],
        correct: 0,
      },
    {
        q: "Which is NOT a way the prototype chain is traversed?",
        a: [
        "Property access (obj.x) — the runtime walks up until found or null is reached",
        "for...in enumeration, which yields inherited enumerable string keys along the chain",
        "Object.keys() enumeration, which only returns the object's own enumerable string keys",
        "instanceof checking, which walks the chain to find the constructor's prototype object",
      ],
        correct: 2,
      },
  ],

  // 392 — Japan — Closures, lexical scoping, and module patterns
  "392": [
    {
        q: "What does a closure capture?",
        a: [
        "A snapshot of variable values taken at the moment the closure was created",
        "Only the variables explicitly listed in a 'with' block declaration above",
        "References to the variable bindings in the enclosing lexical scope",
        "The entire global object reference, captured implicitly for fallback safety",
      ],
        correct: 2,
      },
    {
        q: "for (var i=0; i<3; i++) setTimeout(() => console.log(i)) logs:",
        a: [
        "0 1 2, since each iteration's callback captures its iteration value",
        "undefined undefined undefined, since timers run after i went out of scope",
        "3 3 3, since var has function scope and all callbacks share one i",
        "Throws a ReferenceError, since i is in TDZ when the timer fires",
      ],
        correct: 2,
      },
    {
        q: "Replace var with let in the loop above — what does it log?",
        a: [
        "0 1 2 — each iteration creates its own block-scoped binding for i",
        "Still 3 3 3 — all callbacks share the same i regardless of declaration",
        "Throws a ReferenceError due to TDZ on each iteration's binding access",
        "0 0 0, since let resets the binding to its initial value each iteration",
      ],
        correct: 0,
      },
    {
        q: "A key benefit of the revealing module pattern (pre-ES6) is:",
        a: [
        "Faster runtime execution than native ES modules in modern engines",
        "Static analysis support for tree shaking by bundlers and minifiers downstream",
        "Encapsulating private state with a public API via an IIFE return object",
        "Native lazy loading of the module's contents on first property access externally",
      ],
        correct: 2,
      },
    {
        q: "function make(){const a=[]; for(let i=0;i<5;i++) a.push(()=>i); return a;} a[2]() returns:",
        a: [
        "5, since the loop variable ends at 5 and is shared across all callbacks",
        "undefined, since i is out of scope by the time the closure is invoked later",
        "2, since let gives each iteration its own binding for the captured i",
        "A new function reference whose body has not yet been evaluated to a number",
      ],
        correct: 2,
      },
    {
        q: "Why might closures cause memory leaks?",
        a: [
        "They never get garbage-collected once any closure has been created in the program",
        "They duplicate variables across each scope, doubling memory use for shared bindings",
        "They keep entire enclosing scopes alive whenever any one closure is still reachable",
        "They prevent V8 hidden class optimizations and force objects into dictionary mode",
      ],
        correct: 2,
      },
    {
        q: "What does (x => y => x+y)(2)(3) evaluate to?",
        a: [
        "Error: cannot read y of undefined, since y is not yet defined in the outer call",
        "23, the result of string-concatenating '2' and '3' through implicit type coercion",
        "5, the result of adding the outer x=2 and the inner y=3 via the curried closure",
        "NaN, since the addition occurs between two undefined references in the body",
      ],
        correct: 2,
      },
    {
        q: "Inside a closure, modifying a captured const variable will:",
        a: [
        "Mutate the binding freely, since const inside a closure relaxes immutability rules",
        "Silently fail with no observable error in either strict mode or sloppy mode contexts",
        "Throw TypeError on reassignment, but mutation of object contents is still allowed",
        "Be visible only inside the closure, never affecting the outer enclosing scope view",
      ],
        correct: 2,
      },
    {
        q: "Which is NOT a typical use of closures?",
        a: [
        "Memoization caches keyed by the function's arguments and stored in scope state across calls",
        "Private fields before class private fields were standardized via outer variables and closures",
        "Carrying thread-local storage across async hops so each task sees its own scope state",
        "Currying and partial application, where outer args are remembered by the inner fn at call time",
      ],
        correct: 2,
      },
    {
        q: "Two closures over the same outer variable will:",
        a: [
        "Each see their own independent copy of the variable at closure-creation time",
        "Share by value only if the variable is a primitive type, by reference otherwise",
        "See the same live binding, so one closure's update is visible to the other",
        "Throw a runtime error when both closures attempt to update the variable at once",
      ],
        correct: 2,
      },
  ],

  // 410 — South Korea — Hoisting rules
  "410": [
    {
        q: "console.log(x); var x = 1; — what happens?",
        a: [
        "ReferenceError, since x is in the temporal dead zone before its declaration line",
        "Logs 1, since var x = 1 is fully hoisted including its assignment to the top",
        "Logs undefined, since var hoists the declaration but not the assignment value",
        "Throws a TDZ access error, the same way let or const would in identical code",
      ],
        correct: 2,
      },
    {
        q: "console.log(y); let y = 1; — what happens?",
        a: [
        "Logs undefined, since let bindings hoist with undefined value just like var bindings",
        "Logs 1, since modern engines lift let bindings fully like function declarations",
        "ReferenceError: cannot access y before initialization, because of the TDZ",
        "SyntaxError at parse time, since let cannot be referenced earlier in its block",
      ],
        correct: 2,
      },
    {
        q: "Which is hoisted with both its name AND its body?",
        a: [
        "function declarations like 'function foo(){}', callable from earlier in the scope",
        "function expressions like 'const foo = function(){}' assigned at the top of the block",
        "arrow function assignments like 'const foo = () =>...' written before any other code",
        "class declarations whose constructor and methods are usable above the class statement",
      ],
        correct: 0,
      },
    {
        q: "Class declarations are:",
        a: [
        "Fully hoisted like function declarations, callable anywhere in the enclosing scope",
        "Not hoisted at all — they are only available after the declaration line is reached",
        "Hoisted but kept in the TDZ until the class body actually executes at runtime",
        "Hoisted only when running under strict mode; in sloppy mode they are not hoisted",
      ],
        correct: 2,
      },
    {
        q: "What does typeof undeclaredVar return at the top of a file?",
        a: [
        "ReferenceError, because reading an undeclared identifier always throws by spec",
        "null, since unresolved bindings are represented as null at the language level",
        "'undefined', because typeof tolerates undeclared identifiers without throwing",
        "'object', the historical typeof null value, returned for any missing identifier",
      ],
        correct: 2,
      },
    {
        q: "var declarations inside a function are scoped to:",
        a: [
        "The nearest enclosing block, just like let and const declarations would be scoped",
        "Only the immediate block in which they appear, leaking out at the next block boundary",
        "The entire enclosing function, regardless of which block they appear in syntactically",
        "The module top-level scope, regardless of the function in which they were declared",
      ],
        correct: 2,
      },
    {
        q: "If a function declaration and a var of the same name appear in one scope:",
        a: [
        "SyntaxError at parse time, since the names collide in the same lexical environment",
        "The var declaration always wins and the function declaration is silently ignored",
        "The function declaration wins on the hoisting step; later var assignments override",
        "Both raise warnings but coexist by having distinct binding records side by side",
      ],
        correct: 2,
      },
    {
        q: "What does { let x = 1; } console.log(x) do?",
        a: [
        "Logs 1, since let inside a block leaks into the enclosing scope like var would",
        "Logs undefined, since the outer scope sees a hoisted-but-uninitialized binding",
        "ReferenceError: x is not defined, since the let binding is scoped to its block",
        "Logs null, since let bindings outside their block default to null at access time",
      ],
        correct: 2,
      },
    {
        q: "Why is the TDZ considered useful?",
        a: [
        "It speeds up engine parsing by allowing single-pass resolution of all identifiers",
        "It enables tail-call optimization in strict-mode code that previously could not opt in",
        "It catches accidental use-before-declaration bugs that var silently allowed before",
        "It makes let act like a hoisted var with a console warning printed at first access",
      ],
        correct: 2,
      },
    {
        q: "Which is NOT true about function declarations in blocks (strict mode, modern)?",
        a: [
        "They are block-scoped and not visible outside the block where they are declared",
        "Pre-ES2015 they were not specified to exist inside blocks and varied across engines",
        "They are accessible from anywhere in the surrounding function via standard hoisting",
        "Web-legacy semantics may differ from strict-mode behavior for backward compatibility",
      ],
        correct: 2,
      },
  ],

  // 408 — North Korea — ES6 modules, dynamic import, tree-shaking
  "408": [
    {
        q: "Tree-shaking primarily depends on:",
        a: [
        "ES module imports being treated as live bindings that the runtime can rebind on access",
        "Minification removing unused identifiers and dead branches at the very end",
        "Static import/export statements with no top-level side effects in modules",
        "Dynamic import() splitting chunks at runtime based on actual call site usage",
      ],
        correct: 2,
      },
    {
        q: "What does dynamic import('./mod.js') return?",
        a: [
        "The module's namespace object synchronously, with no further loading required",
        "The default export only, even when the target module has named exports defined",
        "A Promise resolving to the module namespace object once it has finished loading",
        "undefined until the module finishes loading, after which the binding is patched",
      ],
        correct: 2,
      },
    {
        q: "How does an ESM import binding differ from a CommonJS require()?",
        a: [
        "ESM imports are live, read-only views of the exported bindings of the module",
        "ESM imports are eager copies of the exported values taken at first import time",
        "CommonJS provides live views while ESM clones the values defensively on import",
        "There is no observable difference between the two module systems at runtime",
      ],
        correct: 0,
      },
    {
        q: "A library has /*#__PURE__*/ on a top-level call. What does this enable?",
        a: [
        "Strict-mode evaluation of the wrapped expression at the time of parsing the file",
        "Faster compilation by skipping syntax validation of the marked function body",
        "Minifiers/bundlers to drop the call as dead code when its result is never used",
        "Tree-shaking of CSS imports that the call may produce as a side effect at runtime",
      ],
        correct: 2,
      },
    {
        q: "Which package.json field signals to bundlers that a package is side-effect-free?",
        a: [
        "main, the legacy entry-point field used by Node for CommonJS resolution lookups",
        "type: 'module', which only switches between CommonJS and ESM parsing default",
        "sideEffects: false, telling bundlers it is safe to drop unused modules entirely",
        "exports: '*', which exposes all sub-paths but does not affect tree-shaking at all",
      ],
        correct: 2,
      },
    {
        q: "What's a 'bare specifier' in modules?",
        a: [
        "An import without a default export, only re-exporting named bindings to consumers",
        "An import that returns undefined because the target module exported nothing usable",
        "A specifier like 'lodash' (no path or scheme), resolved by metadata or import maps",
        "A re-export statement with no source name attached, mirroring the original export",
      ],
        correct: 2,
      },
    {
        q: "Top-level await in ESM:",
        a: [
        "Was explicitly forbidden by the original ECMAScript modules specification text without exception",
        "Only works inside async function bodies even when placed at the module top level by spec rules",
        "Is allowed and makes the module's evaluation async, deferring all importers in turn",
        "Throws in strict mode but is allowed in sloppy mode for backward-compatibility reasons in browsers",
      ],
        correct: 2,
      },
    {
        q: "Why does 'import * as ns' often defeat tree-shaking?",
        a: [
        "It forces synchronous loading of the entire module graph at first reference site",
        "It triggers an eval() call internally, which bundlers cannot analyze ahead of time",
        "Bundlers can't statically determine which namespace members are actually used",
        "It always pulls in default exports from every transitively imported module file",
      ],
        correct: 2,
      },
    {
        q: "Which is true about circular ESM imports?",
        a: [
        "They always throw a SyntaxError at parse time, before any evaluation can begin",
        "They are silently treated as no-ops, returning an empty namespace object instead",
        "They are allowed; bindings may temporarily be in TDZ when accessed before init",
        "They produce duplicate module instances, one per importing chain in the cycle",
      ],
        correct: 2,
      },
    {
        q: "Webpack splits a chunk by default at:",
        a: [
        "Every static import statement encountered during the bundling graph traversal",
        "Top-level await usages, since they imply an async module boundary by definition",
        "Every dynamic import() call site, producing a separate async-loadable chunk",
        "Only when explicitly configured via the SplitChunksPlugin section of the config",
      ],
        correct: 2,
      },
  ],

  // 360 — Indonesia — JavaScript decorators
  "360": [
    {
        q: "Under TC39 stage-3 decorators, a method decorator's signature is:",
        a: [
        "(target, key, descriptor) returning an updated property descriptor object",
        "(constructor, context) only, with no separate parameter for the method value",
        "(value, context) where context describes name, kind, static, and private",
        "(target, propertyKey) returning void, with no descriptor or context object",
      ],
        correct: 2,
      },
    {
        q: "Legacy (experimentalDecorators) and stage-3 decorators differ in:",
        a: [
        "Whether they support methods at all, with legacy decorators handling only classes",
        "Only the keyword used (@ vs @@), with otherwise identical runtime behavior overall",
        "Signatures, return types, and ordering semantics — they are not source-compatible",
        "Only TypeScript supports legacy decorators while stage-3 is exclusive to Babel users",
      ],
        correct: 2,
      },
    {
        q: "Which is NOT a valid decorator target under the stage-3 proposal?",
        a: [
        "class declarations, where the decorator may replace the class with a new constructor",
        "method declarations (instance or static), receiving the function value and context",
        "accessor declarations (getter/setter and the new accessor keyword) for properties",
        "function declarations at module top level, which the proposal does not support yet",
      ],
        correct: 3,
      },
    {
        q: "A class decorator can:",
        a: [
        "Replace the class itself by returning a new constructor from the decorator function",
        "Mutate only its prototype object, never the class constructor or its static side properties",
        "Only run at parse time, before evaluation, so cannot affect runtime class behavior in any way",
        "Only add static properties, not change behavior of instance methods on the class itself today",
      ],
        correct: 0,
      },
    {
        q: "Decorator evaluation/application order for @a @b @c on a method:",
        a: [
        "a, then b, then c — strict top-to-bottom application matching the source declaration order exactly",
        "Arbitrary, depending on the engine's internal scheduling of the decorator pipeline at run time",
        "Expressions evaluate top-down; decoration applies bottom-up so c wraps the method first",
        "All three run simultaneously on different threads, with no defined ordering at all between them",
      ],
        correct: 2,
      },
    {
        q: "Which does context.addInitializer enable?",
        a: [
        "Register a callback to run when the class is constructed or otherwise initialized",
        "Replace the constructor synchronously with a different function from the decorator",
        "Read private fields from outside the class via a context-mediated escape hatch",
        "Defer execution of the decorated function until the next microtask after construction",
      ],
        correct: 0,
      },
    {
        q: "Why are decorators considered useful for cross-cutting concerns?",
        a: [
        "They only run in development builds and are stripped before any production bundling",
        "They are faster at runtime than equivalent higher-order function wrappers in practice",
        "They let you attach behavior (logging, validation, DI) without modifying the body",
        "They run on a separate worker thread, offloading cross-cutting work off the main one",
      ],
        correct: 2,
      },
    {
        q: "Which is true about decorators and private fields (#x)?",
        a: [
        "Private fields cannot be decorated under any version of the decorators proposal",
        "Only static fields may be decorated; instance fields are excluded from the proposal",
        "Accessor decorators can transform private fields via the new accessor declarations",
        "Private fields are decorated but the act of decorating makes them publicly visible",
      ],
        correct: 2,
      },
    {
        q: "Why might TS's emitDecoratorMetadata affect bundle size?",
        a: [
        "It enables tree-shaking by exposing additional type information to bundlers downstream",
        "It removes all type checks from the output, allowing more aggressive minification later",
        "It injects reflect-metadata calls at every decorated site, retaining types at runtime",
        "It inlines decorator definitions at every call site, duplicating their bodies across uses",
      ],
        correct: 2,
      },
    {
        q: "Which is NOT a typical concern with decorators in production?",
        a: [
        "Spec churn between legacy decorators and the newer stage-3 decorator proposal",
        "Reflection metadata library size when emitDecoratorMetadata is enabled in a project",
        "Hidden control flow when reading code, since decorators wrap behavior invisibly",
        "Inability to debug them at all in modern JS engines and developer-tool debuggers",
      ],
        correct: 3,
      },
  ],

  // 586 — Pakistan — Async patterns
  "586": [
    {
        q: "Promise.all rejects when:",
        a: [
        "All input promises reject, only then producing a single combined rejection result for caller",
        "After the last promise settles, regardless of whether any individual one rejected on the way",
        "Any single input promise rejects, immediately rejecting the combined returned promise",
        "Half or more of the input promises reject — a quorum determines combined outcome of the call",
      ],
        correct: 2,
      },
    {
        q: "Best when you want every promise to settle and inspect each individual result?",
        a: [
        "Promise.all, which short-circuits on first rejection and yields one combined value",
        "Promise.race, which yields whichever promise settles first regardless of outcome",
        "Promise.allSettled, which yields a results array describing each input's outcome",
        "Promise.any, which yields the first fulfillment or rejects when all inputs reject",
      ],
        correct: 2,
      },
    {
        q: "Promise.any resolves with:",
        a: [
        "The first fulfilled value, or rejects with an AggregateError if every input rejects",
        "The fastest settled promise's value, whether it was fulfilled or rejected at settle",
        "An array of all fulfillments collected in input order, like Promise.all would do",
        "The first promise's resolution method, exposing its internal resolver to the caller",
      ],
        correct: 0,
      },
    {
        q: "An async function with no await that throws:",
        a: [
        "Throws synchronously to the caller, propagating up the stack like a normal throw",
        "Crashes the runtime in strict mode but is silently caught in sloppy mode contexts",
        "Returns a rejected promise carrying the thrown value as the rejection reason",
        "Throws on the next microtask manually, after the synchronous body has fully completed",
      ],
        correct: 2,
      },
    {
        q: "Why is 'await in a loop' a smell when items are independent?",
        a: [
        "It causes a memory leak by retaining each iteration's promise after the loop exits",
        "Loops do not preserve async context, so each iteration sees a different this binding",
        "It serializes operations that could run concurrently; prefer Promise.all over map",
        "It throws when the loop variable is declared with let due to async TDZ interactions",
      ],
        correct: 2,
      },
    {
        q: "Compare try{return await fetch(u);}catch(e){} vs try{return fetch(u);}catch(e){}:",
        a: [
        "Nothing differs between them — both forms catch rejections from the inner fetch call",
        "The first leaks memory by holding the awaited promise reference longer than required",
        "The second never catches rejections, because catch cannot see the returned promise",
        "The second is always faster because it returns the promise without an extra await frame",
      ],
        correct: 2,
      },
    {
        q: "An unhandled promise rejection in modern Node:",
        a: [
        "Is silently dropped, with no warning, log line, or eventual termination of the process",
        "Triggers a microtask retry, re-running the original rejected operation automatically",
        "By default terminates the process via the unhandledRejection event leading to exit",
        "Becomes a synchronous throw on the next tick of the libuv event loop iteration step",
      ],
        correct: 2,
      },
    {
        q: "Best avoidance of race conditions when only the latest async result matters (typeahead):",
        a: [
        "Promise.race against a timeout, discarding responses arriving after the deadline expires",
        "Always use Promise.all and pick the last entry of the resolved array as the latest result",
        "Track a request id or AbortController and discard older responses that arrive late",
        "Use setImmediate after each fetch call to coalesce results before applying them to state",
      ],
        correct: 2,
      },
    {
        q: "await fundamentally:",
        a: [
        "Blocks the entire JS thread until the awaited promise has finally settled to a value",
        "Polls the underlying promise in a tight loop until its internal state field is set",
        "Wraps the value in Promise.resolve and resumes via a microtask once it has settled",
        "Yields directly to the OS scheduler, suspending the JS execution context entirely",
      ],
        correct: 2,
      },
    {
        q: "AbortController is mainly used to:",
        a: [
        "Cancel a Promise itself, transitioning it from pending to a settled rejected state",
        "Abort the JS engine and terminate the current script's execution context cleanly",
        "Signal cancellation to async APIs (fetch and others) via an AbortSignal it produces",
        "Throw an error on the next macrotask tick, interrupting any pending awaiters in flight",
      ],
        correct: 2,
      },
  ],

  // 050 — Bangladesh — Generators
  "050": [
    {
        q: "What does calling a generator function (function* g()) return?",
        a: [
        "The first yielded value, after running the body up to the first yield expression",
        "A Promise that resolves to the first yield once it is encountered in the body",
        "A new iterator/generator object; the body has not begun executing yet at all",
        "undefined until you call next() once, which initializes the underlying iterator",
      ],
        correct: 2,
      },
    {
        q: "Inside a generator, what does yield* delegate to?",
        a: [
        "Only arrays, iterating their numeric indices in ascending order with no nesting",
        "Only other generator functions, which must themselves be defined with function*",
        "Any iterable, delegating iteration entirely to the target's iterator protocol",
        "Only promises, which yield* awaits one at a time before forwarding their values",
      ],
        correct: 2,
      },
    {
        q: "gen.next(v) sent into a generator: v becomes:",
        a: [
        "The return value of the generator when it next reaches a return statement body",
        "An argument to the generator function itself, accessible inside its parameter list",
        "The result of the yield expression that paused the generator at the last yield",
        "Discarded by the runtime, since values passed into next() carry no special meaning",
      ],
        correct: 2,
      },
    {
        q: "Difference between a generator and an async iterator:",
        a: [
        "None; they are exactly identical in protocol, yielded values, and consumer semantics universally",
        "Async iterators always return arrays of pending values rather than per-step results to consumers",
        "Generators yield values synchronously; async iterators yield promises, used by for-await",
        "Generators cannot be infinite while async iterators may be, by spec definition in modern versions",
      ],
        correct: 2,
      },
    {
        q: "gen.return(x) does what?",
        a: [
        "Restarts iteration from the beginning, with x supplied as the new first-yield value",
        "Throws an exception inside the generator at the current yield expression's position",
        "Forces the generator to finish: the next result is { done: true, value: x }",
        "Skips exactly one yield, advancing to the position after it without observing a value",
      ],
        correct: 2,
      },
    {
        q: "for...of over a generator stops when:",
        a: [
        "An exception is thrown anywhere in the body, regardless of try/catch handling above the yield",
        "yield expression evaluates to null, used as a sentinel value indicating completion of the loop",
        "The iterator returns a result whose done property is true (the iteration is complete)",
        "The loop iterates 1000 times, the default soft cap on generator iteration in modern JS engines",
      ],
        correct: 2,
      },
    {
        q: "Which is NOT a typical use of generators?",
        a: [
        "Lazy infinite sequences that produce values only as consumers request them via next() calls",
        "Cooperative pause/resume scheduling, where the body yields back to a driver loop on each yield",
        "Tail-recursive folds over large arrays so each step releases its predecessor's stack frame",
        "Implementing coroutines or pull-based streams as composable producer/consumer pairs over channels",
      ],
        correct: 2,
      },
    {
        q: "gen.throw(err) does what?",
        a: [
        "Sends the error to the caller of gen.next(), causing next() itself to throw outward",
        "Cancels the generator without unwinding any of its currently active try/finally blocks",
        "Throws err as if it occurred at the paused yield expression inside the generator body",
        "Sets a generator-wide error flag that is checked when the next yield is encountered",
      ],
        correct: 2,
      },
    {
        q: "Async generators (async function* g) combine:",
        a: [
        "yield and await; produce an async iterator usable with for-await-of consumer loops",
        "Two threads of execution, with the body running on a parallel worker thread instance",
        "Sync yields with sync awaits, which is a contradiction the engine reconciles internally",
        "Generators and Promises only at the call site, where the runtime adapts between them",
      ],
        correct: 0,
      },
    {
        q: "What's true about the generator's prototype chain?",
        a: [
        "It inherits from Array.prototype, enabling map and filter to operate on generators",
        "They have no prototype at all, since generators are not constructible like functions",
        "Generator instances inherit from Generator.prototype which links to Iterator.prototype",
        "They share Function.prototype directly, with no per-generator-kind intermediate object",
      ],
        correct: 2,
      },
  ],

  // 643 — Russia — Symbol and well-known symbols
  "643": [
    {
        q: "Two Symbols created via Symbol('x') are:",
        a: [
        "Equal if their descriptions match — the description acts like a primitive key for identity here",
        "Cached and reused per description by the engine for memory efficiency reasons across realms today",
        "Always unique and not equal, even when their descriptions are exactly identical",
        "Equal because of implicit string coercion when comparing them with the == operator at run time",
      ],
        correct: 2,
      },
    {
        q: "What does Symbol.for('id') do differently from Symbol('id')?",
        a: [
        "Nothing observable; both produce a fresh symbol with the same description value",
        "It returns a frozen symbol whose description cannot be retrieved after creation",
        "It registers/reuses a global registry entry by key, returning the same symbol",
        "It makes the resulting symbol enumerable when used as an object property key",
      ],
        correct: 2,
      },
    {
        q: "Implementing Symbol.iterator on an object enables:",
        a: [
        "JSON.stringify to serialize the object as a JSON array of its iterated values",
        "Map and Set automatic deduplication of equal entries when iterating the object",
        "for...of, spread (...), and array destructuring to operate on the object directly",
        "Async iteration via for-await-of, which would otherwise require Symbol.asyncIterator",
      ],
        correct: 2,
      },
    {
        q: "Symbol.toPrimitive lets you control:",
        a: [
        "How an object converts in coercions, dispatched by a string hint argument value",
        "Whether the object is considered iterable by for-of, spread, and array destructuring usage",
        "How JSON.stringify serializes the object when it appears in a larger JSON tree at top level",
        "The garbage collection priority assigned to the object's heap allocation block at GC time",
      ],
        correct: 0,
      },
    {
        q: "Symbol-keyed properties are visible to:",
        a: [
        "Object.keys, for...in iteration, and JSON.stringify when serializing the object",
        "Only the global Symbol registry, accessed via Symbol.for and Symbol.keyFor calls",
        "Object.getOwnPropertySymbols and Reflect.ownKeys, but not Object.keys or JSON",
        "Only at parse time during static module analysis, not at runtime via reflection",
      ],
        correct: 2,
      },
    {
        q: "What is Symbol.hasInstance used for?",
        a: [
        "Overriding the behavior of x instanceof Klass by defining a custom check method",
        "Cloning class instances deeply, including their prototype chain and own properties",
        "Defining the iterator protocol so an object can be used in a for-of loop directly",
        "Marking a class as abstract, preventing direct instantiation with the new operator",
      ],
        correct: 0,
      },
    {
        q: "Which is NOT a well-known symbol?",
        a: [
        "Symbol.asyncIterator, used by for-await-of loops to iterate async data sources",
        "Symbol.toStringTag, customizing the result of Object.prototype.toString.call(obj)",
        "Symbol.species, controlling the constructor used by derived methods like map/filter",
        "Symbol.equals, which the language uses to override the behavior of the == operator",
      ],
        correct: 3,
      },
    {
        q: "Symbol.species is used by:",
        a: [
        "Built-in methods (e.g. Array.prototype.map) to choose the derived result constructor",
        "Equality comparisons made through the == or === operators between two object values",
        "Iteration ordering of properties enumerated by Reflect.ownKeys on the target object",
        "JSON parsing logic when reconstructing object instances from a serialized JSON string",
      ],
        correct: 0,
      },
    {
        q: "Why are Symbols good as private-like property keys?",
        a: [
        "They prevent any access from outside the declaring module via runtime enforcement",
        "They cannot be passed across module boundaries due to per-realm isolation rules",
        "They aren't included in normal enumeration; need getOwnPropertySymbols to discover",
        "They throw a SecurityError when accessed by code originating from a different file",
      ],
        correct: 2,
      },
    {
        q: "Coercing a Symbol via String(sym):",
        a: [
        "Returns the description, prefixed as the string 'Symbol(desc)' for readability",
        "Throws a TypeError, since symbols cannot be coerced to strings under any code path",
        "Returns the literal string 'undefined' whenever the symbol has no description set",
        "Returns the global registry key only, even when the symbol was made via Symbol(desc)",
      ],
        correct: 0,
      },
  ],

  // 764 — Thailand — WeakMap/WeakSet
  "764": [
    {
        q: "Why can WeakMaps not be iterated?",
        a: [
        "It's a spec oversight that has been left unresolved for backward-compat reasons",
        "They store no values to iterate; only keys are held, with all values being undefined",
        "Iteration would expose timing of garbage collection, breaking determinism guarantees",
        "They are not iterable purely for performance reasons unrelated to the GC semantics",
      ],
        correct: 2,
      },
    {
        q: "Keys of a WeakMap must be:",
        a: [
        "Strings, since the underlying hash table uses string keys exclusively for storage",
        "Any value including numbers, since the spec deliberately accepts arbitrary key types",
        "Primitive values like numbers, strings, and booleans, but never object references",
        "Objects, or registered (non-uniquely-keyed) Symbols since ES2023 made them legal",
      ],
        correct: 3,
      },
    {
        q: "A common use of WeakMaps:",
        a: [
        "Caches keyed by DOM nodes that should be reclaimable when the node is removed",
        "Counting items in a Set, since WeakMap.size is faster than Set.size to compute",
        "Maintaining insertion order of primitives across multiple closures and modules",
        "Implementing JSON.stringify replacements for cycles in deeply nested object graphs",
      ],
        correct: 0,
      },
    {
        q: "Does a WeakSet have a size property?",
        a: [
        "Yes, like Set, which exposes the current count of elements in the collection",
        "Yes, but it is read-only and always reports 0 regardless of the number of entries",
        "Only in Node.js as an implementation extension beyond the standard ECMAScript spec",
        "No — exposing size would leak GC timing information to observing user code",
      ],
        correct: 3,
      },
    {
        q: "If a key in a WeakMap is referenced elsewhere strongly, will its entry be GC'd?",
        a: [
        "Yes, because the WeakMap holds it weakly and overrides any other strong references",
        "Only if the associated value is undefined, in which case the entry becomes eligible",
        "Only when garbage collection pressure is high enough to force aggressive sweeping",
        "No — the strong reference elsewhere keeps the key alive, and the entry stays put",
      ],
        correct: 3,
      },
    {
        q: "Why can a (non-registered) string not be a WeakMap key?",
        a: [
        "Strings can be interned and deduplicated, making weak semantics meaningless on them",
        "The spec authors simply forgot to add primitive support during the original proposal",
        "Strings always evaluate equal to the same key across every realm of the engine state",
        "Performance reasons specific to V8's hidden class layout for primitive value storage",
      ],
        correct: 0,
      },
    {
        q: "WeakRef vs WeakMap:",
        a: [
        "Identical APIs, with WeakRef being merely a single-entry view onto a WeakMap state",
        "WeakMap can hold primitive values directly while WeakRef cannot wrap them as targets",
        "WeakRef is synchronous while WeakMap operations resolve asynchronously via promises",
        "WeakRef wraps a single object with a deref() method; WeakMap is a key→value mapping",
      ],
        correct: 3,
      },
    {
        q: "FinalizationRegistry is best used for:",
        a: [
        "Critical cleanup that must happen at the moment an object becomes unreachable in heap",
        "Replacing C++-style destructors with deterministic JS-side cleanup whose timing is exact",
        "Synchronously freeing memory associated with an object, before its containing scope exits",
        "Best-effort observation of GC for resources like closing handles; timing not guaranteed",
      ],
        correct: 3,
      },
    {
        q: "Which is true about WeakMap performance?",
        a: [
        "O(n) for both get and set operations, since entries are scanned linearly on every lookup call",
        "Cannot store more than 1024 entries, after which set() throws a RangeError exception in browsers",
        "Always slower than regular Map, due to the additional indirection for weak semantics on access",
        "Effectively O(1) average; engines use a hidden inverse mapping or internal-slot trick",
      ],
        correct: 3,
      },
    {
        q: "Which is NOT a feature of WeakMap?",
        a: [
        "has(key), which returns a boolean indicating whether the key is currently present",
        "get(key), which returns the value associated with the key or undefined if missing",
        "set(key, value), which adds or replaces an entry and returns the WeakMap instance",
        "forEach((value, key) => ...), which iterates over the entries in insertion order",
      ],
        correct: 3,
      },
  ],

  // 104 — Myanmar — Typed Arrays and ArrayBuffer
  "104": [
    {
        q: "An ArrayBuffer is:",
        a: [
        "A typed array of numbers, indexable as if it were a regular JavaScript array",
        "A Node-only construct that does not exist in browsers without a polyfill imported",
        "A resizable list of bytes whose length grows dynamically as elements are appended",
        "A fixed-length raw byte buffer accessed via views like TypedArray or DataView",
      ],
        correct: 3,
      },
    {
        q: "Why use DataView over Uint8Array?",
        a: [
        "Better raw performance on multi-byte reads and writes than typed arrays achieve",
        "Built-in JSON support that turns binary buffer contents into JSON objects directly",
        "Smaller memory footprint, since DataView allocates less than a typed array would",
        "Explicit byte offsets and endianness control for mixed-type binary protocols",
      ],
        correct: 3,
      },
    {
        q: "By default, a multi-byte TypedArray (e.g. Uint16Array) uses what endianness?",
        a: [
        "Always big-endian, regardless of the underlying CPU architecture of the host machine",
        "Always little-endian, since most modern CPUs use little-endian byte ordering today",
        "Host (platform) endianness, which is why DataView is recommended for protocol code",
        "It throws on access if the platform endianness does not match a configured default",
      ],
        correct: 2,
      },
    {
        q: "What happens if you create two typed arrays sharing the same ArrayBuffer?",
        a: [
        "They are independent copies, each owning its own underlying byte storage block",
        "Only the first view created is writable; subsequent views are read-only by default",
        "It throws a TypeError unless the buffer is explicitly cloned before the second view",
        "They are aliased views — writes via one are visible via the other view as well",
      ],
        correct: 3,
      },
    {
        q: "SharedArrayBuffer differs from ArrayBuffer in:",
        a: [
        "It can be shared between agents (workers); requires cross-origin-isolation headers",
        "It is smaller in memory footprint than a regular ArrayBuffer of equivalent length",
        "It can grow dynamically while a regular ArrayBuffer has its length fixed at creation",
        "It is not iterable through TypedArray views the way a regular ArrayBuffer is iterable",
      ],
        correct: 0,
      },
    {
        q: "What does Atomics.add(typedArr, idx, val) require?",
        a: [
        "Any ArrayBuffer-backed view, regardless of element kind or shared-storage status",
        "A regular Array (not typed), since atomic operations require dense element storage",
        "Only a Uint8ClampedArray, since clamping is required for atomic addition semantics",
        "A SharedArrayBuffer-backed integer typed array such as Int32Array for atomic ops",
      ],
        correct: 3,
      },
    {
        q: "Why does Uint8ClampedArray exist?",
        a: [
        "For Canvas ImageData: out-of-range values clamp to 0-255 rather than wrap mod 256",
        "It is smaller per element than a regular Uint8Array thanks to bit-packing internally",
        "It supports floating-point values, unlike a regular Uint8Array which is integer-only",
        "It is significantly faster than Uint8Array due to specialized JIT optimizations in V8",
      ],
        correct: 0,
      },
    {
        q: "TypedArray.from vs TypedArray.of:",
        a: [
        "from is variadic and takes individual args; of converts an iterable to a typed array",
        "Both are aliases for the same factory function, kept for historical naming reasons",
        "of is asynchronous and returns a Promise, while from runs synchronously and returns",
        "from converts iterables and array-likes; of takes a variadic list of element values",
      ],
        correct: 3,
      },
    {
        q: "Transferring an ArrayBuffer to a Worker:",
        a: [
        "Copies the buffer's contents into the worker, leaving the sender with its own copy",
        "Is not possible; ArrayBuffer cannot be sent through postMessage between contexts at all",
        "Creates a shared view automatically, with both contexts seeing live mutations together",
        "Detaches the original — accesses to it after transfer throw a TypeError exception",
      ],
        correct: 3,
      },
    {
        q: "BigInt64Array exists because:",
        a: [
        "Number cannot precisely represent integers above 2^53-1; BigInt values can do so safely",
        "It is faster than Float64Array on integer arithmetic, due to skipping FP normalization",
        "It is required by WebGL 2.0 to upload vertex data with 64-bit integer attribute values",
        "It is an older alias for Int64Array kept around for backward compatibility with engines",
      ],
        correct: 0,
      },
  ],

  // 458 — Malaysia — Debouncing, throttling
  "458": [
    {
        q: "Debounce delays execution until:",
        a: [
        "Exactly N ms after the first call in the current burst, ignoring subsequent calls",
        "The next microtask after any user activity, coalescing all calls in the current turn",
        "A fixed interval, regardless of activity — the function runs on a steady cadence",
        "N ms have passed since the most recent call, restarting the timer on each call",
      ],
        correct: 3,
      },
    {
        q: "Throttle ensures:",
        a: [
        "The function runs at most once every N ms regardless of how often it is called",
        "It runs only one time total during the lifetime of the throttled wrapper instance",
        "It runs only after a quiet period of N ms with no activity, mirroring debounce",
        "It runs on every call without filtering, simply timestamping the invocation time",
      ],
        correct: 0,
      },
    {
        q: "Best fit for a search-as-you-type API call:",
        a: [
        "Throttle every 100ms, firing periodically as long as the user keeps typing characters",
        "Plain setTimeout per keystroke, with no cancellation or deduplication of pending calls",
        "requestAnimationFrame loop, firing the search call on each browser repaint event",
        "Debounce around 250ms, firing once after the user pauses typing for that interval",
      ],
        correct: 3,
      },
    {
        q: "Best fit for a high-frequency scroll handler updating UI?",
        a: [
        "Debounce at 500ms, firing only after the user stops scrolling for half a second",
        "queueMicrotask wrapper, batching multiple scroll events into the next microtask drain",
        "setTimeout(0) per scroll event, deferring each handler call by a single macrotask tick",
        "Throttle (or rAF) to one update per frame, aligning with the browser's paint cadence",
      ],
        correct: 3,
      },
    {
        q: "A leading-edge debounce fires:",
        a: [
        "Once at the start and once at the end of every burst of calls within the N ms window",
        "Immediately on every call within the window, with a final trailing call after N ms idle",
        "On the first call of a burst and again on every Nth call thereafter while activity continues",
        "Immediately on the first call, then ignores subsequent calls until N ms have passed",
      ],
        correct: 3,
      },
    {
        q: "A buggy throttle runs the handler twice in quick succession. Likely cause?",
        a: [
        "Not tracking the in-flight timer or last-call timestamp correctly between invocations",
        "Memory leak in the closure retaining stale state across throttle wrapper instances",
        "Throttle inherently cannot prevent double-firing without an external coordinator queue",
        "Using a microtask wrapper instead of a macrotask timer for the internal scheduling step",
      ],
        correct: 0,
      },
    {
        q: "Which is true about debouncing 'this' and arguments?",
        a: [
        "Each call replaces previously stored args; the final invocation sees the latest args",
        "Args are accumulated and passed as a single array to the eventual handler invocation",
        "this is always bound to the global object, regardless of how the wrapper was invoked",
        "Args are always undefined inside the eventual handler, since they expire on each call",
      ],
        correct: 0,
      },
    {
        q: "A common pitfall when canceling a debounce on unmount:",
        a: [
        "Forgetting to call cancel or clearTimeout, causing the callback to fire after unmount",
        "Cancel is synchronous and never actually clears the pending timer due to a spec bug",
        "Cancel re-triggers the callback once before clearing the pending timer, by design",
        "There is no built-in way to cancel a debounced wrapper once it has scheduled its timer",
      ],
        correct: 0,
      },
    {
        q: "Why might rAF be preferable to a simple throttle for animation-like work?",
        a: [
        "It runs more often than any reasonable throttle interval, giving smoother animations",
        "It bypasses the event loop entirely, scheduling animation callbacks via a fast path",
        "It runs on a separate worker thread, freeing the main thread for unrelated user input",
        "It aligns with the browser's render cadence, avoiding wasted frames between paints",
      ],
        correct: 3,
      },
    {
        q: "Which is NOT true of debounce vs throttle?",
        a: [
        "Debounce favors quiet periods between bursts; throttle bounds the maximum frequency",
        "Throttle can be configured as leading-edge, trailing-edge, or both depending on the lib",
        "Debounce guarantees the callback runs exactly once per individual keystroke event input",
        "Both are forms of rate limiting that filter how often a wrapped function actually runs",
      ],
        correct: 2,
      },
  ],

  // 704 — Vietnam — Memory leak detection
  "704": [
    {
        q: "A detached DOM node leak typically shows as:",
        a: [
        "Stale event listeners firing on nodes the user has navigated away from minutes ago",
        "Layout thrash that worsens as the page lifecycle progresses across multiple route changes",
        "Console warnings about orphaned nodes emitted by the engine once a sweep completes",
        "DOM nodes retained by JS references even though they are no longer in the document",
      ],
        correct: 3,
      },
    {
        q: "Best DevTools tool to diff retained sizes between two states:",
        a: [
        "Performance panel timeline, which records frame timings across the recorded period",
        "Coverage tab, which records JS/CSS that ran versus what was loaded but never executed",
        "Network panel waterfall, which orders requests by start time and shows resource sizes",
        "Memory panel — Heap snapshot comparison, diffing retained sizes across snapshots",
      ],
        correct: 3,
      },
    {
        q: "Why might closures cause a memory leak?",
        a: [
        "They prevent garbage collection universally for every variable they happen to capture for life",
        "They block the garbage collector from running during the closure's execution window every time",
        "They duplicate variables in memory across all closures that captured the same binding by name",
        "They keep their entire enclosing scope alive for as long as the closure stays reachable",
      ],
        correct: 3,
      },
    {
        q: "Which is a typical Node.js leak fingerprint?",
        a: [
        "Heap grows linearly across requests with no plateau or steady-state behavior emerging",
        "Garbage collection pauses decrease over time as the heap warms up and stabilizes",
        "EventEmitter listener counts steadily decrease as the application handles more requests",
        "Resident set size (RSS) exactly equals heap_used at every measurement point in time",
      ],
        correct: 0,
      },
    {
        q: "EventEmitter leaks often come from:",
        a: [
        "Using async listeners that resolve their promises before the emitter actually emits to handlers",
        "Setting the emitter's prototype to null to remove unwanted inherited helper methods at construction",
        "Using once() instead of on(), which is documented to retain listeners indefinitely after firing",
        "Adding listeners on hot paths without ever removing them; defaultMaxListeners warns at 10",
      ],
        correct: 3,
      },
    {
        q: "WeakMap vs Map for ad-hoc caches keyed by objects:",
        a: [
        "Map is preferred because it supports iteration over its entries and exposes a size",
        "Map auto-clears whenever its keys become unreachable from any other point in the heap",
        "Identical behavior in practice; the choice is purely stylistic with no GC consequence",
        "WeakMap is preferred so entries can be reclaimed when their keys become unreachable",
      ],
        correct: 3,
      },
    {
        q: "What does 'retained size' in a heap snapshot measure?",
        a: [
        "Memory that would be freed if this object alone became unreachable in the heap graph",
        "Self size of the object only, excluding any objects it transitively keeps alive itself",
        "Time spent allocating it, reported by the snapshot tooling to identify hot allocators",
        "Number of references pointing to it, useful for finding strongly-shared object instances",
      ],
        correct: 0,
      },
    {
        q: "Best practice for catching leaks early in CI:",
        a: [
        "Snapshot diff between repeated workloads with a tolerance threshold to catch regressions",
        "Disable garbage collection during tests so heap growth becomes visible as raw allocation",
        "Use Math.random to vary heap sizes in tests, which forces leaks to manifest more reliably",
        "Disable source maps so the heap is leaner and small leaks are easier to spot in totals",
      ],
        correct: 0,
      },
    {
        q: "Which is NOT a common Node leak source?",
        a: [
        "A module-scoped Map cache growing forever as more unique keys are inserted into it during runtime",
        "Unbounded timers or intervals that are never cleared after their owning context exits the scope",
        "Allocating a fresh request-scoped logger per request, with each logger discarded at response end",
        "Unremoved listeners on long-lived emitters, which accumulate as workers process requests over time",
      ],
        correct: 2,
      },
    {
        q: "Safest pattern to bound a cache without leaking:",
        a: [
        "Maintain a Map and never clear it, relying on the OS to swap unused entries out to disk",
        "Use Symbols as keys, since they are garbage-collected automatically when unreferenced elsewhere",
        "Use object literals and delete keys randomly when memory pressure feels like it is rising",
        "Use an LRU with a maximum size or TTL eviction policy so old entries are dropped over time",
      ],
        correct: 3,
      },
  ],

  // 608 — Philippines — Event delegation and bubbling/capturing
  "608": [
    {
        q: "Event delegation works because:",
        a: [
        "Events fire on every element simultaneously, so any listener anywhere will catch them",
        "Listeners are inherited from ancestor elements automatically by every descendant in DOM",
        "DOM events use the capture phase by default, which routes events through the root first",
        "Events bubble from the target through ancestors; one listener handles many descendants",
      ],
        correct: 3,
      },
    {
        q: "addEventListener(type, fn, true) enables:",
        a: [
        "Once-only execution, after which the listener auto-removes from the dispatch list",
        "Synchronous listener mode, ensuring the handler runs before any other event is dispatched",
        "Passive listener mode, in which preventDefault calls are ignored without an error",
        "Capture-phase listener — fires top-down through the ancestors before reaching target",
      ],
        correct: 3,
      },
    {
        q: "Which event does NOT bubble by default?",
        a: [
        "click, which bubbles up from the target element through every ancestor in DOM order",
        "scroll on document, which bubbles up to the window object and to any installed listeners",
        "input, which bubbles up like a form-change event for any descendant input element",
        "focus — use the 'focusin' event to get a bubbling variant of the same notification",
      ],
        correct: 3,
      },
    {
        q: "e.stopPropagation() vs e.stopImmediatePropagation():",
        a: [
        "Same behavior, just different aliases retained for backward compatibility with older code patterns",
        "stopPropagation prevents the default action while stopImmediatePropagation just stops bubbling up the tree",
        "stopImmediatePropagation cancels the default action while stopPropagation merely halts bubbling along",
        "stopPropagation halts further bubbling; stopImmediatePropagation also blocks same-element listeners",
      ],
        correct: 3,
      },
    {
        q: "What's the difference between event.target and event.currentTarget?",
        a: [
        "Same thing — they both refer to the element on which the listener is currently running",
        "They only differ in the capture phase; in bubbling phase the two values are always identical",
        "target refers to the listener function while currentTarget refers to the document root element",
        "target is where the event originated; currentTarget is the element with the running listener",
      ],
        correct: 3,
      },
    {
        q: "Why is { passive: true } important on touch/wheel listeners?",
        a: [
        "It speeds up event dispatch by skipping the bubbling phase for the marked listener call",
        "It makes preventDefault throw a runtime error when invoked, helping catch accidental misuse",
        "It marks the listener as safe to retain across navigations within the same browsing context",
        "It promises not to call preventDefault, letting the browser scroll without awaiting JS",
      ],
        correct: 3,
      },
    {
        q: "When delegating, you typically check:",
        a: [
        "event.target.matches(selector) or closest() to filter to the descendants you care about",
        "event.currentTarget === document.body, to confirm the listener is on the expected element",
        "event.eventPhase === 1, to ensure delegation only runs in the capture phase of dispatch",
        "event.timeStamp > 0, since a non-zero timestamp means the event is real rather than synthetic",
      ],
        correct: 0,
      },
    {
        q: "A drawback of delegation:",
        a: [
        "It cannot handle dynamic descendants that are added to the DOM after listeners are wired",
        "It conflicts with React, which already adds its own synthetic event delegation at root level",
        "It always slows the page noticeably because each event walks up the entire ancestor chain",
        "Some events do not bubble (focus, blur, mouseenter/leave) without using 'in' variants",
      ],
        correct: 3,
      },
    {
        q: "preventDefault() on a click:",
        a: [
        "Stops bubbling, so no ancestor listeners will see the click after preventDefault was called",
        "Throws a runtime error when the listener was registered with the passive option set to true",
        "Removes the event from the DOM event queue entirely, halting any pending handler dispatches",
        "Cancels the default browser behavior (e.g. link navigation) but bubbling still continues",
      ],
        correct: 3,
      },
    {
        q: "addEventListener with { once: true } does what?",
        a: [
        "Adds the listener exactly once globally, even across multiple calls with the same options",
        "Caches the handler's return value and replays it on the next dispatch instead of re-running",
        "Fires only in the capture phase, skipping any bubbling-phase dispatch of the same event",
        "Auto-removes the listener after a single invocation regardless of which element fired",
      ],
        correct: 3,
      },
  ],

  // 524 — Nepal — Custom Elements
  "524": [
    {
        q: "customElements.define(name, ctor) requires that name contain:",
        a: [
        "Only ASCII letters, with no digits, hyphens, or other special characters allowed",
        "At least one capital letter to indicate that the element belongs to a custom registry",
        "An underscore character to separate the namespace prefix from the element local name",
        "A hyphen (e.g. my-tag) to distinguish the name from existing built-in HTML elements",
      ],
        correct: 3,
      },
    {
        q: "Which lifecycle callback fires when the element is added to the DOM?",
        a: [
        "constructor, which fires when the element is instantiated regardless of DOM insertion",
        "adoptedCallback, fired when the element moves between documents (e.g. across iframes)",
        "attributeChangedCallback, fired only when an observed attribute's value has changed",
        "connectedCallback, fired when the element is inserted into a document tree node",
      ],
        correct: 3,
      },
    {
        q: "To observe attribute changes you must:",
        a: [
        "Override attributeChangedCallback only and rely on the platform to call it on every attr",
        "Override connectedCallback and re-read every attribute each time the element reconnects",
        "Use a MutationObserver bound to the element to watch for attribute mutations directly",
        "Define a static observedAttributes getter listing names, plus attributeChangedCallback",
      ],
        correct: 3,
      },
    {
        q: "Inside the constructor of a custom element, you can:",
        a: [
        "Read attributes and children freely, since the constructor runs after upgrade and parsing",
        "Set innerHTML safely, since the constructor runs in a special parser-aware context window",
        "Trigger network requests synchronously to populate the element's initial data on creation",
        "Set up shadow root and internal state, but NOT read attributes or examine children yet",
      ],
        correct: 3,
      },
    {
        q: "Autonomous vs customized built-in custom elements:",
        a: [
        "Autonomous extend HTMLElement; customized built-ins extend specific elements with is=''",
        "Only the naming convention differs; the underlying registration mechanism is identical",
        "Customized built-ins use Shadow DOM while autonomous elements do not allow shadow roots",
        "Customized built-ins are deprecated across all current browser engines without replacement",
      ],
        correct: 0,
      },
    {
        q: "Which is NOT a benefit of Web Components?",
        a: [
        "Framework-agnostic reuse, since custom elements work in any framework or vanilla page",
        "Encapsulation via Shadow DOM that scopes styles and structure to the component subtree",
        "Native browser support with no runtime library or polyfill required for modern browsers",
        "Compile-time prop typing enforced at every consumer call site without extra tooling",
      ],
        correct: 3,
      },
    {
        q: "How do you communicate events from a custom element to its consumer?",
        a: [
        "this.dispatchEvent(new CustomEvent('change', { detail, bubbles: true })) on the element",
        "globalThis.emit('change') and have the consumer subscribe via globalThis.on('change')",
        "setTimeout-based polling that periodically inspects the element's state for any changes",
        "Mutating window.postMessage and dispatching message events to the parent window context",
      ],
        correct: 0,
      },
    {
        q: "Form-associated custom elements use:",
        a: [
        "<input is='my-elem'>, customizing the built-in input element to gain form integration",
        "Inheritance from HTMLFormElement, which provides the necessary form-related machinery",
        "A shadow root only — wrapping internal form controls is enough to integrate with forms",
        "static formAssociated = true plus the ElementInternals API for form value participation",
      ],
        correct: 3,
      },
    {
        q: "Which is true about Server-Side Rendering of custom elements?",
        a: [
        "The element's constructor runs server-side and emits ready HTML before any client code loads",
        "Shadow roots created server-side are serialized as plain <div> wrappers in the final HTML stream",
        "Browsers attach shadow roots from server HTML only after a manual JS upgrade call per element",
        "Declarative Shadow DOM (<template shadowrootmode='open'>) is the standardized SSR approach",
      ],
        correct: 3,
      },
    {
        q: "disconnectedCallback is invoked:",
        a: [
        "When the element loses focus due to a user clicking outside or pressing the Tab key",
        "When any attribute changes value, in addition to the attributeChangedCallback being called",
        "On the window's unload event only, regardless of when the element left the document",
        "When the element is removed from the document tree by a DOM mutation operation",
      ],
        correct: 3,
      },
  ],

  // 144 — Sri Lanka — Shadow DOM encapsulation
  "144": [
    {
        q: "attachShadow({mode:'open'}) vs {mode:'closed'}:",
        a: [
        "open lets you access shadowRoot via element.shadowRoot; closed hides it from outside",
        "closed shadow trees render significantly faster than open trees due to less metadata",
        "Only open mode supports the use of slot elements for distributing light-DOM children",
        "Only closed mode supports CSS inside the shadow root via inline <style> tag insertions",
      ],
        correct: 0,
      },
    {
        q: "How does outer CSS reach into a shadow tree?",
        a: [
        "Through normal selectors targeting the shadow tree's descendants from the outer document",
        "Through legacy ::shadow and /deep/ combinators, which are part of the modern spec today",
        "Via the !important modifier on outer rules, which bypasses Shadow DOM style isolation",
        "It cannot reach in normally — use CSS custom properties or ::part to theme from outside",
      ],
        correct: 3,
      },
    {
        q: "What does <slot name='x'> do?",
        a: [
        "It is a JS expression evaluated at render time to produce a dynamic placeholder value",
        "Creates an iframe inside the shadow tree that loads its content from a separate origin",
        "Imports another component from a separate file and renders it at the slot's location",
        "Inserts light-DOM children whose slot='x' attribute matches into the shadow tree position",
      ],
        correct: 3,
      },
    {
        q: "Which selector targets a shadow root's host element?",
        a: [
        "::host, with two leading colons to denote a pseudo-element rather than a pseudo-class",
        ":scope, which inside a shadow tree refers to the host element rather than the query root",
        ":root, which the shadow tree interprets as the host element rather than the document root",
        ":host, with an optional :host(.modifier) form to match the host with a particular class",
      ],
        correct: 3,
      },
    {
        q: "Events from inside a shadow DOM, seen outside, are:",
        a: [
        "Always invisible from outside the shadow root, regardless of any options passed at dispatch",
        "Blocked from bubbling outside the shadow boundary, even when bubbles: true is set on dispatch",
        "Always composed: true by default, so event.target always reveals the original shadow target",
        "Retargeted to the host (event.target becomes the host) unless composed: true is set on it",
      ],
        correct: 3,
      },
    {
        q: "::part(label) lets the outer page:",
        a: [
        "Read internal state of the shadow tree, exposed via the part='label' attribute on a node",
        "Re-render the component by triggering a slot redistribution targeting the labeled part name",
        "Insert children into a part-labeled position in the shadow tree from outside the component",
        "Style elements within the shadow tree that have been explicitly exposed via part='label'",
      ],
        correct: 3,
      },
    {
        q: "How do you query elements inside a shadow root?",
        a: [
        "document.querySelector, which crosses shadow boundaries and finds descendants in the tree",
        "It is impossible to query a shadow root's contents from outside without disabling the mode",
        "globalThis.shadowQuery, a global helper that searches every shadow tree on the page at once",
        "host.shadowRoot.querySelector, accessing the root through the host (subject to its mode)",
      ],
        correct: 3,
      },
    {
        q: "Are styles from a shadow tree applied to slotted (light DOM) children?",
        a: [
        "Yes, fully — slotted nodes inherit every rule defined inside the shadow tree's stylesheets",
        "Only when the shadow root mode is open, in which case the styles cross the slot boundary",
        "No, never — slotted children are styled exclusively by the outer document's CSS rulesets",
        "Inherited properties pass through; use ::slotted(selector) from inside the shadow tree",
      ],
        correct: 3,
      },
    {
        q: "Why is Shadow DOM useful beyond CSS isolation?",
        a: [
        "It encapsulates DOM structure, prevents id collisions, and scopes events to the boundary",
        "It enables tree-shaking by signaling to bundlers that the component's code is side-effect-free",
        "It speeds up reflows in every scenario by limiting layout work to the shadow root boundary",
        "It bypasses the event loop by handling shadow-tree events on a dedicated low-latency path",
      ],
        correct: 0,
      },
    {
        q: "Which is NOT a way to share styles into a shadow tree?",
        a: [
        "Constructable stylesheets via the adoptedStyleSheets property, shared across multiple roots",
        "Inline <style> elements placed directly inside the shadow root's content at construction time",
        "CSS custom properties (variables) inherited from outside, since they cascade across boundaries",
        "@import-ing from document.head automatically, which the browser piping into every shadow root",
      ],
        correct: 3,
      },
  ],

  // 116 — Cambodia — Service Workers, Cache API, offline-first
  "116": [
    {
        q: "A Service Worker:",
        a: [
        "Runs in a separate worker bound 1:1 to a single page so each tab keeps its own worker instance",
        "Is essentially a long-lived Web Worker that the page communicates with through postMessage only",
        "Intercepts only top-level navigation requests, leaving subresource fetches to the regular browser",
        "Runs in a separate worker, intercepts network requests via fetch event, has no DOM access",
      ],
        correct: 3,
      },
    {
        q: "Cache-first strategy is best when:",
        a: [
        "Auth tokens that should be revalidated against the server on every protected request path",
        "Search autocomplete results that vary per keystroke and have low value once even a second old",
        "User-specific feed payloads whose contents shift between page visits as new items are posted",
        "Assets are versioned or fingerprinted and rarely change, like immutable JS/CSS bundles",
      ],
        correct: 3,
      },
    {
        q: "Network-first strategy makes sense for:",
        a: [
        "Hot API endpoints where a stale-while-revalidate flow would already serve the freshness needed",
        "User profile avatars fetched on every page load even though they update only a few times a year",
        "App shell HTML that must render instantly on every load, even when the network is slow or down",
        "Frequently updated data with a cache as offline fallback, prioritizing freshness when online",
      ],
        correct: 3,
      },
    {
        q: "Stale-while-revalidate means:",
        a: [
        "Return cache immediately, fetch in background to update the entry for the next request",
        "Refuse to serve a response if the cache is stale, forcing a network round-trip every time",
        "Revalidate against the origin before each response, then serve from cache only on success",
        "Cache forever with no expiration and never revalidate against the origin server for freshness",
      ],
        correct: 0,
      },
    {
        q: "Which event marks the moment to clean up old caches?",
        a: [
        "install, which fires when the new service worker has finished downloading and parsing",
        "message, which fires when the page posts a message to the worker via postMessage from a client",
        "fetch, which fires per intercepted request — clean up here to amortize cleanup across requests",
        "activate, which fires after install once previous workers have released their controlled clients",
      ],
        correct: 3,
      },
    {
        q: "self.skipWaiting() in a Service Worker:",
        a: [
        "Avoids the default wait for old clients to close before the new service worker activates",
        "Skips the fetch event handler entirely, allowing requests to bypass the service worker layer",
        "Skips the install phase of the service worker lifecycle so the worker activates immediately",
        "Skips caching of any resources during the install phase, deferring all caching to runtime calls",
      ],
        correct: 0,
      },
    {
        q: "Service Workers can only be registered over:",
        a: [
        "Same-origin top-level pages only, ruling out registration from any cross-origin iframe context",
        "Documents with a strict Content-Security-Policy header that explicitly names the worker script",
        "Pages served with a Service-Worker-Allowed header pinning the registration to a path prefix",
        "HTTPS (or localhost during development) so request interception is protected from tampering",
      ],
        correct: 3,
      },
    {
        q: "Which API is best for queuing requests to retry when back online?",
        a: [
        "WebSockets, which keep a persistent connection open to retry queued requests over a channel",
        "PushManager, which sends push notifications and can trigger the page to retry queued requests",
        "EventSource, which streams server-pushed events that can include retry directives to the client",
        "Background Sync (sync event in service worker), designed for deferred retries when reconnected",
      ],
        correct: 3,
      },
    {
        q: "Why does the Cache API not match by query string by default?",
        a: [
        "It strictly matches the full URL by default; ignoreSearch is an explicit opt-in option",
        "Spec bug — query string matching was originally planned but accidentally omitted from the API",
        "It uses URL.pathname only and silently strips both the search and the hash from the request",
        "Query strings are base64-encoded into the cache key, which makes literal matching impossible",
      ],
        correct: 0,
      },
    {
        q: "A common service worker pitfall:",
        a: [
        "Caching index.html with no version checks, so users get stuck on stale shells forever",
        "Using fetch event handlers, which the spec discourages outside narrowly defined scenarios",
        "Returning Promises from event handlers, which the platform does not properly support today",
        "Calling caches.open from within an install handler, which is an unsupported usage pattern",
      ],
        correct: 0,
      },
  ],

  // 418 — Laos — WebAssembly integration from JS
  "418": [
    {
        q: "How do you typically instantiate WebAssembly from a fetch response?",
        a: [
        "WebAssembly.compile followed by a separate run step, after the bytes have downloaded fully",
        "new WebAssembly() with a fetch response as a constructor argument to start instantiation",
        "eval(wasmText) on the textual WAT format returned by the fetch, parsing it at call time",
        "WebAssembly.instantiateStreaming(fetch(url), importObject) — compiles while downloading",
      ],
        correct: 3,
      },
    {
        q: "Which types can be passed natively across the JS/WASM boundary?",
        a: [
        "Strings and arbitrary objects, which the engine serializes transparently on each call site",
        "Everything via structured clone, which is the same mechanism used by postMessage natively",
        "Functions only, with all primitive data carried inside captured closures of the function",
        "Numbers (i32/i64/f32/f64) and references; strings/arrays need encoding via linear memory",
      ],
        correct: 3,
      },
    {
        q: "What is WebAssembly.Memory?",
        a: [
        "A SharedArrayBuffer specific to WASM, with no relationship to regular ArrayBuffer instances",
        "Memory only visible inside the WASM module itself, with no JS-side access path or handle",
        "An immutable byte view onto a fixed region of host memory that cannot be modified at runtime",
        "A growable linear memory exposed as an ArrayBuffer (or SharedArrayBuffer) shared with JS",
      ],
        correct: 3,
      },
    {
        q: "When passing a JS string into WASM, you typically:",
        a: [
        "Just pass the reference directly; the WASM runtime understands JS strings natively today",
        "Serialize the string to JSON first and let WASM parse it on the other side of the boundary",
        "Use Atomics.wait to block until the WASM side has consumed the string via shared memory",
        "Encode (e.g. UTF-8 via TextEncoder), write bytes into Memory, pass pointer+length to export",
      ],
        correct: 3,
      },
    {
        q: "WebAssembly performance is often a win for:",
        a: [
        "DOM manipulation, since WASM has direct access to host DOM APIs without a JS bridge layer",
        "Network I/O, since WASM's threaded model handles concurrent connections better than Node does",
        "Trivial UI event handling, where WASM removes per-event scheduling overhead almost entirely",
        "CPU-bound numeric code, codecs, parsers, simulations — minimal JS/WASM boundary crossings",
      ],
        correct: 3,
      },
    {
        q: "Bridging tools like wasm-bindgen/embind exist to:",
        a: [
        "Compile JavaScript source down to WebAssembly bytecode for faster execution in browsers",
        "Provide DOM access from WASM modules without going through any host-side JavaScript bridge",
        "Replace WebAssembly.instantiate with a simpler API that hides the linear memory model entirely",
        "Auto-generate marshalling glue (strings, objects, callbacks) between Rust/C++ and JS",
      ],
        correct: 3,
      },
    {
        q: "Importing JS host functions into WASM is done via:",
        a: [
        "Global scope lookup of named identifiers, mirroring how Node's require resolves built-ins",
        "navigator.wasmImport, a navigator-namespaced helper that resolves host imports synchronously",
        "ES module syntax used inside the WASM source, which the engine translates at compilation time",
        "The importObject passed to instantiate, whose keys match the module's import declarations",
      ],
        correct: 3,
      },
    {
        q: "Why is the JS/WASM call boundary not free?",
        a: [
        "It always allocates a new heap object per call, which over time generates GC pressure on the JS side",
        "It runs on a separate thread, requiring a thread-hop and synchronization on each individual call",
        "It blocks rendering while the WASM function executes, since calls run on the browser's main thread",
        "Calls cross trampolines and arguments are converted/validated; many tiny calls erode wins",
      ],
        correct: 3,
      },
    {
        q: "WebAssembly.Memory.grow:",
        a: [
        "Always returns the same buffer object, with its length property updated to the new size value",
        "Grows by exactly one byte per call, regardless of the page count argument passed to the grow call",
        "Throws when called after the WASM module has been instantiated, since growth is install-time only",
        "Detaches the previous ArrayBuffer view; users must re-acquire memory.buffer after the grow call",
      ],
        correct: 3,
      },
    {
        q: "Which is NOT a typical WASM use case in browsers?",
        a: [
        "Rust/C++ image decoders such as libwebp or AVIF compiled to WASM for fast in-browser decoding",
        "Game engines such as Unity or Unreal Engine builds that target the browser via WASM emission",
        "Replacing simple DOM event handlers that need only minimal logic on click or input events",
        "Cryptography libraries with hot inner loops over byte arrays, where WASM closes JS gaps neatly",
      ],
        correct: 2,
      },
  ],

  // 064 — Bhutan — TS basics: interfaces, type aliases, unions, intersections
  "064": [
    {
        q: "Key practical difference between interface and type alias in TS:",
        a: [
        "Type aliases cannot describe object shapes at all; they only describe primitives and unions",
        "Type aliases are erased at compile time while interfaces persist into the emitted output",
        "Only interfaces can extend other types, while type aliases lack any extension mechanism",
        "Interfaces support declaration merging across files; type aliases do not allow merging",
      ],
        correct: 3,
      },
    {
        q: "Which is true about union types A | B?",
        a: [
        "You can access any property on either A or B without further narrowing of the union",
        "They are functionally equivalent to A & B, since both combine the members of both types",
        "TypeScript picks the wider of the two types automatically when accessing a property",
        "You can only access properties present on both A and B unless the union is narrowed",
      ],
        correct: 3,
      },
    {
        q: "An intersection A & B for object types:",
        a: [
        "Yields a type with members from both; conflicting primitive members may collapse to never",
        "Always yields the never type since intersections of structural types cannot be inhabited",
        "Yields A only, with members from B discarded as duplicates during the merge operation",
        "Yields a union of the overlapping keys of A and B, ignoring keys that appear in only one",
      ],
        correct: 0,
      },
    {
        q: "The discriminated union pattern is built around:",
        a: [
        "A unique literal type on a shared 'kind' or 'tag' property across union members for narrowing",
        "Mutating types at runtime to reveal which variant of the union you are dealing with currently",
        "Manually checking typeof on each property of each member to decide which branch is active",
        "Using the any type to bypass narrowing and let the developer assume any shape at access time",
      ],
        correct: 0,
      },
    {
        q: "Which extends a type alias 'object shape'?",
        a: [
        "interface I extends T — interface extends works for any object-shaped target on the right side",
        "A & B is illegal — intersections cannot be applied to type aliases in any version of TypeScript",
        "type B includes A — there is no 'includes' keyword in TypeScript for combining type aliases",
        "type B = A & { x: number } — intersection adds new members to a base type alias's object shape",
      ],
        correct: 3,
      },
    {
        q: "Why doesn't 'never' appear in a union like 'string | never'?",
        a: [
        "TS evaluates the union and reduces 'string | never' to just 'string' since never is the bottom",
        "It is a parse error to use never in a union, since never cannot participate in union members",
        "never is displayed as any in hover tooltips and error messages but is internally preserved",
        "It depends on strict mode — only with strictNullChecks does TS perform never elimination here",
      ],
        correct: 0,
      },
    {
        q: "What's the result of an exhaustiveness check via 'never' assignment in a switch?",
        a: [
        "Compile error if you missed a discriminant case, since the residual type is not assignable",
        "Runtime error thrown when the switch hits an unhandled discriminant value at execution time",
        "Always passes regardless of whether all cases are handled, since never accepts any value at all",
        "Drops dead branches in JS output, eliminating unreachable cases from the emitted switch body",
      ],
        correct: 0,
      },
    {
        q: "Which is NOT true of interfaces?",
        a: [
        "They can extend multiple other interfaces, inheriting members from each in a single declaration",
        "They can be declared in multiple files and merge their members into one effective interface",
        "They can be used as a runtime value for instanceof checking against created class instances",
        "They can describe call signatures and construct signatures for callable and newable values",
      ],
        correct: 2,
      },
    {
        q: "type A = { a: string }; type B = { a: number }; type AB = A & B; AB['a'] is:",
        a: [
        "string | number, since the intersection unions the property types from each side of the operator",
        "never, immediately and without elaboration, since intersections always collapse incompatible shapes",
        "string & number, which TypeScript reduces to never because no value satisfies both at the same time",
        "any, since intersecting incompatible primitives loosens to any rather than narrowing further",
      ],
        correct: 2,
      },
    {
        q: "Which expression narrows 'unknown' to 'string'?",
        a: [
        "u.length > 0 — accessing length on unknown is allowed and implies a string-or-array narrowing",
        "Boolean(u) — coercing to boolean narrows the type to a string subset in the truthy branch only",
        "u as any — asserting to any preserves the unknown's runtime shape while widening at compile time",
        "typeof u === 'string' — the typeof guard is the canonical narrowing form for unknown to string",
      ],
        correct: 3,
      },
  ],

  // 462 — Maldives — Advanced TS generics, mapped & conditional
  "462": [
    {
        q: "What does { [K in keyof T]: T[K] } describe?",
        a: [
        "An exact copy of T as a mapped type — the canonical identity transformation form",
        "A new type with only string keys, since keyof T is implicitly narrowed to string here",
        "A frozen type whose properties become readonly under structural typing semantics",
        "Only the public members of T, filtering out anything declared with private modifiers",
      ],
        correct: 0,
      },
    {
        q: "Conditional type T extends U ? X : Y becomes 'distributive' when:",
        a: [
        "T is a tuple type, in which case the condition distributes across tuple element types",
        "U has more members than T, in which case the condition distributes to handle each one",
        "X is the never type, which causes the conditional to factor across the union form of T",
        "T is a 'naked' type parameter; the condition then distributes over union members of T",
      ],
        correct: 3,
      },
    {
        q: "How do you prevent distribution in T extends U ? X : Y?",
        a: [
        "Mark T as readonly, since readonly type parameters do not distribute over their union members",
        "It is impossible to opt out of distribution once T is a naked type parameter in the condition",
        "Use 'as const' to lock T into a literal type, which prevents distribution as a side effect",
        "Wrap each side in a single-element tuple: [T] extends [U] ? X : Y to suppress distribution",
      ],
        correct: 3,
      },
    {
        q: "The infer keyword can be used in:",
        a: [
        "Mapped types only, where it captures the value type at each iterated key in the mapped result",
        "Function bodies at runtime, where it lets you infer the type of a runtime value via reflection",
        "Type aliases at top level, where it introduces a fresh type parameter inferred from context",
        "The extends clause of a conditional type to capture a sub-part of the matched type pattern",
      ],
        correct: 3,
      },
    {
        q: "Which yields the return type of a function type F?",
        a: [
        "ReturnOf<F>, a built-in helper type that extracts the return type from a function signature",
        "F['return'], a special pseudo-property TypeScript exposes on every function type for inspection",
        "F extends (...a: any[]) => infer R ? R : never — the canonical form, i.e. ReturnType<F>",
        "typeof F, which yields the function type itself and not its return type as a separate concept",
      ],
        correct: 2,
      },
    {
        q: "Partial<T> is implemented as:",
        a: [
        "{ [K in keyof T]?: T[K] } — a mapped type adding the optional modifier on every property",
        "{ [K in keyof T]: T[K] | undefined } — union with undefined, not the optional modifier",
        "Pick<T, never> — selecting no keys at all from T, yielding an empty object type at the end",
        "T | undefined — a union form rather than a per-property optional modifier on each member",
      ],
        correct: 0,
      },
    {
        q: "Difference between Pick<T, K> and Omit<T, K>:",
        a: [
        "Pick selects the keys listed in K; Omit removes the keys listed in K from the resulting type",
        "Pick and Omit are identical in behavior and the choice between them is purely a style preference",
        "Pick removes the listed keys while Omit selects them — the naming is the opposite of intuition",
        "Both make properties optional, with the difference being which subset of properties is affected",
      ],
        correct: 0,
      },
    {
        q: "What do the '+'/'-' modifiers do in mapped types?",
        a: [
        "Add or remove 'readonly' / '?' from properties (+readonly, -readonly, +?, -?) in the mapping",
        "Set whether the property is a positive or negative number when used with numeric template keys",
        "Toggle the export status of the resulting type on or off depending on the modifier direction",
        "Distinguish covariant vs contravariant positioning of the property type inside the mapped result",
      ],
        correct: 0,
      },
    {
        q: "Why are template literal types useful?",
        a: [
        "They allow runtime string templating with type-aware substitution into the resulting expression",
        "They are deprecated and slated for removal in a future TypeScript major-version release cycle",
        "They significantly speed up compilation by replacing complex conditional types with simple ones",
        "They produce string literal types via concatenation or pattern matching, enabling typed names",
      ],
        correct: 3,
      },
    {
        q: "Why does using 'as const' in a generic function help?",
        a: [
        "It enables tail-call optimization for recursive generic helpers expressed as conditional types",
        "It marks the parameter as never, indicating that no caller should pass an actual value at all",
        "It runs the function at compile time, evaluating the generic argument before runtime kicks in",
        "It narrows literals to readonly tuple/object literal types instead of being widened to base",
      ],
        correct: 3,
      },
  ],

  // 496 — Mongolia — Declaration merging and module augmentation
  "496": [
    {
        q: "Two 'interface Foo' in the same scope:",
        a: [
        "Cause a duplicate-identifier error from the compiler at type-checking time, with no merge",
        "First declaration wins, with later declarations silently ignored after the first one is parsed",
        "Last declaration wins, replacing the prior interface declaration with the newer one entirely",
        "Merge their members into a single Foo, combining the union of all declared interface members",
      ],
        correct: 3,
      },
    {
        q: "Module augmentation requires the file to be a:",
        a: [
        "Script file with no import or export statements at the top level, so it remains global by default",
        "Global ambient declaration declared with 'declare global' wrapping the augmented module's members",
        ".d.ts file only — augmentation cannot be performed from a .ts file under any configuration option",
        "Module (with at least one import or export) using a 'declare module' block to augment a package",
      ],
        correct: 3,
      },
    {
        q: "To add a method to Express's Request you typically:",
        a: [
        "Patch the node_modules folder directly with the added method on the Request prototype object",
        "Add a 'declare module ...' declaration extending the appropriate Request interface in a .d.ts file",
        "Use type assertions everywhere on Request objects to access the additional method at call sites",
        "Fork the @types/express package and publish a new variant with the additional method included",
      ],
        correct: 1,
      },
    {
        q: "Can you merge a class with an interface of the same name?",
        a: [
        "No, never — TypeScript forbids interface declarations from sharing names with a declared class",
        "Yes; the interface adds members to the class instance type via standard declaration merging rules",
        "Only if both are in different files and one is re-exported under a fresh name in the importing module",
        "Only with a special 'declare merge' directive that explicitly opts the class into merging semantics",
      ],
        correct: 1,
      },
    {
        q: "Two 'namespace N' declarations:",
        a: [
        "Cannot coexist in the same scope without producing a duplicate-identifier error at parse time",
        "Merge into one namespace whose members are the union of all the declared member lists from each",
        "Throw at runtime when both declarations are evaluated, since they map to the same JS object name",
        "Replace each other in declaration order, with only the last seen members surviving the merge step",
      ],
        correct: 1,
      },
    {
        q: "Which combination is NOT allowed to merge?",
        a: [
        "Function + namespace, where the namespace adds static properties to the function callable value",
        "Class + namespace, where the namespace adds static members to the class besides instance members",
        "Interface + class, where the interface adds extra members to the class's instance type at usage",
        "Function + class, both defining construct signatures, since the two cannot coexist at one name",
      ],
        correct: 3,
      },
    {
        q: "Why use 'declare global' inside a module?",
        a: [
        "To define a runtime polyfill that installs new global functions when the module is first imported",
        "To augment the global namespace (e.g. add window.myUtil) from inside a module file at type time",
        "To re-export everything globally from the module, exposing all named exports as global bindings",
        "To export defaults from the module's global namespace declaration block at the top-level scope",
      ],
        correct: 1,
      },
    {
        q: "If two merged interfaces declare an incompatible same-named method:",
        a: [
        "Silently overload, producing a method whose signature is the union of both declared signatures",
        "TypeScript errors on a duplicate identifier with conflicting overload signatures of the method",
        "Last declaration wins; the earlier declaration's signature is dropped from the merged interface",
        "It becomes 'any', loosening the method's signature to bypass the conflict for callers downstream",
      ],
        correct: 1,
      },
    {
        q: "Module augmentation can:",
        a: [
        "Add new top-level exports freely, including completely new namespaces and value declarations at top",
        "Modify existing exports' types or augment interfaces — adding new top-level exports is restricted",
        "Only modify the default export of the augmented module; named exports cannot be touched at all",
        "Replace the package entirely, swapping the augmented module's contents with new declared members",
      ],
        correct: 1,
      },
    {
        q: "Why is namespace merging useful for legacy code?",
        a: [
        "It is required for ES modules to be fully type-checked under modern moduleResolution settings",
        "It models the JS 'namespace' object pattern (e.g. jQuery.fn) for typing existing JS libraries",
        "It significantly speeds up compilation by collapsing multiple declared namespaces into one node",
        "It enables decorators on the namespace, which would otherwise require a separate decorator opt-in",
      ],
        correct: 1,
      },
  ],

  // 702 — Singapore — TypeScript decorators and metadata reflection
  "702": [
    {
        q: "Legacy TS decorators require which tsconfig flag?",
        a: [
        "strictDecorators, the canonical flag that gates older decorator semantics in any TS version",
        "experimentalDecorators, opting into the pre-stage-3 decorator syntax and runtime semantics",
        "useDefineForClassFields, switching to the standardized define semantics for class fields too",
        "isolatedModules, which forces each file to be a standalone module that emits independently",
      ],
        correct: 1,
      },
    {
        q: "emitDecoratorMetadata adds runtime metadata for:",
        a: [
        "Just the decorated property's name, exposed via a runtime helper for reflective lookup later",
        "Design-time types (design:type/paramtypes/returntype) via reflect-metadata, used by DI frameworks",
        "All TypeScript types fully preserved at runtime, including unions and complex generic shapes alike",
        "Only function bodies, with parameter and return types stripped from the emitted runtime metadata",
      ],
        correct: 1,
      },
    {
        q: "Stage-3 decorators differ from legacy decorators in TS by:",
        a: [
        "Different signatures, no support for parameter decorators, and different ordering of application",
        "Identical signatures with stricter typing of decorator factory return values for compatibility",
        "Only the @@ syntax used to distinguish stage-3 decorators from legacy ones in the same project",
        "Nothing observable; the two systems are source-compatible and can be mixed within the same file",
      ],
        correct: 0,
      },
    {
        q: "Which framework historically relied heavily on emitDecoratorMetadata + reflect-metadata?",
        a: [
        "React, which used decorators internally to wire class components to its reconciler and dispatcher",
        "Angular (older versions) and InversifyJS or NestJS for DI tokens derived from constructor types",
        "Svelte, which uses decorators in its compiler to mark fields that should participate in reactivity",
        "jQuery, which exposed a $.decorator plugin used to wrap event handlers with reflective metadata",
      ],
        correct: 1,
      },
    {
        q: "Why is reflect-metadata controversial?",
        a: [
        "It is deprecated by the original spec authors and is on a removal track in upcoming TC39 versions",
        "It mutates the global Reflect object, adds runtime overhead, and is not part of any standard yet",
        "It only works on Node and is unavailable in browsers, blocking universal-JS use of the library",
        "It cannot be tree-shaken at all, since every decorated site contributes to a global metadata store",
      ],
        correct: 1,
      },
    {
        q: "Parameter decorators in legacy TS:",
        a: [
        "Run before class instantiation and receive (target, methodKey, parameterIndex) as their args",
        "Run after construction, with the constructed instance bound as the implicit first parameter passed",
        "Are not supported in any version of TypeScript, despite appearing in some preview proposal documents",
        "Receive the parameter value at call time, so they can validate or transform individual call arguments",
      ],
        correct: 0,
      },
    {
        q: "Stage-3 decorators omit parameter decorators because:",
        a: [
        "They are considered redundant with method decorators, which can wrap method behavior generally",
        "They are unsafe in the presence of optional chaining and other modern JS syntax extensions used today",
        "They had no real use cases in the wider ecosystem after surveying existing legacy decorator usage",
        "They conflict with arrow functions, where the parameter slot has no stable identity at decoration time",
      ],
        correct: 0,
      },
    {
        q: "Order of decorator application for a method decorated as @a @b @c is:",
        a: [
        "Apply a, then b, then c — strictly top-to-bottom order matching the source declaration order",
        "Expressions evaluated a→b→c; decoration applied c→b→a (closest to the method wraps first)",
        "Random, since the spec does not define an ordering and engines may pick whichever they prefer",
        "All run concurrently, with the engine deciding which wrapping survives based on conflict rules",
      ],
        correct: 1,
      },
    {
        q: "Migration between legacy and stage-3 decorators in TS 5+ requires:",
        a: [
        "No changes — TS 5 simply accepts both decorator systems side by side within the same source file",
        "Removing experimentalDecorators, or updating decorator signatures to the new (value, context) form",
        "Turning off strict mode, since stage-3 decorators are not compatible with the strict type checker",
        "Renaming all decorators to use the @@decorator syntax, distinguishing them from the legacy ones",
      ],
        correct: 1,
      },
    {
        q: "Which decorator type is NOT supported in stage-3 currently?",
        a: [
        "class decorators, which receive the constructor and may return a replacement constructor function",
        "method decorators, which receive the method value and a context describing kind, name, and access",
        "accessor decorators, used with the new accessor keyword and getter/setter pairs in the proposal",
        "parameter decorators, which are not supported under stage-3 and have no migration path forward yet",
      ],
        correct: 3,
      },
  ],

  // 096 — Brunei — Project references and composite builds
  "096": [
    {
        q: "What does { composite: true } enable in tsconfig?",
        a: [
        "Stricter type checking, with additional rules enforced specifically on composite project entries",
        "Incremental builds, declaration emit, and use as a reference target for project references",
        "Faster runtime performance via tighter inlining of cross-project types at compilation time",
        "Code splitting of the emitted output into per-import chunks rather than one combined bundle",
      ],
        correct: 1,
      },
    {
        q: "tsc -b vs tsc:",
        a: [
        "-b builds the project graph incrementally, respecting references and .tsbuildinfo caching",
        "-b is just verbose mode that prints additional diagnostic info; otherwise identical to tsc",
        "Identical behavior between the two — the -b flag was renamed but kept for backward compatibility",
        "-b skips type checking entirely, emitting JS as fast as possible without any safety guarantees",
      ],
        correct: 0,
      },
    {
        q: "Project references are most valuable when:",
        a: [
        "You have a single-file script, where the references make compilation faster than the default tsc",
        "You have a monorepo with packages depending on each other and want incremental parallel builds",
        "You only use type aliases throughout the project, so references can cache them across recompiles",
        "You target ES3 for maximum compatibility, since references enable down-leveling optimizations",
      ],
        correct: 1,
      },
    {
        q: "If A references B, you must:",
        a: [
        "Set B as composite: true and produce declarations that A's compilation can depend on at build",
        "Disable strict mode in B so its emitted types can flow into A without strict assignability checks",
        "Use the same outDir for both A and B, so the emitted artifacts share a common output directory",
        "Avoid any path aliases in both A and B, since aliases are incompatible with project references",
      ],
        correct: 0,
      },
    {
        q: "Which file enables incremental rebuilds?",
        a: [
        ".tsbuildinfo, stored alongside outputs or at the path set via the --tsBuildInfoFile flag option",
        "tsconfig.cache.json, written by tsc to track which sources have changed since the last build run",
        ".eslintcache, used by ESLint to skip files that have not changed; TypeScript reads it too at startup",
        "node_modules/.cache, which holds shared caches across multiple tools including the TypeScript build",
      ],
        correct: 0,
      },
    {
        q: "Why is 'declaration' typically required with composite?",
        a: [
        "Composite projects rely on emitted .d.ts files so dependent projects can type-check against them",
        "It enables JS emit, which composite projects need in order to load their dependent project output",
        "It is optional and unrelated to composite mode; the two flags can be toggled fully independently",
        "It enables decorators, which composite projects use internally to wire up the build dependency graph",
      ],
        correct: 0,
      },
    {
        q: "A common pitfall when adding references is:",
        a: [
        "Forgetting to set composite: true on the referenced project, so tsc -b refuses to build the graph",
        "Using strict mode in the referenced project, which is forbidden when references are enabled in TS",
        "Naming the tsconfig differently from tsconfig.json, since references require the canonical filename",
        "Using import maps for cross-project imports, which collide with the references resolution path",
      ],
        correct: 0,
      },
    {
        q: "Which is true of references vs. paths (aliases)?",
        a: [
        "They are the same thing, just spelled differently in the tsconfig — both implement the same resolution",
        "paths is a moduleResolution feature for import rewrites; references orchestrates multi-project builds",
        "References replace path aliases entirely; once references are enabled, paths must be removed from config",
        "Aliases require references to function — a paths entry has no effect unless the project also references it",
      ],
        correct: 1,
      },
    {
        q: "Which is NOT a benefit of project references in a large monorepo?",
        a: [
        "Faster incremental builds via .tsbuildinfo caching, so unchanged projects skip their compilation step",
        "Enforced API boundaries via emitted .d.ts files, so consumers can only see explicitly exported types",
        "Parallel project type-checking, where tsc -b processes independent projects concurrently as it can",
        "Automatic dependency tree-shaking at runtime, eliminating unused exports from the final output bundle",
      ],
        correct: 3,
      },
    {
        q: "tsc -b --watch:",
        a: [
        "Watches and incrementally rebuilds the project graph as source files change on disk in real time",
        "Watches only one project at a time, ignoring references and rebuilding only that project's sources",
        "Disables references in watch mode and falls back to a single combined compilation for all projects",
        "Triggers full rebuilds of every referenced project on each change rather than incremental updates",
      ],
        correct: 0,
      },
  ],

  // 626 — East Timor — Writing and distributing .d.ts files
  "626": [
    {
        q: "If you publish a TS library, the simplest path to ship types is:",
        a: [
        "Hand-write .d.ts files for every module by mirroring the public surface area of the runtime code",
        "Compile with --declaration so .d.ts files are emitted next to JS, then set 'types' in package.json",
        "Use DefinitelyTyped by publishing the corresponding @types/lib package after each library release",
        "Ship the source TS directly inside the npm tarball and rely on consumers to compile it themselves",
      ],
        correct: 1,
      },
    {
        q: "DefinitelyTyped's @types/* packages:",
        a: [
        "Are official packages published by the original library author alongside the main runtime package",
        "Are community-contributed types for libraries that don't ship their own; consumed via @types/lib",
        "Are auto-generated by the TypeScript compiler when a library is imported into a strict-mode project",
        "Only work in JavaScript projects since TypeScript projects already have types baked into the compiler",
      ],
        correct: 1,
      },
    {
        q: "Which package.json field has historically pointed to types?",
        a: [
        "main, the canonical entry point used by both Node's CommonJS loader and TypeScript for types",
        "types or typings, both of which TypeScript reads to locate the declaration file for the package",
        "module, the ESM entry point introduced by bundlers as a convention for tree-shakeable output",
        "browser, the browser-specific override used by bundlers to swap Node-only paths for web variants",
      ],
        correct: 1,
      },
    {
        q: "How do you ship multiple type entry points (e.g. subpath imports)?",
        a: [
        "You cannot — npm only supports a single types entry per package across every subpath imported",
        "Use the package.json 'exports' map with 'types' conditions per subpath of the public exports",
        "Use 'main' multiple times in the package.json, with each entry pointing to a different subpath",
        "Use the 'browser' field, which historically supported per-subpath maps with type overrides too",
      ],
        correct: 1,
      },
    {
        q: "Ambient declaration files declare global identifiers via:",
        a: [
        "export {}, which marks the file as a module and lets it declare globals via the namespace syntax",
        "declare global { ... } inside a module, or 'declare var X: ...' in a script-mode .d.ts file",
        "namespace global { ... }, an older convention for declaring globals across declaration files everywhere",
        "module.exports = ..., the CommonJS form, which TypeScript translates into ambient global declarations",
      ],
        correct: 1,
      },
    {
        q: "Pitfall when shipping types AND a CJS+ESM dual package:",
        a: [
        "Wrong types under the wrong condition breaks consumers; order conditions with types first per branch",
        "TypeScript does not support dual packages — you must publish two separate npm packages and choose one",
        "Types must be in JSON format for dual packages so each condition can reference the appropriate variant",
        "Both CJS and ESM artifacts must live in /dist and not /lib, otherwise the conditions cannot resolve them",
      ],
        correct: 0,
      },
    {
        q: "If you provide a .d.ts for a JS module without types, consumers see types as:",
        a: [
        "any everywhere, since hand-written .d.ts files cannot describe non-TypeScript JS module source code",
        "Whatever you declared in the .d.ts, picked up via the package.json 'types' field or relative imports",
        "Only the runtime shape inferred at runtime from the actual JS module by the TypeScript compiler engine",
        "Compile errors from the consumer's project, since mixing typed declarations with untyped JS is disallowed",
      ],
        correct: 1,
      },
    {
        q: "skipLibCheck:",
        a: [
        "Skips type checks for .d.ts files of dependencies, speeding builds at the cost of catching lib issues",
        "Skips type checking your own code in the project, allowing only third-party declaration files to be checked",
        "Skips runtime checks emitted at compile time, removing assertion calls from the final JavaScript output",
        "Skips emitting library declaration outputs even when --declaration is also enabled for the same project",
      ],
        correct: 0,
      },
    {
        q: "Which is NOT recommended for shipping types?",
        a: [
        "Including .d.ts files in the 'files' array of package.json so they are part of the published tarball",
        "Setting 'exports' with 'types' conditions per subpath to control how each entry point is resolved",
        "Manually editing node_modules of consumers to patch in missing or incorrect type declarations on the fly",
        "Setting the 'types' field at the package root to point to a single top-level declaration entry point",
      ],
        correct: 2,
      },
    {
        q: "A library wants to expose only types (no runtime). Best shape is:",
        a: [
        "An index.d.ts in a package with no main field and the 'types' field pointing to the declaration file",
        "An index.ts with class declarations included, which the consumer compiles as part of their own project",
        "A README file documenting the type shapes in prose form, which the consumer manually transcribes into TS",
        "A JSON schema describing the type contracts, which TypeScript imports via a special type-only resolver",
      ],
        correct: 0,
      },
  ],

  // 158 — Taiwan — ESLint and Prettier
  "158": [
    {
        q: "Why is eslint-config-prettier typically added?",
        a: [
        "It runs Prettier as an ESLint rule, so formatting violations show up as ESLint warnings or errors",
        "It disables ESLint rules that conflict with Prettier's formatting decisions to avoid double-reporting",
        "It enables JSX parsing in ESLint, which is otherwise off by default in the recommended preset config",
        "It enforces strict mode in the linted files, mirroring the same behavior Prettier provides at format time",
      ],
        correct: 1,
      },
    {
        q: "Difference between ESLint and Prettier in scope:",
        a: [
        "Same tool with different defaults — both ESLint and Prettier check style and correctness in parallel",
        "ESLint enforces correctness/style rules with autofix; Prettier owns canonical formatting decisions",
        "Prettier checks types in addition to formatting and complements ESLint by replacing the TS compiler step",
        "ESLint runs at runtime while Prettier runs at build time as a precompiler pass over source files in the repo",
      ],
        correct: 1,
      },
    {
        q: "@typescript-eslint/parser is needed because:",
        a: [
        "ESLint cannot parse JavaScript files without it, since the built-in parser was removed in modern versions",
        "ESLint's default parser doesn't understand TypeScript syntax such as type annotations or generics here",
        "It significantly speeds up Babel transformations by skipping passes that have already been handled in TS",
        "It is only required for TSX files because the standard ESLint parser already handles regular TS perfectly",
      ],
        correct: 1,
      },
    {
        q: "Some @typescript-eslint rules require type information. What enables it?",
        a: [
        "parserOptions.project pointing at the tsconfig so the parser can build a type-aware AST for the rules",
        "tsconfig.json with strict: true, which lifts additional rule support inside the type-aware plugin set",
        "A Babel preset that enables TypeScript transforms; without it, type-aware rules silently downgrade to no-ops",
        "Prettier integration via eslint-plugin-prettier, which feeds Prettier's AST back to ESLint rules at run time",
      ],
        correct: 0,
      },
    {
        q: "Flat config (eslint.config.js) replaces:",
        a: [
        "Prettier configs such as .prettierrc, unifying both tools under a single JavaScript-based configuration file",
        ".eslintrc files with a JS-based configuration model that is loaded as a regular module at startup time",
        "tsconfig.json, since flat config can configure both ESLint rules and TypeScript compiler options together",
        "package.json scripts, which flat config supersedes by declaring lint commands inline in the config module",
      ],
        correct: 1,
      },
    {
        q: "What does --fix do?",
        a: [
        "Re-installs ESLint and its plugins, repairing any corrupted node_modules in the linted project directory",
        "Applies autofixers from rules that support them, then re-lints the changed files to detect new issues",
        "Rewrites tsconfig.json based on detected issues, adjusting compiler options to silence the failing rules",
        "Runs Prettier on the linted files as a post-processing step, ensuring formatting is consistent on save",
      ],
        correct: 1,
      },
    {
        q: "A rule complains about unused vars 'no-unused-vars'. In TS projects you should:",
        a: [
        "Disable the rule globally, since unused variables are common in TS during incremental development cycles",
        "Disable the base rule and enable @typescript-eslint/no-unused-vars instead for TS-aware behavior tracking",
        "Add // @ts-ignore comments to silence the warning on a per-line basis throughout the entire codebase",
        "Use any[] for the parameters in question, which tricks the rule into not flagging them as unused at all",
      ],
        correct: 1,
      },
    {
        q: "Prettier disagreements between team members are best handled by:",
        a: [
        "Bikeshedding in PR review comments, letting each reviewer enforce their preferred formatting on each PR",
        "Committing a .prettierrc and enforcing it in CI or via a pre-commit hook so settings are not per-developer",
        "Per-file overrides via inline pragma comments, letting each file set its own formatting preferences locally",
        "Letting each editor decide its own formatting on save, since modern editors normalize on commit anyway",
      ],
        correct: 1,
      },
    {
        q: "A common pitfall with prettier-plugin-tailwindcss is:",
        a: [
        "It re-orders class names; if your CSS depends on specificity from class order, behavior can shift subtly",
        "It conflicts with TypeScript, throwing parse errors on any .ts file that contains Tailwind utility classes",
        "It removes class names that look unused, similar to how tree-shaking eliminates unreferenced exports today",
        "It does not work in JSX files at all, since the plugin only supports HTML templates and Vue single-file components",
      ],
        correct: 0,
      },
    {
        q: "Which is NOT a typical reason to keep ESLint despite using Prettier?",
        a: [
        "Catch logical bugs such as no-unused-vars or no-shadow, which Prettier does not check at all since formatting only",
        "Enforce TS-aware rules such as no-floating-promises, requiring type information the formatter never reads",
        "Format code consistently across the entire codebase, a job Prettier handles canonically without ESLint needed",
        "Project-specific conventions such as import sort order or naming rules, which Prettier deliberately does not enforce",
      ],
        correct: 2,
      },
  ],

  // 364 — Iran — Bundlers
  "364": [
    {
        q: "Which bundler is best known for library authoring with cleanest ESM output?",
        a: [
        "webpack, an extensible loader-and-plugin pipeline configurable for almost any output shape and target",
        "Rollup, which emits per-entry bundles by walking the import graph and inlining shared module scope",
        "Browserify, which composes the bundle through a streaming transform pipeline driven from one entry",
        "Parcel, a zero-config tool with a worker pool that auto-detects asset types and transformers per file",
      ],
        correct: 1,
      },
    {
        q: "esbuild's speed advantage primarily comes from:",
        a: [
        "Skipping minification entirely so output bundles are produced as fast as the underlying AST can emit",
        "Being written in Go with heavy parallelism and a tight, allocation-aware AST parser implementation",
        "Caching aggressively between builds so subsequent runs reuse previously emitted modules whenever possible",
        "Running on the GPU to parallelize parsing and transformation across thousands of concurrent shader cores",
      ],
        correct: 1,
      },
    {
        q: "Vite uses which dual strategy?",
        a: [
        "Webpack for development and Rollup for production builds, switching between them at runtime as needed",
        "esbuild for dev (fast transforms, native ESM in browser) and Rollup for production builds emitted",
        "Snowpack for development mode and esbuild for production builds, layered through a plugin system",
        "SWC for both development and production builds, unified under a single Rust-based toolchain implementation",
      ],
        correct: 1,
      },
    {
        q: "Which optimization removes dead code based on static import/export shape?",
        a: [
        "Tree shaking, which drops exports the importer graph never references in any reachable code path",
        "Code splitting, which carves the graph into chunks and lazy-loads each on demand at the call site",
        "Minification, which rewrites identifiers and folds expressions to shrink the final emitted bundle",
        "Module Federation, which lets a host pull remote modules from independent builds at runtime today",
      ],
        correct: 0,
      },
    {
        q: "Why might tree shaking fail to remove code?",
        a: [
        "Side effects at module top level (or sideEffects: true) keep modules included in the resulting bundle",
        "ES modules do not allow tree shaking in any form due to live binding semantics on imported references",
        "Minifier limitations prevent it from eliminating unused exports even when bundlers correctly mark them",
        "Source maps prevent it, since the mapping table requires every original symbol to remain in the output",
      ],
        correct: 0,
      },
    {
        q: "webpack 'splitChunks' aims to:",
        a: [
        "Minify code by deduplicating function bodies and shared string literals across the emitted output bundle",
        "Extract common dependencies into shared chunks to avoid duplication and improve cross-route caching",
        "Tree-shake CSS imports by removing unused selectors from the final stylesheets emitted with the bundle",
        "Pre-render HTML for static-site generation pipelines that emit one HTML file per route at build time",
      ],
        correct: 1,
      },
    {
        q: "Rollup's chunking, by default, prefers:",
        a: [
        "One chunk per dynamic import boundary, plus shared chunks for code referenced by multiple entry points",
        "A single mega bundle emitted as one file, regardless of the number of dynamic imports in the input graph",
        "Per-file chunks always, with one output file produced for every source file processed during the build",
        "No chunks; everything is inlined into a single bundle without any split points or shared chunk extraction",
      ],
        correct: 0,
      },
    {
        q: "SWC vs Babel:",
        a: [
        "Both run only on Node and use the same underlying parser, differing only in their command-line interface flags",
        "SWC is written in Rust with a similar plugin model, but is significantly faster than Babel in practice",
        "Babel is generally faster than SWC but less featureful, lacking some of the more recent JS proposal support",
        "Babel emits binary while SWC emits JavaScript text, a fundamental difference in their output format approach",
      ],
        correct: 1,
      },
    {
        q: "Source maps map:",
        a: [
        "Compiled output positions back to original source positions for debugging through the original sources",
        "Source files to git commits, allowing the debugger to jump from a source line to the commit that introduced it",
        "JavaScript to WebAssembly when wasm-pack or similar tools emit a debug build with full mapping support enabled",
        "CSS class names to JS identifiers when using CSS Modules, helping debuggers display the original class names",
      ],
        correct: 0,
      },
    {
        q: "Which is NOT a build-time optimization?",
        a: [
        "Scope hoisting, which flattens module wrappers into the surrounding scope to reduce function call overhead",
        "Module concatenation, which merges multiple modules into a single output module to enable better minification",
        "Service worker activation, which swaps the controlling worker over once a client has released its old script",
        "Constant folding and dead code elimination, both standard compile-time passes performed by modern bundlers today",
      ],
        correct: 2,
      },
  ],

  // 368 — Iraq — Code splitting, dynamic imports, lazy loading
  "368": [
    {
        q: "React.lazy(() => import('./X')) typically:",
        a: [
        "Pre-fetches the chunk at application startup so the component is ready when first rendered",
        "Triggers a code split; suspends the component on first render until the chunk has loaded",
        "Replaces useEffect for lazy-mounting work, deferring the component's effects to the next tick",
        "Skips bundling the imported module entirely, fetching the source file directly at runtime instead",
      ],
        correct: 1,
      },
    {
        q: "What does Suspense around a React.lazy import do?",
        a: [
        "Errors out immediately if the chunk fails to load, propagating the failure to the nearest error boundary",
        "Renders the configured fallback element while the chunk's promise is still in pending state at render",
        "Skips hydration entirely for the wrapped subtree, letting the chunk hydrate independently on demand",
        "Re-renders parent components above the boundary so they observe the lazy component's loading state",
      ],
        correct: 1,
      },
    {
        q: "Route-based splitting in Next.js:",
        a: [
        "Bundles every page together into a single combined bundle that all routes share at first paint time",
        "Creates a per-route chunk; visiting /a only loads /a's JavaScript plus the shared dependency chunks",
        "Disables tree shaking on a per-route basis, since each route's chunk includes only its own imports",
        "Requires manual import statements at the route level to opt each route into the per-route chunking",
      ],
        correct: 1,
      },
    {
        q: "Prefetching a lazy chunk on idle is best done with:",
        a: [
        "setTimeout(..., 5000) as a fixed delay, hoping that five seconds is enough for the user to settle in",
        "requestIdleCallback, or framework-provided prefetch hints such as next/link prefetch in Next.js apps",
        "Service worker eager caching only — letting the SW cache the chunk on install before the page even loads",
        "DOM mutation observers configured to watch for any DOM activity that might indicate the user has paused",
      ],
        correct: 1,
      },
    {
        q: "Why might too much code splitting hurt performance?",
        a: [
        "Critical CSS gets fragmented across chunks, so above-the-fold paint stalls on extra style requests",
        "Many tiny chunks lead to HTTP overhead, sequential waterfalls, and increased main-thread jank on load",
        "Initial HTML must inline a larger import map that the browser parses before any chunk can load",
        "Shared vendor code duplicates across many small chunks, inflating total bytes shipped to each client",
      ],
        correct: 1,
      },
    {
        q: "Magic comments like /* webpackChunkName: 'admin' */ are used to:",
        a: [
        "Compile faster by skipping the bundler's parser for the marked import expression and dependencies",
        "Name dynamic-import chunks for clearer build output and grouping of related imports into one chunk",
        "Mark the code following the comment as side-effect-free, allowing the bundler to drop it if unused",
        "Disable splitting at the marked import, forcing the bundler to inline the chunk into the parent bundle",
      ],
        correct: 1,
      },
    {
        q: "import('./mod') vs static import './mod':",
        a: [
        "Identical at build time and at runtime — the two forms compile down to the same module loading call",
        "Dynamic import is async, returns a Promise, and typically becomes a separate chunk in bundler output",
        "Dynamic is synchronous but lazy, deferring evaluation until the imported binding is first read at runtime",
        "Static import is always async and returns a Promise that resolves to the namespace once loading is done",
      ],
        correct: 1,
      },
    {
        q: "When does code splitting reduce LCP?",
        a: [
        "Always, regardless of which JavaScript was moved out of the initial bundle and which was kept in it",
        "When critical render-path JS moves out of the initial bundle without delaying above-the-fold content",
        "Only when CSS is split too, since otherwise the initial CSS payload dwarfs any JavaScript bundle savings",
        "When using webpack 4, since later versions of webpack deliberately undid the code splitting wins for LCP",
      ],
        correct: 1,
      },
    {
        q: "React.lazy supports:",
        a: [
        "Only default exports — use a re-export pattern to wrap a named export into a default for React.lazy",
        "Named exports natively, via a second argument that selects which named export to load from the module",
        "Both equally — React.lazy accepts a module specifier and resolves either the default or a named export",
        "Neither — React.lazy works exclusively with React's own internal component registry rather than imports",
      ],
        correct: 0,
      },
    {
        q: "Which is NOT a typical lazy-loading target?",
        a: [
        "Heavy admin panels that are rarely visited by most users and benefit from being kept out of initial load",
        "Modal contents shown only after a user clicks a button to open the modal, deferred until the click happens",
        "Inline scripts blocking the first paint, which by definition must run before paint and cannot be deferred",
        "Marketing pages off the hot path of the typical authenticated-user navigation flow through the application",
      ],
        correct: 2,
      },
  ],

  // 682 — Saudi Arabia — Babel
  "682": [
    {
        q: "@babel/preset-env's main job is:",
        a: [
        "Transpiling JSX expressions into createElement calls, which is otherwise off in the default Babel config",
        "Selectively transpiling syntax/features down to the project's browserslist targets and nothing more",
        "Typechecking the source for type errors before emitting JavaScript output, similar to tsc's role here",
        "Bundling multiple JavaScript files into a single output, replacing the need for a separate bundler tool",
      ],
        correct: 1,
      },
    {
        q: "useBuiltIns: 'usage' (with core-js) does what?",
        a: [
        "Imports the entire polyfill bundle into every output file, regardless of which features the file uses",
        "Per-file analyzes which polyfills are referenced by the source and imports only those required modules",
        "Disables polyfills entirely and relies on the runtime to provide every needed built-in on its own here",
        "Polyfills only Promise, since it is the most commonly missing built-in across the target browser matrix",
      ],
        correct: 1,
      },
    {
        q: "Why is @babel/plugin-transform-runtime often used in libraries?",
        a: [
        "It significantly speeds up Babel by parallelizing helper emission across multiple worker threads at build",
        "It avoids polluting the global scope, injecting helpers and polyfills via @babel/runtime imports per file",
        "It strips comments from the output, reducing bundle size by removing developer-facing documentation strings",
        "It enables minification of the helpers emitted by Babel, since otherwise the minifier cannot touch them safely",
      ],
        correct: 1,
      },
    {
        q: "Babel parse → transform → print pipeline corresponds to:",
        a: [
        "@babel/parser → plugins/presets visiting the AST → @babel/generator, which prints the result back out",
        "lex → parse → emit — the three classical phases of any compiler frontend, mirrored exactly in Babel today",
        "tokenize → compile → emit, a three-phase pipeline where compilation happens on a fully tokenized stream first",
        "fetch → cache → run, where Babel fetches sources, caches transformations, and runs the output in one pass",
      ],
        correct: 0,
      },
    {
        q: "Browserslist's role with Babel:",
        a: [
        "Selects which bundler Babel hands its output off to once transpilation has finished and emit is complete",
        "Declares target browser ranges; preset-env reads it to decide what to transpile and which polyfills to add",
        "Selects test browsers for the project's test runner, e.g. Karma or Jest, when running browser-based test suites",
        "Manages package versions across the project's dependency graph, similar to npm-shrinkwrap.json files in older",
      ],
        correct: 1,
      },
    {
        q: "Babel vs TypeScript compiler for type-stripping:",
        a: [
        "Babel performs full TypeScript type checking, so a separate tsc invocation is unnecessary for type safety",
        "Babel strips TS syntax without type checks; tsc (--noEmit) is still needed for actual type safety guarantees",
        "tsc and Babel are interchangeable for any TypeScript project; the choice is purely a preference for tooling",
        "Babel cannot process TypeScript source at all and requires the developer to compile through tsc beforehand",
      ],
        correct: 1,
      },
    {
        q: "Why does ordering of presets/plugins matter?",
        a: [
        "It does not — Babel applies plugins and presets in a deterministic order independent of how they are listed",
        "Plugins run before presets; plugins in listed order, presets in reverse — later transforms see earlier output",
        "Only when minifying, since the minifier needs to see plugins applied in a specific order to drop dead code",
        "Only for JSX transforms, where the JSX plugin must run before any other plugin that walks the resulting tree",
      ],
        correct: 1,
      },
    {
        q: "core-js is:",
        a: [
        "Babel itself, the central JavaScript transformation engine that performs all of Babel's runtime work for the user",
        "A modular polyfill library that Babel can pull from to fill missing built-ins in the targeted runtime environments",
        "A bundler that combines core-js modules into a single JavaScript file optimized for the requested browser targets",
        "A package manager designed to manage Babel plugins and presets across multi-package monorepo configurations alike",
      ],
        correct: 1,
      },
    {
        q: "When targeting modern browsers only, you might:",
        a: [
        "Keep preset-env at its default settings, which target ES5 baseline compatibility across legacy browser versions",
        "Set targets like 'defaults and supports es6-module' to avoid unnecessary down-transpilation of modern syntax",
        "Disable Babel entirely and ship the original source code to the browser, since modern engines handle it natively",
        "Use Babel runtime exclusively without preset-env, since the runtime polyfills cover everything modern browsers need",
      ],
        correct: 1,
      },
    {
        q: "Which is NOT something Babel typically does well?",
        a: [
        "JSX transforms, where Babel rewrites JSX syntax into createElement or jsx() runtime function calls per the config",
        "TypeScript syntax stripping, removing type annotations and emitting plain JavaScript with no type checking attached",
        "Cross-file type inference and checking, which requires reading every source file's types and reasoning about them",
        "Decorator transforms in the legacy form (experimentalDecorators), which Babel has supported for many years now",
      ],
        correct: 2,
      },
  ],

  // 784 — UAE — Module Federation
  "784": [
    {
        q: "Module Federation lets you:",
        a: [
        "Split a build into chunks at build time, which can then be loaded on demand by the same single application",
        "Load modules from another, independently-deployed build at runtime via a remoteEntry.js manifest URL",
        "Replace server-side rendering with a federated runtime rendering layer for distributed component delivery",
        "Bundle CSS faster than traditional bundlers by federating style sheets across multiple build pipelines and outputs",
      ],
        correct: 1,
      },
    {
        q: "Shared dependencies in MF aim to:",
        a: [
        "Force every application participating in the federation to use the exact same version of every shared dep",
        "Avoid duplicate libraries (e.g. React) across host and remotes via a shared scope with version negotiation",
        "Disable tree shaking on shared modules so the runtime can hot-swap them across federated applications later",
        "Speed up linting by sharing the eslint configuration across host and remote builds at the federation level",
      ],
        correct: 1,
      },
    {
        q: "remoteEntry.js is:",
        a: [
        "A polyfill that provides Module Federation runtime support in browsers that lack native dynamic imports today",
        "A small manifest exposing the remote's module map, fetched at runtime by the host on its first reference",
        "The user's application code, served from the remote and loaded directly into the host's main bundle on startup",
        "A service worker that intercepts requests to the remote and serves federated modules from a local cache layer",
      ],
        correct: 1,
      },
    {
        q: "A key risk of MF micro-frontends:",
        a: [
        "Independent deploys breaking consumers due to runtime contract drift between host and remote module shapes",
        "Smaller bundle sizes than monolithic builds, which leave less room for analytics, telemetry, and tracing snippets",
        "Build time decreases dramatically due to federation, leaving CI pipelines underutilized across the engineering team",
        "Forced same version of every dependency across host and remotes, removing flexibility in dependency upgrade timing",
      ],
        correct: 0,
      },
    {
        q: "Host vs remote in Module Federation:",
        a: [
        "Both are the same role, with the host/remote labels being purely cosmetic naming distinctions in the config",
        "Host consumes modules from remotes; a build can be both at once (bidirectional federation across applications)",
        "Only hosts can share dependencies in the shared scope; remotes consume what the host has chosen to provide for them",
        "Remotes cannot also be hosts, since the federation graph is required to be acyclic by the webpack runtime today",
      ],
        correct: 1,
      },
    {
        q: "Sharing React as a singleton means:",
        a: [
        "Only one React instance exists across host and remotes; required for hooks and Context to work as expected",
        "React is duplicated across host and remotes for safety, with each copy operating on its own internal fiber tree",
        "Each remote gets its own copy of React loaded lazily, with hooks state isolated to the remote's render tree only",
        "React is bundled with the service worker so it can be cached aggressively and shared across federated applications",
      ],
        correct: 0,
      },
    {
        q: "Eager sharing vs lazy sharing:",
        a: [
        "Eager: shared module loaded with the host bundle; lazy: loaded on demand when first consumed by the federated code",
        "Eager sharing is deprecated and lazy is the only supported mode in current versions of the Module Federation plugin",
        "Lazy sharing is functionally identical to eager sharing — the choice is purely a style preference for tooling teams",
        "Eager sharing loads only on idle, deferring the shared module's evaluation until requestIdleCallback fires for the page",
      ],
        correct: 0,
      },
    {
        q: "Which is NOT typically true about Module Federation?",
        a: [
        "Originated in webpack 5 as a runtime mechanism for loading code from other, independently-deployed builds at runtime",
        "Enables independent deploys of micro-frontends, so teams can ship features without coordinating release windows always",
        "Eliminates the need for any contract testing across teams, since runtime federation guarantees compatibility on its own",
        "Supports type sharing across federated boundaries via auxiliary tools such as type federation packages for TypeScript",
      ],
        correct: 2,
      },
    {
        q: "Versioning strategy for shared deps:",
        a: [
        "Never specify versions in the shared config and let webpack pick whichever version it happens to load at runtime today",
        "Use semver ranges in the 'shared' configuration so the runtime picks the highest compatible singleton across builds",
        "Pin to exact versions only, since any version drift between host and remotes can cause subtle runtime failures later",
        "Use only major versions in the shared range, ignoring minor and patch drift, since semver is unreliable in federation",
      ],
        correct: 1,
      },
    {
        q: "Authentication state across remotes is typically managed by:",
        a: [
        "Each remote independently, storing its own session token in localStorage and reading it directly on first render now",
        "A shared module, event bus, or host context — co-design contracts between host and remotes to share auth state safely",
        "Mandating that all federated applications run on the same domain, allowing cookies to be shared across the federation",
        "Local storage races where each remote writes its own session, hoping the last-writer-wins outcome is acceptable in flow",
      ],
        correct: 1,
      },
  ],

  // 634 — Qatar — SSR (Next.js, Nuxt) and hydration
  "634": [
    {
        q: "Why does SSR improve perceived performance?",
        a: [
        "It avoids JavaScript entirely by rendering plain HTML on the server and never shipping any JS to the client",
        "The server renders HTML for fast first paint and SEO; JavaScript hydrates the interactivity layer later on",
        "It always reduces total payload because the server compresses the HTML more efficiently than a bundler can",
        "It eliminates CSS by inlining all styles into the HTML response, leaving nothing to download separately afterward",
      ],
        correct: 1,
      },
    {
        q: "Hydration mismatches happen when:",
        a: [
        "The server-rendered HTML differs from the client's first render output, breaking React's hydration assertions",
        "The browser is offline and the service worker serves a cached HTML response that the client cannot reconcile properly",
        "TypeScript is enabled in the project, since TS occasionally inserts type-only artifacts that diverge on each render",
        "CSS is purged at build time, since purged CSS triggers a re-render on the client that diverges from the server output",
      ],
        correct: 0,
      },
    {
        q: "Next.js App Router's React Server Components:",
        a: [
        "Always run in the browser, just like client components, and use the same React.lazy mechanism for code splitting",
        "Run on the server (or build), can render alongside client components, and don't ship their code to the client",
        "Are the same as getServerSideProps, which was renamed to React Server Components without semantic changes",
        "Are deprecated in newer Next.js releases in favor of fully client-side rendering with selective hydration on idle",
      ],
        correct: 1,
      },
    {
        q: "ISR (Incremental Static Regeneration) in Next.js:",
        a: [
        "Serves stale pages indefinitely, with no mechanism to refresh the cached output until the next full deployment",
        "Serves pre-rendered pages and regenerates them on a configurable revalidate interval or via on-demand triggers",
        "Skips static generation entirely and falls back to per-request rendering on every page load by all visitors",
        "Is the same as SSR per request, with the rendered output being thrown away after each response is sent back",
      ],
        correct: 1,
      },
    {
        q: "Streaming SSR aims to:",
        a: [
        "Delay everything until the full HTML response is ready, then send it in one go to minimize round-trip count",
        "Flush HTML chunks progressively (with Suspense) so above-the-fold content arrives sooner than the full document",
        "Use WebSockets exclusively for delivering HTML to the client, replacing the standard HTTP response model entirely",
        "Bypass hydration entirely by streaming pre-hydrated DOM trees directly to the browser via a binary protocol",
      ],
        correct: 1,
      },
    {
        q: "TTI (time to interactive) is typically gated by:",
        a: [
        "How fast the server renders the initial HTML response, since the client cannot become interactive before that arrives",
        "How quickly the page finishes hydrating and main-thread work clears so user interactions can be handled responsively",
        "Image weight only, since the browser cannot become interactive until every image on the page has finished decoding",
        "CSS specificity, since complex selectors slow down style recalculation and block interactivity for the user on load",
      ],
        correct: 1,
      },
    {
        q: "Why is using Date.now() or Math.random() at render risky for SSR?",
        a: [
        "It is slow, since computing the current time and random values requires multiple system calls per render pass each",
        "It can produce different output on server vs client, causing hydration mismatches when the values fail to align there",
        "It throws in Node, since Date.now() and Math.random() are unavailable in server-side rendering environments today",
        "It blocks rendering because each call requires a synchronous round trip to a centralized time and entropy service",
      ],
        correct: 1,
      },
    {
        q: "Selective/Partial hydration trades off:",
        a: [
        "Slower time-to-interactive for better visuals, since the layout pass is deferred until each island has fully hydrated",
        "Hydrates parts of the page on interaction or visibility (islands), reducing the JavaScript work performed eagerly",
        "Always hydrates the entire tree synchronously, even when only a small interactive section actually needs to be live",
        "Skips JavaScript entirely on the client and falls back to plain HTML rendering with no interactivity at all on page",
      ],
        correct: 1,
      },
    {
        q: "What does Next.js mean by 'use client'?",
        a: [
        "A directive marking a file as a client component (uses state, effects, or browser APIs not safe on the server)",
        "An optimization hint to the bundler that the marked file should be preloaded eagerly during initial page render",
        "A no-op directive retained for backward compatibility with older Next.js versions, with no current behavior at all",
        "A deprecated alias for the older 'use strict' directive, kept around to avoid breaking projects still using it today",
      ],
        correct: 0,
      },
    {
        q: "Which is NOT a benefit of SSR?",
        a: [
        "Better SEO via crawlable HTML, since search engines see the full page content without executing any JavaScript first",
        "Faster first content paint, since the browser can paint as soon as the server's HTML response begins to arrive on wire",
        "Eliminates the need for client-side JavaScript entirely for any interactive application, regardless of feature complexity",
        "Easier social media link previews, since crawlers fetch the SSR-rendered HTML and find OG tags filled in correctly there",
      ],
        correct: 2,
      },
  ],

  // 414 — Kuwait — Deno
  "414": [
    {
        q: "Deno's permission model:",
        a: [
        "Mirrors Node's model — full file, network, and environment access by default with no opt-in required ever",
        "Denies file/network/env access by default; explicit flags like --allow-net are required to grant any access",
        "Uses Linux capabilities to sandbox processes at the kernel level, similar to how container runtimes do it today",
        "Locks down only at runtime via dynamic permission prompts, with no flag-based control at startup of the process",
      ],
        correct: 1,
      },
    {
        q: "Imports in Deno can be:",
        a: [
        "Only npm packages installed through a deno-equivalent of npm install, mirroring Node's resolution model exactly",
        "URL-based ESM (https://...) with optional import maps and npm: specifiers for npm package interoperability layers",
        "Only relative paths within the project tree, since Deno deliberately forbids importing from arbitrary URLs at runtime",
        "Only via require() calls, since Deno does not natively support the ES modules import syntax in user-level source code",
      ],
        correct: 1,
      },
    {
        q: "How does Deno handle TypeScript?",
        a: [
        "It needs a separate tsc step before running, since Deno's runtime only accepts pre-compiled JavaScript files for execution",
        "It runs .ts files directly with built-in type checking and transpilation via swc, with no separate build step required",
        "Only via Babel as an external preprocessor, which is the recommended workflow per the official Deno documentation pages",
        "Only via esbuild as a preprocessor; Deno's own runtime does not understand TypeScript syntax without external tooling",
      ],
        correct: 1,
      },
    {
        q: "Equivalent of node_modules in Deno:",
        a: [
        "A global cache of remote modules keyed by URL; a lockfile pins the cryptographic integrity of each cached entry",
        "The same node_modules folder, since Deno reuses Node's module resolution model across the entire dependency graph",
        "A SQLite database in the user's home directory that stores cached modules indexed by content hash for deduplication",
        "There is no caching at all — Deno fetches every imported URL on each run, similar to a browser's network behavior",
      ],
        correct: 0,
      },
    {
        q: "Deno's std library:",
        a: [
        "Is Node's standard library unchanged, with every Node module available via the same require() and import paths",
        "A curated set of audited modules at deno.land/std (or jsr.io) — opt-in by importing the URL of the desired module",
        "Does not exist; Deno deliberately omits any standard library to keep the runtime as minimal as possible at startup",
        "Ships only with Deno Deploy, the hosted runtime, and is unavailable when running Deno locally on a developer machine",
      ],
        correct: 1,
      },
    {
        q: "Deno's APIs lean toward:",
        a: [
        "Web standards (fetch, ReadableStream, Worker) in the runtime, mirroring browser APIs for cross-platform JavaScript code",
        "Custom non-standard names that diverge from both browser and Node conventions, requiring developers to learn fresh names",
        "Identical Node APIs across the runtime surface area, so existing Node code can run on Deno without any modifications today",
        "POSIX-only APIs surfaced as JS bindings, similar to how older runtimes wrapped libc directly through their FFI mechanism",
      ],
        correct: 0,
      },
    {
        q: "How can Deno import npm packages?",
        a: [
        "Not at all — Deno is fundamentally incompatible with npm's package model and there is no migration path between them",
        "Via npm: specifiers like npm:react@18, or via Node compatibility mode for projects with an existing node_modules folder",
        "Only after publishing the npm package to the JSR registry first, since Deno cannot consume packages directly from npm",
        "By converting the npm package to ESM manually before each import, which the runtime cannot do on its own behalf today",
      ],
        correct: 1,
      },
    {
        q: "Deno's testing:",
        a: [
        "Requires Jest installed as a separate dependency, since Deno does not ship with any built-in test runner functionality",
        "Built-in via 'deno test'; uses the Deno.test() API and assert helpers from the std module for writing assertions",
        "Only supports Mocha as the test runner of choice, configured via a special deno.json field that points to a Mocha config",
        "No native testing support is available, so developers must integrate with external test runners and supply their own harness",
      ],
        correct: 1,
      },
    {
        q: "Compared to Node, Deno's stability story emphasizes:",
        a: [
        "Stability of internal APIs across versions, with a strong commitment to never breaking internal module-loading interfaces",
        "Web-platform compatibility and per-permission security as core design principles baked into the runtime from the start",
        "C++ addons via N-API as a primary extension mechanism, with stable ABI guarantees across versions of the Deno runtime",
        "A single global require() that works identically to Node's, providing a familiar entry point for migrating CJS code today",
      ],
        correct: 1,
      },
    {
        q: "Which is NOT generally a Deno feature out of the box?",
        a: [
        "Built-in fmt and lint tools, runnable as 'deno fmt' and 'deno lint' without any additional dependencies installed first",
        "Bundled workspace/install for npm-like trees with zero setup that mirror npm exactly, including identical lockfile format",
        "Built-in test runner accessible via 'deno test', with no need to add a separate testing dependency to the project tree",
        "URL-based dependencies that can be imported directly from any HTTPS URL, without first installing them as packages locally",
      ],
        correct: 1,
      },
  ],

  // 048 — Bahrain — Node streams, backpressure, Buffer
  "048": [
    {
        q: "Backpressure refers to:",
        a: [
        "CPU throttling under load, when the OS scheduler reduces a process's allotted time slices to manage contention",
        "A downstream consumer signaling 'pause' so upstream producers do not overwhelm it with too much data at once",
        "Garbage collection pressure, where the heap fills faster than the collector can reclaim space across each pass",
        "Network packet loss caused by congestion at routers along the path between the client and the origin server here",
      ],
        correct: 1,
      },
    {
        q: "stream.pipeline vs piping with .pipe():",
        a: [
        "pipeline correctly propagates errors and end events across the chain; .pipe() does not handle them uniformly",
        "Identical behavior — both forms produce the same propagation of errors and termination events down the chain",
        ".pipe is the modern replacement for stream.pipeline, which has been deprecated in newer Node versions today",
        "pipeline only works on object-mode streams, while .pipe() is the only option for buffer or string mode streams",
      ],
        correct: 0,
      },
    {
        q: "A Transform stream:",
        a: [
        "Reads only — Transform streams are a subclass of Readable that filter data from an underlying source stream",
        "Reads and writes; transforms input chunks into output chunks (e.g. gzip compression, JSON parsers, encoders)",
        "Writes only — Transform streams accept data from an upstream producer but produce nothing themselves at all",
        "Buffers all data in memory before emitting anything to downstream consumers, which is why it differs from Duplex",
      ],
        correct: 1,
      },
    {
        q: "highWaterMark determines:",
        a: [
        "Process priority, with a higher value indicating higher OS scheduling priority for the Node process at runtime",
        "The internal buffer size at which a writable stream signals backpressure (write returns false to the producer)",
        "OS file descriptor limits, which Node uses to bound the number of open files a stream-heavy app may hold open",
        "CPU affinity for the streaming worker, pinning streaming operations to a specific core for predictable throughput",
      ],
        correct: 1,
      },
    {
        q: "Object mode in streams:",
        a: [
        "Streams emit JavaScript objects (not buffers or strings); each push is one object regardless of its byte size",
        "Slower than buffer mode, since the engine must perform additional checks to validate each object on every push",
        "Disallowed inside stream.pipeline, since object-mode streams cannot participate in piped chains under the spec",
        "Same as flowing mode — the two are aliases retained for backward compatibility with older versions of Node today",
      ],
        correct: 0,
      },
    {
        q: "Buffer.from(str, 'utf8') vs Buffer.allocUnsafe(n):",
        a: [
        "Both initialize memory before returning the buffer, so the consumer never sees uninitialized contents either way",
        "from copies/encodes a string; allocUnsafe returns uninitialized memory, faster but may contain stale data inside",
        "Identical APIs that exist only for naming preference; both initialize memory with the same zero-fill behavior in V8",
        "allocUnsafe is deprecated and removed from modern Node, so Buffer.from is the only valid way to construct buffers",
      ],
        correct: 1,
      },
    {
        q: "Readable.from(iterable) is useful when:",
        a: [
        "You want a stream from an async generator or iterable for composition with stream.pipeline downstream consumers",
        "It is only suitable for files, since Readable.from internally opens a file descriptor for each iteration step taken",
        "It is only suitable for network sockets, since Readable.from is implemented on top of the socket-handling code path",
        "It is deprecated in current Node releases in favor of the older Readable subclass-based approach to stream creation",
      ],
        correct: 0,
      },
    {
        q: "Why is consuming an HTTP response with res.on('data') and JSON.parse fragile?",
        a: [
        "It is perfectly safe in practice and is the canonical pattern recommended by the Node.js docs for HTTP responses",
        "You must handle backpressure, errors, max size, and chunk assembly; libraries (or for-await-of) are much safer here",
        "JSON.parse cannot handle UTF-8 encoded text, so multi-byte characters from streaming responses can crash the parser",
        "HTTP responses cannot be streamed in Node, since the IncomingMessage API always buffers the body before emitting it",
      ],
        correct: 1,
      },
    {
        q: "What does stream.compose() do?",
        a: [
        "Composes multiple streams into a single Duplex stream as one unit, similar to how pipeline chains them together",
        "Concatenates two strings produced by readable streams, providing a string-mode equivalent of stream.pipeline today",
        "Converts an object-mode stream into a buffer-mode stream by serializing each emitted object to a JSON byte sequence",
        "Pipes an HTTP response to a file on disk, with built-in path handling and automatic close-on-completion semantics",
      ],
        correct: 0,
      },
    {
        q: "Which is NOT a stream type in Node?",
        a: [
        "Readable, the base class for streams from which consumers can pull data via .on('data') or the iterator protocol",
        "Writable, the base class for streams that accept data via .write() and emit drain events when their buffers empty",
        "Duplex, a combined readable + writable stream where read and write halves operate independently on the same instance",
        "Reentrant, a stream type that allows multiple concurrent reads from different consumers without synchronization issues",
      ],
        correct: 3,
      },
  ],

  // 512 — Oman — Node event loop internals (libuv)
  "512": [
    {
        q: "Order of libuv phases is approximately:",
        a: [
        "timers → pending callbacks → idle/prepare → poll → check → close, in this fixed iteration order",
        "poll → timers → check → close → idle, with each loop iteration starting from the poll phase always",
        "check → close → timers → poll → pending callbacks, repeated until no events remain in the loop today",
        "Arbitrary per platform — the libuv specification leaves the phase order up to each implementation",
      ],
        correct: 0,
      },
    {
        q: "setImmediate vs setTimeout(fn, 0):",
        a: [
        "Identical — both schedule the callback to run after the current operation completes on the same phase",
        "setImmediate runs in the check phase; setTimeout(0) runs in timers; relative order depends on context",
        "setImmediate is faster than setTimeout(0) in every scenario regardless of where the call originated from",
        "setTimeout(0) does not actually run, since libuv's timer phase requires a minimum delay of one millisecond",
      ],
        correct: 1,
      },
    {
        q: "process.nextTick callbacks:",
        a: [
        "Run after Promise microtasks, with each microtask flushed before any pending nextTick callbacks are drained",
        "Run before any other I/O after the current operation — can starve the loop if misused with deeply nested calls",
        "Are macrotasks, scheduled in the same phase as setImmediate callbacks but with slightly higher priority overall",
        "Run on idle only, when libuv has determined that no other phase has any pending work to perform on its queue",
      ],
        correct: 1,
      },
    {
        q: "Why does CPU-bound code block Node's event loop?",
        a: [
        "Node runs JS on a single thread with cooperative scheduling; libuv runs other phases only between JS callbacks",
        "It uses kernel preemption to interrupt long-running JS, which often fails when the V8 engine is in optimized code",
        "Garbage collection handles it transparently in the background, so blocking is usually limited to a few microseconds",
        "TypeScript overhead adds enough indirection to expose blocking that would otherwise be invisible in pure JavaScript",
      ],
        correct: 0,
      },
    {
        q: "Worker Threads in Node:",
        a: [
        "Are processes that run in a separate address space, communicating with the parent via standard IPC mechanisms",
        "Run JS in parallel threads with their own event loop, communicating via MessagePort or SharedArrayBuffer types",
        "Are deprecated in current Node releases in favor of the older cluster module for multi-core parallel execution",
        "Are the same thing as cluster workers, just renamed for clarity in the official Node documentation on threading",
      ],
        correct: 1,
      },
    {
        q: "libuv's thread pool default size:",
        a: [
        "1 by default, with each operation queued up sequentially behind any in-flight work on a single shared thread",
        "4 by default, configurable via the UV_THREADPOOL_SIZE environment variable up to a hard maximum at startup",
        "16 by default, which matches the typical thread count of modern server-class processors out of the factory line",
        "Matches CPU count automatically based on the number of logical cores reported by the operating system at startup",
      ],
        correct: 1,
      },
    {
        q: "Which work is offloaded to libuv's thread pool?",
        a: [
        "All JavaScript execution, which libuv parallelizes by sharding callbacks across the available worker threads",
        "Some filesystem, DNS, crypto, and user-bound work scheduled via uv_queue_work for blocking syscalls or compute",
        "Network I/O always, since sockets are inherently blocking and require dedicated threads to handle each connection",
        "Garbage collection only, which V8 runs on libuv's thread pool to avoid pausing the main JavaScript thread on GC",
      ],
        correct: 1,
      },
    {
        q: "Microtasks (Promise.then, queueMicrotask) in Node:",
        a: [
        "Run only at program exit, batched up into a single drain that occurs immediately before process termination",
        "Drain between each phase task (and between each nextTick batch), similar to the browser's microtask handling",
        "Run in libuv's thread pool, parallelizing microtask execution across the configured number of worker threads",
        "Are the same as process.nextTick callbacks, sharing the same queue and being interleaved in arrival order today",
      ],
        correct: 1,
      },
    {
        q: "Why might fs.readFile callbacks fire after a long-overdue setTimeout?",
        a: [
        "The timers phase precedes the poll phase, so a timer due now can run before pending I/O callbacks complete here",
        "fs is synchronous under the hood; its callbacks run from a tight polling loop that only fires between event loops",
        "Node prioritizes I/O always over timer events, so a long-overdue timer must wait until every I/O callback runs",
        "fs callbacks run in worker threads only, never on the main thread, so their delivery is independent of the timers",
      ],
        correct: 0,
      },
    {
        q: "Which is NOT true about the Node event loop?",
        a: [
        "Each iteration processes phases in a fixed order: timers, pending callbacks, poll, check, then close callbacks",
        "It uses libuv for cross-platform async I/O abstractions over kernel-specific syscalls like epoll, kqueue, and IOCP today",
        "It preempts long-running JavaScript automatically when a callback exceeds a configurable time budget per iteration",
        "process.nextTick has its own queue, separate from the Promise microtask queue and prioritized ahead of microtasks",
      ],
        correct: 2,
      },
  ],

  // 887 — Yemen — PM2 process management
  "887": [
    {
        q: "PM2 cluster mode:",
        a: [
        "Spawns multiple processes sharing a single TCP port via Node's cluster module on the same host machine",
        "Runs threads within one process, parallelizing CPU work using V8's built-in worker thread implementation",
        "Forks a new container per incoming request, similar to how serverless platforms isolate each request invocation",
        "Uses Docker Swarm under the hood to schedule worker processes across nodes in a clustered configuration setup",
      ],
        correct: 0,
      },
    {
        q: "pm2 reload vs pm2 restart:",
        a: [
        "Identical — both perform the same kill-and-respawn dance regardless of the cluster or fork mode the app uses",
        "reload performs a zero-downtime rolling restart in cluster mode; restart kills processes and respawns them all",
        "restart is zero-downtime while reload kills and respawns, which is the opposite of what most operators expect",
        "reload only refreshes the log file handles without restarting the process; restart is the only way to reload code",
      ],
        correct: 1,
      },
    {
        q: "ecosystem.config.js is:",
        a: [
        "An npm-specific configuration file that PM2 reads alongside package.json to determine which scripts to launch",
        "A declarative file describing apps, env, scripts, and deploy targets that PM2 reads at startup of the daemon",
        "A linter configuration file that PM2 uses to validate the project's source code before launching the application",
        "A webpack plugin that integrates PM2 with the bundler's hot module reloading mechanism during local development",
      ],
        correct: 1,
      },
    {
        q: "PM2 log aggregation:",
        a: [
        "Sends logs to an ELK stack by default, requiring an ELK cluster to be running before any PM2 daemon will start up",
        "Collects stdout/stderr of all managed processes; rotates via the pm2-logrotate module to keep file sizes bounded",
        "Skips stderr entirely and only captures stdout, since stderr is reserved for daemon-level diagnostics in the design",
        "Does not exist in PM2 — log handling must be configured separately via systemd journal or a third-party shipper here",
      ],
        correct: 1,
      },
    {
        q: "Why might one prefer systemd or Kubernetes over PM2 in production?",
        a: [
        "PM2 does not work reliably on Linux servers running mainstream distributions like Ubuntu, Debian, or RHEL today",
        "Container/orchestrator restart, supervision, health checks, and log shipping integrate with the underlying platform",
        "PM2 is significantly slower than systemd or Kubernetes at starting up new worker processes after a code deployment",
        "PM2 does not support Node 18+ in cluster mode, forcing users on modern Node versions to switch to other supervisors",
      ],
        correct: 1,
      },
    {
        q: "pm2 monit:",
        a: [
        "Live in-terminal dashboard of CPU/memory usage and recent log lines per process, useful for quick local debugging",
        "Sends metrics exclusively to Prometheus via a built-in exporter that PM2 starts alongside each managed application",
        "Generates flame graphs of the running application's CPU profile by injecting sampling hooks into the V8 inspector",
        "Triggers a deployment to a remote environment configured in ecosystem.config.js via the SSH transport mechanism",
      ],
        correct: 0,
      },
    {
        q: "Graceful shutdown with PM2:",
        a: [
        "Impossible — PM2 always uses SIGKILL to terminate worker processes, regardless of the configured stop signal value",
        "Send SIGINT/SIGTERM via pm2 stop; the app should listen for them and finish in-flight work before exiting cleanly",
        "Requires SIGKILL to be sent immediately, since worker processes cannot trap signals while inside the Node event loop",
        "Uses process.abort() under the hood, which terminates the process immediately without running any cleanup handlers",
      ],
        correct: 1,
      },
    {
        q: "PM2 cluster mode works with Node apps that:",
        a: [
        "Must use a custom port-sharing mechanism implemented in user code, since Node's cluster module is not supported here",
        "Listen on a port — Node's cluster module distributes incoming connections across the worker processes automatically",
        "Use Worker Threads only, since cluster mode is incompatible with the legacy single-process model for HTTP servers",
        "Use the Bun runtime instead of Node, since PM2's cluster mode has been ported exclusively to Bun in recent versions",
      ],
        correct: 1,
      },
    {
        q: "Which is NOT a typical PM2 feature?",
        a: [
        "Auto-restart on crash, configurable with a maximum restart count to avoid restart loops on persistent failures today",
        "Memory-limit restart via the --max-memory-restart flag, triggering a fresh worker when usage exceeds the threshold",
        "Deployment via SSH using the deploy configuration block in ecosystem.config.js to push code to remote target servers",
        "Blue/green rollouts that shift live traffic between two named slots once the new revision passes its health checks",
      ],
        correct: 3,
      },
    {
        q: "Why is per-process state risky under cluster mode?",
        a: [
        "It cannot be serialized into a form that the cluster module can replicate across worker processes at startup time",
        "Each worker has its own memory; in-memory sessions or caches do not share across workers without a backing store",
        "Cluster mode prohibits any in-process state, throwing a runtime error if a worker tries to allocate a module variable",
        "Workers share heap memory by default, so writing to per-worker state inadvertently mutates state in every sibling too",
      ],
        correct: 1,
      },
  ],

  // 400 — Jordan — Native addons (N-API / node-gyp)
  "400": [
    {
        q: "N-API's main advantage over V8 C++ APIs:",
        a: [
        "Faster execution at runtime due to direct unsynchronized access to V8's internal data structures from C++ code",
        "ABI stability — addons compile once and load across Node versions without needing a rebuild on each upgrade",
        "Pure JavaScript implementation that runs entirely in Node's main thread without any native compilation steps",
        "Async-only API surface that forbids synchronous functions, encouraging non-blocking patterns by construction",
      ],
        correct: 1,
      },
    {
        q: "node-gyp:",
        a: [
        "Runs JavaScript tests against a native addon's exposed surface area before publishing to npm at release time",
        "Cross-platform build tool that compiles native addons (binding.gyp → makefiles or MSBuild project files locally)",
        "Lints C++ source code in addon projects, applying standardized style rules before invoking the underlying compiler",
        "Packages compiled native addons into tarballs for distribution via npm, handling per-platform binary packaging",
      ],
        correct: 1,
      },
    {
        q: "node-addon-api is:",
        a: [
        "A separate runtime that replaces Node entirely when shipping addons, similar to how Deno replaces Node for some apps",
        "A header-only C++ wrapper over N-API providing ergonomic abstractions for addon authoring across multiple platforms",
        "A Rust crate published on crates.io that wraps Node's C API for use by Rust-based native addon authors directly",
        "A package manager dedicated to native addons, separate from npm and yarn, with its own dependency resolution rules",
      ],
        correct: 1,
      },
    {
        q: "napi-rs lets you:",
        a: [
        "Build native addons in Rust using N-API bindings, with auto-generated TypeScript declarations on the JS side",
        "Compile Rust source code to WebAssembly only, without producing native shared-library output for Node addon use today",
        "Use Rust to call V8's internal C++ API directly, bypassing the stable N-API surface for performance-sensitive code paths",
        "Skip ABI compatibility checks entirely so addons compiled against one Node version can load freely in any other version",
      ],
        correct: 0,
      },
    {
        q: "Why is async work in native addons typically done via:",
        a: [
        "Blocking on the JS thread, which is acceptable since native code runs at full speed without contention from JS execution",
        "napi_create_async_work / Napi::AsyncWorker so the main JS thread is not blocked while the native code is running",
        "Calling setImmediate inside the native callback to yield control back to the JS event loop after each native call exits",
        "Spawning child processes to run the native work in isolation from the main Node process, similar to clustering at runtime",
      ],
        correct: 1,
      },
    {
        q: "Thread-safe functions exist to:",
        a: [
        "Speed up synchronous work by batching multiple JS calls into a single native call across the language boundary today",
        "Call back into JS from a non-JS thread safely, serializing the callback onto the JS thread without thread-safety races",
        "Avoid garbage collection pauses in the JS heap by allocating callback contexts from a separate native arena allocator",
        "Implement the Atomics API at the addon level, allowing native code to participate in shared-memory atomic operations alike",
      ],
        correct: 1,
      },
    {
        q: "Prebuilt binaries (prebuild, prebuildify) help avoid:",
        a: [
        "Compiling C/C++ on every user's machine; ship per-platform builds via npm so install time stays fast and predictable",
        "License compliance issues that arise when shipping compiled binaries across jurisdictions with differing export controls",
        "Memory safety bugs in the addon source by replacing manually-written C++ with prebuilt and audited binary blobs at install",
        "Code signing requirements imposed by mobile platforms when distributing native code through their official app stores online",
      ],
        correct: 0,
      },
    {
        q: "Lifetime management in N-API uses:",
        a: [
        "Raw pointers manually, with the addon author responsible for freeing each allocation before returning to JavaScript code",
        "napi_value handles tied to a HandleScope; persistent references for cross-call lifetime across function invocations safely",
        "Garbage collection of C++ objects automatically, integrated with V8's mark-and-sweep collector via N-API's runtime hooks",
        "Atomic reference counting in C, where every napi_value contains a refcount field that is incremented and decremented manually",
      ],
        correct: 1,
      },
    {
        q: "Which is NOT a typical reason to write a native addon?",
        a: [
        "Wrap a C library (e.g. crypto algorithms, image codecs) to expose its functionality to JavaScript without porting it fully",
        "Hot CPU-bound numeric paths that exceed what JS can achieve, where every cycle matters and JIT optimization is not enough",
        "Use OS-specific syscalls or hardware features (raw sockets, memory-mapped devices) that Node's built-in APIs do not expose",
        "Compute SHA-256 digests over short request bodies in an HTTP handler, where built-in crypto is already fast enough",
      ],
        correct: 3,
      },
    {
        q: "Compared to FFI (e.g. node-ffi-napi), native addons:",
        a: [
        "Generally have lower per-call overhead and tighter integration with V8, but require building C/C++ source as part of the install",
        "Are always slower because the addon initialization step adds startup overhead that FFI completely avoids by binding at runtime",
        "Do not need building from source at install time, since native addons are distributed as portable bytecode like FFI bindings",
        "Cannot access native libraries on the system at all, while FFI is the only way to load shared libraries from Node application code",
      ],
        correct: 0,
      },
  ],
};
