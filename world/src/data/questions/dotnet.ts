import type { QuestionPool } from "./types";

export const questions: QuestionPool = {
  // Albania — CLR internals and JIT
  "008": [
    {
      q: "Tiered compilation in modern .NET starts a hot method as:",
      a: [
        "Fully optimized native code",
        "Quick JIT (tier 0) code, re-JITted at higher optimization once hot",
        "Interpreted IL",
        "AOT-compiled native code",
      ],
      correct: 1,
    },
    {
      q: "ReadyToRun (R2R) images are:",
      a: [
        "Pre-compiled native code embedded alongside IL for faster startup",
        "Fully AOT executables with no IL",
        "Tier-0 JIT caches",
        "Encrypted assemblies",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about the .NET JIT?",
      a: [
        "JIT compiles MSIL method-by-method on first invocation",
        "Methods can be re-JITted at higher optimization tiers",
        "JITted code is shared across all processes loading the same assembly automatically",
        "The JIT can devirtualize calls when it has type info",
      ],
      correct: 2,
    },
    {
      q: "Native AOT (in .NET 7+) primarily trades:",
      a: [
        "Slower startup for smaller binaries",
        "Some runtime flexibility (no JIT, no dynamic codegen) for fast startup and small footprint",
        "Memory for speed",
        "Cross-platform support",
      ],
      correct: 1,
    },
    {
      q: "Which optimization is NOT typically performed by the JIT?",
      a: [
        "Inlining of small methods",
        "Bounds-check elimination on array iteration",
        "Loop unrolling",
        "Cross-assembly link-time optimization on every call",
      ],
      correct: 3,
    },
    {
      q: "Method inlining is more likely when:",
      a: [
        "The method is virtual without a known target",
        "The method has [MethodImpl(MethodImplOptions.AggressiveInlining)] and is small",
        "The method uses unsafe code only",
        "The method throws often",
      ],
      correct: 1,
    },
    {
      q: "Profile-guided optimization (Dynamic PGO) in .NET uses:",
      a: [
        "Static analysis at compile time only",
        "Runtime profiling data during tier-0 to inform tier-1 codegen",
        "Hand-tuned hint files",
        "Symbol files only",
      ],
      correct: 1,
    },
    {
      q: "Which is TRUE about the CLR's type system?",
      a: [
        "Value types are always boxed for method calls",
        "Generics are reified (instantiated per type), unlike Java's erasure",
        "Reference types live on the stack by default",
        "Arrays are unmanaged",
      ],
      correct: 1,
    },
    {
      q: "On-stack replacement (OSR) helps when:",
      a: [
        "A long-running method should be optimized while still executing",
        "The method needs to switch threads",
        "Garbage collection is suspended",
        "Tail calls are required",
      ],
      correct: 0,
    },
    {
      q: "The CLR's verifier ensures:",
      a: [
        "IL is type-safe before execution (or rejects unverifiable code under partial trust)",
        "All assemblies are signed",
        "All assemblies use the same target framework",
        "Resources are localized",
      ],
      correct: 0,
    },
  ],

  // Andorra — GC generations and tuning
  "020": [
    {
      q: "Gen0 collections in the .NET GC:",
      a: [
        "Are the rarest and most expensive",
        "Are the most frequent and cheapest, collecting short-lived objects",
        "Always promote everything to Gen2",
        "Run only on background threads",
      ],
      correct: 1,
    },
    {
      q: "The Large Object Heap (LOH) holds objects above:",
      a: [
        "~85,000 bytes by default",
        "Exactly 1 MB",
        "Any size, randomly chosen",
        "Only arrays of primitives",
      ],
      correct: 0,
    },
    {
      q: "Server GC differs from Workstation GC by:",
      a: [
        "Using one heap per logical processor with dedicated GC threads",
        "Disabling Gen2",
        "Avoiding promotion",
        "Forcing full GCs only",
      ],
      correct: 0,
    },
    {
      q: "Background GC primarily reduces:",
      a: [
        "Gen0 collection cost",
        "Gen2 stop-the-world pause time",
        "LOH allocations",
        "JIT compilation cost",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about GC compaction?",
      a: [
        "LOH historically wasn't compacted; you can request compaction explicitly",
        "Compacting heaps reduces fragmentation but moves objects",
        "POH (Pinned Object Heap) is compacted on every Gen2",
        "Compaction invalidates raw object addresses unless pinned",
      ],
      correct: 2,
    },
    {
      q: "GCLatencyMode.SustainedLowLatency:",
      a: [
        "Always disables Gen2",
        "Suppresses full blocking GCs while memory permits, trading higher memory for lower pause",
        "Forces interactive mode",
        "Disables Gen0",
      ],
      correct: 1,
    },
    {
      q: "The Pinned Object Heap (POH, .NET 5+) is for:",
      a: [
        "Objects that must remain at a fixed address (e.g., for interop) without fragmenting other heaps",
        "Encrypted objects",
        "Generation 3 objects",
        "Thread-local objects",
      ],
      correct: 0,
    },
    {
      q: "GC.TryStartNoGCRegion allows:",
      a: [
        "A block of code to run without GC, given a memory budget",
        "Disabling GC permanently",
        "Force-running a Gen2 on demand",
        "Allocating outside the managed heap",
      ],
      correct: 0,
    },
    {
      q: "Promotion to Gen2 generally indicates:",
      a: [
        "A short-lived allocation",
        "An object survived Gen0 and Gen1 collections",
        "An object was finalized",
        "An object was pinned",
      ],
      correct: 1,
    },
    {
      q: "DATAS / region-based GC (.NET 7+) helps by:",
      a: [
        "Replacing tiered compilation",
        "Replacing segments with smaller regions, enabling finer-grained heap management",
        "Removing Gen0",
        "Eliminating finalization",
      ],
      correct: 1,
    },
  ],

  // Armenia — Span and Memory
  "051": [
    {
      q: "Span<T> is implemented as:",
      a: [
        "A class on the heap",
        "A ref struct that can only live on the stack",
        "A delegate",
        "An interface",
      ],
      correct: 1,
    },
    {
      q: "Why can't Span<T> be a field of a normal class?",
      a: [
        "It has no parameterless constructor",
        "Ref structs cannot be boxed or stored on the heap",
        "It implements IDisposable",
        "It's sealed",
      ],
      correct: 1,
    },
    {
      q: "Memory<T> exists to:",
      a: [
        "Wrap a Span so it can live on the heap and cross async boundaries",
        "Replace stackalloc",
        "Free memory eagerly",
        "Hold unmanaged memory only",
      ],
      correct: 0,
    },
    {
      q: "stackalloc into Span<byte> avoids:",
      a: [
        "Boxing",
        "Heap allocation and GC pressure for small temporary buffers",
        "Pinning",
        "JIT compilation",
      ],
      correct: 1,
    },
    {
      q: "Slicing a Span (span.Slice(2, 5)) does what?",
      a: [
        "Copies 5 elements",
        "Creates a new Span pointing at the same memory range with adjusted offset/length, no allocation",
        "Allocates a new array",
        "Pins the underlying buffer",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about Span<T>?",
      a: [
        "It can wrap arrays, strings (ReadOnlySpan<char>), stackalloc memory, or unmanaged pointers",
        "It can be used in async methods directly",
        "It performs bounds checks the JIT often elides",
        "It has implicit conversion from T[]",
      ],
      correct: 1,
    },
    {
      q: "MemoryMarshal.Cast<TFrom, TTo>(span) is useful for:",
      a: [
        "Reinterpreting bytes as another value type without copying",
        "Garbage collection control",
        "Async cancellation",
        "Boxing performance",
      ],
      correct: 0,
    },
    {
      q: "ReadOnlySpan<char> over a string allows:",
      a: [
        "Modifying the string in place",
        "Zero-copy substring operations and parsing without allocating",
        "Persistent caching",
        "Async iteration",
      ],
      correct: 1,
    },
    {
      q: "Which API takes Span/ReadOnlySpan to avoid allocation in hot paths?",
      a: [
        "string.Split (always)",
        "Utf8Parser.TryParse",
        "Encoding.UTF8.GetString(byte[])",
        "Regex.IsMatch with allocation",
      ],
      correct: 1,
    },
    {
      q: "Using a Span derived from stackalloc beyond its method's lifetime is:",
      a: [
        "Safe; the runtime extends it",
        "Compile-time disallowed by ref struct lifetime rules",
        "Allowed with [ThreadStatic]",
        "Boxed automatically",
      ],
      correct: 1,
    },
  ],

  // Austria — ValueTask vs. Task
  "040": [
    {
      q: "ValueTask is preferable to Task when:",
      a: [
        "Always — it's strictly faster",
        "The operation often completes synchronously and a Task allocation would dominate cost",
        "You need to await it multiple times",
        "You want to cache it as a static field",
      ],
      correct: 1,
    },
    {
      q: "Awaiting the same ValueTask twice is:",
      a: [
        "Always safe",
        "Undefined behavior unless backed by a custom IValueTaskSource that supports it",
        "Equivalent to Task.WhenAll",
        "Compile error",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about ValueTask?",
      a: [
        "It can wrap a completed result without allocating",
        "It is a struct",
        "It always avoids allocation, regardless of completion",
        "It supports IValueTaskSource for poolable backing",
      ],
      correct: 2,
    },
    {
      q: "Which library uses IValueTaskSource extensively to recycle async state?",
      a: [
        "System.IO.Pipelines / SocketAsyncEventArgs-based code",
        "ASP.NET Core MVC routing",
        "EF Core change tracker",
        "Newtonsoft.Json",
      ],
      correct: 0,
    },
    {
      q: "Calling .AsTask() on a ValueTask:",
      a: [
        "Always returns the same instance",
        "Allocates a Task when needed (e.g., to await it multiple times)",
        "Cancels the underlying operation",
        "Forces a thread-pool dispatch",
      ],
      correct: 1,
    },
    {
      q: "The biggest cost ValueTask avoids on the hot path is:",
      a: [
        "Boxing of structs",
        "Task object + state machine allocations when the work completes synchronously",
        "Reflection",
        "JIT warmup",
      ],
      correct: 1,
    },
    {
      q: "Storing a ValueTask in a List<ValueTask> for later WhenAll-like processing is:",
      a: [
        "Idiomatic",
        "Discouraged — use Task.WhenAll on materialized Tasks instead",
        "Required",
        "Always equivalent to AsTask",
      ],
      correct: 1,
    },
    {
      q: "A ValueTask wrapping a Task that completes asynchronously:",
      a: [
        "Avoids the Task allocation",
        "Still allocates a Task; the savings only apply on synchronous completion",
        "Cannot be awaited",
        "Is converted to a ValueTask<bool>",
      ],
      correct: 1,
    },
    {
      q: "ConfigureAwait(false) on a ValueTask:",
      a: [
        "Is illegal",
        "Behaves like Task: skips capturing the SynchronizationContext on resume",
        "Forces async completion",
        "Disables IValueTaskSource",
      ],
      correct: 1,
    },
    {
      q: "Which API famously returns ValueTask for performance?",
      a: [
        "Stream.ReadAsync overloads that take a Memory<byte>",
        "HttpClient.GetStringAsync",
        "File.ReadAllTextAsync",
        "DbContext.SaveChangesAsync",
      ],
      correct: 0,
    },
  ],

  // Azerbaijan — Async/Await and TAP
  "031": [
    {
      q: "An async method's body becomes:",
      a: [
        "A new thread immediately",
        "A compiler-generated state machine that suspends/resumes at each await",
        "An IEnumerable<Task>",
        "A scheduled job in the thread pool",
      ],
      correct: 1,
    },
    {
      q: "ConfigureAwait(false) on a Task means:",
      a: [
        "Cancel if not finished",
        "Don't capture the current SynchronizationContext; resume on any thread",
        "Force synchronous execution",
        "Allow exceptions to escape silently",
      ],
      correct: 1,
    },
    {
      q: "ASP.NET Core (no SynchronizationContext) makes ConfigureAwait(false):",
      a: [
        "Required to avoid deadlocks",
        "Largely irrelevant for application code (no captured context)",
        "Forbidden",
        "An error",
      ],
      correct: 1,
    },
    {
      q: "An async void method's exceptions:",
      a: [
        "Are caught by surrounding try/catch in the caller",
        "Propagate to the SynchronizationContext/UnhandledException, often crashing the process",
        "Are swallowed silently",
        "Are wrapped in AggregateException",
      ],
      correct: 1,
    },
    {
      q: "Task.Run vs. async/await: Task.Run is best for:",
      a: [
        "Offloading CPU-bound work to the thread pool",
        "Wrapping every async I/O call",
        "Making sync code async",
        "Avoiding the state machine entirely",
      ],
      correct: 0,
    },
    {
      q: "Awaiting a faulted Task throws:",
      a: [
        "AggregateException with all inner exceptions",
        "The first inner exception unwrapped",
        "TaskCanceledException always",
        "TimeoutException",
      ],
      correct: 1,
    },
    {
      q: "Calling .Result on a not-yet-completed Task from a UI thread:",
      a: [
        "Always works",
        "Risks deadlock if the awaited continuation needs that UI thread",
        "Triggers garbage collection",
        "Cancels the task",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about TAP (Task-based Asynchronous Pattern)?",
      a: [
        "Methods end in Async by convention",
        "They return Task/Task<T>/ValueTask",
        "They use IAsyncResult/Begin/End pairs",
        "They support cancellation via CancellationToken",
      ],
      correct: 2,
    },
    {
      q: "Task.WhenAll(t1, t2) when both fault:",
      a: [
        "Throws the first exception, drops the second",
        "On await unwraps the first exception, but Task.Exception holds an AggregateException with both",
        "Throws OperationCanceledException",
        "Returns a faulted Task with no exception",
      ],
      correct: 1,
    },
    {
      q: "An IAsyncEnumerable<T> is consumed with:",
      a: [
        "foreach (var x in source)",
        "await foreach (var x in source)",
        "yield foreach",
        "for await (let x of source)",
      ],
      correct: 1,
    },
  ],

  // Belarus — CancellationToken
  "112": [
    {
      q: "Cancellation in .NET is:",
      a: [
        "Preemptive — the runtime forcibly aborts threads",
        "Cooperative — code must check/throw based on the token",
        "Automatic on idle",
        "Only valid for I/O",
      ],
      correct: 1,
    },
    {
      q: "CancellationTokenSource is the:",
      a: [
        "Read side of cancellation",
        "Owner that produces tokens and can signal cancellation",
        "Token cache",
        "Async scheduler",
      ],
      correct: 1,
    },
    {
      q: "token.ThrowIfCancellationRequested() throws:",
      a: [
        "OperationCanceledException",
        "TaskCanceledException always",
        "InvalidOperationException",
        "Nothing; it returns false",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about CancellationToken?",
      a: [
        "It is a struct",
        "It has implicit conversion from CancellationTokenSource",
        "It supports Register(Action) for callbacks",
        "It can be linked to multiple sources via CreateLinkedTokenSource",
      ],
      correct: 1,
    },
    {
      q: "Disposing a CancellationTokenSource:",
      a: [
        "Cancels any tokens it issued",
        "Releases its callbacks and timers; does not signal cancellation",
        "Throws ObjectDisposedException to consumers",
        "Has no effect",
      ],
      correct: 1,
    },
    {
      q: "Linked token sources are used to:",
      a: [
        "Trigger cancellation if any of N sources cancels (e.g., request token + timeout)",
        "Require all sources to cancel before propagating",
        "Disable cancellation",
        "Skip GC of tokens",
      ],
      correct: 0,
    },
    {
      q: "A library that accepts a CancellationToken should:",
      a: [
        "Ignore it if it has no I/O",
        "Pass it down to inner async calls and periodically check on long CPU loops",
        "Throw immediately on entry",
        "Cancel the source after use",
      ],
      correct: 1,
    },
    {
      q: "CancellationTokenSource.CancelAfter(TimeSpan):",
      a: [
        "Starts an internal timer that calls Cancel after the delay",
        "Throws after delay",
        "Pauses tasks for the duration",
        "Resets pending registrations",
      ],
      correct: 0,
    },
    {
      q: "A common subtle bug is:",
      a: [
        "Awaiting Task.Delay without passing the token, leaving the delay running after cancel",
        "Using ThrowIfCancellationRequested in a finally",
        "Linking tokens",
        "Disposing the CTS",
      ],
      correct: 0,
    },
    {
      q: "OperationCanceledException is treated specially by await in that:",
      a: [
        "It is wrapped in AggregateException",
        "If the token matches the awaiter's, the surrounding Task is set to Canceled rather than Faulted",
        "It is always swallowed",
        "It is rethrown twice",
      ],
      correct: 1,
    },
  ],

  // Belgium — Dependency Injection
  "056": [
    {
      q: "MS DI's three lifetimes are:",
      a: [
        "Singleton, Transient, Scoped",
        "Per-request, per-thread, per-app",
        "Singleton, Prototype, Session",
        "Static, Lazy, Eager",
      ],
      correct: 0,
    },
    {
      q: "Capturing a Scoped service in a Singleton results in:",
      a: [
        "Automatic upgrade to Singleton",
        "A 'captured' lifetime bug; the scoped instance lives forever, often across requests",
        "An error logged but ignored",
        "Recompilation",
      ],
      correct: 1,
    },
    {
      q: "Which feature is in Autofac but NOT in the built-in container?",
      a: [
        "Constructor injection",
        "Property injection by default and modules",
        "Singleton lifetime",
        "Resolving generics",
      ],
      correct: 1,
    },
    {
      q: "Open generic registrations are useful for:",
      a: [
        "Registering ILogger<> once for all T",
        "Registering one delegate per closed generic",
        "Disabling generic constraints",
        "Hot reload",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about DI in ASP.NET Core?",
      a: [
        "IServiceProvider can be requested via constructor",
        "BuildServiceProvider() is typically called automatically by the host",
        "Service resolution always returns a new instance regardless of lifetime",
        "Scopes are created per HTTP request by default",
      ],
      correct: 2,
    },
    {
      q: "AddSingleton<IFoo>(sp => new Foo(...)) vs. AddSingleton<IFoo, Foo>() differ in that:",
      a: [
        "The factory variant lets you control construction explicitly",
        "Only the second one works",
        "Only the first uses lazy instantiation",
        "Only the second supports interfaces",
      ],
      correct: 0,
    },
    {
      q: "Resolving IEnumerable<IFoo> when several IFoo are registered yields:",
      a: [
        "An exception",
        "All registrations in registration order",
        "Only the last registration",
        "The default registration",
      ],
      correct: 1,
    },
    {
      q: "Keyed services (in modern .NET DI) allow:",
      a: [
        "Resolving registrations by a key (string/enum) at injection time",
        "Encrypted DI",
        "Property injection",
        "Per-thread scoping",
      ],
      correct: 0,
    },
    {
      q: "Service locator anti-pattern in DI typically looks like:",
      a: [
        "Constructor injection of dependencies",
        "Injecting IServiceProvider and resolving everything manually inside methods",
        "Registering interfaces",
        "Using factory delegates",
      ],
      correct: 1,
    },
    {
      q: "A decorator pattern in DI (e.g., Scrutor) is used to:",
      a: [
        "Wrap registered services with additional behavior (logging, caching) transparently",
        "Speed up resolution",
        "Skip GC of services",
        "Force singletons",
      ],
      correct: 0,
    },
  ],

  // Bosnia and Herzegovina — Middleware pipeline
  "070": [
    {
      q: "An ASP.NET Core middleware is invoked via:",
      a: [
        "An attribute on a controller",
        "RequestDelegate composition with Use/Map/Run",
        "An IFilter implementation",
        "A SignalR hub",
      ],
      correct: 1,
    },
    {
      q: "app.Run vs. app.Use differ in that:",
      a: [
        "Run is terminal — it does not call next",
        "Use is terminal",
        "Both call next",
        "They're identical",
      ],
      correct: 0,
    },
    {
      q: "Middleware execution order is:",
      a: [
        "Reverse of registration order on the way in",
        "The order Use/Map calls were made; response phase runs in reverse",
        "Alphabetical",
        "Defined by priority attributes",
      ],
      correct: 1,
    },
    {
      q: "UseExceptionHandler should be:",
      a: [
        "Last in the pipeline",
        "Near the top so it catches downstream exceptions",
        "Inside a controller",
        "Only in development",
      ],
      correct: 1,
    },
    {
      q: "UseRouting and the endpoint executor divide:",
      a: [
        "Route matching from endpoint execution, allowing middleware between to know the chosen endpoint",
        "Routing from controllers entirely",
        "Static files from MVC",
        "API from MVC",
      ],
      correct: 0,
    },
    {
      q: "Map branches the pipeline by:",
      a: [
        "Path prefix match",
        "Hostname",
        "HTTP method",
        "User claim",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about middleware?",
      a: [
        "It can short-circuit by not calling next",
        "It can inspect/modify the response on the way out",
        "Each request runs middleware on its own thread exclusively",
        "Singletons cache RequestDelegate references for performance",
      ],
      correct: 2,
    },
    {
      q: "Convention-based middleware classes use:",
      a: [
        "An InvokeAsync(HttpContext) method via duck typing",
        "An IMiddleware interface only",
        "An attribute [Middleware]",
        "Reflection on constructors only",
      ],
      correct: 0,
    },
    {
      q: "Static files served by UseStaticFiles bypass MVC by:",
      a: [
        "Calling next() then returning",
        "Short-circuiting when the requested path matches a file under wwwroot",
        "Forcing the controller pipeline",
        "Caching everything in memory",
      ],
      correct: 1,
    },
    {
      q: "Custom IMiddleware vs. convention-based middleware differs by:",
      a: [
        "IMiddleware supports per-request dependency injection via the container",
        "Convention-based runs faster",
        "IMiddleware only works in Blazor",
        "There is no difference",
      ],
      correct: 0,
    },
  ],

  // Bulgaria — MVC vs. Razor Pages vs. Blazor
  "100": [
    {
      q: "Razor Pages is best described as:",
      a: [
        "An MVC variant where each URL maps to a page with handlers (OnGet/OnPost)",
        "Server-side controllers with separate views",
        "A SignalR-based UI",
        "A Web API model",
      ],
      correct: 0,
    },
    {
      q: "Blazor Server uses what to send UI updates to the browser?",
      a: [
        "REST API",
        "SignalR (WebSockets) circuit pushing DOM diffs",
        "Server-Sent Events with full HTML reloads",
        "Long polling per render",
      ],
      correct: 1,
    },
    {
      q: "Blazor WebAssembly runs:",
      a: [
        "C# on the server",
        "C#/IL in the browser via a .NET runtime compiled to WebAssembly",
        "JavaScript only",
        "Native ARM binaries",
      ],
      correct: 1,
    },
    {
      q: "MVC controllers are well-suited for:",
      a: [
        "REST-style APIs with attribute routing",
        "Interactive client-only UIs",
        "Sole choice for Server-Side Rendering",
        "Replacing Razor",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about Razor Pages?",
      a: [
        "Each page has its own PageModel",
        "It supports model binding and validation like MVC",
        "It uses controllers that return ViewResults",
        "Handlers are named OnGet, OnPost, OnPostHandlerName",
      ],
      correct: 2,
    },
    {
      q: "Blazor Server's main downside is:",
      a: [
        "Cold-start CPU",
        "Latency and scale tied to the SignalR circuit (every UI event is a network call)",
        "No support for components",
        "No JSInterop",
      ],
      correct: 1,
    },
    {
      q: "Blazor WebAssembly's main downside historically is:",
      a: [
        "Large initial download and slow JIT",
        "Cannot access browser APIs",
        "No DI",
        "No two-way binding",
      ],
      correct: 0,
    },
    {
      q: "Which Blazor hosting model supports working offline as a PWA most readily?",
      a: [
        "Blazor Server",
        "Blazor WebAssembly",
        "Both equally",
        "Neither",
      ],
      correct: 1,
    },
    {
      q: "MVC's Tag Helpers vs. Razor Pages:",
      a: [
        "Tag Helpers only work in MVC",
        "Tag Helpers work in both MVC views and Razor Pages",
        "Tag Helpers replace controllers",
        "Tag Helpers are deprecated",
      ],
      correct: 1,
    },
    {
      q: "Blazor United/SSR-with-streaming (modern .NET) does what?",
      a: [
        "Server-renders first paint, then upgrades to interactive Server or WASM modes per component",
        "Pre-renders only static HTML, never interactive",
        "Disables WASM",
        "Sends UI updates via REST",
      ],
      correct: 0,
    },
  ],

  // Croatia — EF Core internals
  "191": [
    {
      q: "EF Core change tracking works by:",
      a: [
        "Snapshotting entity values on attach/query and comparing on SaveChanges",
        "Triggers in the database",
        "Manual marking of every property",
        "GC notifications",
      ],
      correct: 0,
    },
    {
      q: "AsNoTracking() is recommended when:",
      a: [
        "You're reading data with no plan to update it, to skip change tracking overhead",
        "You want to insert a new row",
        "You need optimistic concurrency",
        "You want deferred execution",
      ],
      correct: 0,
    },
    {
      q: "SaveChanges executes:",
      a: [
        "One UPDATE/INSERT per entity, serially with new connections",
        "Batched INSERT/UPDATE/DELETE statements within a single transaction by default",
        "Bulk copy always",
        "Stored procedures only",
      ],
      correct: 1,
    },
    {
      q: "Migrations are:",
      a: [
        "Database snapshots stored binary",
        "C# classes generated by EF that diff the model and produce SQL Up/Down operations",
        "Linked-server scripts",
        "DACPACs in disguise",
      ],
      correct: 1,
    },
    {
      q: "FromSqlInterpolated vs. FromSqlRaw differ in that:",
      a: [
        "Interpolated converts interpolated args to parameters automatically; Raw does not interpolate",
        "Only Raw is supported",
        "Interpolated bypasses change tracking",
        "Interpolated requires stored procedures",
      ],
      correct: 0,
    },
    {
      q: "Lazy loading in EF Core requires:",
      a: [
        "Marking properties as virtual and enabling lazy-loading proxies, or using ILazyLoader",
        "Nothing; it's on by default",
        "An attribute [LazyLoad]",
        "A second context",
      ],
      correct: 0,
    },
    {
      q: "Cartesian explosion typically occurs when:",
      a: [
        "Using AsNoTracking",
        "Loading multiple parallel collections via Include in a single query — EF Core 5+ split queries fix this",
        "Calling FirstOrDefault",
        "Querying without filters",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about EF Core SaveChanges?",
      a: [
        "It infers UPDATE vs. INSERT from EntityState",
        "It uses optimistic concurrency via rowversion/concurrency tokens",
        "It always uses a stored procedure named save_changes",
        "It can be wrapped in an explicit DbContextTransaction",
      ],
      correct: 2,
    },
    {
      q: "OwnedTypes in EF Core are:",
      a: [
        "Detached entities",
        "Value-object-like types stored in the owner's table (or owned table) without a separate identity",
        "Replacements for foreign keys",
        "JSON columns only",
      ],
      correct: 1,
    },
    {
      q: "Query splitting (AsSplitQuery) is preferred when:",
      a: [
        "You want one round-trip even with many includes",
        "Cartesian explosion across includes causes excessive duplication; you accept multiple round-trips",
        "You only need a count",
        "You need a stored procedure",
      ],
      correct: 1,
    },
  ],

  // Cyprus — Dapper
  "196": [
    {
      q: "Dapper is best categorized as:",
      a: [
        "A full ORM with migrations",
        "A micro-ORM: extension methods on IDbConnection that map result sets to POCOs",
        "A reverse-ETL tool",
        "A query builder DSL",
      ],
      correct: 1,
    },
    {
      q: "Dapper achieves its speed by:",
      a: [
        "Skipping ADO.NET",
        "Caching dynamic IL mappers per query shape and avoiding change tracking",
        "Using reflection on every column",
        "Compiling queries to native code",
      ],
      correct: 1,
    },
    {
      q: "Parameterizing a query with Dapper uses:",
      a: [
        "String interpolation",
        "An anonymous object or DynamicParameters bag",
        "Sql.Format helper",
        "JSON",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about Dapper?",
      a: [
        "It supports stored procedures (CommandType.StoredProcedure)",
        "It tracks entity changes automatically",
        "It supports multi-mapping via Query<A,B,TReturn>(...)",
        "It supports async via QueryAsync",
      ],
      correct: 1,
    },
    {
      q: "QueryMultiple is used when:",
      a: [
        "You have multiple result sets from one round-trip and read each via .Read<T>()",
        "You want pagination",
        "You need to retry on failure",
        "You compose CTEs",
      ],
      correct: 0,
    },
    {
      q: "Dapper.Contrib adds:",
      a: [
        "Connection pooling",
        "Convention-based CRUD helpers (Insert/Update/Delete/Get/GetAll)",
        "Migrations",
        "Change tracking",
      ],
      correct: 1,
    },
    {
      q: "A typical 'IN' clause with Dapper uses:",
      a: [
        "Manual string concatenation",
        "An IEnumerable parameter expanded automatically to @ids1, @ids2, ...",
        "A table-valued parameter only",
        "A JSON_VALUE expression",
      ],
      correct: 1,
    },
    {
      q: "Dapper's main advantage over EF Core is typically:",
      a: [
        "Higher-level navigation graph and migrations",
        "Tight SQL control with very low overhead per query",
        "Built-in caching and identity map",
        "First-class LINQ support",
      ],
      correct: 1,
    },
    {
      q: "Mapping a query that returns columns not present on the POCO will:",
      a: [
        "Throw at runtime",
        "Be silently ignored",
        "Auto-create properties",
        "Force a recompile",
      ],
      correct: 1,
    },
    {
      q: "splitOn parameter in multi-mapping is used to:",
      a: [
        "Indicate the column where the next mapped type starts",
        "Specify the database column collation",
        "Define a sharding key",
        "Configure pagination",
      ],
      correct: 0,
    },
  ],

  // Czech Republic — LINQ expression trees vs. delegates
  "203": [
    {
      q: "Expression<Func<T,bool>> vs. Func<T,bool> differ in that:",
      a: [
        "Expression is the compiled delegate; Func is the tree",
        "Expression is a data-tree representation parseable by providers; Func is compiled code",
        "There is no difference at runtime",
        "Expression requires unsafe context",
      ],
      correct: 1,
    },
    {
      q: "IQueryable<T> typically takes:",
      a: [
        "Func delegates and runs in memory",
        "Expression trees so a provider can translate them to SQL/other queries",
        "Action delegates",
        "Lazy<T> wrappers",
      ],
      correct: 1,
    },
    {
      q: "Calling .ToList() on an IQueryable forces:",
      a: [
        "Deferred execution to remain",
        "Materialization via the provider (e.g., SQL execution and result hydration)",
        "Translation to LINQ-to-Objects",
        "Recompilation of the query",
      ],
      correct: 1,
    },
    {
      q: "Calling AsEnumerable() between two LINQ operators on an EF query:",
      a: [
        "Pushes the rest of the operators to the database",
        "Forces remaining operators to run client-side over the materialized rows",
        "Throws",
        "Is a no-op",
      ],
      correct: 1,
    },
    {
      q: "Expression.Compile() does what?",
      a: [
        "Converts an expression tree into a delegate via dynamic IL generation",
        "Validates the tree only",
        "Sends it to a provider",
        "Caches it in the CLR for free",
      ],
      correct: 0,
    },
    {
      q: "Why might a LINQ-to-EF query throw 'could not be translated'?",
      a: [
        "Calling client-side methods (e.g., a custom C# function) inside Where",
        "Using == on integers",
        "Selecting columns by name",
        "Using OrderBy",
      ],
      correct: 0,
    },
    {
      q: "Compiled queries (EF.CompileQuery) help by:",
      a: [
        "Caching translation/plan generation so repeated calls skip parsing",
        "Encrypting queries",
        "Disabling change tracking",
        "Pre-warming the database",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about expression trees?",
      a: [
        "They can be inspected and modified at runtime",
        "They support BlockExpression, conditional, lambdas, parameter access",
        "They support arbitrary statements like try/finally trivially in C#",
        "ExpressionVisitor is the standard tool to walk them",
      ],
      correct: 2,
    },
    {
      q: "When you write x => x.Name == 'a', the C# compiler:",
      a: [
        "Always emits a delegate",
        "Emits a delegate or an expression tree depending on the inferred type at the call site",
        "Emits IL inlined into the caller",
        "Calls Expression.Lambda explicitly",
      ],
      correct: 1,
    },
    {
      q: "A provider implementing IQueryProvider must:",
      a: [
        "Translate the expression tree into its native query language and return results",
        "Always run in-memory",
        "Call Expression.Compile",
        "Inherit from DbContext",
      ],
      correct: 0,
    },
  ],

  // Denmark — Reflection vs. Roslyn codegen
  "208": [
    {
      q: "Reflection's main downsides include:",
      a: [
        "Slower invocation, AOT/trimming hostility, less compile-time safety",
        "Excessive type checking",
        "Cannot read attributes",
        "Cannot construct objects",
      ],
      correct: 0,
    },
    {
      q: "Roslyn-based source generators run:",
      a: [
        "At runtime during method invocation",
        "At build time, contributing source files to the compilation",
        "At install time",
        "Only in Visual Studio's design surface",
      ],
      correct: 1,
    },
    {
      q: "Generated code from source generators:",
      a: [
        "Is invisible to debuggers",
        "Participates in compilation like hand-written code, with type checking and IntelliSense",
        "Cannot use generics",
        "Runs in an isolated AppDomain",
      ],
      correct: 1,
    },
    {
      q: "Which is TRUE about reflection-based serializers vs. source-generated ones?",
      a: [
        "Reflection-based are AOT-friendly by default",
        "Source-generated avoid runtime reflection cost and survive linker trimming",
        "Source-generated require unsafe code",
        "Reflection is always faster",
      ],
      correct: 1,
    },
    {
      q: "Caching MethodInfo and using DynamicMethod or Expression.Compile primarily:",
      a: [
        "Helps amortize reflection cost when you must use reflection",
        "Forces JIT to disable inlining",
        "Bypasses CAS",
        "Auto-generates source",
      ],
      correct: 0,
    },
    {
      q: "Reflection.Emit lets you:",
      a: [
        "Generate IL at runtime into a DynamicAssembly",
        "Read attributes only",
        "Statically type external classes",
        "Resolve generics at compile time",
      ],
      correct: 0,
    },
    {
      q: "Incremental generators differ from ISourceGenerator by:",
      a: [
        "Caching intermediate transforms so the IDE rebuilds only what changed",
        "Running at runtime instead of build time",
        "Generating IL instead of C#",
        "Producing assemblies, not source",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about Roslyn-generated code?",
      a: [
        "It can use partial classes/methods to plug into existing types",
        "It can emit XML doc comments",
        "It can run arbitrary side effects during build",
        "It can rewrite (replace) original source code in place",
      ],
      correct: 3,
    },
    {
      q: "GetType().GetProperty('X').GetValue(obj) per call:",
      a: [
        "Is allocation-free",
        "Performs a lookup and boxes value-type values returned",
        "Inlines into a direct field access",
        "Uses Span<T>",
      ],
      correct: 1,
    },
    {
      q: "AOT-friendly designs prefer:",
      a: [
        "Reflection over interfaces",
        "Source generation, marshaling intrinsics, no dynamic codegen",
        "Reflection.Emit",
        "Activator.CreateInstance everywhere",
      ],
      correct: 1,
    },
  ],

  // Estonia — Source generators
  "233": [
    {
      q: "An IIncrementalGenerator's main API entry is:",
      a: [
        "Initialize(IncrementalGeneratorInitializationContext context)",
        "Execute(GeneratorExecutionContext context)",
        "Compile(string source)",
        "OnBuild(BuildContext context)",
      ],
      correct: 0,
    },
    {
      q: "Source generators produce:",
      a: [
        "IL emitted directly into the output assembly without source",
        "Additional C# source files added to the compilation",
        "Native code only",
        "Pre-compiled DLLs",
      ],
      correct: 1,
    },
    {
      q: "The biggest reason to prefer incremental generators is:",
      a: [
        "IDE responsiveness; pipelines avoid recomputation across keystrokes",
        "Wider language support",
        "Ability to write to disk",
        "Avoiding the Roslyn analyzer ecosystem",
      ],
      correct: 0,
    },
    {
      q: "System.Text.Json's source-generated serializer requires:",
      a: [
        "A partial class derived from JsonSerializerContext with [JsonSerializable]",
        "Reflection.Emit",
        "A T4 template",
        "An MSBuild custom task",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about source generators?",
      a: [
        "They can read syntax trees and the semantic model",
        "They are run by the C# compiler as part of build",
        "They can mutate existing source files in-place",
        "They can add files via context.AddSource",
      ],
      correct: 2,
    },
    {
      q: "A LoggerMessage source generator's purpose is to:",
      a: [
        "Replace ILogger entirely",
        "Generate strongly typed, allocation-light logging methods at compile time",
        "Format JSON at runtime",
        "Implement custom sinks",
      ],
      correct: 1,
    },
    {
      q: "Source generators can be packaged as:",
      a: [
        "Only project references",
        "NuGet packages with analyzer/dotnet/cs/ folder layout",
        "MSBuild tasks only",
        "Visual Studio extensions only",
      ],
      correct: 1,
    },
    {
      q: "GeneratorAttribute on the class marks it as:",
      a: [
        "An analyzer",
        "A Roslyn source generator discovered by the compiler",
        "A test fixture",
        "An obsolete API",
      ],
      correct: 1,
    },
    {
      q: "Why use [ModuleInitializer] in generated code?",
      a: [
        "To set up state before any user code runs in that module",
        "To register an HTTP route",
        "To boot the CLR",
        "To force AOT",
      ],
      correct: 0,
    },
    {
      q: "A generator should AVOID:",
      a: [
        "Heavy IO/network on every keystroke; prefer pure functions over inputs",
        "Adding partial methods",
        "Reading attributes",
        "Emitting nullable annotations",
      ],
      correct: 0,
    },
  ],

  // Finland — Generics variance
  "246": [
    {
      q: "out T in an interface declares the parameter as:",
      a: [
        "Contravariant",
        "Covariant",
        "Invariant",
        "Pinned",
      ],
      correct: 1,
    },
    {
      q: "Variance modifiers can be applied to:",
      a: [
        "Classes",
        "Interfaces and delegates only",
        "Structs",
        "Records",
      ],
      correct: 1,
    },
    {
      q: "IEnumerable<Cat> can be assigned to IEnumerable<Animal> because:",
      a: [
        "IEnumerable<T> is contravariant",
        "IEnumerable<T> is declared as IEnumerable<out T>",
        "Cat boxes to Animal",
        "List<T> implements IEnumerable<T> as variant",
      ],
      correct: 1,
    },
    {
      q: "Action<Animal> is assignable to Action<Cat> because:",
      a: [
        "Delegates are covariant in their argument",
        "Action<in T> is contravariant",
        "Delegates ignore type parameters",
        "It's reference identity only",
      ],
      correct: 1,
    },
    {
      q: "List<T> is invariant. Why?",
      a: [
        "Because it both consumes and produces T",
        "Because lists are slow",
        "Because T is a struct",
        "Because the CLR forbids generics on collections",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about variance?",
      a: [
        "Value types cannot participate in reference conversions used by variance",
        "Variance applies only to generic type parameters declared with in/out",
        "C# arrays are covariant for reference types (unsafe historically)",
        "Variance allows changing the underlying object's type at runtime",
      ],
      correct: 3,
    },
    {
      q: "Func<in T, out TResult> means:",
      a: [
        "T is covariant, TResult is contravariant",
        "T is contravariant, TResult is covariant",
        "Both invariant",
        "Both covariant",
      ],
      correct: 1,
    },
    {
      q: "IComparer<T> is declared as:",
      a: [
        "IComparer<out T>",
        "IComparer<in T>",
        "IComparer<T> (invariant)",
        "IComparer<T> with neither modifier but treated as out",
      ],
      correct: 1,
    },
    {
      q: "Why are arrays' covariance considered a wart?",
      a: [
        "It enables compile-time check but runtime ArrayTypeMismatchException on writes",
        "Arrays are not covariant",
        "It prevents indexing",
        "It only works with value types",
      ],
      correct: 0,
    },
    {
      q: "Adding out T to an interface restricts T to:",
      a: [
        "Output positions only (return types, out parameters)",
        "Input positions",
        "Static positions",
        "By-ref positions",
      ],
      correct: 0,
    },
  ],

  // France — Span-based text parsing
  "250": [
    {
      q: "ReadOnlySpan<char> over a string can:",
      a: [
        "Mutate the underlying string",
        "Slice without allocating, enabling zero-alloc parsing",
        "Be sent across async boundaries safely as a field",
        "Be boxed when needed",
      ],
      correct: 1,
    },
    {
      q: "Utf8Parser.TryParse parses from:",
      a: [
        "string",
        "ReadOnlySpan<byte> of UTF-8 bytes",
        "Stream",
        "JSON tokens",
      ],
      correct: 1,
    },
    {
      q: "string.Split typically allocates because:",
      a: [
        "It returns a new string[] of substrings",
        "It mutates the original",
        "It internally copies the buffer twice",
        "It boxes chars",
      ],
      correct: 0,
    },
    {
      q: "MemoryExtensions provides span-friendly versions of:",
      a: [
        "IndexOf, Split, Contains, StartsWith, etc. on ReadOnlySpan<char>",
        "LINQ to Objects",
        "Async iteration",
        "Reflection",
      ],
      correct: 0,
    },
    {
      q: "Why does parsing logs with ReadOnlySpan beat string.Split + Parse?",
      a: [
        "Eliminates per-line substring/array allocations and reduces GC pressure",
        "It runs on multiple threads",
        "It compiles to assembly directly",
        "It bypasses culture handling",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about ReadOnlySpan<char>?",
      a: [
        "It can be assigned from a literal string",
        "You can store it in a class field",
        "Calling .ToString() materializes a new string",
        "You can do bounds-checked indexing without allocations",
      ],
      correct: 1,
    },
    {
      q: "MemoryMarshal.Cast<char, byte>(span):",
      a: [
        "Allocates a new byte array",
        "Reinterprets the span as bytes (twice as many entries on UTF-16)",
        "Encodes to UTF-8",
        "Is unsafe and disallowed",
      ],
      correct: 1,
    },
    {
      q: "int.TryParse(ReadOnlySpan<char>, out int) was added to:",
      a: [
        "Avoid the string allocation a substring would require",
        "Speed up culture handling",
        "Replace int.Parse",
        "Support BigInteger parsing",
      ],
      correct: 0,
    },
    {
      q: "ArrayPool<char>.Shared.Rent is paired with parsing because:",
      a: [
        "It rents a temporary char[] buffer that you return after use, avoiding GC churn",
        "It pins arrays automatically",
        "It compresses arrays",
        "It boxes them",
      ],
      correct: 0,
    },
    {
      q: "A common bug parsing with Span is:",
      a: [
        "Indexing past length (Span throws IndexOutOfRangeException)",
        "Forgetting to call Dispose",
        "Implicit boxing",
        "GC retention of the underlying string",
      ],
      correct: 0,
    },
  ],

  // Georgia — Structured logging
  "268": [
    {
      q: "Why use message templates like LogInformation('User {UserId} did {Action}', id, a)?",
      a: [
        "So the sink can store id/a as indexed properties, not just a formatted string",
        "Because string interpolation is forbidden",
        "It's the only way to avoid allocations",
        "It encrypts the values",
      ],
      correct: 0,
    },
    {
      q: "Serilog's main destinations are called:",
      a: [
        "Channels",
        "Sinks",
        "Brokers",
        "Outputs",
      ],
      correct: 1,
    },
    {
      q: "An ILogger<T>'s T is used to:",
      a: [
        "Provide a category name automatically based on the type",
        "Filter logs by language",
        "Compile the message template",
        "Cache messages",
      ],
      correct: 0,
    },
    {
      q: "LogLevel order from least to most severe is:",
      a: [
        "Trace, Debug, Information, Warning, Error, Critical",
        "Information, Trace, Debug, Warning, Error, Fatal",
        "Verbose, Information, Warning, Error",
        "Debug, Info, Warn, Error, Trace",
      ],
      correct: 0,
    },
    {
      q: "Scopes (BeginScope) primarily allow:",
      a: [
        "Attaching contextual properties (e.g., RequestId) to all logs emitted within the scope",
        "Replacing categories",
        "Throttling",
        "Cancelling logs",
      ],
      correct: 0,
    },
    {
      q: "High-performance logging in .NET 6+ uses:",
      a: [
        "LoggerMessage source generators with [LoggerMessage] attribute",
        "Manual string.Format with caching",
        "Reflection over args",
        "Async sinks only",
      ],
      correct: 0,
    },
    {
      q: "Filter rules in ILogger are configured by:",
      a: [
        "Per-category and per-level thresholds (e.g., 'Microsoft' = Warning)",
        "Global on/off only",
        "Code attributes",
        "Environment variables only",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about structured logging?",
      a: [
        "It enables querying logs by typed fields",
        "Templates allow uniform messages for grouping",
        "It always implies async I/O",
        "It pairs well with correlation IDs across services",
      ],
      correct: 2,
    },
    {
      q: "NLog's targets vs. Serilog's sinks:",
      a: [
        "Are conceptually equivalent: destinations like file, db, network",
        "Differ in that NLog is async-only",
        "Differ in that Serilog has no file target",
        "Are completely different concepts",
      ],
      correct: 0,
    },
    {
      q: "Why avoid string interpolation when calling ILogger.LogInformation?",
      a: [
        "The pre-built string loses property structure and is allocated even when the level is filtered out",
        "Interpolation is forbidden by C#",
        "Interpolation breaks DI",
        "Interpolation crashes Serilog",
      ],
      correct: 0,
    },
  ],

  // Germany — Configuration with IOptions
  "276": [
    {
      q: "ConfigurationBuilder's default precedence when later sources override earlier is:",
      a: [
        "appsettings.json → env-specific json → user secrets → environment variables → command line",
        "Command line first, env last",
        "Env vars never override JSON",
        "User secrets in production",
      ],
      correct: 0,
    },
    {
      q: "IOptions<T> vs. IOptionsSnapshot<T> vs. IOptionsMonitor<T>:",
      a: [
        "Options: singleton snapshot at startup; Snapshot: per-scope; Monitor: live updates with change notifications",
        "All three identical",
        "Monitor is per-request only",
        "Snapshot is for unit tests",
      ],
      correct: 0,
    },
    {
      q: "User Secrets are intended for:",
      a: [
        "Production",
        "Local development to keep secrets out of source control",
        "TLS certificates",
        "Public API keys",
      ],
      correct: 1,
    },
    {
      q: "Binding a section uses:",
      a: [
        "services.Configure<MyOptions>(configuration.GetSection('My'))",
        "Manual reflection",
        "MEF",
        "MS DI's Auto-wire",
      ],
      correct: 0,
    },
    {
      q: "Azure Key Vault provider integration:",
      a: [
        "Adds a configuration source whose values are fetched from Key Vault, authenticated via managed identity",
        "Replaces all other configuration sources",
        "Requires storing secrets in appsettings.json",
        "Only works in App Service",
      ],
      correct: 0,
    },
    {
      q: "Environment variables can map to nested configuration keys via:",
      a: [
        "Double underscores (e.g., MyOptions__Section__Key)",
        "Slashes",
        "JSON paths",
        "Dollar signs",
      ],
      correct: 0,
    },
    {
      q: "IOptionsMonitor<T>.OnChange fires when:",
      a: [
        "The underlying configuration source notifies a reload (e.g., file changed)",
        "Every request",
        "Once at startup",
        "On every IOptions resolution",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about IOptions<T>?",
      a: [
        "It validates via DataAnnotations when ValidateDataAnnotations is configured",
        "It's resolved as singleton by the host",
        "Updating appsettings.json automatically refreshes IOptions<T>.Value",
        "It's the lowest-overhead options interface",
      ],
      correct: 2,
    },
    {
      q: "ConfigurationBuilder.AddJsonFile(reloadOnChange: true):",
      a: [
        "Watches the file with FileSystemWatcher and re-reads on changes",
        "Disables file reading",
        "Is for binary files only",
        "Reads at startup only",
      ],
      correct: 0,
    },
    {
      q: "Best practice for secrets in production is typically:",
      a: [
        "Commit them encrypted",
        "Use a managed secret store (Key Vault, Vault) with workload identity authentication",
        "Email them",
        "Store in environment variables in plaintext only",
      ],
      correct: 1,
    },
  ],

  // Greece — HttpClientFactory and Polly
  "300": [
    {
      q: "HttpClientFactory primarily solves:",
      a: [
        "Memory leaks in JSON deserialization",
        "Socket exhaustion and DNS staleness from naive new HttpClient() usage",
        "Async deadlocks",
        "TLS negotiation",
      ],
      correct: 1,
    },
    {
      q: "Named clients are registered via:",
      a: [
        "services.AddHttpClient('github', c => c.BaseAddress = ...)",
        "services.AddHttpClientNamed",
        "HttpClient.Configure('github', ...)",
        "Reflection on attributes",
      ],
      correct: 0,
    },
    {
      q: "Typed clients differ from named clients by:",
      a: [
        "Being injected by their type with HttpClient pre-configured for them",
        "Being faster",
        "Skipping handler pooling",
        "Not supporting DI",
      ],
      correct: 0,
    },
    {
      q: "Polly's circuit breaker policy is intended to:",
      a: [
        "Slow down retries",
        "Stop calling a failing dependency after a threshold and fail fast until reset",
        "Replace timeouts",
        "Authenticate requests",
      ],
      correct: 1,
    },
    {
      q: "Retry with exponential backoff helps avoid:",
      a: [
        "Storms that worsen an already-overloaded downstream",
        "Cold starts",
        "TLS issues",
        "DNS lookups",
      ],
      correct: 0,
    },
    {
      q: "Bulkhead isolation in Polly limits:",
      a: [
        "Concurrent calls (and optional queue) to a dependency so failures don't drain all threads",
        "Bandwidth per route",
        "Memory grants",
        "GC frequency",
      ],
      correct: 0,
    },
    {
      q: "AddPolicyHandler attaches:",
      a: [
        "A Polly policy to the HttpClient pipeline as a DelegatingHandler",
        "Authentication only",
        "JSON logging",
        "Compression",
      ],
      correct: 0,
    },
    {
      q: "Default HttpMessageHandler lifetime in HttpClientFactory is:",
      a: [
        "Infinite",
        "2 minutes (rotated to handle DNS changes)",
        "10 seconds",
        "Per-request",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about HttpClient?",
      a: [
        "Disposing the HttpClient closes its underlying TCP connection immediately",
        "HttpClient is thread-safe for sending concurrent requests",
        "HttpClientFactory pools handlers across HttpClient instances",
        "BaseAddress + relative URIs is idiomatic",
      ],
      correct: 0,
    },
    {
      q: "A jittered retry strategy:",
      a: [
        "Adds randomness to backoff intervals to desynchronize retries",
        "Skips retries randomly",
        "Throws random exceptions",
        "Adds random headers",
      ],
      correct: 0,
    },
  ],

  // Hungary — gRPC
  "348": [
    {
      q: "gRPC contracts are defined in:",
      a: [
        "C# attributes",
        ".proto files (Protocol Buffers IDL)",
        "OpenAPI",
        "WSDL",
      ],
      correct: 1,
    },
    {
      q: "The default transport for gRPC is:",
      a: [
        "HTTP/1.1",
        "HTTP/2 with binary framing",
        "QUIC always",
        "TCP raw sockets",
      ],
      correct: 1,
    },
    {
      q: "Streaming RPC types in gRPC are:",
      a: [
        "Unary only",
        "Unary, server streaming, client streaming, bidirectional streaming",
        "Pub/sub only",
        "Pull-based only",
      ],
      correct: 1,
    },
    {
      q: "Why is Protobuf typically smaller than JSON on the wire?",
      a: [
        "Field names aren't sent; numbers tag fields, and varints encode integers compactly",
        "It compresses everything with gzip",
        "It uses base64",
        "It uses XML",
      ],
      correct: 0,
    },
    {
      q: "gRPC interceptors are roughly equivalent to:",
      a: [
        "ASP.NET Core middleware for the gRPC pipeline",
        "WCF behaviors only",
        "JSON converters",
        "Polly policies",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about gRPC in ASP.NET Core?",
      a: [
        "Requires HTTP/2; some hosts need explicit configuration",
        "Reflection service is optional",
        "Browsers can use gRPC directly with no proxy",
        "Code generation runs at build time from .proto files",
      ],
      correct: 2,
    },
    {
      q: "Deadline propagation in gRPC means:",
      a: [
        "A caller's deadline is passed downstream so chained calls share a budget",
        "The server reschedules tasks",
        "The client polls until done",
        "Cancellation is preemptive",
      ],
      correct: 0,
    },
    {
      q: "ServerCallContext gives the server access to:",
      a: [
        "Headers, deadline, cancellation token, peer info",
        "Database connections automatically",
        "JSON serializers",
        "The Kestrel pipeline directly",
      ],
      correct: 0,
    },
    {
      q: "Reusing a gRPC channel across calls is:",
      a: [
        "Discouraged",
        "Recommended; channels are designed to multiplex many calls over HTTP/2",
        "Required to call only once",
        "Limited to one call per channel",
      ],
      correct: 1,
    },
    {
      q: "Which is TRUE about .proto field numbers?",
      a: [
        "They define wire compatibility; changing them is a breaking change",
        "They are optional",
        "They must equal field declaration order",
        "They are alphabetical strings",
      ],
      correct: 0,
    },
  ],

  // Iceland — SignalR
  "352": [
    {
      q: "SignalR's preferred transport is:",
      a: [
        "WebSockets, with fallbacks to SSE/long-polling",
        "Polling every second",
        "REST",
        "gRPC",
      ],
      correct: 0,
    },
    {
      q: "A Hub method is invoked by:",
      a: [
        "An HTTP route",
        "Clients sending an invocation message over the connection (RPC-style)",
        "Background timers",
        "WebHook calls",
      ],
      correct: 1,
    },
    {
      q: "Groups in SignalR are:",
      a: [
        "Auth roles",
        "Logical sets of connections that you can target with a single SendAsync",
        "Containers of hubs",
        "DI scopes",
      ],
      correct: 1,
    },
    {
      q: "Why does SignalR need a backplane (Redis/Azure SignalR) at scale?",
      a: [
        "To synchronize messages across multiple server instances",
        "For TLS termination",
        "To compress payloads",
        "To track presence only",
      ],
      correct: 0,
    },
    {
      q: "Sticky sessions are usually required for SignalR when:",
      a: [
        "Using long-polling/SSE without a backplane that supports stateless connections",
        "Using WebSockets always",
        "Never",
        "Using token auth",
      ],
      correct: 0,
    },
    {
      q: "Streaming in SignalR (channels) is best for:",
      a: [
        "Pushing large/continuous results from server to client gradually",
        "Background tasks unrelated to clients",
        "Replacing REST",
        "Bulk database imports",
      ],
      correct: 0,
    },
    {
      q: "Hub authentication uses:",
      a: [
        "ASP.NET Core authentication middleware; tokens can be passed via query for WebSockets",
        "Hub.Authorize() only",
        "Active Directory always",
        "Custom RPC",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about SignalR?",
      a: [
        "It supports MessagePack and JSON protocols",
        "It can scale out via Redis/Azure SignalR Service",
        "It requires HTTP/2",
        "It supports streaming hub methods",
      ],
      correct: 2,
    },
    {
      q: "OnConnectedAsync is called:",
      a: [
        "Once per connected client when the connection is established",
        "Per invocation",
        "Per group join",
        "Per server start",
      ],
      correct: 0,
    },
    {
      q: "Clients.Caller vs. Clients.All vs. Clients.Others:",
      a: [
        "Target only the caller, all clients including caller, or all except caller respectively",
        "All target the caller",
        "All target authenticated clients only",
        "They are deprecated names",
      ],
      correct: 0,
    },
  ],

  // Ireland — Cross-platform deployment
  "372": [
    {
      q: "A self-contained .NET deployment includes:",
      a: [
        "Only your application DLL",
        "Your app plus a copy of the .NET runtime for the target RID",
        "Source code",
        "Only the C# compiler",
      ],
      correct: 1,
    },
    {
      q: "RID stands for:",
      a: [
        "Runtime Identifier (e.g., win-x64, linux-x64, osx-arm64)",
        "Resource Identifier",
        "Restoration ID",
        "Runtime Image Distribution",
      ],
      correct: 0,
    },
    {
      q: "Trimming reduces deployment size by:",
      a: [
        "Compressing assemblies",
        "Removing IL/types that are not referenced",
        "Re-encoding strings",
        "Disabling DI",
      ],
      correct: 1,
    },
    {
      q: "AOT-compiled apps:",
      a: [
        "Start faster and use less memory but cannot generate IL at runtime (no Reflection.Emit, limited reflection)",
        "Always smaller and faster, with no trade-offs",
        "Require the JIT to run",
        "Run only on Windows",
      ],
      correct: 0,
    },
    {
      q: "The recommended .NET base image for Linux production is typically:",
      a: [
        "mcr.microsoft.com/dotnet/aspnet:<version>-alpine or chiseled",
        "ubuntu:latest with manual install",
        "centos:7",
        "scratch with no runtime",
      ],
      correct: 0,
    },
    {
      q: "Framework-dependent deployment requires:",
      a: [
        "The target machine to have a compatible runtime installed",
        "Always shipping the runtime",
        "Recompiling on the target",
        "Visual Studio installed on the target",
      ],
      correct: 0,
    },
    {
      q: "Single-file publish does what?",
      a: [
        "Bundles app + dependencies into one executable (often extracting at startup or fully embedded with AOT)",
        "Generates a single source file",
        "Disables debugging",
        "Compresses with LZMA",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about Docker for .NET?",
      a: [
        "Multi-stage builds keep the runtime image small",
        "USER nonroot improves security",
        "Containers always need to run as root for .NET to start",
        "Layer caching speeds rebuilds",
      ],
      correct: 2,
    },
    {
      q: "Cross-compiling to linux-arm64 from a Windows dev box uses:",
      a: [
        "dotnet publish -r linux-arm64",
        "An emulator with QEMU only",
        "MSBuild /t:CrossOS",
        "A custom build server",
      ],
      correct: 0,
    },
    {
      q: "Why prefer chiseled Ubuntu / distroless images?",
      a: [
        "Smaller attack surface and image size",
        "Faster JIT",
        "Built-in TLS termination",
        "Better CPU pinning",
      ],
      correct: 0,
    },
  ],

  // Italy — Localization with IStringLocalizer
  "380": [
    {
      q: "IStringLocalizer<T>'s indexer (localizer['Hello']) returns:",
      a: [
        "The translated string for the current CultureInfo or the key if missing",
        "An ID",
        "Resources as byte[]",
        "A Task<string>",
      ],
      correct: 0,
    },
    {
      q: "RequestLocalizationMiddleware sets the culture using:",
      a: [
        "Accept-Language header by default (and configured providers)",
        "DNS",
        "User agent",
        "TLS SNI",
      ],
      correct: 0,
    },
    {
      q: "Resource files (.resx) are compiled into:",
      a: [
        "Satellite assemblies per culture",
        "Embedded JSON",
        "A single binary blob",
        "T4 templates",
      ],
      correct: 0,
    },
    {
      q: "Which CultureInfo represents the invariant culture?",
      a: [
        "CultureInfo.InvariantCulture",
        "CultureInfo.CurrentNeutral",
        "CultureInfo.System",
        "CultureInfo.Default",
      ],
      correct: 0,
    },
    {
      q: "Best place to call ConfigureRequestLocalization is:",
      a: [
        "Before MVC/routing so culture is set when controllers run",
        "After authentication only",
        "Inside controllers",
        "Inside views",
      ],
      correct: 0,
    },
    {
      q: "IViewLocalizer is intended for:",
      a: [
        "Localizing strings within Razor views",
        "Translating controller names",
        "Translating routes",
        "Translating JSON",
      ],
      correct: 0,
    },
    {
      q: "Plural forms (one/many) are handled in IStringLocalizer by:",
      a: [
        "Built-in pluralization",
        "Manual selection of keys, or via libraries (e.g., OrchardCore.Localization)",
        "Reflection",
        "Regex",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about CultureInfo.CurrentUICulture?",
      a: [
        "Used by ResourceManager to select translations",
        "Separately settable from CurrentCulture",
        "Always equal to CurrentCulture",
        "Per-thread by default",
      ],
      correct: 2,
    },
    {
      q: "Adding a new locale typically requires:",
      a: [
        "Adding the corresponding .resx (e.g., Strings.fr.resx) and ensuring the satellite assembly is included",
        "Recompiling the runtime",
        "Changing the project SDK",
        "Editing host.json",
      ],
      correct: 0,
    },
    {
      q: "JSON-based localization providers are popular because:",
      a: [
        "They allow translators to edit text without recompiling and support hot reload",
        "JSON is faster than .resx",
        "Only JSON supports CultureInfo",
        "It's the only way to localize",
      ],
      correct: 0,
    },
  ],

  // Kosovo — Health checks, metrics, diagnostics
  "XKX": [
    {
      q: "AddHealthChecks().AddCheck<MyCheck>() returns:",
      a: [
        "Always Healthy",
        "A result with Healthy/Degraded/Unhealthy status from the check",
        "Boolean only",
        "An HTTP 200 always",
      ],
      correct: 1,
    },
    {
      q: "MapHealthChecks('/health') returns:",
      a: [
        "JSON body always",
        "An aggregate status with 200 (Healthy/Degraded) or 503 (Unhealthy)",
        "Always 500",
        "A streaming response",
      ],
      correct: 1,
    },
    {
      q: "Readiness vs. liveness probes differ in that:",
      a: [
        "Readiness gates traffic; liveness restarts a stuck process",
        "They are identical in Kubernetes",
        "Readiness restarts; liveness gates",
        "Only liveness exists",
      ],
      correct: 0,
    },
    {
      q: "EventCounters are:",
      a: [
        "Built-in lightweight counters in the runtime/libraries observable via dotnet-counters",
        "Same as Prometheus counters",
        "Per-app-only metrics",
        "Stored in Elasticsearch by default",
      ],
      correct: 0,
    },
    {
      q: "System.Diagnostics.Metrics API provides:",
      a: [
        "OpenTelemetry-compatible Meter/Instrument types in .NET 6+",
        "DI registration only",
        "Distributed tracing",
        "Logging sinks",
      ],
      correct: 0,
    },
    {
      q: "Adding OpenTelemetry to ASP.NET Core involves:",
      a: [
        "services.AddOpenTelemetry().WithTracing(...).WithMetrics(...) + an exporter",
        "Modifying Program.Main to start TraceListeners",
        "An attribute on every method",
        "A custom logger only",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about health checks?",
      a: [
        "You can tag checks (e.g., 'live', 'ready') and filter endpoints by tag",
        "Checks must be synchronous",
        "ResponseWriter customizes the body format",
        "Custom IHealthCheck can run DB pings",
      ],
      correct: 1,
    },
    {
      q: "ASP.NET Core's built-in /metrics endpoint comes from:",
      a: [
        "Default — included automatically",
        "OpenTelemetry Prometheus exporter or third-party packages",
        "Health checks middleware",
        "ILogger",
      ],
      correct: 1,
    },
    {
      q: "dotnet-counters can attach to:",
      a: [
        "A running .NET process by PID, streaming counters live",
        "Only the current process",
        "Container hosts only",
        "Windows services only",
      ],
      correct: 0,
    },
    {
      q: "Activity (System.Diagnostics) is used for:",
      a: [
        "Distributed tracing context (trace id, span id, baggage)",
        "Threading primitives",
        "DI scopes",
        "Garbage collection roots",
      ],
      correct: 0,
    },
  ],

  // Latvia — Background services and Quartz
  "428": [
    {
      q: "BackgroundService is:",
      a: [
        "A subclass of IHostedService that provides an ExecuteAsync(CancellationToken) loop",
        "A SignalR hub",
        "A timer-only abstraction",
        "An MVC base class",
      ],
      correct: 0,
    },
    {
      q: "IHostedService's StartAsync should:",
      a: [
        "Block until work completes",
        "Return quickly; long-running work should be started and awaited elsewhere (use BackgroundService)",
        "Throw if no work",
        "Be synchronous",
      ],
      correct: 1,
    },
    {
      q: "Quartz.NET differs from BackgroundService by providing:",
      a: [
        "Cron-style scheduling, persistent jobs with stores, misfire handling, clustering",
        "Logging primitives only",
        "Hosting infrastructure",
        "JSON parsing",
      ],
      correct: 0,
    },
    {
      q: "When the host shuts down, BackgroundService:",
      a: [
        "Is force-killed immediately",
        "Has its CancellationToken signaled and waits up to HostOptions.ShutdownTimeout",
        "Throws OperationCanceledException without grace",
        "Aborts on any exception",
      ],
      correct: 1,
    },
    {
      q: "An unhandled exception in BackgroundService.ExecuteAsync:",
      a: [
        "Is silently swallowed",
        "By default, stops the host (since .NET 6's BackgroundServiceExceptionBehavior default)",
        "Triggers automatic restart",
        "Throws on the next request",
      ],
      correct: 1,
    },
    {
      q: "PeriodicTimer (in .NET 6+) is preferred over Task.Delay loops because:",
      a: [
        "It avoids drift between iterations and supports cancellation cleanly",
        "It runs jobs concurrently",
        "It persists across restarts",
        "It uses Quartz internally",
      ],
      correct: 0,
    },
    {
      q: "A Quartz Job's Execute method receives:",
      a: [
        "IJobExecutionContext with merged data map and trigger info",
        "An HTTP request",
        "An ILogger only",
        "Nothing",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about hosted services?",
      a: [
        "Multiple hosted services run concurrently",
        "Each gets a scope automatically per ExecuteAsync iteration",
        "They are started in the order registered",
        "They participate in graceful shutdown",
      ],
      correct: 1,
    },
    {
      q: "Misfire instructions in Quartz handle:",
      a: [
        "What to do when a trigger time was missed (e.g., during downtime)",
        "Invalid SQL",
        "Auth failures",
        "GC misses",
      ],
      correct: 0,
    },
    {
      q: "For high-throughput in-process queues, an alternative to BackgroundService is:",
      a: [
        "Channels (System.Threading.Channels) with a single consumer in a BackgroundService",
        "Reflection",
        "ASP.NET Filters",
        "EF interceptors",
      ],
      correct: 0,
    },
  ],

  // Liechtenstein — Versioning, strong naming, binding redirects
  "438": [
    {
      q: "AssemblyVersion is used by the runtime to:",
      a: [
        "Identify the binary for binding (and for the GAC in .NET Framework)",
        "Display in About boxes only",
        "Encrypt the assembly",
        "Replace strong names",
      ],
      correct: 0,
    },
    {
      q: "Strong naming signs an assembly with:",
      a: [
        "A code-signing X.509 certificate",
        "A public/private key pair, giving it a unique identity",
        "A SHA-1 of the file only",
        "Authenticode",
      ],
      correct: 1,
    },
    {
      q: "Binding redirects in .NET Framework are:",
      a: [
        "Used to map requested assembly versions to other versions at load",
        "An IL transformation",
        "A linker flag",
        "Required in .NET Core",
      ],
      correct: 0,
    },
    {
      q: "In .NET Core/.NET 5+, binding redirects are replaced by:",
      a: [
        "deps.json + runtimeconfig.json driven binding",
        "Nothing; same XML config",
        "Manifest resources",
        "Environment variables",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about strong naming?",
      a: [
        "It prevents tampering by integrity check at load",
        "It guarantees the assembly came from a trusted publisher",
        "It enables installation in the GAC (.NET Framework)",
        "It provides a unique strong identity (name + version + public key token)",
      ],
      correct: 1,
    },
    {
      q: "InternalsVisibleTo with strong-named assemblies requires:",
      a: [
        "The friend's public key in the attribute",
        "No additional info",
        "An access token",
        "A code-signing certificate",
      ],
      correct: 0,
    },
    {
      q: "FileVersion and AssemblyInformationalVersion differ from AssemblyVersion in that:",
      a: [
        "They are informational/file-system metadata, not used for binding",
        "They override AssemblyVersion",
        "They are required for strong naming",
        "They are encrypted",
      ],
      correct: 0,
    },
    {
      q: "AssemblyLoadContext (in .NET Core) replaces:",
      a: [
        "AppDomain for plug-in isolation and unloading",
        "Reflection.Emit",
        "Assembly.Load entirely",
        "Strong naming",
      ],
      correct: 0,
    },
    {
      q: "Side-by-side dependencies in modern .NET are resolved via:",
      a: [
        "deps.json and the host's probing logic per app",
        "GAC only",
        "Manual XML",
        "AppContext switches only",
      ],
      correct: 0,
    },
    {
      q: "Public Key Token in an assembly identity is:",
      a: [
        "An 8-byte hash of the public key used in strong naming",
        "A GUID",
        "An OID",
        "The assembly's SHA-256",
      ],
      correct: 0,
    },
  ],

  // Lithuania — Creating and publishing NuGet packages
  "440": [
    {
      q: "dotnet pack produces:",
      a: [
        "A .nupkg using SDK-style csproj metadata",
        "A .zip of the project",
        "An assembly",
        "A NuGet feed",
      ],
      correct: 0,
    },
    {
      q: "Which property in csproj sets the package id?",
      a: [
        "<AssemblyName>",
        "<PackageId>",
        "<Product>",
        "<RootNamespace>",
      ],
      correct: 1,
    },
    {
      q: "Recommended way to ship a license is:",
      a: [
        "<PackageLicenseExpression>MIT</PackageLicenseExpression>",
        "Hard-link to a URL only",
        "Embed in description",
        "License is not required",
      ],
      correct: 0,
    },
    {
      q: "Symbol packages (.snupkg) contain:",
      a: [
        "Debug symbols (.pdb) for debugging consumers",
        "Source code only",
        "License files",
        "Native binaries",
      ],
      correct: 0,
    },
    {
      q: "SourceLink enables:",
      a: [
        "Stepping into NuGet package source via the original git repository",
        "Encrypting symbols",
        "Compressing assemblies",
        "Caching NuGet feeds",
      ],
      correct: 0,
    },
    {
      q: "A pre-release version suffix uses:",
      a: [
        "1.0.0-beta.1",
        "1.0.0_pre",
        "1.0.0.pre",
        "preview-1.0.0",
      ],
      correct: 0,
    },
    {
      q: "PackageReference vs. packages.config differ in that:",
      a: [
        "PackageReference is the SDK-style transitive-dependency model; packages.config is the legacy flat install",
        "They are identical",
        "PackageReference only works for tools",
        "packages.config is required in .NET 6+",
      ],
      correct: 0,
    },
    {
      q: "TargetFrameworks lets you ship:",
      a: [
        "Multiple TFM-specific assemblies in a single package (e.g., net48;net8.0)",
        "Only one TFM at a time",
        "Native binaries only",
        "Symbol files",
      ],
      correct: 0,
    },
    {
      q: "Pushing to nuget.org uses:",
      a: [
        "dotnet nuget push <pkg> --api-key <key> --source https://api.nuget.org/v3/index.json",
        "git push nuget",
        "msbuild /t:Push",
        "Visual Studio Marketplace upload",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about NuGet semver?",
      a: [
        "Build metadata after + is ignored in comparisons",
        "1.0.0-alpha < 1.0.0",
        "1.0.0 < 1.0.1",
        "1.0.0-alpha.10 < 1.0.0-alpha.2 (numerically compared)",
      ],
      correct: 3,
    },
  ],

  // Luxembourg — Identity, JWT, OAuth2
  "442": [
    {
      q: "ASP.NET Core Identity primarily provides:",
      a: [
        "User/role/login stores, password hashing, sign-in manager",
        "A reverse proxy",
        "A JWT issuer",
        "An OAuth2 provider out of the box",
      ],
      correct: 0,
    },
    {
      q: "OAuth2's purpose is:",
      a: [
        "Authentication (proving identity)",
        "Authorization delegation (issuing access tokens to call APIs on behalf of the user)",
        "Encryption",
        "Replacing TLS",
      ],
      correct: 1,
    },
    {
      q: "OIDC adds what to OAuth2?",
      a: [
        "Authentication via an id_token (a JWT representing the user)",
        "Refresh tokens",
        "Session cookies",
        "MFA",
      ],
      correct: 0,
    },
    {
      q: "PKCE is required for:",
      a: [
        "Confidential clients with client secrets",
        "Public clients (SPAs/mobile) doing the auth code flow",
        "Client credentials flow",
        "Resource owner password flow",
      ],
      correct: 1,
    },
    {
      q: "JWT bearer middleware validates:",
      a: [
        "Signature against JWKS, issuer, audience, expiry, and not-before",
        "Only the signature",
        "Only the issuer",
        "Only the audience",
      ],
      correct: 0,
    },
    {
      q: "Refresh tokens are usually:",
      a: [
        "Long-lived opaque tokens stored server-side, exchanged for new access tokens",
        "Short-lived JWTs",
        "Public client secrets",
        "Cookies",
      ],
      correct: 0,
    },
    {
      q: "alg = 'none' in a JWT:",
      a: [
        "Is a legacy security risk; modern validators must reject it",
        "Means RS256",
        "Means HS256 without a key",
        "Is the default for OIDC",
      ],
      correct: 0,
    },
    {
      q: "Authorization Code flow's main steps are:",
      a: [
        "Redirect to authorize → receive code → exchange code at token endpoint for tokens",
        "POST credentials directly",
        "Implicit token return only",
        "TLS handshake only",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about JWTs?",
      a: [
        "They are typically Base64URL-encoded JSON triples (header.payload.signature)",
        "They cannot be revoked instantly without server-side state",
        "Storing secrets inside the payload is safe because it's signed",
        "They are typically self-contained",
      ],
      correct: 2,
    },
    {
      q: "Client Credentials flow is used for:",
      a: [
        "Service-to-service authentication where no user is involved",
        "Browser-based logins",
        "Mobile apps with PKCE",
        "Resource owner passwords",
      ],
      correct: 0,
    },
  ],

  // Malta — API versioning
  "470": [
    {
      q: "URL-path versioning looks like:",
      a: [
        "/v1/orders",
        "Accept: application/json; version=1",
        "?api-version=1",
        "X-Api-Version: 1",
      ],
      correct: 0,
    },
    {
      q: "Asp.Versioning's MapToApiVersion attribute:",
      a: [
        "Targets a specific controller action to a particular API version",
        "Disables versioning",
        "Forces a redirect",
        "Generates Swagger only",
      ],
      correct: 0,
    },
    {
      q: "Which header-based versioning convention is common?",
      a: [
        "X-Api-Version: 1",
        "X-Version: yes",
        "Authorization: v1",
        "Server: 1.0",
      ],
      correct: 0,
    },
    {
      q: "Media type versioning encodes the version in:",
      a: [
        "The Accept/Content-Type media type parameter or vendor type",
        "The query string",
        "A cookie",
        "TLS SNI",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about additive backwards-compatible API changes?",
      a: [
        "Adding new optional fields is generally safe",
        "Adding new endpoints is generally safe",
        "Renaming an existing field is generally safe",
        "Adding new HTTP methods to an existing resource is generally safe",
      ],
      correct: 2,
    },
    {
      q: "ApiVersionReader configures:",
      a: [
        "Where to look for the requested version (query, header, media type, URL)",
        "How to encrypt versions",
        "How to discover clients",
        "How to render Swagger",
      ],
      correct: 0,
    },
    {
      q: "An advantage of URL versioning is:",
      a: [
        "It's easy to cache, route, and inspect in logs",
        "It hides versioning from clients",
        "It eliminates the need for tests",
        "It uses semantic versioning",
      ],
      correct: 0,
    },
    {
      q: "A disadvantage of header versioning is:",
      a: [
        "Harder to test ad-hoc in a browser; clients must set headers",
        "It cannot be parsed by middleware",
        "It is incompatible with HTTPS",
        "It only works in .NET",
      ],
      correct: 0,
    },
    {
      q: "Sunset header is used to:",
      a: [
        "Signal when an endpoint or version will be removed",
        "Disable CORS",
        "Force HTTPS",
        "Trigger redirects",
      ],
      correct: 0,
    },
    {
      q: "API versioning + OpenAPI requires:",
      a: [
        "Generating one Swagger document per version (e.g., via Asp.Versioning.ApiExplorer)",
        "A single document for all versions",
        "Hand-written swagger.json",
        "Disabling Swagger UI",
      ],
      correct: 0,
    },
  ],

  // Moldova — Rate limiting
  "498": [
    {
      q: "AddRateLimiter provides which built-in algorithms?",
      a: [
        "Fixed window, sliding window, token bucket, concurrency",
        "Leaky bucket only",
        "Bloom filter",
        "TCP backpressure",
      ],
      correct: 0,
    },
    {
      q: "A partition key in rate limiting is used to:",
      a: [
        "Apply limits per user/IP/tenant",
        "Encrypt requests",
        "Determine routing",
        "Authenticate the user",
      ],
      correct: 0,
    },
    {
      q: "Token bucket allows:",
      a: [
        "Bursts up to bucket capacity with average refill rate",
        "Exactly N requests per second strictly",
        "Unlimited bursts",
        "Concurrency capping only",
      ],
      correct: 0,
    },
    {
      q: "Sliding window vs. fixed window:",
      a: [
        "Sliding tracks per-request timestamps for smoother enforcement; fixed resets at boundary edges",
        "Both identical",
        "Sliding is for IP only",
        "Fixed is stricter than sliding",
      ],
      correct: 0,
    },
    {
      q: "RejectionStatusCode for limiter overflows defaults to:",
      a: [
        "503",
        "429 (Too Many Requests)",
        "401",
        "418",
      ],
      correct: 1,
    },
    {
      q: "Queueing in a concurrency limiter helps to:",
      a: [
        "Smooth short-term bursts without rejecting requests, bounded by queue depth",
        "Skip authentication",
        "Compress responses",
        "Validate JWTs",
      ],
      correct: 0,
    },
    {
      q: "Per-endpoint policies are attached via:",
      a: [
        "EnableRateLimiting attribute / RequireRateLimiting on endpoint",
        "Middleware order alone",
        "DI registration order",
        "Controller route templates",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about ASP.NET Core rate limiting?",
      a: [
        "It is purely in-memory by default",
        "Distributed scenarios require a custom limiter (e.g., Redis-backed)",
        "It supports Retry-After header",
        "It can use claim-based partitioning",
      ],
      correct: 3,
    },
    {
      q: "PermitLimit in fixed window means:",
      a: [
        "Max requests allowed per window",
        "Total bandwidth",
        "Concurrent threads",
        "Memory in MB",
      ],
      correct: 0,
    },
    {
      q: "A naive implementation pitfall is:",
      a: [
        "Using a per-instance limiter behind a load balancer, multiplying the effective limit by instance count",
        "Choosing token bucket over fixed window",
        "Setting AutoReplenishment = true",
        "Using a static class",
      ],
      correct: 0,
    },
  ],

  // Monaco — GraphQL
  "492": [
    {
      q: "HotChocolate is configured most often with:",
      a: [
        "AddGraphQLServer().AddQueryType<Query>()",
        "AddGraphQL().Use<Query>()",
        "AddRestAPI()",
        "AddSwaggerGen()",
      ],
      correct: 0,
    },
    {
      q: "DataLoader solves:",
      a: [
        "The N+1 problem by batching keys per execution",
        "Authorization",
        "Schema stitching",
        "Subscriptions",
      ],
      correct: 0,
    },
    {
      q: "Subscriptions in GraphQL are usually delivered over:",
      a: [
        "WebSockets (graphql-ws or older subscriptions-transport-ws)",
        "Polling REST",
        "gRPC",
        "MQTT only",
      ],
      correct: 0,
    },
    {
      q: "Projections in HotChocolate aim to:",
      a: [
        "Translate selection sets into EF SQL with only requested columns/joins",
        "Encrypt responses",
        "Compress JSON",
        "Validate inputs",
      ],
      correct: 0,
    },
    {
      q: "Mutation vs. Query in GraphQL:",
      a: [
        "Mutations may have side effects and are executed sequentially within an operation; Queries are parallel-safe reads",
        "They are identical",
        "Queries can mutate",
        "Mutations are read-only",
      ],
      correct: 0,
    },
    {
      q: "Schema-first vs. code-first:",
      a: [
        "Schema-first: SDL drives types; Code-first: C# classes/attributes/fluent builders generate SDL",
        "Same thing",
        "Code-first requires no schema",
        "Schema-first requires no resolvers",
      ],
      correct: 0,
    },
    {
      q: "A persisted query is:",
      a: [
        "A pre-registered, hashed query the server accepts by hash to reduce payload size",
        "A query stored in localStorage",
        "A mutation that survives errors",
        "A scheduled query",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about GraphQL.NET vs. HotChocolate?",
      a: [
        "Both are .NET implementations",
        "HotChocolate emphasizes code-first and EF integration",
        "GraphQL.NET predates HotChocolate",
        "HotChocolate does not support subscriptions",
      ],
      correct: 3,
    },
    {
      q: "Field-level authorization works by:",
      a: [
        "Applying [Authorize(...)] on resolvers or types, evaluated during execution",
        "Disabling fields entirely",
        "Rewriting the query",
        "Querying a JWT issuer",
      ],
      correct: 0,
    },
    {
      q: "GraphQL fragments allow:",
      a: [
        "Reusing common selection sets across queries",
        "Authentication",
        "Subscriptions only",
        "Batching mutations",
      ],
      correct: 0,
    },
  ],

  // Montenegro — Microservices with ASP.NET Core
  "499": [
    {
      q: "A bounded context in microservices terminology is:",
      a: [
        "A model and its language scoped to a particular subdomain, owned by one service",
        "A Kubernetes namespace",
        "A network segment",
        "A DI scope",
      ],
      correct: 0,
    },
    {
      q: "Which is a common antipattern in microservices?",
      a: [
        "Sharing a database across services",
        "Per-service ownership of data",
        "Asynchronous messaging between services",
        "Per-service deployment pipelines",
      ],
      correct: 0,
    },
    {
      q: "Service mesh (Istio/Linkerd) typically handles:",
      a: [
        "mTLS, retries, telemetry, and traffic policy transparently via sidecar proxies",
        "Database schema migration",
        "Build orchestration",
        "Domain modeling",
      ],
      correct: 0,
    },
    {
      q: "Saga vs. 2PC:",
      a: [
        "Saga uses local transactions plus compensating actions; 2PC blocks resources globally",
        "Saga is faster than 2PC because of global locks",
        "2PC has no coordinator",
        "Saga requires XA",
      ],
      correct: 0,
    },
    {
      q: "Strangler Fig pattern:",
      a: [
        "Routes specific endpoints to a new service one at a time while the legacy continues serving the rest",
        "Forces a big-bang rewrite",
        "Migrates database schemas",
        "Requires gRPC",
      ],
      correct: 0,
    },
    {
      q: "Outbox pattern is used to:",
      a: [
        "Reliably publish events alongside a local DB transaction so messaging and DB don't diverge",
        "Replace queues with files",
        "Avoid event ordering",
        "Cache request bodies",
      ],
      correct: 0,
    },
    {
      q: "Idempotency keys in HTTP enable:",
      a: [
        "Safe client retries by deduplicating server-side based on the key",
        "Authentication",
        "Compression",
        "Rate limiting",
      ],
      correct: 0,
    },
    {
      q: "BFF (Backend for Frontend) is used to:",
      a: [
        "Shape API responses for a particular UI without polluting shared services",
        "Replace the database",
        "Implement event sourcing",
        "Run the frontend on the server",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about microservices and Docker?",
      a: [
        "Each service typically gets its own image",
        "Images are immutable; configuration via env vars/secrets",
        "Multi-stage Dockerfiles reduce image size",
        "Containers share the host filesystem by default",
      ],
      correct: 3,
    },
    {
      q: "Schema evolution between services prefers:",
      a: [
        "Forward-compatible serialization (Protobuf field numbers, Avro schema registry)",
        "Hand-edited JSON without contract",
        "Sharing the same DLLs as a binary contract across services",
        "Implicit duck typing",
      ],
      correct: 0,
    },
  ],

  // Netherlands — Diagnostics tools
  "528": [
    {
      q: "dotnet-counters provides:",
      a: [
        "Live counters (CPU, GC, exceptions/sec) by attaching to a PID",
        "Heap dumps",
        "Trace files",
        "Source-level profiling",
      ],
      correct: 0,
    },
    {
      q: "dotnet-trace captures:",
      a: [
        "EventPipe events written to a .nettrace file (analyzable in PerfView or speedscope)",
        "Plain text logs",
        "GC dumps only",
        "Native ETW only",
      ],
      correct: 0,
    },
    {
      q: "dotnet-dump:",
      a: [
        "Captures a process dump and provides an SOS-like analyzer",
        "Streams logs",
        "Profiles CPU only",
        "Manages thread pools",
      ],
      correct: 0,
    },
    {
      q: "Which is TRUE about EventPipe?",
      a: [
        "It's the cross-platform, in-process eventing pipeline used by diagnostics tools",
        "It requires ETW (Windows-only)",
        "It only works for ASP.NET Core",
        "It replaces ILogger",
      ],
      correct: 0,
    },
    {
      q: "PerfView vs. dotnet-trace:",
      a: [
        "PerfView is a Windows GUI for ETW/EventPipe; dotnet-trace is the cross-platform CLI",
        "PerfView is cross-platform",
        "They are identical",
        "dotnet-trace is Windows-only",
      ],
      correct: 0,
    },
    {
      q: "GC dumps via dotnet-gcdump capture:",
      a: [
        "A snapshot of the managed heap for analysis (object counts, retained sizes)",
        "Full process memory",
        "Stack only",
        "JIT statistics",
      ],
      correct: 0,
    },
    {
      q: "Which command outputs a sample of CPU usage suitable for flamegraphs?",
      a: [
        "dotnet-trace collect --providers Microsoft-DotNETCore-SampleProfiler",
        "dotnet-counters monitor",
        "dotnet-dump analyze",
        "dotnet-watch run",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about dotnet-dump on Linux?",
      a: [
        "Works on Linux",
        "Reads ELF coredumps",
        "Has an SOS console for managed analysis",
        "Requires Visual Studio installed on the target",
      ],
      correct: 3,
    },
    {
      q: "Best for understanding GC pause behavior over time:",
      a: [
        "dotnet-counters with System.Runtime + collecting EventPipe GC events",
        "dotnet-dump only",
        "ILogger only",
        "AppInsights logs only",
      ],
      correct: 0,
    },
    {
      q: "OpenTelemetry exporters can take EventPipe data and emit:",
      a: [
        "Metrics, traces, and logs in OTLP for back-end storage",
        "Only logs",
        "Only ETW",
        "Native stack samples only",
      ],
      correct: 0,
    },
  ],

  // North Macedonia — gRPC-Web
  "807": [
    {
      q: "gRPC-Web exists because:",
      a: [
        "Browsers cannot make raw HTTP/2 frames required by standard gRPC",
        "JSON is incompatible with gRPC",
        "gRPC requires WebSockets",
        "Browsers can't parse Protobuf",
      ],
      correct: 0,
    },
    {
      q: "In ASP.NET Core, enabling gRPC-Web requires:",
      a: [
        "UseGrpcWeb middleware and EnableGrpcWeb on services",
        "WCF activation",
        "Modifying Kestrel ALPN",
        "Disabling HTTPS",
      ],
      correct: 0,
    },
    {
      q: "gRPC-Web supports which streaming modes by default?",
      a: [
        "Unary and server streaming (no client/bidi streaming over HTTP/1.1)",
        "All four modes",
        "Only unary",
        "Only bidi streaming",
      ],
      correct: 0,
    },
    {
      q: "Frame encoding in gRPC-Web differs from gRPC by:",
      a: [
        "Base64 framing over HTTP/1.1 instead of HTTP/2 length-prefixed frames",
        "JSON only",
        "TLS framing",
        "MessagePack framing",
      ],
      correct: 0,
    },
    {
      q: "Common gRPC-Web client libraries are:",
      a: [
        "Google's grpc-web JS client or generated TS bindings",
        "Browser fetch only",
        "WebSocket clients",
        "WCF only",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about gRPC-Web?",
      a: [
        "It still uses Protobuf for messages",
        "It can be served by a translating proxy (Envoy) too",
        "It is supported by all browsers via native gRPC",
        "It works through corporate proxies more easily than HTTP/2",
      ],
      correct: 2,
    },
    {
      q: "Why use gRPC-Web over REST + JSON?",
      a: [
        "Shared schema with backend services and smaller payloads via Protobuf",
        "Easier to debug",
        "Better support in old browsers",
        "Built-in caching",
      ],
      correct: 0,
    },
    {
      q: "Which deployment model fits gRPC-Web?",
      a: [
        "Browser SPA calling an ASP.NET Core gRPC backend via gRPC-Web middleware",
        "Mobile app to mobile app peer-to-peer",
        "IoT mesh",
        "Server-to-server only",
      ],
      correct: 0,
    },
    {
      q: "CORS for gRPC-Web requires:",
      a: [
        "Allowing the gRPC-Web request headers and exposing trailers",
        "Disabling CORS",
        "Using only same-origin calls",
        "Allowing all HTTP methods only",
      ],
      correct: 0,
    },
    {
      q: "gRPC-Web vs. Connect-Web:",
      a: [
        "Both target browsers; Connect supports JSON/Protobuf and unary+server streaming over HTTP/2 or HTTP/1.1",
        "Connect doesn't support browsers",
        "gRPC-Web supports JSON natively",
        "They are unrelated",
      ],
      correct: 0,
    },
  ],

  // Norway — CI/CD
  "578": [
    {
      q: "GitHub Actions workflows are stored at:",
      a: [
        ".github/workflows/*.yml",
        ".azure/pipelines",
        ".jenkins/Jenkinsfile",
        "ci.yml at the root",
      ],
      correct: 0,
    },
    {
      q: "An Azure DevOps pipeline file is named:",
      a: [
        "azure-pipelines.yml at the repo root (by convention)",
        ".azure-pipelines",
        "pipeline.json",
        ".github/azure.yml",
      ],
      correct: 0,
    },
    {
      q: "A typical .NET CI job runs:",
      a: [
        "restore → build → test → pack/publish",
        "deploy → build → restore",
        "test → restore → run",
        "build → push → restore",
      ],
      correct: 0,
    },
    {
      q: "Matrix builds in GitHub Actions help to:",
      a: [
        "Run the same job across combinations of OS / .NET version / configuration",
        "Encrypt artifacts",
        "Parallelize tests with no setup",
        "Skip caching",
      ],
      correct: 0,
    },
    {
      q: "Environments in GitHub Actions / Azure Pipelines provide:",
      a: [
        "Per-environment secrets, approvals, and protection rules for deployments",
        "Test orchestration only",
        "Database migration tools",
        "Logging sinks",
      ],
      correct: 0,
    },
    {
      q: "OIDC federation in CI/CD lets workflows:",
      a: [
        "Exchange a short-lived token for cloud credentials without storing long-lived secrets",
        "Run on GPUs",
        "Skip auth entirely",
        "Always run on self-hosted runners",
      ],
      correct: 0,
    },
    {
      q: "Self-hosted runners are useful when:",
      a: [
        "You need access to private resources or specialized hardware",
        "You want to disable logs",
        "You need fewer features",
        "You don't trust your CI provider's caching",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about CI/CD secrets?",
      a: [
        "Secrets should be scoped (repo/environment) and rotated",
        "Secrets values are masked in logs (best-effort)",
        "It's safe to print secrets to logs as long as they're encrypted",
        "Secrets shouldn't be checked into source",
      ],
      correct: 2,
    },
    {
      q: "Path filters on triggers help to:",
      a: [
        "Skip running jobs when only unrelated files changed (e.g., docs)",
        "Authenticate users",
        "Restrict branches",
        "Reduce log retention",
      ],
      correct: 0,
    },
    {
      q: "A blue/green deployment in CI/CD is best paired with:",
      a: [
        "An approval gate and a smoke test, then swap traffic to the new slot",
        "Direct overwrite of production",
        "Manual SSH",
        "No health checks",
      ],
      correct: 0,
    },
  ],
};
