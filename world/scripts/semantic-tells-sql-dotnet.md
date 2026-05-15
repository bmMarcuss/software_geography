# Semantic-tell audit — SQL Server + .NET

Audited 600 questions across 2 files (250 in sql-server.ts, 350 in dotnet.ts). Flagged 33 with potential semantic tells.

The vast majority of questions in both files use plausible, parallel-sounding distractors and do not give the answer away through wording alone. The flagged items below are the worst offenders — questions where a moderately attentive player can pick the answer purely from sentiment, lone-difference patterns, or absurd distractors, without any technical knowledge.

## sql-server.ts

### iso 124 (Canada — Execution plan analysis), question 3
**Pattern:** lone-difference correct (the only "bad-sounding" option)
**Question:** "Which observation is the strongest red flag when reviewing an execution plan?"
**Options:**
- A) Estimated rows of 10 and actual rows of 10 million on a single operator ← correct
- B) An Index Seek paired with a Key Lookup that returns just 5 rows total
- C) A Stream Aggregate operator placed immediately after a Sort operator
- D) A Sequence Project node that appears after a window function call
**Tell:** Only A describes a dramatic numerical mismatch; B/C/D describe boring, normal-sounding plan shapes. The question asks for the "strongest red flag" — A is the only option that *sounds* alarming. Player matches sentiment without knowing plans.
**Suggestion:** Make distractors also describe alarming-looking shapes (e.g., parallelism deadlock, severe memory spill) so the player must actually evaluate which is worse.

### iso 192 (Cuba — Deadlock detection), question 4
**Pattern:** sentiment mirror
**Question:** "Which is NOT a typical cause or pattern of SQL Server deadlocks?"
**Options:**
- A) Two sessions updating two different tables in opposite locking order
- B) A foreign-key lookup that lacks a supporting index on the referencing column
- C) Lock conversion from shared to exclusive on the same resource by two sessions
- D) Two pure SELECT statements under RCSI hitting completely different rows ← correct
**Tell:** A/B/C all *sound like* deadlock-style problems (opposite order, missing index, lock conversion). D explicitly says "RCSI" and "completely different rows" — clearly inert. The question asks "NOT a typical cause"; D is the only option that doesn't sound deadlock-ish.
**Suggestion:** Make at least one distractor also sound benign but actually be a real deadlock cause (e.g., "two readers hitting the same range under SERIALIZABLE").

### iso 192 (Cuba — Deadlock detection), question 10
**Pattern:** trivial domain knowledge + absurd distractors
**Question:** "Among these, which is the BEST first response to a recurring deadlock between two stored procedures?"
**Options:**
- A) Increase max server memory to give both procedures more buffer pool headroom
- B) Run DBCC DROPCLEANBUFFERS so the buffer pool no longer contains the hot pages
- C) Reorder access so both procedures touch resources in the same canonical order ← correct
- D) Replace BEGIN TRAN with WITH (NOLOCK) hints to avoid acquiring any locks
**Tell:** A/B are about buffer pool (irrelevant to deadlocks), D is the universally-known wrong answer ("just NOLOCK everything"). Only C even mentions ordering — the textbook deadlock fix. Player picks the only option that addresses the actual problem domain.
**Suggestion:** Use plausible alternatives like "shorten transactions", "lower isolation to RCSI", "add covering index to remove lookup" so the player has to weigh real options.

### iso 332 (Haiti — SQL Agent jobs), question 1
**Pattern:** trivial domain knowledge (process of elimination via absurdity)
**Question:** "In which system database does SQL Server Agent store its jobs and history?"
**Options:**
- A) master, alongside server-wide configuration metadata and login info
- B) model, the template database from which new databases inherit defaults
- C) msdb, which holds Agent jobs, history, alerts, and backup metadata ← correct
- D) tempdb, which is rebuilt on every restart and would lose all the history
**Tell:** C's distractor text literally lists "Agent jobs, history" — restating the question. D self-eliminates ("would lose all the history"). B describes templates (clearly unrelated). A is for logins. The correct answer's own gloss tells you it's the answer.
**Suggestion:** Remove the self-referential gloss; describe msdb neutrally ("a system database used for management metadata").

### iso 388 (Jamaica — Replication), question 2
**Pattern:** tautological correct (key phrase mirrored)
**Question:** "Which replication type best supports many disconnected subscribers that all make changes?"
**Options:**
- A) Snapshot replication, which periodically reapplies a full copy to each subscriber
- B) Transactional replication, which streams committed changes in near real time
- C) Merge replication, which reconciles conflicting changes across writable subscribers ← correct
- D) Peer-to-peer replication, which assumes mostly partitioned writes between nodes
**Tell:** Question says "disconnected subscribers that all make changes" — C is the only option whose gloss mentions "writable subscribers" and "conflicting changes". Direct phrase match.
**Suggestion:** Describe Merge replication neutrally ("uses triggers and rowguid columns to track changes"); let the player infer the disconnected-writer scenario.

### iso 780 (Trinidad — Mirroring/Log Shipping), question 7
**Pattern:** sentiment mirror (only deprecation-toned distractor sounds plausible)
**Question:** "Database mirroring's deprecation status in modern SQL Server means what exactly?"
**Options:**
- A) It was removed entirely in SQL Server 2017 and is no longer available at all
- B) It has been replaced internally by log shipping running on a faster schedule
- C) It has been replaced internally by transactional replication using the log reader
- D) It is marked deprecated; Always On Availability Groups are the recommended replacement ← correct
**Tell:** B and C invent technically nonsensical "replaced internally by..." stories. A is the overstated "removed entirely". D is the only sober/standard deprecation phrasing. Player who knows nothing about mirroring picks the option that sounds like normal Microsoft deprecation language.
**Suggestion:** Replace B/C with plausible alternative replacements (e.g., "replaced by AlwaysOn FCI for HA"); avoid the "removed entirely" trap-style distractor.

### iso 044 (Bahamas — Backup/restore), question 3
**Pattern:** lone-different correct (3 distractors all sound positive/permissive)
**Question:** "Under the SIMPLE recovery model, which statement is TRUE about backups?"
**Options:**
- A) You can take regular transaction-log backups to support point-in-time recovery
- B) Point-in-time recovery to any moment is fully supported under SIMPLE recovery
- C) Log truncation is automatic at checkpoint, so log backups are not supported ← correct
- D) Differential backups become unavailable because the log is truncated frequently
**Tell:** A and B are flatly synonymous positive claims about PITR ("can take log backups" / "PITR is supported"), so both can't be right and intuitively one disqualifies the other. D ties differentials to log truncation (a non-sequitur red flag). C is the only mechanism-flavored statement that doesn't collide with another option.
**Suggestion:** Make A and B mutually exclusive in a way that requires understanding (e.g., one mentions copy-only backups vs. one mentions tail-log), or replace D with a substantive distractor about checkpoint behavior.

### iso 052 (Barbados — Point-in-time recovery), question 8
**Pattern:** sentiment mirror
**Question:** "Which statement is FALSE about SQL Server point-in-time recovery?"
**Options:**
- A) You need an unbroken transaction log chain back to the chosen full backup base point
- B) You can pick any specific time between two adjacent log backup files for the stop point
- C) STOPATMARK lets you stop recovery at a previously named transaction mark in the log
- D) Point-in-time recovery works equally well under the SIMPLE recovery model on any database ← correct
**Tell:** A/B/C all describe legitimate PITR mechanics. D blatantly contradicts the prior 7 questions in the same topic ("PITR requires FULL recovery"). It's the only option whose claim is obviously untrue from elementary domain framing.
**Suggestion:** Make all four sound plausible — e.g., a subtly wrong claim about STOPAT precision, or about CHECKPOINT interaction.

### iso 591 (Panama — Isolation levels), question 4
**Pattern:** tautological correct
**Question:** "How does READ_COMMITTED_SNAPSHOT (RCSI) differ from SNAPSHOT isolation?"
**Options:**
- A) RCSI gives statement-level snapshots; SNAPSHOT gives transaction-level snapshots ← correct
- B) RCSI requires explicit SET TRANSACTION ISOLATION LEVEL SNAPSHOT in every batch
- C) SNAPSHOT is enabled at the database level while RCSI is per-session opt-in
- D) There is no difference; they are two names for the exact same feature today
**Tell:** D self-eliminates (option that says "no difference" while the question asks how they differ). A is the only crisp parallel comparison; B describes RCSI but is internally weird; C inverts a real fact. The parallel "X gives statement-level, Y gives transaction-level" structure is the textbook canonical phrasing and the only option that *reads* like a comparison.
**Suggestion:** Use parallel "X gives ..., Y gives ..." structures in *all* four options so the player must judge which mapping is correct.

### iso 320 (Guatemala — Clustered indexes), question 5
**Pattern:** absurd distractor (one option contradicts the definition itself)
**Question:** "Which statement about SQL Server clustered indexes is FALSE?"
**Options:**
- A) A table can have at most one clustered index defined on it
- B) If no clustered index is present, the table is stored as a heap
- C) A non-unique clustered key gets a hidden uniquifier appended
- D) A clustered index does not require its leaf rows to be in key order ← correct
**Tell:** A/B/C all match common SQL Server folklore that anyone knows. D directly contradicts the definition of "clustered" — a 30-second skim spots the option that contradicts the topic's name itself.
**Suggestion:** Use a subtler false claim — e.g., a wrong detail about uniquifier byte count, or about how heaps interact with NCIs.

### iso 308 (Grenada — DDM and RLS), question 7
**Pattern:** absurd distractor (fake function name gives it away)
**Question:** "Dynamic Data Masking includes all the following functions EXCEPT which one?"
**Options:**
- A) default(), which substitutes a fixed dummy value appropriate to the underlying column's type
- B) email(), which masks an email address while preserving the first letter and the domain suffix
- C) encrypt(), which encrypts the underlying value using a database-level certificate identity ← correct
- D) partial(prefix, padding, suffix), which preserves a prefix and suffix with custom padding between
**Tell:** Player only needs to know DDM is about *masking* (in the topic name), so the option about *encryption* is the obvious odd-one-out. The other three all read as masking primitives.
**Suggestion:** Use a plausible-sounding fictional masking function (e.g., `mask_phone()`, `region()`) rather than something that contradicts the domain's category.

### iso 028 (Antigua and Barbuda — SSAS), question 7
**Pattern:** sentiment mirror (one option is too positive about a specific product)
**Question:** "Which statement is FALSE comparing SSAS Tabular and SSAS Multidimensional?"
**Options:**
- A) Tabular generally wins on developer productivity for modern Power BI-style BI workloads
- B) Multidimensional handles deep parent-child hierarchies more naturally than Tabular does
- C) Tabular is the only required engine for using Power BI Premium semantic model features ← correct
- D) Multidimensional supports MDX cube scripts and named sets for advanced calculation work
**Tell:** A/B/D are balanced "X is good at Y" trade-offs. C is the only absolute exclusivity claim ("the only required engine"). Universal-quantifier absolutes are a classic FALSE-question tell.
**Suggestion:** Make the false statement equally hedged — e.g., "Tabular generally outperforms Multidimensional for distinct-count measures" (wrong but not absolute).

### iso 212 (Dominica — SSRS), question 2
**Pattern:** trivial domain knowledge (absurd "native" claim)
**Question:** "SSRS supports rendering reports to all the following formats EXCEPT which one?"
**Options:**
- A) PDF, suitable for printing and archiving the rendered report content in a portable layout
- B) Excel (.xlsx) format, allowing the consumer to manipulate the data after report delivery
- C) HTML, used for the browser-based viewer and for interactive online consumption of reports
- D) PowerPoint (.pptx), produced natively by the renderer without requiring third-party plugins ← correct
**Tell:** PDF/Excel/HTML are obvious report formats. PowerPoint stands out as "not a report format". Plus the qualifier "without requiring third-party plugins" hedges defensively, hinting it's the trick option.
**Suggestion:** Use a more plausible missing format (e.g., "Markdown (.md), produced via the built-in renderer") that doesn't self-flag with hedging language.

### iso 170 (Colombia — PolyBase), question 1
**Pattern:** lone-different correct (3 distractors all start "Only...")
**Question:** "What kinds of sources can PolyBase external tables be defined over via T-SQL queries?"
**Options:**
- A) Only Hadoop HDFS clusters, accessed through a Java-based bridge configured per instance
- B) Only local CSV files placed on the SQL Server's data directories at predefined paths
- C) Only SQL Server linked-server endpoints, providing a T-SQL facade over remote SQL servers
- D) Remote sources like Hadoop, Azure Blob, ADLS, S3, and other JDBC or ODBC sources ← correct
**Tell:** A/B/C all start with "Only..." (restrictive). D is the only "many things" option. Question asks "what kinds" (plural) — D matches the plural phrasing and is the only non-restrictive option.
**Suggestion:** Make at least one "Only..." option be wrong-but-plural, or make the correct answer also start with a comparable scope qualifier.

### iso 670 (Saint Vincent — SSIS), question 1
**Pattern:** trivial domain knowledge (made-up names obvious)
**Question:** "What are the two top-level designers inside an SSIS package?"
**Options:**
- A) Control Flow designer and Data Flow designer, each with its own toolbox of components ← correct
- B) Event Flow designer and Data Map designer, used together to model package behavior end-to-end
- C) Sequence Diagram designer and Pipeline designer, used to layout containers and pipelines logically
- D) ETL designer and ELT designer, depending on whether transformations run before or after load
**Tell:** "Control Flow" + "Data Flow" are the widely-recognized canonical SSIS terms. B/C/D invent novel pairings ("Event Flow", "Sequence Diagram designer", "ETL/ELT designer") that don't sound like real product UI labels.
**Suggestion:** Use one near-miss pairing (e.g., "Control Flow + Event Handlers" or "Package Explorer + Data Flow") to make the trap plausible.

### iso 558 (Nicaragua — Normalization), question 1
**Pattern:** tautological correct
**Question:** "Which normal form forbids partial dependencies on a composite primary key?"
**Options:**
- A) 1NF, which prohibits repeating groups within a single tuple slot
- B) 2NF, which requires every non-key column to depend on the whole key ← correct
- C) 3NF, which forbids transitive dependencies among non-key attributes
- D) BCNF, which requires every determinant to itself be a superkey of the relation
**Tell:** Question: "forbids partial dependencies on a composite primary key". Option B's gloss: "depend on the whole key" — literally the inverse of "partial dependencies on part of the key". The other three describe entirely different concepts (repeating groups, transitive, superkey determinants).
**Suggestion:** Use the bare normal-form names without explanatory glosses, or rephrase each gloss so none directly mirrors the question's key phrase.

### iso 218 (Ecuador — Resource Governor), question 8
**Pattern:** sentiment mirror (one option sounds normal, others read as exotic)
**Question:** "What is a common production use case for Resource Governor in SQL Server?"
**Options:**
- A) Capping ad-hoc reporting users so the OLTP workload is not starved of CPU and memory grants ← correct
- B) Encrypting connections per resource pool so users in some pools must connect via TLS only
- C) Replicating data per resource pool so different pools see different copies of the same database
- D) Sharding the system catalog so each resource pool manages its own slice of catalog metadata
**Tell:** B/C/D describe absurd inventions (encrypting per pool, replicating per pool, sharding catalog per pool). A is the only option describing what the topic's name literally means: governing resources. Pure sentiment match against the topic title.
**Suggestion:** Use plausible production cases that don't trivially fit — e.g., "isolating an SSRS workload by capping its memory grant".

## dotnet.ts

### iso 008 (Albania — CLR internals/JIT), question 3
**Pattern:** lone-different correct (absurd cross-process JIT sharing claim)
**Question:** "Which statement is FALSE about the .NET just-in-time compiler?"
**Options:**
- A) The JIT compiles MSIL on a per-method basis when the method is first invoked
- B) Hot methods can be re-JITted again at higher optimization tiers later on
- C) JIT-compiled code is shared across all processes that load the same assembly into memory ← correct
- D) The JIT can devirtualize virtual calls when it can prove the concrete target type
**Tell:** A/B/D all sound like reasonable JIT mechanics. C's "shared across all processes" reads as a clear OS-level boundary violation; any developer knows JIT output lives in-process. Lone obviously-wrong claim.
**Suggestion:** Use a subtler false statement (e.g., "the JIT always inlines methods marked AggressiveInlining"), not a cross-process memory-sharing absurdity.

### iso 040 (Austria — ValueTask vs. Task), question 1
**Pattern:** sentiment mirror
**Question:** "When is ValueTask the better choice over Task for an async API design?"
**Options:**
- A) Always, since ValueTask is strictly faster than Task in every async scenario imaginable
- B) When you want to cache the returned task as a static field for repeated reuse by callers
- C) When you specifically need to await the returned task multiple times in different consumers
- D) When the operation often completes synchronously and a Task allocation would dominate the cost ← correct
**Tell:** A is the universal-quantifier trap ("Always... in every scenario imaginable"). B/C describe scenarios where ValueTask is actively *wrong* (caching, multi-await). D is the only option that describes a specific cost trade-off — and the only one that doesn't pattern-match a "this sounds like a trap" alarm.
**Suggestion:** Make B and C describe scenarios that are at least plausible-sounding wins for ValueTask, so the player must weigh actual trade-offs.

### iso 040 (Austria — ValueTask vs. Task), question 6
**Pattern:** trivial domain knowledge (correct restates the topic name)
**Question:** "What is the biggest specific overhead that ValueTask avoids on a hot path?"
**Options:**
- A) Boxing of nested value-type structures referenced inside the async method's state machine
- B) JIT warm-up cost for the async method body each time it is invoked for the first time
- C) Reflection-based dispatch performed by the runtime when invoking awaiter continuations
- D) Task object plus async state machine allocations when the operation completes synchronously ← correct
**Tell:** Topic is "ValueTask vs Task". Option D says "Task object... allocations". The only option that mentions Task allocations is the correct one — direct keyword echo against the topic.
**Suggestion:** Phrase all options at the same allocation/cost level (e.g., "heap allocations for sync completion" without naming Task explicitly).

### iso 031 (Azerbaijan — Async/Await), question 3
**Pattern:** absurd distractors (compile-time error claim)
**Question:** "Because ASP.NET Core has no SynchronizationContext, ConfigureAwait(false) becomes what for app code?"
**Options:**
- A) Required everywhere to avoid the same deadlocks that classic ASP.NET suffered from in legacy stacks
- B) Largely irrelevant for application code, since there is no captured context to skip in the first place ← correct
- C) Forbidden, because the absence of a context means ConfigureAwait calls have unintended consequences
- D) A compile-time error flagged by the Roslyn analyzers shipped in the ASP.NET Core SDK by default
**Tell:** C ("Forbidden") and D ("compile-time error") are clearly absurd. A says it's "required" — contradicts the question premise that there's no context. B logically follows ("no context to skip → no effect") — only sane option.
**Suggestion:** Make A and one other option also be plausibly-half-right alternatives, not just labeled traps.

### iso 056 (Belgium — Dependency Injection), question 5
**Pattern:** sentiment mirror (FALSE-with-only-one-absolute pattern)
**Question:** "Which statement is FALSE about dependency injection in ASP.NET Core?"
**Options:**
- A) IServiceProvider can be requested via constructor injection in components that need direct access
- B) BuildServiceProvider() is typically called automatically by the host during application startup
- C) Service resolution always returns a brand-new instance regardless of the lifetime configuration ← correct
- D) Scopes are created automatically per HTTP request by the ASP.NET Core middleware pipeline runtime
**Tell:** A/B/D are nuanced. C says "always returns a brand-new instance regardless of the lifetime" — contradicts the very existence of Singleton/Scoped. The only universal-quantifier claim. Lone "absurd absolute" tell in a FALSE question.
**Suggestion:** Use a subtler false claim (e.g., "BuildServiceProvider validates registrations on every Build call").

### iso 070 (Bosnia — Middleware pipeline), question 7
**Pattern:** lone-different correct (absurd absolute)
**Question:** "Which statement is FALSE about how middleware works in ASP.NET Core?"
**Options:**
- A) A middleware can short-circuit by not calling next, ending the pipeline early at that component
- B) A middleware can inspect and modify the response after next() returns on the way back out
- C) Each incoming request runs every middleware on its own dedicated thread exclusively from start to finish ← correct
- D) Singleton middleware instances cache their RequestDelegate references for improved per-request performance
**Tell:** C claims "dedicated thread exclusively from start to finish" — universally-known false for async. Any developer who knows what async means picks it. A/B/D all describe sensible behaviors.
**Suggestion:** Use a more credible false claim about middleware lifecycle (e.g., something about IMiddleware scoping).

### iso 100 (Bulgaria — MVC vs Razor Pages vs Blazor), question 2
**Pattern:** lone-different correct (absurd distractors)
**Question:** "How does Blazor Server transmit UI updates to the browser at runtime?"
**Options:**
- A) Via a polled REST API that returns serialized component state on each subsequent request from the client
- B) Via long polling per render, with each render cycle triggering a fresh HTTP request from the browser code
- C) Via Server-Sent Events that force a full HTML reload of the entire page on every change of the UI state
- D) Via a SignalR (WebSocket) circuit that pushes DOM diff messages to the browser whenever state changes ← correct
**Tell:** A/B/C all describe pull/full-reload patterns. Only D mentions persistent push (SignalR/WebSocket). Anyone who's heard *anything* about Blazor knows the "circuit" word — and D is the only option using it.
**Suggestion:** Have at least one distractor also mention persistent connection terminology (e.g., "WebSockets but with full HTML re-renders") so the SignalR/circuit keyword isn't a free signal.

### iso 100 (Bulgaria — MVC vs Razor Pages vs Blazor), question 3
**Pattern:** tautological correct (the topic itself reveals the answer)
**Question:** "Where does Blazor WebAssembly actually execute application code at runtime?"
**Options:**
- A) On the server, just like Blazor Server, with the WebAssembly part being only a thin client veneer overlay
- B) As native ARM binaries downloaded from the server, executed directly by the operating system as native code
- C) In a transpiled JavaScript form only, with the C# source code being converted to JS at build time entirely
- D) In the browser, where C#/IL runs on a .NET runtime that has been compiled down into WebAssembly bytecode ← correct
**Tell:** The product name is "Blazor WebAssembly". Option D is the only one whose answer mentions "WebAssembly". The product name is literally a hint to the correct answer.
**Suggestion:** Have all four options mention WebAssembly in some form (e.g., one says "transpiled to JS but bootstrapped via a WebAssembly loader") so the keyword isn't decisive.

### iso 196 (Cyprus — Dapper), question 1
**Pattern:** trivial domain knowledge (topic name + tagline match)
**Question:** "How is Dapper best categorized within the .NET data-access ecosystem?"
**Options:**
- A) A full feature-rich ORM with built-in migration tooling and a change-tracking unit of work
- B) A LINQ-based query builder DSL that emits parameterized SQL from expression-tree input trees
- C) A reverse-ETL tool that pulls data from operational systems back into analytical warehouses
- D) A micro-ORM: extension methods on IDbConnection that map result sets to POCOs efficiently ← correct
**Tell:** Anyone who's heard the word "Dapper" knows the phrase "micro-ORM". Only one option uses it. The marketing phrase is the answer.
**Suggestion:** Avoid the exact tagline; describe Dapper's mechanism in plain terms shared by other options.

### iso 196 (Cyprus — Dapper), question 7
**Pattern:** sentiment mirror (one option named with the canonical fix)
**Question:** "What is typically the main advantage of using Dapper instead of EF Core for a given workload?"
**Options:**
- A) A higher-level navigation property graph plus built-in migrations across the same single library
- B) Tight control over the actual SQL being executed combined with very low per-query overhead at runtime ← correct
- C) Built-in result caching and a unit-of-work identity map similar to what EF Core offers out of the box
- D) First-class LINQ support over a strongly typed object model with compile-time query translation tooling
**Tell:** A/C/D all describe features that are *EF Core's* strengths (the comparison target). The only option describing Dapper-style benefits is B. Player picks the option that doesn't sound like an EF Core feature.
**Suggestion:** Have all four describe plausible Dapper advantages, only one of which is the *main* one.

### iso 203 (Czech Republic — LINQ expression trees), question 5
**Pattern:** trivial domain knowledge (lone option that mentions IL)
**Question:** "What does Expression.Compile() do to an expression tree at runtime?"
**Options:**
- A) Sends the tree to an attached IQueryProvider for backend translation into native query language
- B) Validates the tree's structural correctness only, returning a boolean indicating tree validity
- C) Converts the expression tree into an executable delegate via runtime dynamic IL generation ← correct
- D) Caches the tree inside the CLR's metadata cache so repeated compilation is free for callers
**Tell:** The method is called *Compile*. The only option that describes actually compiling (emitting IL → delegate) is C. A is about query providers; B says it just "validates"; D says it just "caches". The word "compile" in the API name maps directly to C.
**Suggestion:** Make one or two distractors also describe a form of compilation (e.g., "compiles only the top-level node into a closure") so the keyword match isn't decisive.

### iso 246 (Finland — Generics variance), question 3
**Pattern:** tautological correct (only option referencing the right modifier)
**Question:** "Why can IEnumerable<Cat> be assigned to IEnumerable<Animal> in C#?"
**Options:**
- A) Because IEnumerable<T> is declared as contravariant, accepting subtypes for any T parameter
- B) Because List<T> implements IEnumerable<T> with reified variance for any underlying element type
- C) Because Cat values implicitly box to Animal references, which the enumerator returns from MoveNext
- D) Because IEnumerable<T> is declared as IEnumerable<out T>, making T covariant for assignments ← correct
**Tell:** D is the only option that mentions both "covariant" and the literal `out T` declaration. A says contravariant (the opposite, recognizable from the question's direction Cat → Animal). B mentions List<T> (irrelevant). C invokes "boxing" (irrelevant to ref types). Only D maps directly.
**Suggestion:** Have A also be "covariant" but with a wrong supporting detail; force the player to verify the *direction* of variance rather than just spotting the keyword.

### iso 250 (France — Span-based parsing), question 1
**Pattern:** sentiment mirror (only option describing a Span advantage)
**Question:** "What can a ReadOnlySpan<char> obtained from a string do that an ordinary string cannot?"
**Options:**
- A) It can mutate the underlying character data of the string in place during parsing operations
- B) It can be boxed onto the heap whenever a method needs to hold it past its declaring stack frame
- C) It can be sent across async/await boundaries safely as a field of an async state machine type
- D) It can slice subranges without allocating, enabling zero-allocation text parsing on hot paths ← correct
**Tell:** A claims mutating a string (universally known impossible). B/C claim heap/async lifetime (known impossible for ref structs). D is the only positively-framed, allocation-related win — the canonical Span pitch. Lone-positive-among-impossibles.
**Suggestion:** Replace A/B/C with positively-framed but wrong claims (e.g., "Span<char> can yield enumerators that decode UTF-16 surrogate pairs more cheaply").

### iso 250 (France — Span-based parsing), question 5
**Pattern:** sentiment mirror (lone non-absurd performance claim)
**Question:** "Why does parsing logs with ReadOnlySpan<char> typically outperform string.Split followed by Parse calls?"
**Options:**
- A) Because it compiles the parsing code path directly to native assembly without going through any JIT step
- B) Because it automatically distributes the parse work across multiple worker threads under the hood
- C) Because it eliminates per-line substring and array allocations, sharply reducing GC pressure on hot paths ← correct
- D) Because it bypasses culture-sensitive number formatting entirely, even when the input has locale-aware data
**Tell:** A claims native-assembly bypass of JIT (absurd). B claims auto-parallelism (absurd). D claims culture-bypass (locale-incorrect by default would be a bug). C is the only one stating the canonical Span pitch ("zero-allocation"). The topic title literally is "Span-based text parsing" → "allocations".
**Suggestion:** Replace A/B/D with plausibly-correct alternative reasons (e.g., "tighter inlining for SIMD parsing of small integers") so the player must distinguish among real benefits.

### iso 276 (Germany — IOptions config), question 9
**Pattern:** sentiment mirror (3 obviously-bad distractors)
**Question:** "What is the recommended best practice for managing secrets in production .NET applications?"
**Options:**
- A) Commit secrets in encrypted form into the source code repository so they ship with the application bits
- B) Use a managed secret store such as Key Vault or HashiCorp Vault, authenticated via workload identity tokens ← correct
- C) Email secrets to each operator who needs them so they can paste them into application configuration files
- D) Store every secret in plaintext environment variables on the production hosts without further protection
**Tell:** A (commit secrets), C (email secrets), D (plaintext env vars) are obvious security-disaster red herrings. B is the only sober production answer. Any player picks the option that doesn't sound like a CISO's nightmare. Pure sentiment match.
**Suggestion:** Make all four options sound plausibly defensible (e.g., "use managed identity to read from environment-injected secrets at startup" vs "use Key Vault references in app config"). Force the player to distinguish between two reasonable approaches.

### iso 300 (Greece — HttpClientFactory and Polly), question 9
**Pattern:** lone absurd absolute
**Question:** "Which statement is FALSE about HttpClient in modern .NET?"
**Options:**
- A) Configuring BaseAddress and then sending relative URIs is the idiomatic pattern for service-specific clients
- B) HttpClient is thread-safe for sending concurrent requests, which is why it is intended to be long-lived
- C) HttpClientFactory pools the underlying HttpMessageHandlers across multiple HttpClient instances by default
- D) Disposing an HttpClient closes its underlying TCP connection immediately and frees the OS socket handle ← correct
**Tell:** The whole TOPIC ("HttpClientFactory and Polly") exists because of D's claim being false (socket exhaustion). The previous questions in the same topic literally state this. The option that directly contradicts the topic's premise is obvious.
**Suggestion:** Drop the immediate-socket-close claim; pick a more obscure false fact about HttpClient (e.g., subtle wrong claim about HTTP/3 negotiation).

### iso 348 (Hungary — gRPC), question 6
**Pattern:** lone absurd claim
**Question:** "Which statement is FALSE about gRPC in ASP.NET Core?"
**Options:**
- A) It requires HTTP/2 (some hosts and reverse proxies need explicit configuration for HTTP/2 cleartext)
- B) The reflection service that exposes the service descriptors is optional and can be enabled per app
- C) Browsers can call gRPC services directly over the wire without any proxy or translation layer at all ← correct
- D) Code generation for clients and server stubs runs at build time from the project's .proto files
**Tell:** C is the entire reason gRPC-Web exists (which is the very next topic, iso 807). Anyone who's heard "gRPC-Web" knows browsers can't speak raw gRPC. The lone "universally known not-true" statement.
**Suggestion:** Use a subtler false statement (e.g., wrong detail about ALPN, or about server reflection's default state).

### iso 352 (Iceland — SignalR), question 8
**Pattern:** lone absurd claim
**Question:** "Which statement is FALSE about SignalR in ASP.NET Core?"
**Options:**
- A) It supports both MessagePack-based and JSON-based protocols for encoding hub method invocations and responses
- B) It can scale out across multiple servers via a Redis backplane or the Azure SignalR Service as the backplane
- C) It requires HTTP/2 as its underlying transport and refuses to function over HTTP/1.1 in any configuration ← correct
- D) It supports streaming hub methods that return ChannelReader<T> or IAsyncEnumerable<T> to streaming clients
**Tell:** SignalR's whole pitch is fallback transports (WebSockets → SSE → long-polling). C's "refuses to function over HTTP/1.1" is the obvious universal-falsehood. Recognized from the previous question about transports in the same topic.
**Suggestion:** A subtler false claim (e.g., wrong fact about MessagePack version or hub method overload resolution).

### iso 372 (Ireland — Cross-platform deployment), question 6
**Pattern:** lone absurd claim
**Question:** "Which statement is FALSE about Docker usage for .NET applications?"
**Options:**
- A) Multi-stage builds keep the runtime image small by leaving compile-only tools in the build-stage layer
- B) Configuring USER nonroot improves security by avoiding running the .NET process as root inside the container
- C) Containers always need to run as root for .NET to start; non-root users cannot host .NET applications inside containers ← correct
- D) Layer caching speeds up subsequent rebuilds by reusing unchanged base layers across iterative builds
**Tell:** C is a direct logical contradiction of B (which says non-root is fine). When two options directly contradict, one is the FALSE answer — and C is the one with the universal absolute ("always need to run as root... cannot host"). Adjacent options canceling out makes the choice obvious.
**Suggestion:** Avoid putting the false claim next to its own direct refutation; use an independent subtle Docker myth instead.

### iso 528 (Netherlands — Diagnostics tools), question 2
**Pattern:** tautological correct (file extension echoes the topic)
**Question:** "What does the dotnet-trace CLI tool capture from a running .NET process?"
**Options:**
- A) Garbage collection dumps only, capturing managed-heap state for offline analysis of object retention paths
- B) Plain text log entries gathered from the running process via the standard ILogger logging infrastructure
- C) EventPipe events written to a .nettrace file, which can be loaded by PerfView or converted to speedscope format ← correct
- D) Native ETW events only, which restricts the tool to Windows and leaves Linux and macOS unsupported targets
**Tell:** Tool name is "dotnet-trace". Option C is the only one mentioning "trace" anything (".nettrace file"). Name-to-answer keyword echo.
**Suggestion:** Use ".nettrace" in other options too (e.g., "Native ETW events written to a .nettrace file…") so the keyword isn't decisive.

### iso 442 (Luxembourg — Identity, JWT, OAuth2), question 7
**Pattern:** sentiment mirror (one option uses canonical security warning vocabulary)
**Question:** "What is the security significance of 'alg': 'none' in a JWT header?"
**Options:**
- A) It is a legacy security risk that modern validators must reject; tokens with no signature can be forged ← correct
- B) It indicates RS256 by convention, since 'none' is the default placeholder for the asymmetric signing algorithm
- C) It indicates HS256 without a key, allowing the token to be verified using a placeholder symmetric key value
- D) It is the default algorithm for OpenID Connect identity tokens issued by spec-compliant OIDC providers
**Tell:** "alg: none" + "security significance" — A is the only option whose tone matches a security warning ("legacy security risk... can be forged"). B/C/D claim it's a normal alg or default. Sentiment-match: the question asks for security significance, A is the only option that *sounds* like a security finding.
**Suggestion:** Make B/C/D also sound danger-tinged (e.g., "It downgrades to MD5 signing, a known weak algorithm") so the player can't just pick on tone.

### iso 470 (Malta — API versioning), question 5
**Pattern:** lone-different correct (one obvious answer)
**Question:** "Which kind of API change is generally NOT considered safely additive (backwards compatible)?"
**Options:**
- A) Adding new optional fields to existing responses, which clients are expected to ignore if unknown
- B) Adding entirely new endpoints, which existing clients will never call and therefore remain unaffected
- C) Renaming an existing field of a response, since older clients still expect the original field name ← correct
- D) Adding new HTTP methods to an existing resource, which existing clients have no reason to invoke
**Tell:** A/B/D all start with "Adding...". C is the lone "Renaming...". The question asks for what's NOT additive — C is the only non-additive operation by name. Pattern match on the verb.
**Suggestion:** Phrase all four with the same verb scaffold (e.g., "Changing the response shape by...") so the verb isn't the giveaway.

### iso 498 (Moldova — Rate limiting), question 5
**Pattern:** trivial domain knowledge (one HTTP code is well-known)
**Question:** "What is the default RejectionStatusCode returned by ASP.NET Core's rate limiter when a request overflows?"
**Options:**
- A) HTTP 503 Service Unavailable, indicating the server cannot currently process the additional request
- B) HTTP 418 I'm a teapot, a whimsical default that signals rejection without exposing the real reason
- C) HTTP 401 Unauthorized, since rejection implies the caller has exceeded their authorized request quota
- D) HTTP 429 Too Many Requests, which is the standard HTTP status code for rate-limit rejection scenarios ← correct
**Tell:** B is the obvious joke option (418 teapot). C confuses authz with rate-limit. A is wrong but plausible. D directly states "the standard HTTP status code for rate-limit rejection" — the gloss explicitly confirms it. The gloss alone is enough to pick.
**Suggestion:** Drop the self-confirming gloss on D ("HTTP 429 Too Many Requests, as defined in RFC 6585") — neutral, not promotional.

### iso 492 (Monaco — GraphQL), question 2
**Pattern:** tautological correct (N+1 keyword echo)
**Question:** "Which classic GraphQL performance problem does DataLoader solve?"
**Options:**
- A) Subscription delivery across many connected clients, by batching outgoing event notifications per tick
- B) Authorization across nested field resolutions, by checking permissions in a centralized batched pipeline path
- C) Schema stitching across multiple GraphQL backend services into a single federated schema for clients
- D) The N+1 query problem, by batching lookup keys per execution step before resolving them in one database call ← correct
**Tell:** Anyone who's heard of DataLoader knows it's "the N+1 fix". Option D is the only one naming N+1. Direct keyword echo. The 1-second tell.
**Suggestion:** Don't name N+1 explicitly; describe what's being batched (e.g., "Repeated per-row lookups during nested field resolution, batched into a single underlying call").

### iso 499 (Montenegro — Microservices), question 2
**Pattern:** sentiment mirror (lone "shared DB" obvious antipattern)
**Question:** "Which practice is widely considered an antipattern when designing a microservices architecture?"
**Options:**
- A) Sharing a single relational database across multiple services so they can read each other's tables freely ← correct
- B) Per-service ownership of data, where each microservice owns its private database and exposes APIs over it
- C) Asynchronous messaging between services through a broker rather than synchronous HTTP calls between them
- D) Per-service deployment pipelines, where each service is built and deployed independently from the others
**Tell:** Anyone who knows the *word* "microservices" knows "shared DB is bad". B/C/D all describe textbook microservice virtues. A is the lone widely-cited antipattern. Pure category-recognition.
**Suggestion:** Replace at least one virtue distractor with a debatable practice (e.g., "Synchronous request/response chains across many services for transactional reads") to force a real comparison.

### iso 499 (Montenegro — Microservices), question 9
**Pattern:** lone absurd absolute
**Question:** "Which statement is FALSE about microservices and Docker containers?"
**Options:**
- A) Each microservice typically gets its own Docker image, built independently from the other services in the system
- B) Container images are intended to be immutable, with configuration supplied at runtime through env vars and secrets
- C) Multi-stage Dockerfiles reduce image size by leaving build-time tooling behind in earlier stages of the build
- D) Containers share the host filesystem by default, meaning processes inside one container can read the other's files ← correct
**Tell:** A/B/C describe widely-known container best practices. D claims containers share the host filesystem and can read each other's files — directly contradicts the *defining feature* of containers (filesystem isolation). The lone universally-known-false statement.
**Suggestion:** Use a subtler false claim (e.g., wrong detail about Docker layer caching semantics or buildkit).

### iso 528 (Netherlands — Diagnostics tools), question 4
**Pattern:** lone-different correct (3 distractors all narrow)
**Question:** "Which statement is TRUE about the EventPipe diagnostics subsystem in .NET?"
**Options:**
- A) It only works for ASP.NET Core applications, with non-ASP.NET .NET applications being unsupported by it
- B) It requires ETW (Event Tracing for Windows) and is therefore only available on Windows-based deployments
- C) It is the cross-platform, in-process eventing pipeline that the official diagnostics tools build on top of ← correct
- D) It is intended to replace ILogger, with EventPipe events being the recommended primary logging mechanism
**Tell:** A/B/D are all "It only..." or "It is intended to replace..." style restrictive claims. C is the only positive, broadly-applicable statement. Question asks for what's TRUE — C reads as the only non-restrictive, non-overstated option.
**Suggestion:** Phrase all four positively (e.g., "It is a streaming eventing pipeline... [some plausible but wrong detail]") so the player must distinguish content rather than tone.

### iso 807 (North Macedonia — gRPC-Web), question 6
**Pattern:** lone absurd absolute (universal claim)
**Question:** "Which statement is FALSE about gRPC-Web in real-world deployments?"
**Options:**
- A) It still uses Protocol Buffers for encoding messages exchanged between the browser client and the gRPC server
- B) It can be served by a translating proxy such as Envoy as well as by a native ASP.NET Core gRPC-Web middleware
- C) It is supported uniformly by every browser as a native gRPC client without requiring any translation layer at all ← correct
- D) It works through corporate proxies more easily than raw gRPC because it operates over standard HTTP/1.1 or HTTP/2
**Tell:** The whole TOPIC exists because of C's claim being false. C says "supported uniformly by every browser as a native gRPC client without ... translation" — universally-known absurd. A/B/D are sober. Universal-quantifier tell in a FALSE question.
**Suggestion:** Use a subtler false claim about gRPC-Web (e.g., wrong detail about supported streaming modes or CORS preflight behavior).

### iso 578 (Norway — CI/CD), question 8
**Pattern:** sentiment mirror (one option is obviously a security disaster)
**Question:** "Which statement is FALSE about handling secrets in CI/CD pipelines?"
**Options:**
- A) Secrets should be scoped to the smallest possible level (repo or environment) and rotated on a regular schedule
- B) Secrets values are masked in build logs on a best-effort basis whenever the CI system can recognize them in output
- C) It is safe to print secrets to logs as long as they have already been encrypted by the CI system's secret store ← correct
- D) Secrets should never be checked into source control under any circumstances, even when the repository is private
**Tell:** A/B/D all read as standard security advice. C says "it is safe to print secrets to logs" — universally-known catastrophic advice. Lone "obvious antipattern" sentiment.
**Suggestion:** Replace with a subtler false claim (e.g., "Secrets values masked in logs are completely unrecoverable even when binary tools inspect the raw log archive").

### iso 578 (Norway — CI/CD), question 10
**Pattern:** sentiment mirror (correct is the only sober option)
**Question:** "What complementary practice is best paired with a blue/green deployment in a CI/CD release pipeline?"
**Options:**
- A) Skipping health checks on the new color before swapping traffic, since blue/green guarantees zero failed deployments
- B) Direct in-place overwriting of the production environment, since blue/green removes the need for safety checks anyway
- C) Manual SSH into production hosts to verify behavior, since blue/green is incompatible with automated deployment tooling
- D) An approval gate followed by a smoke test against the new slot, then swapping production traffic to the new color ← correct
**Tell:** A says "skipping health checks", B says "direct in-place overwriting", C says "manual SSH". All three are caricatures of bad practice. D is the only option that sounds like normal release engineering. Pure sentiment match.
**Suggestion:** Make at least two distractors describe plausible-but-suboptimal complements (e.g., "Canary rollout combined with blue/green so the new color receives 1% of traffic before swap"). Force a real comparison.

## Summary

- sql-server.ts: 17/250 flagged (~7%)
- dotnet.ts: 16/350 flagged (~5%)
- Combined: 33/600 flagged (~5.5%)

### Top recurring patterns

1. **Lone absurd absolute in FALSE questions** (most common) — three distractors are nuanced/balanced statements; the false one uses a universal quantifier ("always", "never", "every", "exclusively from start to finish") or contradicts the topic's defining feature. Players spot the over-asserted option without knowing the topic.

2. **Sentiment mirror** — only one option's tone (positive vs. cautionary) matches the question's framing. Especially common in security/best-practice questions where 3 distractors are caricatured antipatterns and 1 is the sober option.

3. **Tautological correct / keyword echo** — the correct option restates a key phrase from the question stem or the topic title (e.g., "WebAssembly" question whose only WebAssembly-mentioning option is correct; "N+1" mentioned only in the DataLoader answer; "covariant" mentioned only in the right variance option).

4. **Lone non-restrictive option** — three distractors begin with "Only..." while the correct answer is the broad one. Or three start with "Adding..." while the odd one ("Renaming...") is correct.

5. **Self-confirming gloss** — the correct option's parenthetical explanation literally restates the question ("HTTP 429 Too Many Requests, the standard status code for rate-limit rejection"). The gloss is the answer.

### Overall calibration

Both files are mostly clean — the bulk of questions use parallel-structured, plausibly-true-sounding distractors that require actual technical reasoning. The pattern is concentrated in FALSE-type questions and in questions whose distractors include one obviously absurd "joke" option (418 teapot, "alg: none is the default", "containers share host filesystem"). The cleanest fix is to revisit FALSE-questions and ensure all four options sound plausibly true at first glance, with the falseness only emerging after careful reading.
