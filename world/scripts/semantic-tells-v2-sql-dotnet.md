# Status-meta tell audit (round 2) — SQL Server + .NET

Audited 600 questions across 2 files. Flagged 11 with clear status-meta tells.

The bar applied: a distractor's text must directly announce itself as outdated/deprecated/removed in a way that contradicts (or denies the premise of) the question being asked. Borderline cases where the temporal qualifier is responsive to the question (e.g., the question itself asks about deprecation, "TRUE about", "historically", or "classic caveat") were not flagged. Tells already addressed in the prior semantic-tell audit were not re-padded.

## sql-server.ts

### iso 484 (Mexico — Index fragmentation and maintenance), question 2
**Pattern:** denied-premise / temporal self-demotion
**Question:** "What is Microsoft's classic guideline for choosing reorganize vs. rebuild based on fragmentation?"
**Options:**
- A) Reorganize above 50% fragmentation and rebuild below 5% fragmentation
- B) Rebuild in all cases because reorganize has been formally deprecated
- C) Reorganize between 5–30% fragmentation and rebuild above 30% fragmentation ← correct
- D) Reorganize for clustered indexes and rebuild for nonclustered indexes only

**Tell:** B says reorganize is deprecated, but the question literally asks for the *reorganize vs. rebuild* guideline. If B were true the question couldn't be asked the way it is. Player eliminates B without knowing the numbers.
**Suggestion:** rewrite B as a plausible-looking but wrong threshold pair (e.g., "Reorganize below 10% and rebuild above 80%, with the 10–80 range left untouched").

### iso 192 (Cuba — Deadlock detection and resolution), question 9
**Pattern:** deprecated marker / self-disqualification
**Question:** "Trace flag 1222 (in workflows that predate system_health) outputs the deadlock graph where?"
**Options:**
- A) Only into SQL Server Profiler trace files that must be captured live during the event
- B) Nowhere meaningful, because the flag is deprecated and non-functional now
- C) Into a dedicated msdb system table that retains the events for later inspection
- D) Into the SQL Server error log in a structured text form suitable for parsing ← correct

**Tell:** B literally says "nowhere meaningful, because the flag is deprecated and non-functional." The question presupposes TF 1222 *does* output the deadlock graph somewhere. B doesn't answer "where"; it denies the question. Trivial elimination.
**Suggestion:** rewrite B as a wrong but plausible destination (e.g., "Into a per-database trace table that DBAs query directly via sys.fn_trace_gettable").

### iso 222 (El Salvador — Table and index partitioning), question 10
**Pattern:** temporal self-demotion / explicit "historical" tag
**Question:** "What is the maximum number of partitions per table in modern SQL Server?"
**Options:**
- A) 256 partitions, matching the historical limit from earlier 2005/2008 builds
- B) 1,000 partitions, a soft limit tied to the index sysobjvalues table
- C) 15,000 partitions on supported versions with extended partition support ← correct
- D) Effectively unlimited subject only to the system's available metadata size

**Tell:** Question asks for the limit in *modern* SQL Server. A literally calls itself "the historical limit from earlier 2005/2008 builds" — it disqualifies itself from answering the "modern" version of the question.
**Suggestion:** strip the historical framing from A; let it stand as a plain wrong number ("256 partitions, tied to the maximum number of filegroups SQL Server supports per database").

### iso 308 (Grenada — DDM and RLS), question 5
**Pattern:** replacement chain / "I've been replaced"
**Question:** "What do block predicates in Row-Level Security do, in contrast to filter predicates?"
**Options:**
- A) Silently filter rows out of result sets just like filter predicates do but only for INSERT operations
- B) Apply only to SELECT statements, hiding rows from result sets without raising any error to the caller
- C) Are deprecated and replaced entirely by the newer policy-based security model in modern versions
- D) Throw an error on AFTER INSERT/UPDATE/DELETE when an affected row violates the predicate definition ← correct

**Tell:** C says block predicates "are deprecated and replaced entirely." If true, the question wouldn't be asking what they *do*. C doesn't answer the "what do they do" question; it negates the asked-about thing. Easy elimination.
**Suggestion:** rewrite C as a wrong-but-plausible behavior (e.g., "Apply only to bulk-insert operations driven by BULK INSERT and bcp, and have no effect on row-by-row DML").

### iso 028 (Antigua and Barbuda — SSAS OLAP vs. Tabular), question 6
**Pattern:** denied-premise (two distractors) — feature "was disabled" + "renamed in newer docs"
**Question:** "What exactly are aggregations in SSAS Multidimensional cubes?"
**Options:**
- A) Pre-computed roll-up values stored in the cube that satisfy queries faster than full scans ← correct
- B) Dynamic calculations only, recomputed from leaf measure values on every individual query
- C) A feature that was disabled in SQL Server 2019 and later versions of SSAS Multidimensional
- D) The exact same concept as partitions, just under a different name in newer documentation

**Tell:** Two status-meta tells in one question. C says the feature was disabled in newer versions; D says it's the same as partitions under a different name in newer documentation. Both deny the question's premise that "aggregations" are a current thing in SSAS. After eliminating C and D, player is down to a 2-way coin flip between A and B (and B's "Dynamic calculations only ... on every individual query" reads like an "always wrong" hedge, leaving A).
**Suggestion:** strip the "was disabled" and "renamed" framing from C and D; make them plain wrong-but-current claims (e.g., C: "Cube-level lock-acquisition counters used by the SSAS resource governor"; D: "User-defined hierarchies along the time dimension, populated by the date wizard").

---

## dotnet.ts

### iso 056 (Belgium — Dependency Injection), question 6
**Pattern:** denied-premise / "the API in the question doesn't exist anymore"
**Question:** "How do AddSingleton<IFoo>(sp => new Foo(...)) and AddSingleton<IFoo, Foo>() differ in practice?"
**Options:**
- A) The factory variant lets you control construction explicitly, e.g., to read configuration values ← correct
- B) Only the second form works correctly because the factory overload was deprecated in .NET 6 and removed
- C) Only the factory variant uses lazy instantiation, while the type-mapping variant is always eager at startup
- D) Only the type-mapping variant supports registering an interface mapping, with the factory restricted to classes

**Tell:** B claims the factory overload "was deprecated in .NET 6 and removed." But the question itself shows the factory overload in the stem — the question presupposes both forms exist. B self-disqualifies by denying the question's premise.
**Suggestion:** rewrite B as a wrong-but-plausible behavioral claim (e.g., "Only the second form participates in dependency-resolution validation when ValidateOnBuild is enabled").

### iso 100 (Bulgaria — MVC vs. Razor Pages vs. Blazor), question 9
**Pattern:** "I am slated for removal"
**Question:** "How do MVC's Tag Helpers compare with Razor Pages in terms of authoring experience?"
**Options:**
- A) Tag Helpers only work inside classic MVC views and have no support in modern Razor Pages projects at all
- B) Tag Helpers work in both MVC views and Razor Pages, providing a uniform authoring experience across both ← correct
- C) Tag Helpers replace controllers entirely, eliminating the need for any MVC controller code in newer projects
- D) Tag Helpers have been deprecated and are slated for removal in upcoming .NET releases over the long term

**Tell:** D says Tag Helpers are deprecated and slated for removal. The question asks how the authoring experience *compares*. If the thing were going away, the question wouldn't compare its current experience. D self-disqualifies.
**Suggestion:** rewrite D as a wrong-but-plausible authoring difference (e.g., "Tag Helpers require Razor Pages-specific imports and won't compile inside MVC views without an extra @addTagHelper directive").

### iso 191 (Croatia — EF Core internals), question 5
**Pattern:** denied-premise / "one of the two compared APIs is gone"
**Question:** "How do FromSqlInterpolated and FromSqlRaw differ when executing raw SQL via EF Core?"
**Options:**
- A) FromSqlInterpolated requires the underlying call to be a stored procedure rather than an inline SQL string
- B) Only FromSqlRaw is supported, with FromSqlInterpolated having been deprecated in recent EF Core releases
- C) FromSqlInterpolated bypasses the change tracker entirely while FromSqlRaw enables tracking by default always
- D) Interpolated converts interpolated arguments into SQL parameters automatically; Raw treats them literally ← correct

**Tell:** B says FromSqlInterpolated "having been deprecated in recent EF Core releases." The question's stem names both APIs and asks how they *differ*, presupposing both exist. B self-disqualifies.
**Suggestion:** rewrite B as a wrong behavioral claim (e.g., "Only FromSqlRaw supports composing further LINQ operators afterward; FromSqlInterpolated terminates the query at the SQL boundary").

### iso 233 (Estonia — Source generators), question 1
**Pattern:** "older-style" + "preview/obsolete" — two distractors self-mark
**Question:** "What is the primary API entry point that an IIncrementalGenerator must implement?"
**Options:**
- A) Initialize(IncrementalGeneratorInitializationContext context), where pipelines are registered ← correct
- B) Execute(GeneratorExecutionContext context), which is the older ISourceGenerator-style entry point
- C) Compile(string source), an obsolete callback shape from preview versions of the Roslyn SDK
- D) OnBuild(BuildContext context), supplied by MSBuild rather than by the Roslyn compiler itself

**Tell:** B labels itself as the "older ISourceGenerator-style entry point" and C labels itself "obsolete callback shape from preview versions." The question asks for the primary entry point — both B and C tag themselves out. Player is down to A vs. D (and D is clearly MSBuild, not Roslyn).
**Suggestion:** strip the "older" and "obsolete" qualifiers from B and C; let them be plain wrong-named methods (e.g., B: "Execute(GeneratorExecutionContext context), used to emit syntax trees at runtime"; C: "Compile(string source), invoked once per source file in the project").

### iso 352 (Iceland — SignalR), question 10
**Pattern:** "I'm an old alias" + "I've been removed" — two distractors self-mark
**Question:** "How do Clients.Caller, Clients.All, and Clients.Others differ as broadcast targets?"
**Options:**
- A) All three target only authenticated clients, ignoring any anonymous connections currently connected to the hub
- B) All three target only the caller, with the differences being historical aliases retained for compatibility
- C) Target only the caller, all clients including the caller, or all clients except the caller, respectively ← correct
- D) All three are deprecated names for older constructs that have been removed from modern SignalR releases

**Tell:** B says the three names are "historical aliases retained for compatibility" (so they don't really differ). D says they're "deprecated names ... removed from modern SignalR releases." Both deny the premise of the question (which asks how they *differ*). Player is down to A vs. C; A is a single absolute that's easy to suspect, leaving C.
**Suggestion:** rewrite B and D as wrong behavioral claims that preserve the names as current (e.g., B: "All three target only the caller, with the differences being which transport (WebSocket vs. SSE) they use"; D: "All three target only authenticated principals; anonymous connections are silently skipped").

### iso 372 (Ireland — Cross-platform deployment), question 5
**Pattern:** EOL marker — option literally announces "I'm not maintained"
**Question:** "Which base image is typically recommended for production .NET applications on Linux today?"
**Options:**
- A) centos:7, which has reached end-of-life status and is no longer maintained for production usage
- B) ubuntu:latest, with a manual installation of the .NET runtime via apt during the docker build step
- C) mcr.microsoft.com/dotnet/aspnet:&lt;version&gt;-alpine, or the corresponding chiseled image variant flavor ← correct
- D) scratch with no runtime, requiring the application binaries to bring in everything from scratch

**Tell:** Canonical-example shape. The question asks what is "recommended for production today." A literally announces "reached end-of-life status and is no longer maintained for production usage" — it answers the elimination question for the reader. Player picks by status alone.
**Suggestion:** drop the EOL framing from A; let it stand as a plainly wrong recommendation ("centos:7 with a custom dotnet repository configured at the package manager level").

### iso 380 (Italy — Localization with IStringLocalizer), question 10
**Pattern:** denied-premise / "the other side of the comparison is deprecated"
**Question:** "Why are JSON-based localization providers popular alternatives to .resx in modern .NET applications?"
**Options:**
- A) They let translators edit text without recompiling the application and they support hot-reload of new values ← correct
- B) JSON parsing is measurably faster than the .resx XML format, which speeds up runtime resource lookups significantly
- C) Only JSON-backed localization providers can use the full power of the CultureInfo type for culture resolution
- D) JSON is the only supported localization format in modern .NET, with .resx having been formally deprecated

**Tell:** D claims ".resx having been formally deprecated" and that JSON is "the only supported localization format in modern .NET." But the question's stem treats JSON and .resx as coexisting *alternatives*. D denies the framing and self-disqualifies.
**Suggestion:** rewrite D as a wrong reason in JSON's favor (e.g., "JSON files are auto-discovered by the runtime through filename conventions, with no Configure calls required at startup").

### iso XKX (Kosovo — Health checks, metrics, diagnostics), question 3
**Pattern:** denied-premise / "one of the two compared things doesn't exist"
**Question:** "How do readiness and liveness probes differ in a typical Kubernetes deployment?"
**Options:**
- A) Only the liveness probe exists in current Kubernetes; readiness was removed in favor of a single combined probe
- B) They are identical in Kubernetes; both flags are aliases for the same underlying probe configuration entry
- C) Readiness restarts the container when failing; liveness merely gates whether new traffic is routed to the pod
- D) Readiness gates whether the pod receives traffic; liveness restarts the container when it becomes unresponsive ← correct

**Tell:** A says readiness "was removed in favor of a single combined probe" — the question presupposes both exist and asks how they differ. A self-disqualifies by denying the premise. (B is also a low-effort "they're identical" hedge, but it isn't a temporal/status-meta tell — it's a different category.)
**Suggestion:** rewrite A as a wrong but premise-preserving claim (e.g., "Readiness probes run only during pod startup, while liveness probes run for the full lifetime of the container").

## Summary

- **sql-server.ts: 5/250 flagged**
- **dotnet.ts: 6/350 flagged** (note: the Estonia/Iceland questions each carry two self-disqualifying distractors, making them especially weak)
- **Top recurring patterns:**
  1. **Denied-premise** — by far the most common pattern. The question stem names two things and asks how they *differ* (or names X and asks what X *does*), and one distractor announces "X has been deprecated / removed / replaced." Six of the eleven flags follow this exact shape (sql 484, sql 308, dotnet 056, dotnet 100, dotnet 191, dotnet 380, dotnet XKX). The distractor doesn't answer the question; it negates the question, which makes it trivially eliminable.
  2. **Explicit "historical limit / older / preview" self-tag** — option labels itself with words like "historical limit from earlier 2005/2008 builds" (sql 222), "older ISourceGenerator-style entry point" (dotnet 233 option B), "obsolete callback shape from preview versions" (dotnet 233 option C), "historical aliases retained for compatibility" (dotnet 352 option B). The temporal qualifier inside the option text does the elimination work for the reader.
  3. **Explicit EOL / unmaintained marker** — dotnet 372 is the cleanest canonical example: the question asks "what is recommended for production today" and an option literally says "has reached end-of-life status and is no longer maintained for production usage." That is a textbook status-meta tell.
- **Common fix pattern across all eleven:** drop the temporal qualifier ("deprecated," "removed," "no longer maintained," "older," "obsolete," "historical limit") from the distractor and replace it with a wrong-but-premise-preserving behavioral claim. The distractor should still be wrong, but it should look like a current/active option, not announce its own obsolescence.
