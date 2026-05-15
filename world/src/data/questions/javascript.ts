import type { QuestionPool } from "./types";

export const questions: QuestionPool = {
  // 156 — China — JS event loop: microtasks vs. macrotasks
  "156": [
    {
      q: "Inside a setTimeout callback you call queueMicrotask(A) then Promise.resolve().then(B). When does A run relative to B?",
      a: [
        "Before B, since queueMicrotask schedules eagerly",
        "After B, because then() queues first",
        "Before B, FIFO microtask ordering by scheduling time",
        "On the next macrotask tick",
      ],
      correct: 2,
    },
    {
      q: "Which of these is a macrotask source rather than a microtask source?",
      a: [
        "queueMicrotask",
        "Promise.then callback",
        "MutationObserver callback",
        "setImmediate (Node)",
      ],
      correct: 3,
    },
    {
      q: "When does the browser typically render between event loop iterations?",
      a: [
        "After every microtask",
        "Between each macrotask, after the microtask queue is drained",
        "Only when requestAnimationFrame is explicitly used",
        "Immediately after any DOM mutation",
      ],
      correct: 1,
    },
    {
      q: "A microtask schedules another microtask inside itself. What happens before the next macrotask runs?",
      a: [
        "Only the originally queued microtask runs",
        "The newly queued one is deferred to the next loop turn",
        "Both run, because the queue is drained until empty",
        "The engine throws to prevent starvation",
      ],
      correct: 2,
    },
    {
      q: "Why can a long chain of awaited Promises starve rendering?",
      a: [
        "await yields to a macrotask each time",
        "Each resolution queues a microtask, and the loop drains all microtasks before paint",
        "Promises are synchronous when already resolved",
        "Rendering is blocked only by setInterval",
      ],
      correct: 1,
    },
    {
      q: "In Node.js, what runs first after the current operation finishes?",
      a: [
        "setImmediate callbacks",
        "process.nextTick callbacks, then Promise microtasks",
        "setTimeout(fn,0) callbacks",
        "I/O poll phase callbacks",
      ],
      correct: 1,
    },
    {
      q: "Which statement about requestAnimationFrame (rAF) is correct?",
      a: [
        "It's a microtask drained after every Promise.then",
        "It fires before any pending microtasks each frame",
        "It runs just before the rendering step, after microtasks are drained",
        "It's identical to setTimeout(fn, 16)",
      ],
      correct: 2,
    },
    {
      q: "Given setTimeout(()=>log('t')) and Promise.resolve().then(()=>log('p')) at top level, the output is:",
      a: [
        "t then p",
        "p then t",
        "Order is unspecified",
        "Only p prints; t is dropped",
      ],
      correct: 1,
    },
    {
      q: "Practical effect of queueMicrotask vs Promise.resolve().then for the same callback?",
      a: [
        "queueMicrotask runs strictly earlier in the queue",
        "Both enqueue a microtask; Promise.then wraps in a Promise reaction with extra overhead",
        "Promise.then runs in a separate microtask queue",
        "queueMicrotask defers to the next macrotask",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT true about the event loop?",
      a: [
        "Microtasks can be queued by user code and by the engine",
        "A single macrotask is processed per loop iteration",
        "Microtasks run on a separate OS thread to avoid blocking",
        "Long-running microtasks can delay rendering",
      ],
      correct: 2,
    },
  ],

  // 356 — India — Prototypal inheritance and the prototype chain
  "356": [
    {
      q: "What does Object.create(null) produce that {} does not?",
      a: [
        "An object whose prototype is Object.prototype",
        "An object with no prototype at all (no hasOwnProperty, no toString)",
        "A frozen object",
        "A Proxy with a null target",
      ],
      correct: 1,
    },
    {
      q: "Given class B extends A {}, what is B.__proto__ equal to?",
      a: [
        "A.prototype",
        "Object.prototype",
        "A (the parent constructor itself)",
        "Function.prototype",
      ],
      correct: 2,
    },
    {
      q: "obj.hasOwnProperty('x') returns false but 'x' in obj returns true. Why?",
      a: [
        "'x' is a Symbol-keyed property",
        "'x' exists on the prototype chain, not as an own property",
        "'x' is non-enumerable",
        "in operator ignores property descriptors",
      ],
      correct: 1,
    },
    {
      q: "Which is the safest way to check a property exists only on the instance itself?",
      a: [
        "obj.x !== undefined",
        "'x' in obj",
        "Object.hasOwn(obj, 'x')",
        "Reflect.has(obj, 'x')",
      ],
      correct: 2,
    },
    {
      q: "If a property is assigned to an instance, where is it stored when the prototype already had it as a getter only?",
      a: [
        "The prototype's setter is invoked",
        "If no setter exists, assignment is silently ignored (throws in strict mode)",
        "Always creates an own data property regardless",
        "It overwrites the prototype's getter for everyone",
      ],
      correct: 1,
    },
    {
      q: "What's the difference between Function.prototype and an instance's __proto__?",
      a: [
        "They're the same object",
        "Function.prototype is the object new'd instances will inherit from; __proto__ is the actual link on the instance",
        "Function.prototype only exists for arrow functions",
        "__proto__ is set only when explicitly assigned",
      ],
      correct: 1,
    },
    {
      q: "Why do arrow functions lack a prototype property?",
      a: [
        "They are not constructible (cannot be invoked with new)",
        "They share Function.prototype directly",
        "The engine elides it for performance",
        "Their prototype is null by spec but still accessible",
      ],
      correct: 0,
    },
    {
      q: "Which is true about Object.setPrototypeOf?",
      a: [
        "It's effectively free in modern engines",
        "It deoptimizes the object because hidden classes change",
        "It only works on plain objects",
        "It's identical in cost to Object.create",
      ],
      correct: 1,
    },
    {
      q: "What does this print? class A {} class B extends A {} console.log(new B() instanceof A)",
      a: [
        "true",
        "false",
        "Throws because B has no own constructor",
        "Depends on whether A has a prototype",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a way the prototype chain is traversed?",
      a: [
        "Property access (obj.x)",
        "for...in enumeration of inherited enumerable string keys",
        "Object.keys() enumeration",
        "instanceof checking",
      ],
      correct: 2,
    },
  ],

  // 392 — Japan — Closures, lexical scoping, and module patterns
  "392": [
    {
      q: "What does a closure capture?",
      a: [
        "A snapshot of variable values at creation time",
        "References to the variable bindings in the enclosing lexical scope",
        "Only the variables explicitly listed in a 'with' block",
        "The entire global object for safety",
      ],
      correct: 1,
    },
    {
      q: "for (var i=0;i<3;i++) setTimeout(()=>console.log(i)). What does it log?",
      a: [
        "0 1 2",
        "3 3 3",
        "undefined undefined undefined",
        "Throws ReferenceError",
      ],
      correct: 1,
    },
    {
      q: "Replace var with let in the loop above. What does it log?",
      a: [
        "0 1 2 — each iteration has its own binding",
        "Still 3 3 3 — closures all share i",
        "ReferenceError — TDZ",
        "0 0 0",
      ],
      correct: 0,
    },
    {
      q: "A key benefit of the revealing module pattern (pre-ES6) is:",
      a: [
        "Faster execution than ES modules",
        "Encapsulating private state with a public API via an IIFE return object",
        "Static analysis for tree shaking",
        "Native lazy loading",
      ],
      correct: 1,
    },
    {
      q: "function make(){const a=[];for(let i=0;i<5;i++)a.push(()=>i);return a;} a[2]() returns:",
      a: [
        "5",
        "2",
        "undefined",
        "A new function reference",
      ],
      correct: 1,
    },
    {
      q: "Why might closures cause memory leaks?",
      a: [
        "They never get garbage-collected",
        "They keep entire enclosing scopes alive when any closure is reachable",
        "They duplicate variables across scopes",
        "They prevent V8 hidden class optimizations",
      ],
      correct: 1,
    },
    {
      q: "What does (x => y => x+y)(2)(3) evaluate to?",
      a: [
        "Error: cannot read y of undefined",
        "5",
        "23",
        "NaN",
      ],
      correct: 1,
    },
    {
      q: "Inside a closure, modifying a captured const variable will:",
      a: [
        "Mutate it freely",
        "Throw TypeError on reassignment but allow object mutation",
        "Silently fail",
        "Be visible only inside the closure",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical use of closures?",
      a: [
        "Memoization caches keyed by arguments",
        "Private fields before class private fields",
        "Implementing tail-call optimization automatically",
        "Currying and partial application",
      ],
      correct: 2,
    },
    {
      q: "Two closures over the same outer variable will:",
      a: [
        "Each see their own copy",
        "See the same live binding; one's update is visible to the other",
        "Share by value only if it's a primitive",
        "Throw when both try to update",
      ],
      correct: 1,
    },
  ],

  // 410 — South Korea — Hoisting rules
  "410": [
    {
      q: "console.log(x); var x=1; — what happens?",
      a: [
        "ReferenceError",
        "Logs 1",
        "Logs undefined (var hoists declaration, not initialization)",
        "Throws TDZ error",
      ],
      correct: 2,
    },
    {
      q: "console.log(y); let y=1; — what happens?",
      a: [
        "Logs undefined",
        "ReferenceError: cannot access y before initialization (TDZ)",
        "Logs 1",
        "SyntaxError at parse time",
      ],
      correct: 1,
    },
    {
      q: "Which is hoisted with both its name AND its body?",
      a: [
        "function declarations (function foo(){})",
        "function expressions (const foo = function(){})",
        "arrow function assignments",
        "class declarations",
      ],
      correct: 0,
    },
    {
      q: "Class declarations are:",
      a: [
        "Fully hoisted like function declarations",
        "Hoisted but in the TDZ until the class body executes",
        "Not hoisted at all",
        "Hoisted only in strict mode",
      ],
      correct: 1,
    },
    {
      q: "What does typeof undeclaredVar return at the top of a file?",
      a: [
        "ReferenceError",
        "'undefined' (typeof tolerates undeclared identifiers)",
        "null",
        "'object'",
      ],
      correct: 1,
    },
    {
      q: "var declarations inside a function are scoped to:",
      a: [
        "The nearest block",
        "The entire function regardless of block nesting",
        "Only the immediate block",
        "Module top-level",
      ],
      correct: 1,
    },
    {
      q: "If a function declaration and a var with the same name appear in the same scope:",
      a: [
        "SyntaxError at parse time",
        "The function declaration wins on the initial hoisting step; runtime var assignments override",
        "The var wins always",
        "Both raise warnings",
      ],
      correct: 1,
    },
    {
      q: "What does {let x=1;} console.log(x) do?",
      a: [
        "Logs 1",
        "ReferenceError: x is not defined",
        "Logs undefined",
        "Logs null",
      ],
      correct: 1,
    },
    {
      q: "Why is the TDZ considered useful?",
      a: [
        "It speeds up engine parsing",
        "It catches accidental use-before-declaration that var silently allowed",
        "It enables tail-call optimization",
        "It makes let act like a hoisted var with a warning",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT true about function declarations in blocks (strict mode, modern semantics)?",
      a: [
        "They are block-scoped",
        "They are accessible from anywhere in the surrounding function via hoisting",
        "Pre-ES2015 they were not specified inside blocks",
        "Web-legacy semantics may differ from strict mode",
      ],
      correct: 1,
    },
  ],

  // 408 — North Korea — ES6 modules, dynamic import, tree-shaking
  "408": [
    {
      q: "Tree-shaking primarily depends on:",
      a: [
        "CommonJS require() being analyzable",
        "Static import/export statements with no side effects",
        "Minification removing unused identifiers",
        "Dynamic import() splitting chunks",
      ],
      correct: 1,
    },
    {
      q: "What does dynamic import('./mod.js') return?",
      a: [
        "The module's namespace object synchronously",
        "A Promise resolving to the module namespace object",
        "The default export only",
        "undefined until the module loads",
      ],
      correct: 1,
    },
    {
      q: "How does an ESM import binding differ from a CommonJS require()?",
      a: [
        "ESM imports are live, read-only views of the exported bindings",
        "ESM imports are copies of values at import time",
        "CJS gives live views; ESM clones",
        "There is no observable difference",
      ],
      correct: 0,
    },
    {
      q: "A library has /*#__PURE__*/ on a top-level call. What does this enable?",
      a: [
        "Strict-mode evaluation",
        "Minifiers/bundlers to drop the call as dead code if its result is unused",
        "Faster compilation",
        "Tree-shaking of CSS imports",
      ],
      correct: 1,
    },
    {
      q: "Which package.json field signals to bundlers that a package is side-effect-free?",
      a: [
        "main",
        "sideEffects: false",
        "type: 'module'",
        "exports: '*'",
      ],
      correct: 1,
    },
    {
      q: "What's a 'bare specifier' in modules?",
      a: [
        "An import without a default export",
        "A specifier like 'lodash' (no path/scheme), resolved via package metadata or import maps",
        "An import that returns undefined",
        "A re-export with no name",
      ],
      correct: 1,
    },
    {
      q: "Top-level await in ESM:",
      a: [
        "Was forbidden by spec",
        "Is allowed and makes the module's evaluation async, deferring importers",
        "Only works inside async functions",
        "Throws in strict mode",
      ],
      correct: 1,
    },
    {
      q: "Why does 'import * as ns' often defeat tree-shaking?",
      a: [
        "It forces sync loading",
        "Bundlers can't statically determine which members are actually used through the namespace",
        "It triggers eval",
        "It always pulls in default exports",
      ],
      correct: 1,
    },
    {
      q: "Which is true about circular ESM imports?",
      a: [
        "They always throw at parse time",
        "They're allowed; bindings may be temporarily uninitialized (TDZ) when accessed before evaluation reaches them",
        "They are silently treated as no-ops",
        "They produce duplicate module instances",
      ],
      correct: 1,
    },
    {
      q: "Webpack splits a chunk by default at:",
      a: [
        "Every static import",
        "Every dynamic import() call site",
        "Top-level await usages",
        "Only via SplitChunksPlugin configuration",
      ],
      correct: 1,
    },
  ],

  // 360 — Indonesia — JavaScript decorators
  "360": [
    {
      q: "In the TC39 stage-3 decorators proposal, a method decorator's signature is:",
      a: [
        "(target, key, descriptor) returning a descriptor",
        "(value, context) where context describes name/kind/static/private",
        "(constructor, context) only",
        "(target, propertyKey) returning void",
      ],
      correct: 1,
    },
    {
      q: "Legacy (experimentalDecorators) and stage-3 decorators differ in:",
      a: [
        "Whether they support methods",
        "Their signatures, return types, and ordering semantics; they are not source-compatible",
        "Only the keyword (@ vs @@)",
        "Only TypeScript supports legacy",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a valid decorator target under the stage-3 proposal?",
      a: [
        "class",
        "method (instance or static)",
        "accessor (getter/setter and the new accessor keyword)",
        "function declarations at module top level",
      ],
      correct: 3,
    },
    {
      q: "A class decorator can:",
      a: [
        "Replace the class itself by returning a new constructor",
        "Mutate only its prototype, never the class",
        "Only run at parse time, before evaluation",
        "Only add static properties, not change behavior",
      ],
      correct: 0,
    },
    {
      q: "Decorator evaluation/application order for @a @b @c on a method:",
      a: [
        "a, then b, then c (top to bottom application)",
        "Expressions evaluate top-down; actual decoration applies bottom-up so c wraps first",
        "Arbitrary; depends on the engine",
        "All run simultaneously",
      ],
      correct: 1,
    },
    {
      q: "Which does context.addInitializer enable?",
      a: [
        "Register a callback to run when the class is constructed or initialized",
        "Replace the constructor synchronously",
        "Read private fields from outside the class",
        "Defer execution until the next microtask",
      ],
      correct: 0,
    },
    {
      q: "Why are decorators considered useful for cross-cutting concerns?",
      a: [
        "They run only in development builds",
        "They let you attach behavior (logging, validation, DI) without modifying the method body",
        "They are faster than higher-order functions",
        "They run on a separate worker thread",
      ],
      correct: 1,
    },
    {
      q: "Which is true about decorators and private fields (#x)?",
      a: [
        "Private fields cannot be decorated",
        "Accessor decorators can transform private fields via the new accessor declarations",
        "Only static fields may be decorated",
        "Private fields are decorated but become public",
      ],
      correct: 1,
    },
    {
      q: "Why might TS's emitDecoratorMetadata affect bundle size?",
      a: [
        "It enables tree-shaking",
        "It injects reflect-metadata calls at every decorated site, retaining type info at runtime",
        "It removes all type checks",
        "It inlines decorator definitions",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical concern with decorators in production?",
      a: [
        "Spec churn between legacy and stage-3",
        "Reflection metadata library size",
        "Hidden control flow when reading code",
        "Inability to debug them at all in modern engines",
      ],
      correct: 3,
    },
  ],

  // 586 — Pakistan — Async patterns
  "586": [
    {
      q: "Promise.all rejects when:",
      a: [
        "All promises reject",
        "Any single promise rejects, immediately",
        "After the last promise settles regardless",
        "Half or more reject",
      ],
      correct: 1,
    },
    {
      q: "Which is best when you want every promise to settle and inspect each result?",
      a: [
        "Promise.all",
        "Promise.race",
        "Promise.allSettled",
        "Promise.any",
      ],
      correct: 2,
    },
    {
      q: "Promise.any resolves with:",
      a: [
        "The first fulfilled value, or rejects with an AggregateError if all reject",
        "The fastest settled promise, fulfilled or rejected",
        "An array of all fulfillments",
        "The first promise's resolution method",
      ],
      correct: 0,
    },
    {
      q: "An async function with no await that throws:",
      a: [
        "Throws synchronously to the caller",
        "Returns a rejected promise",
        "Crashes the runtime in strict mode",
        "Throws on the next microtask manually",
      ],
      correct: 1,
    },
    {
      q: "Why is 'await in a loop' a smell when items are independent?",
      a: [
        "It causes a memory leak",
        "It serializes operations that could run concurrently — prefer Promise.all over a map",
        "Loops don't preserve async context",
        "It throws when the loop variable is let",
      ],
      correct: 1,
    },
    {
      q: "Compare try{return await fetch(u);}catch(e){} to try{return fetch(u);}catch(e){}",
      a: [
        "Nothing differs; they're equivalent",
        "The second never catches rejections because catch can't see the returned pending promise",
        "The first leaks memory",
        "The second is faster always",
      ],
      correct: 1,
    },
    {
      q: "An unhandled promise rejection in modern Node:",
      a: [
        "Is silently dropped",
        "By default terminates the process (unhandledRejection → exit)",
        "Triggers a microtask retry",
        "Becomes a synchronous throw on the next tick",
      ],
      correct: 1,
    },
    {
      q: "Best avoidance of race conditions when only the latest async result matters (e.g. typeahead):",
      a: [
        "Promise.race against a timeout",
        "Track a request id/AbortController and discard older responses",
        "Always use Promise.all and pick the last",
        "Use setImmediate after each fetch",
      ],
      correct: 1,
    },
    {
      q: "await fundamentally:",
      a: [
        "Blocks the thread until the promise settles",
        "Wraps the value in Promise.resolve and resumes via a microtask on settle",
        "Polls the promise in a tight loop",
        "Yields to the OS scheduler",
      ],
      correct: 1,
    },
    {
      q: "AbortController is mainly used to:",
      a: [
        "Cancel a Promise itself",
        "Signal cancellation to async APIs (fetch, etc.) via an AbortSignal",
        "Abort the JS engine",
        "Throw on the next macrotask",
      ],
      correct: 1,
    },
  ],

  // 050 — Bangladesh — Generators
  "050": [
    {
      q: "What does calling a generator function (function* g()) return?",
      a: [
        "The first yielded value",
        "A new iterator/generator object; the body hasn't executed yet",
        "A Promise of the first yield",
        "undefined until you call next()",
      ],
      correct: 1,
    },
    {
      q: "Inside a generator, what does yield* delegate to?",
      a: [
        "Only arrays",
        "Any iterable (delegating iteration to it)",
        "Only other generators",
        "Promises only",
      ],
      correct: 1,
    },
    {
      q: "gen.next(v) sent into a generator: v becomes:",
      a: [
        "The return value of the generator",
        "The result of the yield expression that paused the generator",
        "An argument to the generator function",
        "Discarded",
      ],
      correct: 1,
    },
    {
      q: "Difference between a generator and an async iterator:",
      a: [
        "None; they're identical",
        "Generators yield values synchronously; async iterators yield Promises of values, consumed by for-await-of",
        "Async iterators always return arrays",
        "Generators can't be infinite",
      ],
      correct: 1,
    },
    {
      q: "gen.return(x) does what?",
      a: [
        "Restarts iteration",
        "Forces the generator to finish: done:true, value:x",
        "Throws inside the generator",
        "Skips one yield",
      ],
      correct: 1,
    },
    {
      q: "for...of over a generator stops when:",
      a: [
        "An exception is thrown anywhere",
        "The iterator returns { done: true }",
        "yield returns null",
        "The loop iterates 1000 times",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical use of generators?",
      a: [
        "Lazy infinite sequences",
        "Cooperative pause/resume scheduling",
        "Replacing async/await for synchronous code paths",
        "Implementing coroutines or pull-based streams",
      ],
      correct: 2,
    },
    {
      q: "gen.throw(err) does what?",
      a: [
        "Sends the error to the caller of gen.next()",
        "Throws err as if it occurred at the paused yield expression inside the generator",
        "Cancels the generator without unwinding",
        "Sets a generator-wide error flag",
      ],
      correct: 1,
    },
    {
      q: "Async generators (async function* g) combine:",
      a: [
        "yield and await; produce an async iterator usable with for-await-of",
        "Two threads of execution",
        "Sync yields with sync awaits",
        "Generators and Promises only at the call site",
      ],
      correct: 0,
    },
    {
      q: "What's true about the generator's prototype chain?",
      a: [
        "It inherits from Array.prototype",
        "Generator instances inherit from a Generator.prototype which links to Iterator.prototype",
        "They have no prototype",
        "They share Function.prototype directly",
      ],
      correct: 1,
    },
  ],

  // 643 — Russia — Symbol and well-known symbols
  "643": [
    {
      q: "Two Symbols created via Symbol('x') are:",
      a: [
        "Equal if their descriptions match",
        "Always unique and not equal",
        "Cached and reused",
        "Equal because of string coercion",
      ],
      correct: 1,
    },
    {
      q: "What does Symbol.for('id') do differently from Symbol('id')?",
      a: [
        "Nothing observable",
        "It registers/reuses a global registry entry by key, returning the same symbol across realms",
        "It returns a frozen symbol",
        "It makes the symbol enumerable",
      ],
      correct: 1,
    },
    {
      q: "Implementing Symbol.iterator on an object enables:",
      a: [
        "JSON.stringify to serialize it as an array",
        "for...of, spread (...), and array destructuring on it",
        "Map/Set automatic deduplication",
        "Async iteration via for-await-of",
      ],
      correct: 1,
    },
    {
      q: "Symbol.toPrimitive lets you control:",
      a: [
        "How an object converts in coercions: hint 'string', 'number', or 'default'",
        "Whether it's iterable",
        "How JSON serializes it",
        "Garbage collection priority",
      ],
      correct: 0,
    },
    {
      q: "Symbol-keyed properties are visible to:",
      a: [
        "Object.keys / for...in / JSON.stringify",
        "Object.getOwnPropertySymbols and Reflect.ownKeys (not Object.keys/JSON)",
        "Only the global Symbol registry",
        "Only at parse time",
      ],
      correct: 1,
    },
    {
      q: "What is Symbol.hasInstance used for?",
      a: [
        "Overriding the behavior of x instanceof Klass",
        "Cloning instances deeply",
        "Defining the iterator protocol",
        "Marking a class as abstract",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a well-known symbol?",
      a: [
        "Symbol.asyncIterator",
        "Symbol.toStringTag",
        "Symbol.species",
        "Symbol.equals",
      ],
      correct: 3,
    },
    {
      q: "Symbol.species is used by:",
      a: [
        "Built-in methods (e.g. Array.prototype.map) to determine the constructor of derived results",
        "Equality comparisons",
        "Iteration ordering",
        "JSON parsing",
      ],
      correct: 0,
    },
    {
      q: "Why are Symbols good as private-like property keys?",
      a: [
        "They prevent any access from outside the module",
        "They aren't included in normal enumeration; need getOwnPropertySymbols/Reflect.ownKeys to discover",
        "They can't be passed across modules",
        "They throw on access from another file",
      ],
      correct: 1,
    },
    {
      q: "Coercing a Symbol via String(sym):",
      a: [
        "Returns the description, prefixed as 'Symbol(desc)'",
        "Throws TypeError",
        "Returns 'undefined'",
        "Returns the global registry key only",
      ],
      correct: 0,
    },
  ],

  // 764 — Thailand — WeakMap/WeakSet
  "764": [
    {
      q: "Why can WeakMaps not be iterated?",
      a: [
        "It's a spec oversight",
        "Iteration would expose timing of garbage collection, breaking determinism",
        "They store no values",
        "They're not iterable for performance reasons",
      ],
      correct: 1,
    },
    {
      q: "Keys of a WeakMap must be:",
      a: [
        "Strings",
        "Objects (or registered Symbols since ES2023)",
        "Primitive values",
        "Any value including numbers",
      ],
      correct: 1,
    },
    {
      q: "A common use of WeakMaps:",
      a: [
        "Caches keyed by DOM nodes that should be reclaimable when the node is removed",
        "Counting items in a Set",
        "Maintaining insertion order of primitives",
        "Implementing JSON.stringify replacements",
      ],
      correct: 0,
    },
    {
      q: "Does a WeakSet have a size property?",
      a: [
        "Yes, like Set",
        "No — would leak GC timing",
        "Only in Node.js",
        "Yes, but it's read-only and always 0",
      ],
      correct: 1,
    },
    {
      q: "If a key in a WeakMap is referenced elsewhere strongly, will its entry be GC'd?",
      a: [
        "Yes, because the WeakMap holds it weakly",
        "No — the strong reference elsewhere keeps the key alive, and the entry stays",
        "Only when GC pressure is high",
        "Only if the value is undefined",
      ],
      correct: 1,
    },
    {
      q: "Why can a (non-registered) string not be a WeakMap key?",
      a: [
        "Strings can be interned/deduped; weak semantics on a primitive are meaningless",
        "Spec authors forgot",
        "Strings always equal the same key",
        "Performance reasons",
      ],
      correct: 0,
    },
    {
      q: "WeakRef vs WeakMap:",
      a: [
        "Identical APIs",
        "WeakRef wraps a single object with a deref() method; WeakMap is key→value mapping with weak keys",
        "WeakRef is sync, WeakMap async",
        "WeakMap can hold primitives, WeakRef cannot",
      ],
      correct: 1,
    },
    {
      q: "FinalizationRegistry is best used for:",
      a: [
        "Critical cleanup that must happen on object death",
        "Best-effort observation of GC for resources (closing handles); not guaranteed timing",
        "Synchronously freeing memory",
        "Replacing destructors deterministically",
      ],
      correct: 1,
    },
    {
      q: "Which is true about WeakMap performance?",
      a: [
        "O(n) for get/set",
        "Effectively O(1) average; engines often use a hidden inverse mapping or per-object internal slot",
        "Always slower than Map",
        "Cannot store more than 1024 entries",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a feature of WeakMap?",
      a: [
        "has(key)",
        "get(key)",
        "set(key, value)",
        "forEach((value,key)=>...)",
      ],
      correct: 3,
    },
  ],

  // 104 — Myanmar — Typed Arrays and ArrayBuffer
  "104": [
    {
      q: "An ArrayBuffer is:",
      a: [
        "A typed array of numbers",
        "A fixed-length raw byte buffer accessed via views (TypedArray, DataView)",
        "A resizable list of bytes",
        "A Buffer in Node only",
      ],
      correct: 1,
    },
    {
      q: "Why use DataView over Uint8Array?",
      a: [
        "Better performance",
        "Explicit byte offsets and endianness control for mixed-type binary protocols",
        "Smaller memory footprint",
        "Built-in JSON support",
      ],
      correct: 1,
    },
    {
      q: "By default, a TypedArray on a multi-byte type (e.g. Uint16Array) uses what endianness?",
      a: [
        "Always big-endian",
        "Always little-endian",
        "Host (platform) endianness",
        "It throws if mixed",
      ],
      correct: 2,
    },
    {
      q: "What happens if you create two typed arrays sharing the same ArrayBuffer?",
      a: [
        "They are independent copies",
        "They are aliased views — writes via one are visible via the other",
        "It throws unless cloned",
        "Only the first is writable",
      ],
      correct: 1,
    },
    {
      q: "SharedArrayBuffer differs from ArrayBuffer in:",
      a: [
        "It can be shared between agents (workers); requires cross-origin-isolation headers",
        "It's smaller",
        "It can grow dynamically",
        "It's not iterable",
      ],
      correct: 0,
    },
    {
      q: "What does Atomics.add(typedArr, idx, val) require?",
      a: [
        "Any ArrayBuffer-backed view",
        "A SharedArrayBuffer-backed integer typed array (e.g. Int32Array)",
        "Only Uint8ClampedArray",
        "A regular Array, not typed",
      ],
      correct: 1,
    },
    {
      q: "Why does Uint8ClampedArray exist?",
      a: [
        "For Canvas ImageData: out-of-range values clamp to 0-255 rather than wrap mod 256",
        "It's smaller per element",
        "It supports floats",
        "It's faster than Uint8Array",
      ],
      correct: 0,
    },
    {
      q: "TypedArray.from vs TypedArray.of:",
      a: [
        "from is variadic, of converts iterables",
        "from converts iterables/array-likes; of takes a variadic list",
        "of is async, from is sync",
        "Both are aliases",
      ],
      correct: 1,
    },
    {
      q: "Transferring an ArrayBuffer to a Worker:",
      a: [
        "Copies it",
        "Detaches the original — accesses after transfer throw",
        "Creates a shared view automatically",
        "Is not possible",
      ],
      correct: 1,
    },
    {
      q: "BigInt64Array exists because:",
      a: [
        "Number can't precisely represent integers above 2^53-1; bigints can",
        "It's faster than Float64Array",
        "It's required for WebGL",
        "It's an older alias for Int64Array",
      ],
      correct: 0,
    },
  ],

  // 458 — Malaysia — Debouncing, throttling
  "458": [
    {
      q: "Debounce delays execution until:",
      a: [
        "Exactly N ms after the first call",
        "N ms have passed since the last call",
        "A fixed interval, regardless of activity",
        "The next microtask after activity",
      ],
      correct: 1,
    },
    {
      q: "Throttle ensures:",
      a: [
        "The function runs at most once every N ms regardless of how many times it's called",
        "It runs once total",
        "It runs only after silence of N ms",
        "It runs on every call",
      ],
      correct: 0,
    },
    {
      q: "Best fit for a search-as-you-type API call:",
      a: [
        "Throttle every 100ms",
        "Debounce ~250ms",
        "requestAnimationFrame loop",
        "Plain setTimeout per keystroke",
      ],
      correct: 1,
    },
    {
      q: "Best fit for a high-frequency scroll handler updating UI?",
      a: [
        "Debounce 500ms",
        "Throttle (or rAF) to one update per frame",
        "setTimeout(0)",
        "queueMicrotask wrapper",
      ],
      correct: 1,
    },
    {
      q: "A leading-edge debounce fires:",
      a: [
        "After N ms of inactivity (trailing)",
        "Immediately on the first call, then ignores subsequent calls until N ms quiet",
        "Once per call",
        "Never; only trailing-edge is valid",
      ],
      correct: 1,
    },
    {
      q: "A buggy throttle implementation runs the handler twice in quick succession. Likely cause?",
      a: [
        "Not tracking the in-flight timer/last-call-time correctly",
        "Memory leak in the closure",
        "Throttle inherently can't prevent it",
        "Using a microtask instead of macrotask",
      ],
      correct: 0,
    },
    {
      q: "Which is true about debouncing 'this' and arguments?",
      a: [
        "Each call replaces previously stored args; the final call sees the latest args",
        "Args are accumulated and passed as an array",
        "this is always the global",
        "Args are always undefined",
      ],
      correct: 0,
    },
    {
      q: "A common pitfall when canceling a debounce on unmount:",
      a: [
        "Forgetting to call cancel/clearTimeout, causing the callback to fire after unmount",
        "Cancel is synchronous and never works",
        "Cancel re-triggers the callback once",
        "There's no way to cancel a debounce",
      ],
      correct: 0,
    },
    {
      q: "Why might rAF be preferable to a simple throttle for animation-like work?",
      a: [
        "It runs more often",
        "It aligns with the browser's render cadence, avoiding wasted frames",
        "It runs on a worker",
        "It bypasses the event loop",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT true of debounce vs throttle?",
      a: [
        "Debounce favors quiet periods; throttle bounds frequency",
        "Throttle can be leading, trailing, or both",
        "Debounce guarantees the callback runs once on every keystroke",
        "Both are forms of rate limiting",
      ],
      correct: 2,
    },
  ],

  // 704 — Vietnam — Memory leak detection
  "704": [
    {
      q: "A detached DOM node leak typically shows as:",
      a: [
        "Reduced heap size",
        "DOM nodes retained by JS references even though they're no longer in the document",
        "GC pauses dropping to zero",
        "Faster paint times",
      ],
      correct: 1,
    },
    {
      q: "Best DevTools tool to diff retained sizes between two states:",
      a: [
        "Performance panel timeline",
        "Memory panel → Heap snapshot comparison",
        "Network panel waterfall",
        "Coverage tab",
      ],
      correct: 1,
    },
    {
      q: "Why might closures cause a memory leak?",
      a: [
        "They prevent GC universally",
        "They keep their entire enclosing scope alive as long as the closure is reachable",
        "They duplicate variables in memory",
        "They block the GC during execution",
      ],
      correct: 1,
    },
    {
      q: "Which is a typical Node.js leak fingerprint?",
      a: [
        "Heap grows linearly across requests with no plateau",
        "GC pauses decrease over time",
        "EventEmitter listener counts go down",
        "RSS exactly equals heap_used",
      ],
      correct: 0,
    },
    {
      q: "EventEmitter leaks often come from:",
      a: [
        "Using async listeners",
        "Adding listeners on hot paths without ever removing them; defaultMaxListeners warns at 10",
        "Using once()",
        "Setting prototype to null",
      ],
      correct: 1,
    },
    {
      q: "WeakMap vs Map for ad-hoc caches keyed by objects:",
      a: [
        "Map is preferred because it iterates",
        "WeakMap is preferred so dead keys' entries can be reclaimed",
        "Identical behavior",
        "Map auto-clears when keys are unreachable",
      ],
      correct: 1,
    },
    {
      q: "What does 'retained size' in a heap snapshot measure?",
      a: [
        "Memory freed if this object alone became unreachable",
        "Self size of the object only",
        "Time spent allocating it",
        "Number of references to it",
      ],
      correct: 0,
    },
    {
      q: "Best practice for catching leaks early in CI:",
      a: [
        "Snapshot diff between repeated workloads with a tolerance threshold",
        "Disable GC during tests",
        "Use Math.random to vary heap sizes",
        "Disable source maps",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a common Node leak source?",
      a: [
        "Module-scoped Map cache growing forever",
        "Unbounded timers/intervals never cleared",
        "Process exiting promptly after each request",
        "Unremoved listeners on long-lived emitters",
      ],
      correct: 2,
    },
    {
      q: "Safest pattern to bound a cache without leaking:",
      a: [
        "Maintain a Map and never clear it",
        "Use an LRU with a max size or TTL eviction policy",
        "Use Object literals and delete keys randomly",
        "Use Symbols as keys",
      ],
      correct: 1,
    },
  ],

  // 608 — Philippines — Event delegation and bubbling/capturing
  "608": [
    {
      q: "Event delegation works because:",
      a: [
        "Events fire on every element simultaneously",
        "Events bubble from the target through ancestors; one ancestor listener can handle many descendants",
        "DOM events use capture phase by default",
        "Listeners are inherited",
      ],
      correct: 1,
    },
    {
      q: "addEventListener(type, fn, true) enables:",
      a: [
        "Once-only execution",
        "Capture-phase listener (top-down before target)",
        "Passive listener",
        "Synchronous listener",
      ],
      correct: 1,
    },
    {
      q: "Which event does NOT bubble by default?",
      a: [
        "click",
        "focus (use 'focusin' to get a bubbling variant)",
        "input",
        "scroll on document",
      ],
      correct: 1,
    },
    {
      q: "e.stopPropagation() vs e.stopImmediatePropagation():",
      a: [
        "Same behavior",
        "stopPropagation halts further bubbling/capturing; stopImmediatePropagation also blocks other listeners on the same element",
        "stopImmediatePropagation cancels default action",
        "stopPropagation prevents the action; stopImmediatePropagation stops bubbling",
      ],
      correct: 1,
    },
    {
      q: "What's the difference between event.target and event.currentTarget?",
      a: [
        "Same thing",
        "target = where event originated; currentTarget = element with the listener currently running",
        "target = listener; currentTarget = root",
        "Only differs in capture phase",
      ],
      correct: 1,
    },
    {
      q: "Why is { passive: true } important on touch/wheel listeners?",
      a: [
        "It speeds up event dispatch",
        "It promises not to call preventDefault, allowing the browser to scroll without waiting for the listener",
        "It marks the listener safe to retain",
        "It makes preventDefault throw",
      ],
      correct: 1,
    },
    {
      q: "When delegating, you typically check:",
      a: [
        "event.target.matches(selector) (or closest()) to filter to the descendants you care about",
        "event.currentTarget === document.body",
        "event.eventPhase === 1",
        "event.timeStamp > 0",
      ],
      correct: 0,
    },
    {
      q: "A drawback of delegation:",
      a: [
        "It can't handle dynamic descendants",
        "Some events don't bubble (focus, blur, mouseenter/leave) without 'in'-variants",
        "It always slows the page",
        "It conflicts with React",
      ],
      correct: 1,
    },
    {
      q: "preventDefault() on a click:",
      a: [
        "Stops bubbling",
        "Cancels the default browser behavior (e.g. link navigation), but bubbling continues",
        "Removes the event from the DOM",
        "Throws if listener is passive",
      ],
      correct: 1,
    },
    {
      q: "addEventListener({ once: true }) does what?",
      a: [
        "Adds the listener once globally",
        "Auto-removes after a single invocation",
        "Fires only in the capture phase",
        "Caches the result for next dispatch",
      ],
      correct: 1,
    },
  ],

  // 524 — Nepal — Custom Elements
  "524": [
    {
      q: "customElements.define(name, ctor) requires that name contain:",
      a: [
        "Only ASCII letters",
        "A hyphen (e.g. my-tag), to distinguish from built-ins",
        "An underscore",
        "A capital letter",
      ],
      correct: 1,
    },
    {
      q: "Which lifecycle callback fires when the element is added to the DOM?",
      a: [
        "constructor",
        "connectedCallback",
        "attributeChangedCallback",
        "adoptedCallback",
      ],
      correct: 1,
    },
    {
      q: "To observe attribute changes you must:",
      a: [
        "Override attributeChangedCallback only",
        "Define a static observedAttributes getter listing attributes, plus attributeChangedCallback",
        "Use MutationObserver",
        "Override connectedCallback",
      ],
      correct: 1,
    },
    {
      q: "Inside the constructor of a custom element, you can:",
      a: [
        "Read attributes and children freely",
        "Set up shadow root, internal state — but NOT read attributes or examine children",
        "Trigger network requests",
        "Set innerHTML safely",
      ],
      correct: 1,
    },
    {
      q: "Autonomous vs customized built-in custom elements:",
      a: [
        "Autonomous extend HTMLElement; customized built-ins extend specific elements (e.g. HTMLButtonElement) and use is=''",
        "Only naming convention differs",
        "Customized built-ins use shadow DOM, autonomous don't",
        "Customized built-ins are deprecated everywhere",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a benefit of Web Components?",
      a: [
        "Framework-agnostic reuse",
        "Built-in two-way data binding without code",
        "Native browser support with no runtime",
        "Encapsulation via Shadow DOM",
      ],
      correct: 1,
    },
    {
      q: "How do you communicate events from a custom element to its consumer?",
      a: [
        "this.dispatchEvent(new CustomEvent('change', { detail, bubbles: true }))",
        "globalThis.emit('change')",
        "setTimeout-based polling",
        "Mutating window.postMessage",
      ],
      correct: 0,
    },
    {
      q: "Form-associated custom elements use:",
      a: [
        "<input is='my-elem'>",
        "static formAssociated = true plus the ElementInternals API",
        "A shadow root only",
        "Inheritance from HTMLFormElement",
      ],
      correct: 1,
    },
    {
      q: "Which is true about Server-Side Rendering of custom elements?",
      a: [
        "Trivially works in all browsers",
        "Declarative Shadow DOM (<template shadowrootmode='open'>) is the standardized approach to SSR shadow trees",
        "Impossible by spec",
        "Always requires hydration polyfills",
      ],
      correct: 1,
    },
    {
      q: "disconnectedCallback is invoked:",
      a: [
        "When the element loses focus",
        "When the element is removed from the document tree",
        "On unload only",
        "When attributes change",
      ],
      correct: 1,
    },
  ],

  // 144 — Sri Lanka — Shadow DOM encapsulation
  "144": [
    {
      q: "attachShadow({mode:'open'}) vs {mode:'closed'}:",
      a: [
        "open lets you access shadowRoot via element.shadowRoot; closed hides it (only the original reference works)",
        "closed shadow trees are faster",
        "Only open mode supports slots",
        "Only closed mode supports CSS",
      ],
      correct: 0,
    },
    {
      q: "How does outer CSS reach into a shadow tree?",
      a: [
        "Through normal selectors",
        "It cannot — use CSS custom properties or ::part to theme",
        "Via !important",
        "Through ::shadow and /deep/ which are standardized",
      ],
      correct: 1,
    },
    {
      q: "What does <slot name='x'> do?",
      a: [
        "It's a JS expression",
        "Inserts light-DOM children whose slot='x' attribute matches into the shadow tree",
        "Imports another component",
        "Creates an iframe",
      ],
      correct: 1,
    },
    {
      q: "Which selector targets a shadow root's host element?",
      a: [
        "::host",
        ":host (optionally :host(.modifier))",
        ":root",
        ":scope",
      ],
      correct: 1,
    },
    {
      q: "Events from inside a shadow DOM, seen outside, are:",
      a: [
        "Always invisible",
        "Retargeted to the host (event.target appears as the host) unless composed: true is set",
        "Always composed: true by default",
        "Block bubbling",
      ],
      correct: 1,
    },
    {
      q: "::part(label) lets the outer page:",
      a: [
        "Read internal state",
        "Style elements within the shadow tree explicitly exposed via part='label'",
        "Insert children into the shadow tree",
        "Re-render the component",
      ],
      correct: 1,
    },
    {
      q: "How do you query elements inside a shadow root?",
      a: [
        "document.querySelector",
        "host.shadowRoot.querySelector (subject to mode)",
        "globalThis.shadowQuery",
        "It's impossible",
      ],
      correct: 1,
    },
    {
      q: "Are styles from a shadow tree applied to slotted (light DOM) children?",
      a: [
        "Yes, fully",
        "Inherited properties pass through; otherwise use ::slotted(selector) from inside the shadow tree",
        "No, never",
        "Only when mode is open",
      ],
      correct: 1,
    },
    {
      q: "Why is Shadow DOM useful beyond CSS isolation?",
      a: [
        "It encapsulates DOM structure, prevents id collisions, and scopes events",
        "It enables tree-shaking",
        "It speeds up reflows always",
        "It bypasses the event loop",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a way to share styles into a shadow tree?",
      a: [
        "Constructable stylesheets via adoptedStyleSheets",
        "Inline <style> in the shadow root",
        "CSS custom properties (variables) cascading from outside",
        "@import-ing from document.head automatically",
      ],
      correct: 3,
    },
  ],

  // 116 — Cambodia — Service Workers, Cache API, offline-first
  "116": [
    {
      q: "A Service Worker:",
      a: [
        "Runs on the main thread alongside the page",
        "Runs in a separate worker, intercepts network requests via the fetch event, and has no DOM access",
        "Runs in the same JS context as the page",
        "Is the same as a Web Worker",
      ],
      correct: 1,
    },
    {
      q: "Cache-first strategy is best when:",
      a: [
        "Content updates very frequently",
        "Assets are versioned/fingerprinted and rarely change (e.g. JS/CSS bundles)",
        "API responses must be live",
        "Offline isn't a goal",
      ],
      correct: 1,
    },
    {
      q: "Network-first strategy makes sense for:",
      a: [
        "Static images",
        "Frequently updated data with a cache as offline fallback",
        "Build outputs",
        "Background sync logs",
      ],
      correct: 1,
    },
    {
      q: "Stale-while-revalidate means:",
      a: [
        "Return cache immediately, fetch in background to update for next time",
        "Refuse to serve if cache is stale",
        "Revalidate before each response",
        "Cache forever",
      ],
      correct: 0,
    },
    {
      q: "Which event marks the moment to clean up old caches?",
      a: [
        "install",
        "activate",
        "fetch",
        "message",
      ],
      correct: 1,
    },
    {
      q: "self.skipWaiting() in a Service Worker:",
      a: [
        "Avoids the default wait for old clients to close before activating the new SW",
        "Skips fetch handling",
        "Skips installation",
        "Skips caching",
      ],
      correct: 0,
    },
    {
      q: "Service Workers can only be registered over:",
      a: [
        "Any origin",
        "HTTPS (or localhost during dev)",
        "HTTP/2 only",
        "HTTP/3 only",
      ],
      correct: 1,
    },
    {
      q: "Which API is best for queuing requests to retry when back online?",
      a: [
        "WebSockets",
        "Background Sync (sync event in SW)",
        "EventSource",
        "PushManager",
      ],
      correct: 1,
    },
    {
      q: "Why does the Cache API not match by query string by default?",
      a: [
        "It strictly matches full URL by default; ignoreSearch is an explicit option",
        "Spec bug",
        "It uses URL.pathname only",
        "Query strings are encoded to base64",
      ],
      correct: 0,
    },
    {
      q: "A common service worker pitfall:",
      a: [
        "Caching index.html with no version checks, so users get stuck on stale shells",
        "Using fetch event handlers",
        "Returning Promises from handlers",
        "Calling caches.open",
      ],
      correct: 0,
    },
  ],

  // 418 — Laos — WebAssembly integration from JS
  "418": [
    {
      q: "How do you typically instantiate WebAssembly from a fetch response?",
      a: [
        "WebAssembly.compile then run",
        "WebAssembly.instantiateStreaming(fetch(url), importObject) — compile while downloading",
        "eval(wasmText)",
        "new WebAssembly()",
      ],
      correct: 1,
    },
    {
      q: "Which types can be passed natively across the JS/WASM boundary?",
      a: [
        "Strings and objects",
        "Numbers (i32/i64/f32/f64) and references; strings/arrays need encoding through linear memory",
        "Functions only",
        "Everything via structured clone",
      ],
      correct: 1,
    },
    {
      q: "What is WebAssembly.Memory?",
      a: [
        "A SharedArrayBuffer specific to WASM",
        "A growable linear memory exposed as an ArrayBuffer (or SharedArrayBuffer) shared with JS",
        "An immutable byte view",
        "Memory only visible inside WASM",
      ],
      correct: 1,
    },
    {
      q: "When passing a JS string into WASM, you typically:",
      a: [
        "Just pass the reference; WASM understands JS strings",
        "Encode (e.g. UTF-8 via TextEncoder), write bytes into Memory, then pass pointer+length to the export",
        "Use Atomics.wait",
        "Serialize to JSON",
      ],
      correct: 1,
    },
    {
      q: "WebAssembly performance is often a win for:",
      a: [
        "DOM manipulation",
        "CPU-bound numeric code, codecs, parsers, simulations — minimal JS/WASM boundary crossings",
        "Trivial UI event handling",
        "Network I/O",
      ],
      correct: 1,
    },
    {
      q: "Bridging tools like wasm-bindgen/embind exist to:",
      a: [
        "Compile JS to WASM",
        "Auto-generate marshalling glue (strings, objects, callbacks) between Rust/C++ and JS",
        "Replace WebAssembly.instantiate",
        "Provide DOM access from WASM",
      ],
      correct: 1,
    },
    {
      q: "Importing JS host functions into WASM is done via:",
      a: [
        "Global scope lookup",
        "The importObject passed to instantiate, matching the module's import section",
        "ES module syntax inside WASM",
        "navigator.wasmImport",
      ],
      correct: 1,
    },
    {
      q: "Why is the JS/WASM call boundary not free?",
      a: [
        "It always allocates",
        "Calls cross trampolines and arguments are converted/validated; many tiny calls erode wins",
        "It blocks rendering",
        "It runs on a separate thread",
      ],
      correct: 1,
    },
    {
      q: "WebAssembly.Memory.grow:",
      a: [
        "Always returns the same buffer",
        "Detaches the previous ArrayBuffer view; users must re-acquire memory.buffer",
        "Throws when called after instantiation",
        "Grows by exactly 1 byte",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical WASM use case in browsers?",
      a: [
        "Rust/C++ image decoders (e.g. libwebp/avif)",
        "Game engines (Unity/Unreal builds)",
        "Replacing simple DOM event handlers",
        "Cryptography libraries",
      ],
      correct: 2,
    },
  ],

  // 064 — Bhutan — TS basics: interfaces, type aliases, unions, intersections
  "064": [
    {
      q: "Key practical difference between interface and type alias in TS:",
      a: [
        "Type aliases can't describe object shapes",
        "Interfaces support declaration merging; type aliases don't",
        "Only interfaces can extend types",
        "Type aliases are erased; interfaces aren't",
      ],
      correct: 1,
    },
    {
      q: "Which is true about union types A | B?",
      a: [
        "You can access any property on either A or B",
        "You can only access properties present on both unless narrowed",
        "TS picks the wider of the two automatically",
        "They're equivalent to A & B",
      ],
      correct: 1,
    },
    {
      q: "An intersection A & B for object types:",
      a: [
        "Yields a type with members from both; conflicting primitives may yield 'never'",
        "Always yields 'never'",
        "Yields A only",
        "Yields a union of overlapping keys",
      ],
      correct: 0,
    },
    {
      q: "Discriminated union pattern is built around:",
      a: [
        "A unique literal type on a shared 'kind' / 'tag' property",
        "Mutating types at runtime",
        "Manually checking typeof on each member",
        "Using any to bypass narrowing",
      ],
      correct: 0,
    },
    {
      q: "Which extends a type alias 'object shape'?",
      a: [
        "interface … extends T",
        "type B = A & { x: number }",
        "type B includes A",
        "A&B is illegal",
      ],
      correct: 1,
    },
    {
      q: "Why doesn't 'never' appear in a union 'string | never'?",
      a: [
        "TS evaluates and reduces 'string | never' to 'string'",
        "It's a parse error",
        "never is shown as 'any'",
        "It depends on strict mode",
      ],
      correct: 0,
    },
    {
      q: "What's the result of an exhaustiveness check via 'never' assignment in a switch?",
      a: [
        "Compile error if you missed a discriminant case",
        "Runtime error",
        "Always passes",
        "Drops dead branches in JS",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT true of interfaces?",
      a: [
        "They can extend multiple interfaces",
        "They can be declared in multiple files and merge",
        "They can be used as a runtime value for instanceof",
        "They can describe call/construct signatures",
      ],
      correct: 2,
    },
    {
      q: "type A = { a: string }; type B = { a: number }; type AB = A & B; const x: AB['a'] is:",
      a: [
        "string | number",
        "never",
        "string & number which reduces to never",
        "any",
      ],
      correct: 2,
    },
    {
      q: "Which expression narrows 'unknown' to 'string'?",
      a: [
        "u.length > 0",
        "typeof u === 'string'",
        "u as any",
        "Boolean(u)",
      ],
      correct: 1,
    },
  ],

  // 462 — Maldives — Advanced TS generics, mapped & conditional
  "462": [
    {
      q: "What does { [K in keyof T]: T[K] } describe?",
      a: [
        "An exact copy of T as a mapped type — identity transformation",
        "A new type with only string keys",
        "A frozen type",
        "Only the public members of T",
      ],
      correct: 0,
    },
    {
      q: "Conditional type T extends U ? X : Y becomes 'distributive' when:",
      a: [
        "T is a tuple",
        "T is a 'naked' type parameter; the condition distributes over union members",
        "X is never",
        "U has more members than T",
      ],
      correct: 1,
    },
    {
      q: "How do you prevent distribution in T extends U ? X : Y?",
      a: [
        "Mark T as readonly",
        "Wrap each side in a single-element tuple: [T] extends [U] ? X : Y",
        "Use 'as const'",
        "It's impossible",
      ],
      correct: 1,
    },
    {
      q: "The infer keyword can be used in:",
      a: [
        "Mapped types only",
        "The extends clause of a conditional type to capture a sub-part",
        "Type aliases at top level",
        "Function bodies at runtime",
      ],
      correct: 1,
    },
    {
      q: "Which yields the return type of a function type F?",
      a: [
        "ReturnOf<F>",
        "F['return']",
        "F extends (...a: any[]) => infer R ? R : never (i.e. ReturnType<F>)",
        "typeof F",
      ],
      correct: 2,
    },
    {
      q: "Partial<T> is implemented as:",
      a: [
        "{ [K in keyof T]?: T[K] }",
        "{ [K in keyof T]: T[K] | undefined }",
        "Pick<T, never>",
        "T | undefined",
      ],
      correct: 0,
    },
    {
      q: "Difference between Pick<T,K> and Omit<T,K>:",
      a: [
        "Pick selects keys K; Omit removes keys K",
        "Pick and Omit are identical",
        "Pick removes keys; Omit selects",
        "Both make properties optional",
      ],
      correct: 0,
    },
    {
      q: "What does the '+'/'-' modifier do in mapped types?",
      a: [
        "Add or remove 'readonly' / '?' from properties (+readonly, -readonly, +?, -?)",
        "Set positive or negative numbers",
        "Toggle export status",
        "Distinguish covariant vs contravariant",
      ],
      correct: 0,
    },
    {
      q: "Why are template literal types useful?",
      a: [
        "They allow runtime string templating",
        "They produce string literal types via concatenation/pattern, enabling typed event names, paths, etc.",
        "They speed up compilation",
        "They are deprecated",
      ],
      correct: 1,
    },
    {
      q: "Why does using 'as const' in a generic function help?",
      a: [
        "It enables tail-call optimization",
        "It narrows literals to readonly tuple/object literal types instead of widened types",
        "It runs the function at compile time",
        "It marks the parameter as never",
      ],
      correct: 1,
    },
  ],

  // 496 — Mongolia — Declaration merging and module augmentation
  "496": [
    {
      q: "Two 'interface Foo' in the same scope:",
      a: [
        "Cause a duplicate-identifier error",
        "Merge their members into a single Foo",
        "Last one wins",
        "First one wins",
      ],
      correct: 1,
    },
    {
      q: "Module augmentation requires the file to be a:",
      a: [
        "Script file (no import/export)",
        "Module (have at least one import or export) using declare module 'pkg' { ... }",
        ".d.ts file only",
        "Global ambient declaration",
      ],
      correct: 1,
    },
    {
      q: "To add a method to Express's Request you typically:",
      a: [
        "Patch node_modules",
        "Add a declaration: declare module 'express-serve-static-core' { interface Request { ... } }",
        "Use type assertions everywhere",
        "Fork the types",
      ],
      correct: 1,
    },
    {
      q: "Can you merge a class with an interface of the same name?",
      a: [
        "No, never",
        "Yes; the interface adds members to the class instance type",
        "Only if both are in different files",
        "Only with declare merge",
      ],
      correct: 1,
    },
    {
      q: "Two 'namespace N' declarations:",
      a: [
        "Cannot coexist",
        "Merge into one namespace whose members are the union",
        "Throw at runtime",
        "Replace each other",
      ],
      correct: 1,
    },
    {
      q: "Which combination is NOT allowed to merge?",
      a: [
        "Function + namespace (to add static props)",
        "Class + namespace (to add static members)",
        "Interface + class",
        "Function + class (both defining construct signatures)",
      ],
      correct: 3,
    },
    {
      q: "Why use 'declare global' inside a module?",
      a: [
        "To define a runtime polyfill",
        "To augment the global namespace (e.g. add window.myUtil) from inside a module file",
        "To re-export everything globally",
        "To export defaults",
      ],
      correct: 1,
    },
    {
      q: "If two merged interfaces declare an incompatible same-named method:",
      a: [
        "Silently overload",
        "TS errors on a duplicate identifier with conflicting signatures",
        "Last declaration wins",
        "It becomes any",
      ],
      correct: 1,
    },
    {
      q: "Module augmentation can:",
      a: [
        "Add new top-level exports freely",
        "Modify existing exports' types or augment interfaces — adding new top-level exports has careful re-export semantics",
        "Only modify default exports",
        "Replace the package entirely",
      ],
      correct: 1,
    },
    {
      q: "Why is namespace merging useful for legacy code?",
      a: [
        "It's required for ES modules",
        "It models the JS 'namespace' object pattern (e.g. jQuery.fn) for typing existing libraries",
        "It speeds up compilation",
        "It enables decorators",
      ],
      correct: 1,
    },
  ],

  // 702 — Singapore — TypeScript decorators and metadata reflection
  "702": [
    {
      q: "Legacy TS decorators require which tsconfig flag?",
      a: [
        "strictDecorators",
        "experimentalDecorators",
        "useDefineForClassFields",
        "isolatedModules",
      ],
      correct: 1,
    },
    {
      q: "emitDecoratorMetadata adds runtime metadata for:",
      a: [
        "Just the property name",
        "Design-time types (design:type, design:paramtypes, design:returntype) via reflect-metadata, used by DI frameworks",
        "All TS types fully preserved",
        "Only function bodies",
      ],
      correct: 1,
    },
    {
      q: "Stage-3 decorators differ from legacy in TS by:",
      a: [
        "Different signatures, no support for parameter decorators, and different ordering",
        "Identical signatures with stricter typing",
        "Only the @@ syntax",
        "Nothing observable",
      ],
      correct: 0,
    },
    {
      q: "Which framework historically relied heavily on emitDecoratorMetadata + reflect-metadata?",
      a: [
        "React",
        "Angular (older versions) and InversifyJS / NestJS for DI tokens",
        "Svelte",
        "jQuery",
      ],
      correct: 1,
    },
    {
      q: "Why is reflect-metadata controversial?",
      a: [
        "It's deprecated by the spec authors",
        "It mutates global Reflect, adds runtime overhead, and isn't part of the standard",
        "It only works on Node",
        "It can't be tree-shaken at all",
      ],
      correct: 1,
    },
    {
      q: "Parameter decorators in legacy TS:",
      a: [
        "Run before class instantiation and receive (target, methodKey, parameterIndex)",
        "Run after construction",
        "Are not supported",
        "Receive the parameter value at call time",
      ],
      correct: 0,
    },
    {
      q: "Stage-3 decorators omit parameter decorators because:",
      a: [
        "They're considered redundant with method decorators that can wrap behavior",
        "They are unsafe",
        "They had no use cases",
        "They conflict with arrow functions",
      ],
      correct: 0,
    },
    {
      q: "Order of decorator application within a method decorated as @a @b @c is:",
      a: [
        "Apply a, then b, then c",
        "Expressions evaluated a→b→c; decoration applied c→b→a (closest to method first)",
        "Random",
        "All run concurrently",
      ],
      correct: 1,
    },
    {
      q: "Migration between legacy and stage-3 decorators in TS 5+ requires:",
      a: [
        "No changes",
        "Removing experimentalDecorators or updating decorator signatures to (value, context)",
        "Turning off strict mode",
        "Renaming to @@decorator",
      ],
      correct: 1,
    },
    {
      q: "Which decorator type is NOT supported in stage-3 currently?",
      a: [
        "class",
        "method",
        "accessor",
        "parameter",
      ],
      correct: 3,
    },
  ],

  // 096 — Brunei — Project references and composite builds
  "096": [
    {
      q: "What does { composite: true } enable in tsconfig?",
      a: [
        "Stricter type checking",
        "Incremental builds, declaration emit, and use as a reference target for project references",
        "Faster runtime",
        "Code splitting",
      ],
      correct: 1,
    },
    {
      q: "tsc -b vs tsc:",
      a: [
        "-b builds the project graph incrementally, respecting references and .tsbuildinfo",
        "-b is just verbose mode",
        "Identical behavior",
        "-b skips type checking",
      ],
      correct: 0,
    },
    {
      q: "Project references are most valuable when:",
      a: [
        "You have a single-file script",
        "You have a monorepo with packages that depend on each other and want incremental, parallel builds",
        "You only use type aliases",
        "You target ES3",
      ],
      correct: 1,
    },
    {
      q: "If A references B, you must:",
      a: [
        "Set B as composite: true and produce declarations A depends on",
        "Disable strict in B",
        "Use the same outDir",
        "Avoid any path aliases",
      ],
      correct: 0,
    },
    {
      q: "Which file enables incremental rebuilds?",
      a: [
        ".tsbuildinfo (stored next to outputs or per --tsBuildInfoFile)",
        "tsconfig.cache.json",
        ".eslintcache",
        "node_modules/.cache",
      ],
      correct: 0,
    },
    {
      q: "Why is 'declaration' typically required with composite?",
      a: [
        "Composite projects rely on emitted .d.ts files for dependents to consume",
        "It enables JS emit",
        "It's optional and unrelated",
        "It enables decorators",
      ],
      correct: 0,
    },
    {
      q: "A common pitfall when adding references is:",
      a: [
        "Forgetting to add 'composite' to the referenced project",
        "Using strict mode",
        "Naming the tsconfig differently",
        "Using import maps",
      ],
      correct: 0,
    },
    {
      q: "Which is true of references vs. paths (aliases)?",
      a: [
        "Same thing",
        "paths is a moduleResolution feature for import rewrites; references orchestrates multi-project builds",
        "References replace path aliases entirely",
        "Aliases require references",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a benefit of project references in a large monorepo?",
      a: [
        "Faster incremental builds with caching",
        "Enforced API boundaries via emitted .d.ts files",
        "Parallel project type-checking",
        "Automatic dependency tree shaking at runtime",
      ],
      correct: 3,
    },
    {
      q: "tsc -b --watch:",
      a: [
        "Watches and incrementally rebuilds the project graph",
        "Watches one project only",
        "Disables references in watch mode",
        "Triggers full rebuilds",
      ],
      correct: 0,
    },
  ],

  // 626 — East Timor — Writing and distributing .d.ts files
  "626": [
    {
      q: "If you publish a TS library, the simplest path to ship types is:",
      a: [
        "Hand-write .d.ts files",
        "Compile with --declaration so .d.ts files are emitted next to JS, then set 'types' in package.json",
        "Use DefinitelyTyped",
        "Ship the source TS",
      ],
      correct: 1,
    },
    {
      q: "DefinitelyTyped's @types/* packages:",
      a: [
        "Are official packages from the library author",
        "Are community-contributed types for libraries that don't ship their own; consumed via @types/lib",
        "Are auto-generated by TS",
        "Only work in JavaScript projects",
      ],
      correct: 1,
    },
    {
      q: "Which package.json field has historically pointed to types?",
      a: [
        "main",
        "types or typings",
        "module",
        "browser",
      ],
      correct: 1,
    },
    {
      q: "How do you ship multiple type entry points (e.g. subpath imports)?",
      a: [
        "You cannot",
        "Use package.json 'exports' map with 'types' conditions per subpath",
        "Use 'main' multiple times",
        "Use 'browser' field",
      ],
      correct: 1,
    },
    {
      q: "Ambient declaration files declare global identifiers via:",
      a: [
        "export {}",
        "declare global { ... } or 'declare var X: ...' in a script-mode .d.ts",
        "namespace global",
        "module.exports = ...",
      ],
      correct: 1,
    },
    {
      q: "Pitfall when shipping types AND a CJS+ESM dual package:",
      a: [
        "Wrong types under the wrong condition breaks consumers — order conditions carefully (types first within each condition)",
        "TS doesn't support dual packages",
        "Types must be JSON",
        "Both must be in /dist",
      ],
      correct: 0,
    },
    {
      q: "If you provide a .d.ts for a JS module without types, consumers see types as:",
      a: [
        "any everywhere",
        "Whatever you declared, picked up via 'types' or relative imports",
        "Only the runtime shape",
        "Compile errors",
      ],
      correct: 1,
    },
    {
      q: "skipLibCheck:",
      a: [
        "Skips type checks for declaration files (.d.ts) of dependencies, speeding builds at the cost of catching some lib issues",
        "Skips your own code",
        "Skips runtime checks",
        "Skips emitting libraries",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT recommended for shipping types?",
      a: [
        "Including .d.ts in 'files' in package.json",
        "Setting 'exports' with 'types' conditions",
        "Manually editing node_modules of consumers",
        "Setting 'types' field at package root",
      ],
      correct: 2,
    },
    {
      q: "A library wants to expose only types (no runtime). The best shape is:",
      a: [
        "An index.d.ts in a package with main pointing to nothing meaningful and 'types' to the d.ts",
        "An index.ts with classes",
        "A README",
        "A JSON schema",
      ],
      correct: 0,
    },
  ],

  // 158 — Taiwan — ESLint and Prettier
  "158": [
    {
      q: "Why is eslint-config-prettier typically added?",
      a: [
        "It runs Prettier as an ESLint rule",
        "It disables ESLint rules that conflict with Prettier's formatting decisions",
        "It enables JSX",
        "It enforces strict mode",
      ],
      correct: 1,
    },
    {
      q: "Difference between ESLint and Prettier in scope:",
      a: [
        "Same tool with different defaults",
        "ESLint enforces correctness/style rules with autofix; Prettier owns canonical formatting (whitespace, line breaks)",
        "Prettier checks types",
        "ESLint runs at runtime, Prettier at build",
      ],
      correct: 1,
    },
    {
      q: "@typescript-eslint/parser is needed because:",
      a: [
        "ESLint can't parse JS without it",
        "ESLint's default parser doesn't understand TS syntax (type annotations, generics)",
        "It speeds up Babel",
        "It's only for TSX",
      ],
      correct: 1,
    },
    {
      q: "Some @typescript-eslint rules require type information. What enables it?",
      a: [
        "parserOptions.project pointing at the tsconfig",
        "tsconfig.json with strict: true",
        "Babel preset",
        "Prettier integration",
      ],
      correct: 0,
    },
    {
      q: "Flat config (eslint.config.js) replaces:",
      a: [
        "Prettier configs",
        ".eslintrc files with a JS-based config model",
        "tsconfig.json",
        "package.json scripts",
      ],
      correct: 1,
    },
    {
      q: "What does --fix do?",
      a: [
        "Re-installs ESLint",
        "Applies autofixers from rules that support them, then re-lints",
        "Rewrites tsconfig",
        "Runs Prettier",
      ],
      correct: 1,
    },
    {
      q: "A rule complains about unused vars 'no-unused-vars'. In TS projects you should:",
      a: [
        "Disable globally",
        "Disable the base rule and enable @typescript-eslint/no-unused-vars instead",
        "Add // @ts-ignore",
        "Use any[] for params",
      ],
      correct: 1,
    },
    {
      q: "Prettier disagreements between team members are best handled by:",
      a: [
        "Bikeshedding in PRs",
        "Committing a .prettierrc and enforcing in CI/pre-commit",
        "Per-file overrides",
        "Letting each editor decide",
      ],
      correct: 1,
    },
    {
      q: "A common pitfall with prettier-plugin-tailwindcss is:",
      a: [
        "It re-orders class names; if your CSS depends on specificity from class order, behavior can change",
        "It conflicts with TypeScript",
        "It removes class names",
        "It doesn't work in JSX",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a typical reason to keep ESLint despite using Prettier?",
      a: [
        "Catch logical bugs (no-unused-vars, no-shadow)",
        "Enforce TS-aware rules (no-floating-promises)",
        "Format code consistently",
        "Project-specific conventions (import sort, naming)",
      ],
      correct: 2,
    },
  ],

  // 364 — Iran — Bundlers
  "364": [
    {
      q: "Which bundler is best known for library authoring with cleanest ESM output?",
      a: [
        "webpack",
        "Rollup",
        "Browserify",
        "Parcel 1",
      ],
      correct: 1,
    },
    {
      q: "esbuild's speed advantage primarily comes from:",
      a: [
        "Skipping minification",
        "Being written in Go with parallelism and a fast AST/parser",
        "Caching aggressively",
        "Running on the GPU",
      ],
      correct: 1,
    },
    {
      q: "Vite uses which dual strategy?",
      a: [
        "Webpack for dev and Rollup for build",
        "esbuild for dev (fast transforms, native ESM in browser) and Rollup for production builds",
        "Snowpack for dev and esbuild for build",
        "SWC for both",
      ],
      correct: 1,
    },
    {
      q: "Which optimization removes dead code based on static import/export shape?",
      a: [
        "Tree shaking",
        "Code splitting",
        "Minification",
        "Module Federation",
      ],
      correct: 0,
    },
    {
      q: "Why might tree shaking fail to remove code?",
      a: [
        "Side effects at module top level (or sideEffects: true) keep modules included",
        "ES modules don't allow tree shaking",
        "Minifier limitations",
        "Source maps prevent it",
      ],
      correct: 0,
    },
    {
      q: "webpack 'splitChunks' aims to:",
      a: [
        "Minify code",
        "Extract common dependencies into shared chunks to avoid duplication and improve caching",
        "Tree-shake CSS",
        "Pre-render HTML",
      ],
      correct: 1,
    },
    {
      q: "Rollup's chunking, by default, prefers:",
      a: [
        "One chunk per dynamic import boundary",
        "A single mega bundle",
        "Per-file chunks always",
        "No chunks; everything inline",
      ],
      correct: 0,
    },
    {
      q: "SWC vs Babel:",
      a: [
        "Both run on Node only",
        "SWC is written in Rust with a similar plugin model but is significantly faster than Babel",
        "Babel is faster but less featureful",
        "Babel emits binary; SWC emits JS",
      ],
      correct: 1,
    },
    {
      q: "Source maps map:",
      a: [
        "Compiled output positions back to original source positions for debugging",
        "Source files to git commits",
        "JS to WASM",
        "CSS classes to JS",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a build-time optimization?",
      a: [
        "Scope hoisting",
        "Module concatenation",
        "Service worker activation",
        "Constant folding / dead code elimination",
      ],
      correct: 2,
    },
  ],

  // 368 — Iraq — Code splitting, dynamic imports, lazy loading
  "368": [
    {
      q: "React.lazy(() => import('./X')) typically:",
      a: [
        "Pre-fetches the chunk at app start",
        "Triggers a code split; suspends the component until the chunk loads",
        "Replaces useEffect",
        "Skips bundling",
      ],
      correct: 1,
    },
    {
      q: "What does Suspense around a React.lazy import do?",
      a: [
        "Errors out if the chunk fails",
        "Renders a fallback while the chunk/promise is pending",
        "Skips hydration",
        "Re-renders parent components",
      ],
      correct: 1,
    },
    {
      q: "Route-based splitting in Next.js:",
      a: [
        "Bundles every page together",
        "Creates a per-route chunk; visiting /a only loads /a's JS plus shared deps",
        "Disables tree shaking",
        "Requires manual import statements",
      ],
      correct: 1,
    },
    {
      q: "Prefetching a lazy chunk on idle is best done with:",
      a: [
        "setTimeout(..., 5000)",
        "requestIdleCallback or framework prefetch hints (next/link prefetch, etc.)",
        "Service worker eager caching only",
        "DOM mutation observers",
      ],
      correct: 1,
    },
    {
      q: "Why might too much code splitting hurt performance?",
      a: [
        "Hash collisions",
        "Many tiny chunks → HTTP overhead, sequential waterfalls, increased jank",
        "Source maps grow",
        "Tree shaking turns off",
      ],
      correct: 1,
    },
    {
      q: "Magic comments like /* webpackChunkName: 'admin' */ are used to:",
      a: [
        "Compile faster",
        "Name dynamic-import chunks for clearer build output and grouping",
        "Mark code as side-effect-free",
        "Disable splitting",
      ],
      correct: 1,
    },
    {
      q: "import('./mod') vs static import './mod':",
      a: [
        "Identical at build time",
        "Dynamic import is async, returns a Promise, and typically becomes a separate chunk",
        "Dynamic is sync but lazy",
        "Static is always async",
      ],
      correct: 1,
    },
    {
      q: "When does code splitting reduce LCP?",
      a: [
        "Always",
        "When the critical render path's JS is moved out of the initial bundle without delaying above-the-fold content",
        "Only when CSS is split too",
        "When using webpack 4",
      ],
      correct: 1,
    },
    {
      q: "React.lazy supports:",
      a: [
        "Only default exports (re-export to wrap named exports)",
        "Named exports natively",
        "Both equally",
        "Neither",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a typical lazy-loading target?",
      a: [
        "Heavy admin panels rarely visited",
        "Modal contents shown after a click",
        "Inline scripts blocking first paint",
        "Marketing pages off the hot path",
      ],
      correct: 2,
    },
  ],

  // 682 — Saudi Arabia — Babel
  "682": [
    {
      q: "@babel/preset-env's main job is:",
      a: [
        "Transpiling JSX",
        "Selectively transpiling syntax/features down to your browserslist targets",
        "Typechecking",
        "Bundling",
      ],
      correct: 1,
    },
    {
      q: "useBuiltIns: 'usage' (with core-js) does what?",
      a: [
        "Imports the entire polyfill bundle",
        "Per-file analyzes which polyfills are referenced and imports only those",
        "Disables polyfills",
        "Polyfills only Promise",
      ],
      correct: 1,
    },
    {
      q: "Why is @babel/plugin-transform-runtime often used in libraries?",
      a: [
        "It speeds up Babel",
        "It avoids polluting the global scope; injects helpers and polyfills via @babel/runtime imports",
        "It strips comments",
        "It enables minification",
      ],
      correct: 1,
    },
    {
      q: "Babel parse → transform → print pipeline corresponds to:",
      a: [
        "@babel/parser → plugins/presets visiting the AST → @babel/generator",
        "lex → parse → emit",
        "tokenize → compile → emit",
        "fetch → cache → run",
      ],
      correct: 0,
    },
    {
      q: "Browserslist's role with Babel:",
      a: [
        "Selects bundler",
        "Declares target browser ranges; preset-env reads it to decide what to transpile and which polyfills to include",
        "Selects test browsers",
        "Manages package versions",
      ],
      correct: 1,
    },
    {
      q: "Babel vs TypeScript compiler for type-stripping:",
      a: [
        "Babel does full TS type checking",
        "Babel strips TS syntax without type checks; tsc (--noEmit) is still needed for type safety",
        "tsc and Babel are interchangeable",
        "Babel can't process TS",
      ],
      correct: 1,
    },
    {
      q: "Why does ordering of presets/plugins matter?",
      a: [
        "It doesn't",
        "Plugins run before presets; plugins in order, presets in reverse — transforms can depend on earlier output",
        "Only when minifying",
        "Only for JSX",
      ],
      correct: 1,
    },
    {
      q: "core-js is:",
      a: [
        "Babel itself",
        "A modular polyfill library Babel can pull from to fill missing built-ins",
        "A bundler",
        "A package manager",
      ],
      correct: 1,
    },
    {
      q: "When targeting modern browsers only, you might:",
      a: [
        "Keep preset-env at defaults (targets ES5)",
        "Set targets like 'defaults and supports es6-module' to avoid unnecessary down-transpilation",
        "Disable Babel",
        "Use Babel runtime exclusively",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT something Babel typically does well?",
      a: [
        "JSX transforms",
        "TypeScript syntax stripping",
        "Cross-file type inference and checking",
        "Decorator transforms (legacy)",
      ],
      correct: 2,
    },
  ],

  // 784 — UAE — Module Federation
  "784": [
    {
      q: "Module Federation lets you:",
      a: [
        "Split a build into chunks at build time",
        "Load modules from another, independently-deployed build at runtime (remoteEntry.js)",
        "Replace SSR",
        "Bundle CSS faster",
      ],
      correct: 1,
    },
    {
      q: "Shared dependencies in MF aim to:",
      a: [
        "Force every app to use the same version",
        "Avoid duplicate libraries (e.g. React) across host and remotes via a shared scope with version negotiation",
        "Disable tree shaking",
        "Speed up linting",
      ],
      correct: 1,
    },
    {
      q: "remoteEntry.js is:",
      a: [
        "A polyfill",
        "A small manifest exposing the remote's module map, fetched at runtime by the host",
        "The user's app code",
        "A service worker",
      ],
      correct: 1,
    },
    {
      q: "A key risk of MF micro-frontends:",
      a: [
        "Independent deploys breaking consumers due to runtime contract drift",
        "Smaller bundle sizes",
        "Build time decreases",
        "Forced same version of every dependency",
      ],
      correct: 0,
    },
    {
      q: "Host vs remote in Module Federation:",
      a: [
        "Both are the same role",
        "Host consumes modules from remotes; a build can be both (bidirectional)",
        "Only hosts can share dependencies",
        "Remotes can't be hosts",
      ],
      correct: 1,
    },
    {
      q: "Sharing React as a singleton means:",
      a: [
        "Only one React instance across host and remotes; required for hooks/Context to work",
        "React is duplicated for safety",
        "Each remote gets its own copy",
        "React is bundled with the SW",
      ],
      correct: 0,
    },
    {
      q: "Eager sharing vs lazy sharing:",
      a: [
        "Eager: shared module loaded with host bundle; lazy: loaded on demand when first consumed",
        "Eager is deprecated",
        "Lazy is identical to eager",
        "Eager loads only on idle",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT typically true about Module Federation?",
      a: [
        "Originated in webpack 5",
        "Enables independent deploys of micro-frontends",
        "Eliminates the need for any contract testing across teams",
        "Supports type sharing via type federation tools",
      ],
      correct: 2,
    },
    {
      q: "Versioning strategy for shared deps:",
      a: [
        "Never specify versions",
        "Use semver ranges in 'shared' config; runtime picks the highest compatible singleton",
        "Pin to exact versions only",
        "Use only major versions",
      ],
      correct: 1,
    },
    {
      q: "Authentication state across remotes is typically managed by:",
      a: [
        "Each remote independently",
        "A shared module/event bus/host context — co-design contracts between host and remotes",
        "Mandating same domain",
        "Local storage races",
      ],
      correct: 1,
    },
  ],

  // 634 — Qatar — SSR (Next.js, Nuxt) and hydration
  "634": [
    {
      q: "Why does SSR improve perceived performance?",
      a: [
        "It avoids JavaScript entirely",
        "Server renders HTML for fast first paint and SEO; JS hydrates interactivity later",
        "It always reduces total payload",
        "It eliminates CSS",
      ],
      correct: 1,
    },
    {
      q: "Hydration mismatches happen when:",
      a: [
        "The server-rendered HTML differs from the client's first render output",
        "The browser is offline",
        "TypeScript is enabled",
        "CSS is purged",
      ],
      correct: 0,
    },
    {
      q: "Next.js App Router's React Server Components:",
      a: [
        "Always run in the browser",
        "Run on the server (or build), can render alongside client components, and don't ship their code to the client",
        "Are the same as getServerSideProps",
        "Are deprecated",
      ],
      correct: 1,
    },
    {
      q: "ISR (Incremental Static Regeneration) in Next.js:",
      a: [
        "Serves stale pages indefinitely",
        "Serves pre-rendered pages and regenerates them on a configurable revalidate interval or on demand",
        "Skips static generation",
        "Is the same as SSR per request",
      ],
      correct: 1,
    },
    {
      q: "Streaming SSR aims to:",
      a: [
        "Delay everything until full HTML is ready",
        "Flush HTML chunks progressively (with Suspense) so above-the-fold content arrives sooner",
        "Use WebSockets only",
        "Bypass hydration",
      ],
      correct: 1,
    },
    {
      q: "TTI (time to interactive) is typically gated by:",
      a: [
        "How fast the server renders",
        "How quickly the page finishes hydrating and main-thread work clears",
        "Image weight only",
        "CSS specificity",
      ],
      correct: 1,
    },
    {
      q: "Why is using Date.now() or Math.random() at render risky for SSR?",
      a: [
        "It's slow",
        "It can produce different output on server vs client, causing hydration mismatches",
        "It throws in Node",
        "It blocks rendering",
      ],
      correct: 1,
    },
    {
      q: "Selective/Partial hydration trades off:",
      a: [
        "Slower TTI for better visuals",
        "Hydrates parts of the page on interaction or visibility (islands), reducing JS work",
        "Always hydrates the entire tree synchronously",
        "Skips JS entirely",
      ],
      correct: 1,
    },
    {
      q: "What does Next.js mean by 'use client'?",
      a: [
        "A directive marking a file as a client component (uses state/effects/browser APIs)",
        "An optimization hint to the bundler",
        "A no-op",
        "A deprecated alias",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a benefit of SSR?",
      a: [
        "Better SEO via crawlable HTML",
        "Faster first content paint",
        "Eliminates the need for client-side JS entirely for interactive apps",
        "Easier social media link previews",
      ],
      correct: 2,
    },
  ],

  // 414 — Kuwait — Deno
  "414": [
    {
      q: "Deno's permission model:",
      a: [
        "Mirrors Node — full access by default",
        "Denies file/network/env access by default; explicit flags like --allow-net required",
        "Uses Linux capabilities",
        "Locks down only at runtime",
      ],
      correct: 1,
    },
    {
      q: "Imports in Deno can be:",
      a: [
        "Only npm packages",
        "URL-based ESM (https://...) with optional import maps and npm: specifiers",
        "Only relative paths",
        "Only via require()",
      ],
      correct: 1,
    },
    {
      q: "How does Deno handle TypeScript?",
      a: [
        "It needs a separate tsc step",
        "It runs .ts files directly with built-in type checking and transpile (swc)",
        "Only via Babel",
        "Only via esbuild",
      ],
      correct: 1,
    },
    {
      q: "Equivalent of node_modules in Deno:",
      a: [
        "A global cache of remote modules keyed by URL; lockfile pins integrity",
        "Same node_modules folder",
        "A SQLite database",
        "There is no caching",
      ],
      correct: 0,
    },
    {
      q: "Deno's std library:",
      a: [
        "Is Node's std unchanged",
        "Is a curated set of audited modules at deno.land/std (or jsr.io) — opt-in via URL imports",
        "Doesn't exist",
        "Ships only with Deno Deploy",
      ],
      correct: 1,
    },
    {
      q: "Deno's APIs lean toward:",
      a: [
        "Web standards (fetch, ReadableStream, Worker) in the runtime",
        "Custom non-standard names",
        "Identical Node APIs",
        "POSIX-only APIs",
      ],
      correct: 0,
    },
    {
      q: "How can Deno import npm packages?",
      a: [
        "Not at all",
        "Via npm: specifiers (npm:react@18) or via Node compatibility mode",
        "Only after publishing to JSR",
        "By converting to ESM manually",
      ],
      correct: 1,
    },
    {
      q: "Deno's testing:",
      a: [
        "Requires Jest",
        "Built-in via 'deno test'; uses Deno.test() and the std assert module",
        "Only supports Mocha",
        "No native testing support",
      ],
      correct: 1,
    },
    {
      q: "Compared to Node, Deno's stability story emphasizes:",
      a: [
        "Stability of internal APIs",
        "Web-platform compatibility and per-permission security",
        "C++ addons",
        "Single global require()",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT generally a Deno feature out of the box?",
      a: [
        "Built-in fmt and lint",
        "Bundled workspace/install for npm-like trees with zero setup that mirror npm exactly",
        "Built-in test runner",
        "URL-based dependencies",
      ],
      correct: 1,
    },
  ],

  // 048 — Bahrain — Node streams, backpressure, Buffer
  "048": [
    {
      q: "Backpressure refers to:",
      a: [
        "CPU throttling under load",
        "A downstream consumer signaling 'pause' so upstream producers don't overwhelm it",
        "GC pressure",
        "Network packet loss",
      ],
      correct: 1,
    },
    {
      q: "stream.pipeline vs piping with .pipe():",
      a: [
        "pipeline correctly propagates errors and end events across the chain; .pipe() doesn't",
        "Identical behavior",
        ".pipe is the modern replacement",
        "pipeline only works on object streams",
      ],
      correct: 0,
    },
    {
      q: "A Transform stream:",
      a: [
        "Reads only",
        "Reads and writes; transforms input chunks into output chunks (e.g. gzip, parsers)",
        "Writes only",
        "Buffers all data in memory before emitting",
      ],
      correct: 1,
    },
    {
      q: "highWaterMark determines:",
      a: [
        "Process priority",
        "The internal buffer size at which a writable signals backpressure (write returns false)",
        "OS file descriptor limits",
        "CPU affinity",
      ],
      correct: 1,
    },
    {
      q: "Object mode in streams:",
      a: [
        "Streams emit JS objects (not buffers/strings); each push is one object",
        "Slower than buffer mode",
        "Disallowed in pipeline",
        "Same as flowing mode",
      ],
      correct: 0,
    },
    {
      q: "Buffer.from(str, 'utf8') vs Buffer.allocUnsafe(n):",
      a: [
        "Both initialize memory",
        "from copies/encodes a string; allocUnsafe returns uninitialized memory (faster but may contain old data)",
        "Identical",
        "allocUnsafe is deprecated",
      ],
      correct: 1,
    },
    {
      q: "Readable.from(iterable) is useful when:",
      a: [
        "You want a stream from an async generator or iterable for composition with pipeline",
        "Only for files",
        "Only for sockets",
        "It's deprecated",
      ],
      correct: 0,
    },
    {
      q: "Why is consuming an HTTP response with res.on('data') and JSON.parse fragile?",
      a: [
        "It's perfectly safe",
        "You must handle backpressure, errors, max size, and chunk assembly; libraries (or for-await-of) are safer",
        "JSON.parse can't handle UTF-8",
        "HTTP responses can't stream",
      ],
      correct: 1,
    },
    {
      q: "What does stream.compose() do?",
      a: [
        "Compose multiple streams into a single Duplex stream as a single unit",
        "Concatenate two strings",
        "Convert object mode to buffer mode",
        "Pipe HTTP to file",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT a stream type in Node?",
      a: [
        "Readable",
        "Writable",
        "Duplex",
        "Reentrant",
      ],
      correct: 3,
    },
  ],

  // 512 — Oman — Node event loop internals (libuv)
  "512": [
    {
      q: "Order of libuv phases is approximately:",
      a: [
        "timers → pending callbacks → idle/prepare → poll → check → close",
        "poll → timers → check → close → idle",
        "check → close → timers → poll → pending",
        "Arbitrary per platform",
      ],
      correct: 0,
    },
    {
      q: "setImmediate vs setTimeout(fn,0):",
      a: [
        "Identical",
        "setImmediate runs in the check phase; setTimeout(0) runs in the timers phase; relative order depends on context",
        "setImmediate is faster always",
        "setTimeout(0) doesn't run",
      ],
      correct: 1,
    },
    {
      q: "process.nextTick callbacks:",
      a: [
        "Run after Promise microtasks",
        "Run before any other I/O after the current operation — can starve the loop if misused",
        "Are macrotasks",
        "Run on idle only",
      ],
      correct: 1,
    },
    {
      q: "Why does CPU-bound code block Node's event loop?",
      a: [
        "Node runs JS on a single thread with cooperative scheduling; libuv runs other phases only between JS callbacks",
        "It uses kernel preemption",
        "GC handles it",
        "TypeScript overhead",
      ],
      correct: 0,
    },
    {
      q: "Worker Threads in Node:",
      a: [
        "Are processes",
        "Run JS in parallel threads with their own event loop, communicating via MessagePort/SharedArrayBuffer",
        "Are deprecated",
        "Are the same as cluster workers",
      ],
      correct: 1,
    },
    {
      q: "libuv's thread pool default size:",
      a: [
        "1",
        "4 (configurable via UV_THREADPOOL_SIZE)",
        "16",
        "Matches CPU count automatically",
      ],
      correct: 1,
    },
    {
      q: "Which work is offloaded to libuv's thread pool?",
      a: [
        "All JS execution",
        "Some FS, DNS, crypto, and user-bound work via uv_queue_work",
        "Network I/O always",
        "GC only",
      ],
      correct: 1,
    },
    {
      q: "Microtasks (Promise.then, queueMicrotask) in Node:",
      a: [
        "Run only at program exit",
        "Drain between each phase task (and between each nextTick batch)",
        "Run in libuv's thread pool",
        "Are the same as nextTick",
      ],
      correct: 1,
    },
    {
      q: "Why might fs.readFile callbacks fire after a long-overdue setTimeout?",
      a: [
        "Timers phase precedes poll, so a timer due now can run before pending I/O callbacks",
        "fs is synchronous",
        "Node prioritizes I/O always",
        "fs callbacks run in worker threads only",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT true about the Node event loop?",
      a: [
        "It runs JS on a single thread",
        "It uses libuv for cross-platform async I/O",
        "It preempts long-running JS automatically",
        "process.nextTick has its own queue",
      ],
      correct: 2,
    },
  ],

  // 887 — Yemen — PM2 process management
  "887": [
    {
      q: "PM2 cluster mode:",
      a: [
        "Spawns multiple processes sharing a single TCP port via Node's cluster module",
        "Runs threads within one process",
        "Forks a new container per request",
        "Uses Docker Swarm",
      ],
      correct: 0,
    },
    {
      q: "pm2 reload vs pm2 restart:",
      a: [
        "Identical",
        "reload performs a zero-downtime rolling restart in cluster mode; restart kills and respawns",
        "restart is zero-downtime; reload restarts hard",
        "reload only refreshes logs",
      ],
      correct: 1,
    },
    {
      q: "ecosystem.config.js is:",
      a: [
        "A npm config",
        "A declarative file describing apps, env, scripts, and deploy targets PM2 reads",
        "A linter config",
        "A webpack plugin",
      ],
      correct: 1,
    },
    {
      q: "PM2 log aggregation:",
      a: [
        "Sends to ELK by default",
        "Collects stdout/stderr of all managed processes; rotates with the pm2-logrotate module",
        "Skips stderr",
        "Doesn't exist",
      ],
      correct: 1,
    },
    {
      q: "Why might one prefer systemd or Kubernetes over PM2 in production?",
      a: [
        "PM2 doesn't work",
        "Container/orchestrator restart, supervision, health checks, and log shipping integrate with the platform — PM2 duplicates concerns",
        "PM2 is slower",
        "PM2 doesn't support Node 18+",
      ],
      correct: 1,
    },
    {
      q: "pm2 monit:",
      a: [
        "Live in-terminal dashboard of CPU/memory and logs per process",
        "Sends metrics to Prometheus only",
        "Generates flame graphs",
        "Triggers a deploy",
      ],
      correct: 0,
    },
    {
      q: "Graceful shutdown with PM2:",
      a: [
        "Impossible",
        "Send SIGINT/SIGTERM via pm2 stop; app should listen and finish in-flight work before exiting",
        "Requires SIGKILL",
        "Uses process.abort",
      ],
      correct: 1,
    },
    {
      q: "PM2 cluster mode works with Node apps that:",
      a: [
        "Must use a custom port-sharing mechanism",
        "Listen on a port — Node cluster module distributes incoming connections across workers",
        "Use Worker Threads only",
        "Use Bun",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical PM2 feature?",
      a: [
        "Auto-restart on crash",
        "Memory-limit restart (--max-memory-restart)",
        "Deployment via SSH",
        "Distributed tracing collector",
      ],
      correct: 3,
    },
    {
      q: "Why is per-process state risky under cluster mode?",
      a: [
        "It can't be serialized",
        "Each worker has its own memory; in-memory sessions/caches don't share across workers without a backing store",
        "Cluster mode prohibits state",
        "Workers share heap by default",
      ],
      correct: 1,
    },
  ],

  // 400 — Jordan — Native addons (N-API / node-gyp)
  "400": [
    {
      q: "N-API's main advantage over V8 C++ APIs:",
      a: [
        "Faster execution",
        "ABI stability — addons compile once and load across Node versions without rebuild",
        "Pure JS implementation",
        "Async-only API",
      ],
      correct: 1,
    },
    {
      q: "node-gyp:",
      a: [
        "Runs JS tests",
        "Cross-platform build tool that compiles native addons (binding.gyp → makefiles/MSBuild)",
        "Lints C++",
        "Packages tarballs",
      ],
      correct: 1,
    },
    {
      q: "node-addon-api is:",
      a: [
        "A separate runtime",
        "A header-only C++ wrapper over N-API for ergonomic addon authoring",
        "A Rust crate",
        "A package manager",
      ],
      correct: 1,
    },
    {
      q: "napi-rs lets you:",
      a: [
        "Build native addons in Rust using N-API bindings, with auto-generated TS",
        "Compile Rust to WASM only",
        "Use Rust on the V8 internals API",
        "Skip ABI checks",
      ],
      correct: 0,
    },
    {
      q: "Why is async work in native addons typically done via:",
      a: [
        "Blocking on JS thread",
        "napi_create_async_work / Napi::AsyncWorker so JS thread isn't blocked",
        "Calling setImmediate",
        "Spawning child processes",
      ],
      correct: 1,
    },
    {
      q: "Thread-safe functions exist to:",
      a: [
        "Speed up sync work",
        "Call back into JS from a non-JS thread safely, serializing onto the JS thread",
        "Avoid GC",
        "Implement Atomics",
      ],
      correct: 1,
    },
    {
      q: "Prebuilt binaries (prebuild, prebuildify) help avoid:",
      a: [
        "Compiling C/C++ on every user's machine; ship per-platform builds via npm",
        "License issues",
        "Memory safety",
        "Code signing",
      ],
      correct: 0,
    },
    {
      q: "Lifetime management in N-API uses:",
      a: [
        "Raw pointers manually",
        "napi_value handles tied to a HandleScope; references for cross-call lifetime",
        "Garbage collection of C++ objects automatically",
        "Atomic reference counting in C",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical reason to write a native addon?",
      a: [
        "Wrap a C library (e.g. crypto, image codec)",
        "Hot CPU-bound numeric paths beyond JS speed",
        "Use OS-specific syscalls or hardware features",
        "Write a small text utility easily expressible in JS",
      ],
      correct: 3,
    },
    {
      q: "Compared to FFI (e.g. node-ffi-napi), native addons:",
      a: [
        "Generally have lower per-call overhead and tighter integration but require building C/C++",
        "Are always slower",
        "Don't need building",
        "Can't access native libs",
      ],
      correct: 0,
    },
  ],
};
