import type { QuestionPool } from "./types";

export const questions: QuestionPool = {
  // Guatemala — Clustered vs. nonclustered indexes
  "320": [
    {
      q: "What does the leaf level of a SQL Server clustered index actually store?",
      a: [
        "Just the clustered key, sorted",
        "The full data row, in key order",
        "A RID pointer to the heap page",
        "A bitmap of column nullability",
      ],
      correct: 1,
    },
    {
      q: "On a table with a clustered index, what does a nonclustered index leaf row contain as its row locator?",
      a: [
        "A heap RID (file:page:slot)",
        "The clustered index key value(s)",
        "A pointer to the buffer cache page",
        "An 8-byte uniquifier always",
      ],
      correct: 1,
    },
    {
      q: "A query selects a column not covered by a narrow nonclustered index. What operation is typically added?",
      a: [
        "Halloween protection",
        "Key Lookup (or RID Lookup on a heap)",
        "Hash Match Aggregate",
        "Eager Spool",
      ],
      correct: 1,
    },
    {
      q: "Which workload pattern most argues for putting the clustered index on a monotonically increasing column like an identity?",
      a: [
        "High-volume INSERTs where avoiding page splits matters",
        "Reporting queries that scan large ranges by date",
        "Wide tables where every column is read together",
        "Tables that are mostly read by random GUID lookup",
      ],
      correct: 0,
    },
    {
      q: "Which statement about clustered indexes is FALSE?",
      a: [
        "A table can have at most one clustered index",
        "If absent, the table is a heap",
        "A clustered index on a non-unique column gets a hidden uniquifier",
        "A clustered index does not require key ordering at the leaf level",
      ],
      correct: 3,
    },
    {
      q: "Why is a wide clustering key (e.g. a 200-byte composite) usually a bad idea?",
      a: [
        "It prevents the optimizer from using parallelism",
        "Every nonclustered index leaf grows because it embeds the cluster key",
        "It disables page compression for the table",
        "It forces all reads to bypass the buffer pool",
      ],
      correct: 1,
    },
    {
      q: "A heap table with several nonclustered indexes is updated to enlarge a row off-page. What happens to the nonclustered indexes?",
      a: [
        "They are rebuilt automatically",
        "They keep the old RID; a forwarding pointer is added on the heap",
        "They are invalidated until UPDATE STATISTICS runs",
        "Nothing changes; heaps store rows in fixed slots",
      ],
      correct: 1,
    },
    {
      q: "Which query pattern is most efficiently served by a nonclustered index versus a clustered one?",
      a: [
        "A range scan returning 80% of the table",
        "An equality predicate returning a few rows with only the indexed columns",
        "An UPDATE that modifies the clustering key",
        "SELECT * over the full table",
      ],
      correct: 1,
    },
    {
      q: "Why does SQL Server still call it a 'B-tree' even though both clustered and nonclustered indexes are technically B+ trees?",
      a: [
        "Historical naming; intermediate levels store only keys and leaf levels are linked",
        "Because intermediate levels also store full rows",
        "Because data is stored top-down rather than bottom-up",
        "Because the leaf is a hash, not a tree",
      ],
      correct: 0,
    },
    {
      q: "PRIMARY KEY NONCLUSTERED on a table with no other clustered index produces:",
      a: [
        "A heap with a nonclustered unique index enforcing the PK",
        "A clustered index built silently on the PK",
        "An error; PKs must be clustered",
        "A clustered columnstore index",
      ],
      correct: 0,
    },
  ],

  // Belize — Covering indexes
  "084": [
    {
      q: "What distinguishes a covering index from a regular nonclustered index?",
      a: [
        "It uses page compression by default",
        "Its keys plus INCLUDE columns satisfy a query without a base-table lookup",
        "It physically reorders the data like a clustered index",
        "It is built on a computed column",
      ],
      correct: 1,
    },
    {
      q: "Why prefer INCLUDE over extending the key with non-search columns?",
      a: [
        "INCLUDE columns are only stored at the leaf, keeping intermediate levels narrow",
        "INCLUDE columns are stored sorted, so they can be seeked on",
        "INCLUDE columns survive an index rebuild; key columns don't",
        "INCLUDE columns may exceed the 900-byte key limit while remaining indexable as keys",
      ],
      correct: 0,
    },
    {
      q: "Which is NOT true about INCLUDE columns?",
      a: [
        "They don't count toward the 16-column / 900-byte key limit",
        "They can be of large types (varchar(max)) under restrictions",
        "They can be seeked on directly like key columns",
        "They eliminate key lookups when present in SELECT/WHERE/JOIN",
      ],
      correct: 2,
    },
    {
      q: "A query is WHERE A = @a AND B > @b ORDER BY C. Best key order for a covering index?",
      a: [
        "(C, B, A) INCLUDE (...)",
        "(A, B, C) INCLUDE (other SELECT columns)",
        "(B, A, C)",
        "(A) INCLUDE (B, C, ...)",
      ],
      correct: 1,
    },
    {
      q: "What's the downside of overly wide covering indexes?",
      a: [
        "They invalidate stats nightly",
        "Larger leaf size increases buffer pressure and slows DML",
        "They prevent parallel plans",
        "They cannot be rebuilt online",
      ],
      correct: 1,
    },
    {
      q: "Which operator typically disappears once you 'cover' a query?",
      a: [
        "Hash Match",
        "Key Lookup",
        "Sort",
        "Compute Scalar",
      ],
      correct: 1,
    },
    {
      q: "Including a varchar(max) column is allowed when:",
      a: [
        "It is never accessed at runtime",
        "It is used in a clustered columnstore",
        "It is at the index leaf via INCLUDE; key-level use is forbidden",
        "It is converted to varbinary implicitly",
      ],
      correct: 2,
    },
    {
      q: "A filtered covering index is most useful when:",
      a: [
        "The base table has fewer than 1000 rows",
        "Most queries target a small, well-known subset (e.g. WHERE Status = 'Active')",
        "Statistics are out of date",
        "The table has no clustered index",
      ],
      correct: 1,
    },
    {
      q: "How does the optimizer choose between two indexes that both cover a query?",
      a: [
        "Always picks the most recently created one",
        "Estimates I/O cost, considering selectivity, leaf size, and required sort",
        "Picks the one with the smaller average row count from stats",
        "Picks by alphabetical order of index name",
      ],
      correct: 1,
    },
    {
      q: "A query plan shows a Key Lookup with cost 70% and you can't change the SELECT list. Best fix?",
      a: [
        "Add the missing column(s) to the nonclustered index via INCLUDE",
        "Rebuild statistics with FULLSCAN",
        "Switch the table to a heap",
        "Drop the clustered index",
      ],
      correct: 0,
    },
  ],

  // Mexico — Index fragmentation and maintenance
  "484": [
    {
      q: "Index fragmentation in SQL Server is most directly caused by:",
      a: [
        "Stale statistics",
        "Page splits from inserts/updates that no longer fit on a page",
        "Triggered checkpoints",
        "TempDB autogrowth",
      ],
      correct: 1,
    },
    {
      q: "Microsoft's classic guideline for choosing reorganize vs. rebuild is:",
      a: [
        "Reorganize >50%, rebuild <5%",
        "Rebuild always; reorganize is deprecated",
        "Reorganize 5–30%, rebuild >30%",
        "Reorganize for clustered, rebuild for nonclustered",
      ],
      correct: 2,
    },
    {
      q: "Which is true about ALTER INDEX ... REORGANIZE?",
      a: [
        "It always rebuilds statistics",
        "It is offline and acquires a Sch-M lock",
        "It is online, single-threaded, and compacts pages incrementally",
        "It requires the FULL recovery model",
      ],
      correct: 2,
    },
    {
      q: "After ALTER INDEX ... REBUILD (offline), what is automatically updated?",
      a: [
        "The clustered index page chain only",
        "Statistics associated with the index (equivalent to FULLSCAN)",
        "All statistics on the table",
        "Nothing — you must run UPDATE STATISTICS manually",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a reason fragmentation matters for a buffer-pool-resident workload?",
      a: [
        "Logical fragmentation alone barely affects in-memory random I/O",
        "Page density (low fullness) wastes RAM",
        "Range scans get less efficient prefetch",
        "It always triggers page-level locking instead of row-level",
      ],
      correct: 3,
    },
    {
      q: "FILLFACTOR = 80 means:",
      a: [
        "Leaf pages are filled to 80% during index build/rebuild",
        "Pages auto-split at 80% fullness",
        "80% of nonclustered indexes are kept in memory",
        "80% of statistics buckets are reserved",
      ],
      correct: 0,
    },
    {
      q: "Which scenario most justifies a LOW FILLFACTOR (e.g. 70)?",
      a: [
        "An ever-increasing identity key with append-only inserts",
        "A read-only archive table",
        "A clustered index on a GUID with random inserts",
        "A staging table truncated nightly",
      ],
      correct: 2,
    },
    {
      q: "REBUILD ONLINE = ON in Enterprise allows concurrent DML but:",
      a: [
        "Cannot rebuild a clustered index containing LOB columns prior to SQL 2012",
        "Always takes longer than offline rebuild and uses 2× space",
        "Both of the above are correct",
        "Requires snapshot isolation enabled",
      ],
      correct: 2,
    },
    {
      q: "sys.dm_db_index_physical_stats with which mode is cheapest but least precise?",
      a: [
        "DETAILED",
        "SAMPLED",
        "LIMITED",
        "FULLSCAN",
      ],
      correct: 2,
    },
    {
      q: "After rebuilding a large index, your queries get worse. Most likely cause?",
      a: [
        "Stats were resampled with fewer rows than the prior FULLSCAN",
        "Statistics with default sample rate may have changed the histogram",
        "Both A and B can apply, often after explicit UPDATE STATISTICS overwrote rebuild stats",
        "The plan cache automatically invalidates",
      ],
      correct: 2,
    },
  ],

  // Canada — Execution plan analysis
  "124": [
    {
      q: "How are SQL Server graphical plans traditionally read?",
      a: [
        "Left-to-right, bottom-to-top",
        "Right-to-left, top-to-bottom (data flow)",
        "Strict top-to-bottom only",
        "Alphabetically by operator name",
      ],
      correct: 1,
    },
    {
      q: "A thick arrow between operators primarily indicates:",
      a: [
        "High CPU cost on that edge",
        "Large estimated/actual row count flowing",
        "A network hop (linked server)",
        "Parallel exchange",
      ],
      correct: 1,
    },
    {
      q: "Which is the strongest red flag in a plan?",
      a: [
        "Estimated 10 rows, Actual 10 million",
        "An Index Seek with a Key Lookup of 5 rows",
        "Stream Aggregate followed by Sort",
        "Sequence Project after a window",
      ],
      correct: 0,
    },
    {
      q: "An Index Scan vs. Index Seek difference is best described as:",
      a: [
        "Seek reads the whole index, Scan jumps to specific keys",
        "Seek uses the B-tree to navigate to a range/equality; Scan reads leaf pages",
        "Scan is always faster than Seek for small tables",
        "Seek requires the index to be clustered",
      ],
      correct: 1,
    },
    {
      q: "An Eager Spool over a Table Insert often signals:",
      a: [
        "Parallelism deadlock",
        "Halloween protection for an INSERT/UPDATE that reads from the same target",
        "Tempdb contention",
        "Missing column statistics",
      ],
      correct: 1,
    },
    {
      q: "Which two values diverging by orders of magnitude is the classic cardinality-estimation problem?",
      a: [
        "Estimated CPU vs. Estimated I/O",
        "Estimated Rows vs. Actual Rows",
        "Estimated Subtree Cost vs. Compile Time",
        "Memory Grant vs. Spill",
      ],
      correct: 1,
    },
    {
      q: "Which operator means SQL Server couldn't satisfy a memory grant and used tempdb?",
      a: [
        "Compute Scalar",
        "Sort/Hash Match with Spill warning",
        "Adaptive Join",
        "Sequence",
      ],
      correct: 1,
    },
    {
      q: "Where does the optimizer's join order primarily come from?",
      a: [
        "Order written in the SQL text",
        "Cost-based optimization over cardinality estimates",
        "Alphabetical table names",
        "Last successful plan in cache only",
      ],
      correct: 1,
    },
    {
      q: "A Nested Loops join is usually best when:",
      a: [
        "Both inputs are huge and unsorted",
        "Outer input is small and inner has a useful index",
        "You're aggregating across both inputs",
        "There is no predicate at all",
      ],
      correct: 1,
    },
    {
      q: "SET STATISTICS IO ON reports 'Worktable'. Worktable typically lives in:",
      a: [
        "Master database",
        "Tempdb (used for spools, hash, sort overflow)",
        "Model database",
        "The user database's PRIMARY filegroup",
      ],
      correct: 1,
    },
  ],

  // United States — Query optimization techniques (statistics, histograms)
  "840": [
    {
      q: "A statistics histogram on a column contains:",
      a: [
        "Up to 200 ordered RANGE_HI_KEY steps with row/distinct/equal counts",
        "Exactly one bucket per distinct value",
        "A bitmap of present values",
        "The entire sampled key list, sorted",
      ],
      correct: 0,
    },
    {
      q: "Default sample percentage for UPDATE STATISTICS on a large table is:",
      a: [
        "Always 100% (FULLSCAN)",
        "An algorithmically chosen sample (often well under 10%)",
        "Always 25%",
        "Whatever the latest TRACEFLAG 2371 says",
      ],
      correct: 1,
    },
    {
      q: "Which option forces a plan to be rebuilt on every execution, ignoring the cache?",
      a: [
        "OPTION (RECOMPILE)",
        "OPTION (HASH JOIN)",
        "OPTION (FORCE ORDER)",
        "OPTION (KEEPFIXED PLAN)",
      ],
      correct: 0,
    },
    {
      q: "Parameter sniffing means:",
      a: [
        "The optimizer builds the plan based on the first parameter value seen on compile",
        "Network sniffing of TDS packets to capture parameters",
        "A trace flag that randomizes parameter values",
        "The optimizer always picks the average histogram bucket",
      ],
      correct: 0,
    },
    {
      q: "Which is most likely to FIX a bad parameter-sniffing plan for one outlier value?",
      a: [
        "Add OPTION (RECOMPILE) to that statement",
        "DBCC FREEPROCCACHE every minute",
        "Replace the procedure with dynamic SQL using EXEC",
        "Disable statistics auto-update",
      ],
      correct: 0,
    },
    {
      q: "Filtered statistics are most useful when:",
      a: [
        "The column has uniform distribution",
        "Most queries target a small slice with very different distribution than the whole",
        "You disable auto-update stats",
        "The table is a heap",
      ],
      correct: 1,
    },
    {
      q: "AUTO_UPDATE_STATISTICS_ASYNC ON behavior:",
      a: [
        "Queries wait for the new stats before compiling",
        "Stats updates run in the background; queries use the stale stats until done",
        "Stats are never updated",
        "Stats are updated only at server start",
      ],
      correct: 1,
    },
    {
      q: "Cardinality estimation in the 'new' CE (SQL 2014+) differs from the legacy CE largely by:",
      a: [
        "Always assuming uniform distribution",
        "Different independence/correlation assumptions across predicates",
        "Disabling histograms entirely",
        "Forcing nested loop joins only",
      ],
      correct: 1,
    },
    {
      q: "Which trace flag traditionally enables decay-based threshold for auto-update of stats on large tables?",
      a: [
        "TF 9481",
        "TF 2371",
        "TF 4199",
        "TF 1117",
      ],
      correct: 1,
    },
    {
      q: "A multi-column nonclustered index gives you statistics on:",
      a: [
        "All columns independently",
        "The leading column histogram plus a density vector across the key",
        "Only the included columns",
        "Nothing — multi-column indexes have no stats",
      ],
      correct: 1,
    },
  ],

  // Honduras — Temp tables vs. table variables vs. CTEs
  "340": [
    {
      q: "Which statement is true about table variables (@t) versus temp tables (#t)?",
      a: [
        "@t supports statistics; #t does not",
        "#t supports statistics and indexes; @t historically does not (until inline indexes)",
        "Both behave identically since SQL 2014",
        "@t is always faster regardless of size",
      ],
      correct: 1,
    },
    {
      q: "A CTE (WITH cte AS ...) is best described as:",
      a: [
        "An implicit temp table materialized once",
        "A named, inline view definition that may be expanded multiple times in the plan",
        "A stored procedure shortcut",
        "An indexed view subset",
      ],
      correct: 1,
    },
    {
      q: "Referencing a non-recursive CTE three times in the outer query usually leads to:",
      a: [
        "Three independent evaluations of the underlying query",
        "Caching of the CTE result automatically",
        "An error",
        "Materialization into tempdb once",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about table variables?",
      a: [
        "They are scoped to the batch/proc/function",
        "Cardinality is estimated as 1 row by default",
        "They participate in user transactions and roll back on ROLLBACK",
        "They live in tempdb",
      ],
      correct: 2,
    },
    {
      q: "Why does table-variable deferred compilation (SQL 2019+) help?",
      a: [
        "It moves @t to memory-optimized tempdb metadata",
        "It defers compile of the consuming statement until @t is populated, improving cardinality",
        "It rewrites @t into #t silently",
        "It pins the plan in cache",
      ],
      correct: 1,
    },
    {
      q: "Best choice for 10 million rows of intermediate work that needs joins on multiple keys?",
      a: [
        "CTE referenced multiple times",
        "Table variable",
        "Temp table with appropriate indexes",
        "Subquery inlined inline view",
      ],
      correct: 2,
    },
    {
      q: "A recursive CTE without an explicit anchor termination risks:",
      a: [
        "Implicit deadlock",
        "Stack overflow / hitting MAXRECURSION (default 100)",
        "An automatic conversion to a WHILE loop",
        "Optimizer crash",
      ],
      correct: 1,
    },
    {
      q: "Which is true about tempdb usage?",
      a: [
        "Only #t uses tempdb; @t and CTEs never do",
        "Both #t and @t use tempdb; CTEs may spill to tempdb if the plan needs to",
        "CTEs always materialize in tempdb",
        "Only ##t global temp tables use tempdb",
      ],
      correct: 1,
    },
    {
      q: "INSERT INTO @t with a SELECT can run in parallel:",
      a: [
        "Always",
        "Never (the INSERT side of @t historically forces a serial plan)",
        "Only with TRACEFLAG 8649",
        "Only on Azure SQL",
      ],
      correct: 1,
    },
    {
      q: "A CTE used as the target of an UPDATE primarily provides:",
      a: [
        "Automatic indexing",
        "A way to constrain the rows updated via joins/filters before the UPDATE",
        "Snapshot isolation semantics",
        "Materialization for performance",
      ],
      correct: 1,
    },
  ],

  // El Salvador — Table and index partitioning
  "222": [
    {
      q: "A partition function defines:",
      a: [
        "Which filegroup stores each partition",
        "The boundary values that split a column's domain into partitions",
        "The compression option per partition",
        "The data type of the partitioned table",
      ],
      correct: 1,
    },
    {
      q: "A partition scheme:",
      a: [
        "Maps partitions to filegroups",
        "Stores the boundary values",
        "Holds the partition statistics",
        "Defines per-partition collation",
      ],
      correct: 0,
    },
    {
      q: "RANGE RIGHT FOR VALUES (10, 20) creates how many partitions and where does '10' go?",
      a: [
        "2 partitions; 10 in the second",
        "3 partitions; 10 in the second (right of boundary)",
        "3 partitions; 10 in the first",
        "1 partition with 10 as min",
      ],
      correct: 1,
    },
    {
      q: "Why is partition SWITCH so fast for bulk loads?",
      a: [
        "It's a metadata-only operation reassigning a staging table as a partition",
        "It rebuilds the index in parallel",
        "It uses page compression",
        "It avoids logging by using minimal-logging tricks",
      ],
      correct: 0,
    },
    {
      q: "Which is required for partition SWITCH to succeed?",
      a: [
        "The target partition must be empty and aligned (same scheme, indexes)",
        "FULL recovery model only",
        "Source and target must be in different databases",
        "Snapshot isolation enabled",
      ],
      correct: 0,
    },
    {
      q: "Aligned indexes refers to:",
      a: [
        "Indexes that use the same partition scheme as the base table",
        "Indexes that share the same fill factor",
        "Compressed indexes",
        "Filtered indexes that match the partition key",
      ],
      correct: 0,
    },
    {
      q: "Partition elimination happens when:",
      a: [
        "Statistics are up to date",
        "The query predicate restricts the partition column so only relevant partitions are read",
        "Compression is page-level",
        "The table has fewer than 1000 partitions",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical reason to partition?",
      a: [
        "Sliding-window data lifecycle (load/purge old months)",
        "Per-partition compression strategy",
        "Aligned partition switching for ETL",
        "Faster random single-row lookups by primary key",
      ],
      correct: 3,
    },
    {
      q: "Adding a new boundary to a function with SPLIT may be expensive because:",
      a: [
        "It rebuilds the heap",
        "If the affected partition contains data, rows must be physically moved",
        "Statistics are dropped",
        "It triggers TDE re-encryption",
      ],
      correct: 1,
    },
    {
      q: "The maximum number of partitions per table in modern SQL Server is around:",
      a: [
        "256",
        "1,000",
        "15,000",
        "Unlimited",
      ],
      correct: 2,
    },
  ],

  // Nicaragua — Database normalization
  "558": [
    {
      q: "Which normal form forbids partial dependencies on a composite key?",
      a: [
        "1NF",
        "2NF",
        "3NF",
        "BCNF",
      ],
      correct: 1,
    },
    {
      q: "A relation is in 3NF but not BCNF when:",
      a: [
        "Two transitive dependencies exist",
        "A non-trivial functional dependency has a non-superkey determinant on a prime attribute",
        "It has a multi-valued attribute",
        "It violates entity integrity",
      ],
      correct: 1,
    },
    {
      q: "1NF formally requires:",
      a: [
        "No repeating groups; each attribute holds an atomic value per row",
        "Every column to be of the same type",
        "Primary keys with one column only",
        "No nullability",
      ],
      correct: 0,
    },
    {
      q: "A transitive dependency means:",
      a: [
        "A non-key attribute determines another non-key attribute",
        "Two keys depend on each other",
        "An attribute depends on itself",
        "A foreign key references a foreign key",
      ],
      correct: 0,
    },
    {
      q: "Which is the strongest argument FOR (selective) denormalization?",
      a: [
        "Reads vastly outnumber writes and joins dominate query cost",
        "Disk is expensive",
        "Avoiding all NULLs",
        "Eliminating the need for indexes",
      ],
      correct: 0,
    },
    {
      q: "4NF addresses:",
      a: [
        "Multi-valued dependencies",
        "Join dependencies only",
        "Partial dependencies",
        "Inclusion dependencies",
      ],
      correct: 0,
    },
    {
      q: "Which problem is reduced by normalizing to 3NF?",
      a: [
        "Update anomalies from redundant copies",
        "Slow range scans",
        "Lock escalation",
        "Page splits",
      ],
      correct: 0,
    },
    {
      q: "A table {StudentID, CourseID, StudentName, Grade} with PK (StudentID, CourseID). StudentName violates which form?",
      a: [
        "1NF",
        "2NF",
        "3NF",
        "BCNF only",
      ],
      correct: 1,
    },
    {
      q: "BCNF is sometimes hard to achieve because:",
      a: [
        "Decomposition to BCNF may not preserve all functional dependencies",
        "It requires composite keys",
        "It conflicts with foreign keys",
        "It always creates cycles",
      ],
      correct: 0,
    },
    {
      q: "Storing pre-computed totals on an Order header (e.g., TotalAmount) is:",
      a: [
        "An always-fatal violation of 3NF",
        "A pragmatic denormalization trading write complexity for read speed",
        "Allowed only via indexed views",
        "Equivalent to BCNF",
      ],
      correct: 1,
    },
  ],

  // Costa Rica — Denormalization strategies for read performance
  "188": [
    {
      q: "An indexed view in SQL Server is essentially:",
      a: [
        "A cached query plan",
        "A persisted, automatically maintained materialization of a SELECT",
        "A view with row-level security",
        "A view stored in tempdb",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical requirement for an indexed (materialized) view?",
      a: [
        "WITH SCHEMABINDING",
        "Deterministic expressions only",
        "A clustered unique index as the first index",
        "An ORDER BY in the view definition",
      ],
      correct: 3,
    },
    {
      q: "Pre-joining frequently-accessed lookup columns into the main table is a denormalization that primarily helps:",
      a: [
        "Write throughput",
        "Read queries that would otherwise join several small tables every time",
        "Index fragmentation",
        "Tempdb contention",
      ],
      correct: 1,
    },
    {
      q: "Main cost of storing derived aggregates (e.g., daily summaries) inline?",
      a: [
        "More fragile schema with extra write paths to keep totals correct",
        "Loss of clustered index support",
        "Inability to use parameterized queries",
        "Forced offline rebuilds",
      ],
      correct: 0,
    },
    {
      q: "Which is true of indexed views and query rewrites in Enterprise Edition?",
      a: [
        "The optimizer may use an indexed view even when the query references the base tables (NOEXPAND not required)",
        "You must always hint NOEXPAND for matching",
        "Indexed views only work for COUNT_BIG queries",
        "They cannot be used by parameterized queries",
      ],
      correct: 0,
    },
    {
      q: "Computed columns can be PERSISTED to support what denormalization scenario?",
      a: [
        "Indexing a derived value as if it were a real column",
        "Adding row versioning",
        "Enabling Always Encrypted",
        "Replicating columns across rows",
      ],
      correct: 0,
    },
    {
      q: "Which 'denormalize for reads' decision is the riskiest?",
      a: [
        "Adding an INCLUDE column to an existing index",
        "Storing a copy of a parent's 'CurrentStatus' on every child row",
        "Adding an indexed view",
        "Adding a computed PERSISTED column",
      ],
      correct: 1,
    },
    {
      q: "Indexed views must contain GROUP BY ____ to be indexable for aggregates?",
      a: [
        "COUNT(*)",
        "COUNT_BIG(*)",
        "SUM(DISTINCT col)",
        "AVG(col)",
      ],
      correct: 1,
    },
    {
      q: "Denormalization aimed at OLAP workloads is most cleanly expressed by:",
      a: [
        "Star schemas with conformed dimensions",
        "Strict 3NF with surrogate keys",
        "Heap tables with no indexes",
        "Vertical partitioning of every column",
      ],
      correct: 0,
    },
    {
      q: "When denormalized columns drift out of sync with their source, the typical fix is:",
      a: [
        "Add a trigger or batch job to reconcile, or compute on read via an indexed view",
        "Drop the clustered index",
        "Set the database to READ_ONLY",
        "Disable AUTO_CREATE_STATISTICS",
      ],
      correct: 0,
    },
  ],

  // Panama — Transaction isolation levels and locking
  "591": [
    {
      q: "Under READ COMMITTED (default, not RCSI), readers and writers:",
      a: [
        "Never block each other",
        "Readers acquire short shared locks that block writers' exclusive locks",
        "Always use row versioning",
        "Use optimistic concurrency only",
      ],
      correct: 1,
    },
    {
      q: "Which isolation level prevents non-repeatable reads but allows phantom reads?",
      a: [
        "READ UNCOMMITTED",
        "READ COMMITTED",
        "REPEATABLE READ",
        "SERIALIZABLE",
      ],
      correct: 2,
    },
    {
      q: "SNAPSHOT isolation in SQL Server stores row versions in:",
      a: [
        "The buffer pool only",
        "Tempdb's version store",
        "The transaction log file",
        "An in-memory hash table per user database",
      ],
      correct: 1,
    },
    {
      q: "READ_COMMITTED_SNAPSHOT (RCSI) differs from SNAPSHOT isolation in that:",
      a: [
        "RCSI gives statement-level snapshots; SNAPSHOT gives transaction-level snapshots",
        "RCSI requires explicit SET TRANSACTION ISOLATION LEVEL SNAPSHOT",
        "SNAPSHOT is enabled at the database level",
        "There is no difference",
      ],
      correct: 0,
    },
    {
      q: "Which problem CAN occur under SNAPSHOT but not under SERIALIZABLE?",
      a: [
        "Write skew",
        "Dirty read",
        "Lost update",
        "Non-repeatable read",
      ],
      correct: 0,
    },
    {
      q: "Lock escalation typically happens when:",
      a: [
        "Around ~5000 row/page locks are acquired in one statement on a single table",
        "Two sessions deadlock",
        "Tempdb fills up",
        "A query exceeds MAXDOP",
      ],
      correct: 0,
    },
    {
      q: "NOLOCK (READ UNCOMMITTED) can produce which surprising effect?",
      a: [
        "Always returns more recent data than READ COMMITTED",
        "Can read rows twice or skip rows mid-scan due to page splits during scan",
        "Acquires schema modification locks",
        "Forces snapshot isolation",
      ],
      correct: 1,
    },
    {
      q: "A range lock (key-range lock) is acquired in which isolation level?",
      a: [
        "READ COMMITTED",
        "SNAPSHOT",
        "SERIALIZABLE",
        "READ UNCOMMITTED",
      ],
      correct: 2,
    },
    {
      q: "Which is FALSE about row versioning in SQL Server?",
      a: [
        "It adds 14 bytes of overhead per row in some cases",
        "It can increase tempdb size and I/O",
        "Updates take a brief exclusive lock to write the new version",
        "Readers obtain shared locks on the latest row version",
      ],
      correct: 3,
    },
    {
      q: "An UPDATE under default READ COMMITTED with RCSI ON:",
      a: [
        "Reads via the version store but writes still acquire row/page X locks",
        "Reads and writes both use the version store with no locking",
        "Acquires only table-level intent locks",
        "Falls back to SERIALIZABLE for the read",
      ],
      correct: 0,
    },
  ],

  // Cuba — Deadlock detection and resolution
  "192": [
    {
      q: "SQL Server's deadlock monitor wakes up at what default interval initially?",
      a: [
        "100 ms",
        "500 ms",
        "5 seconds",
        "30 seconds",
      ],
      correct: 2,
    },
    {
      q: "How does SQL Server pick the deadlock 'victim' by default?",
      a: [
        "Randomly",
        "The session with the lowest DEADLOCK_PRIORITY, tiebroken by least rollback cost",
        "The most recently started transaction",
        "The session with the largest plan cache",
      ],
      correct: 1,
    },
    {
      q: "The system_health extended events session captures deadlocks via:",
      a: [
        "trace flag 1222",
        "xml_deadlock_report event",
        "sys.dm_db_index_usage_stats",
        "Profiler",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical deadlock cause/pattern?",
      a: [
        "Two sessions updating two tables in opposite order",
        "Foreign key lookup that lacks a supporting index",
        "Lock conversion (S → X) on the same resource by multiple sessions",
        "Two SELECTs under READ COMMITTED SNAPSHOT (RCSI) on different rows",
      ],
      correct: 3,
    },
    {
      q: "A common resolution for FK-induced deadlocks is:",
      a: [
        "Add an index on the referencing FK column",
        "Drop the FK",
        "Switch to SERIALIZABLE",
        "Enable NOLOCK globally",
      ],
      correct: 0,
    },
    {
      q: "SET DEADLOCK_PRIORITY LOW means:",
      a: [
        "The session is more likely to be the victim",
        "The session releases locks faster",
        "The session never deadlocks",
        "The session uses optimistic concurrency",
      ],
      correct: 0,
    },
    {
      q: "A lock-escalation-induced deadlock can sometimes be avoided by:",
      a: [
        "Smaller transactions or table option DISABLE for escalation as last resort",
        "Switching the database to SIMPLE recovery",
        "Disabling autostats",
        "Increasing MAXDOP",
      ],
      correct: 0,
    },
    {
      q: "Which is TRUE about deadlocks under SNAPSHOT isolation?",
      a: [
        "They cannot occur",
        "Writer-writer conflicts can still deadlock; readers don't block",
        "Only update conflicts result in error 3960, not deadlocks",
        "All snapshot conflicts surface as deadlocks",
      ],
      correct: 1,
    },
    {
      q: "Trace flag 1222 (in pre-system_health workflows) outputs deadlock graph:",
      a: [
        "To Profiler only",
        "To the SQL Server error log in structured form",
        "Into a system table",
        "Nowhere; it's deprecated and non-functional",
      ],
      correct: 1,
    },
    {
      q: "Among these, which is the BEST first response to a recurring deadlock between two stored procs?",
      a: [
        "Reorder access so both procs touch resources in the same canonical order",
        "Run DBCC DROPCLEANBUFFERS",
        "Increase max server memory",
        "Replace BEGIN TRAN with WITH (NOLOCK)",
      ],
      correct: 0,
    },
  ],

  // Haiti — SQL Server Agent jobs and scheduling
  "332": [
    {
      q: "SQL Server Agent jobs are stored in which system database?",
      a: [
        "master",
        "model",
        "msdb",
        "tempdb",
      ],
      correct: 2,
    },
    {
      q: "A job 'proxy' is needed primarily to:",
      a: [
        "Allow a non-sysadmin step to run under a specific Windows credential",
        "Send email",
        "Connect to a linked server",
        "Run on a remote agent",
      ],
      correct: 0,
    },
    {
      q: "Which job step type executes a shell command line?",
      a: [
        "T-SQL",
        "PowerShell",
        "CmdExec",
        "ActiveX (deprecated)",
      ],
      correct: 2,
    },
    {
      q: "Operators in SQL Agent are:",
      a: [
        "Mathematical operators in T-SQL",
        "Named recipients for notifications (email/pager/net send)",
        "Database principals",
        "Permissions on jobs",
      ],
      correct: 1,
    },
    {
      q: "A job set to 'Quit reporting success' after step 3 means:",
      a: [
        "Skip steps 4+ if step 3 succeeds",
        "Mark the job failed if step 3 succeeds",
        "Skip step 3 entirely",
        "Always end on step 3 regardless",
      ],
      correct: 0,
    },
    {
      q: "Job history is purged by:",
      a: [
        "An automatic background task",
        "sp_purge_jobhistory or msdb size limits configured per server",
        "Truncating the transaction log",
        "Restarting the Agent service",
      ],
      correct: 1,
    },
    {
      q: "A schedule of 'Every 5 minutes, daily' is internally stored as:",
      a: [
        "A cron string",
        "A frequency type/interval/subday combination in sysjobschedules",
        "A SQL Agent–specific RFC 5545 record",
        "A Windows Task Scheduler entry",
      ],
      correct: 1,
    },
    {
      q: "Which is TRUE about SSIS package execution from SQL Agent?",
      a: [
        "Always runs as the SQL Server service account",
        "Can run under a proxy mapped to a credential for the SSIS step type",
        "Requires CLR enabled",
        "Cannot pass parameters",
      ],
      correct: 1,
    },
    {
      q: "Concurrency: two schedules attached to the same job firing simultaneously will:",
      a: [
        "Both start independent runs",
        "Only one runs; second is skipped if the job is already executing",
        "Queue and run serially with no skip",
        "Raise error 22022",
      ],
      correct: 1,
    },
    {
      q: "Which permission role lets a user manage their own jobs but not others'?",
      a: [
        "SQLAgentReaderRole",
        "SQLAgentUserRole",
        "SQLAgentOperatorRole",
        "sysadmin",
      ],
      correct: 1,
    },
  ],

  // Dominican Republic — Always On Availability Groups
  "214": [
    {
      q: "Always On AGs replicate data at what level?",
      a: [
        "Per server instance",
        "Per database (grouped into an AG)",
        "Per table",
        "Per filegroup",
      ],
      correct: 1,
    },
    {
      q: "Synchronous commit mode means:",
      a: [
        "The transaction commits on the primary before the log block is hardened on the secondary",
        "The primary waits for the secondary to harden the log before acknowledging commit",
        "Logs are sent every 5 seconds",
        "Reads are forced to the secondary",
      ],
      correct: 1,
    },
    {
      q: "Automatic failover requires:",
      a: [
        "Asynchronous commit and at least 3 replicas",
        "Synchronous commit and SYNCHRONIZED state on the failover target",
        "Read-intent routing enabled",
        "Distributed Transaction Coordinator running",
      ],
      correct: 1,
    },
    {
      q: "The AG listener is:",
      a: [
        "A SQL Browser plugin",
        "A virtual network name with one or more IPs that clients connect to instead of a node name",
        "An audit logging feature",
        "Equivalent to a SQL alias on the client",
      ],
      correct: 1,
    },
    {
      q: "Read-only routing requires the connection string to specify:",
      a: [
        "ApplicationName=Reader",
        "ApplicationIntent=ReadOnly",
        "Encrypt=true",
        "MultiSubnetFailover=true only",
      ],
      correct: 1,
    },
    {
      q: "MultiSubnetFailover=true is recommended when:",
      a: [
        "The listener has IPs in multiple subnets",
        "TDE is enabled",
        "The replicas use TDE certificates",
        "Encryption-at-rest is required",
      ],
      correct: 0,
    },
    {
      q: "Maximum number of replicas in an AG on modern SQL Enterprise is:",
      a: [
        "2",
        "5",
        "9",
        "16",
      ],
      correct: 2,
    },
    {
      q: "What underlying Windows feature does an AG depend on?",
      a: [
        "Windows Search",
        "Windows Server Failover Clustering (WSFC) or, since 2017, cluster-less variants",
        "Hyper-V",
        "Active Directory Federation Services",
      ],
      correct: 1,
    },
    {
      q: "A secondary in 'NOT SYNCHRONIZING' state usually means:",
      a: [
        "Log shipping queue grew past threshold",
        "The data movement is suspended (manually or due to error)",
        "TDE keys missing",
        "Synchronous commit acknowledged",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about backups on AG secondaries?",
      a: [
        "You can offload COPY_ONLY full backups to a secondary",
        "Differential backups on secondaries are supported",
        "Log backups can run on secondaries when configured",
        "Backup preference is configurable per AG",
      ],
      correct: 1,
    },
  ],

  // Jamaica — Replication
  "388": [
    {
      q: "Transactional replication uses which agent to read the publisher's transaction log?",
      a: [
        "Snapshot Agent",
        "Log Reader Agent",
        "Distribution Agent",
        "Merge Agent",
      ],
      correct: 1,
    },
    {
      q: "Which replication type best supports many disconnected subscribers that all change data?",
      a: [
        "Snapshot",
        "Transactional",
        "Merge",
        "Peer-to-peer",
      ],
      correct: 2,
    },
    {
      q: "The Distributor database holds:",
      a: [
        "User data only",
        "Replication metadata, commands awaiting delivery, and history",
        "Backups of subscribers",
        "Audit logs",
      ],
      correct: 1,
    },
    {
      q: "Peer-to-peer transactional replication primarily provides:",
      a: [
        "Low-latency, near-real-time updates between multiple writable nodes with conflict avoidance by partitioning",
        "Conflict resolution via priority columns",
        "Bidirectional with merge agent",
        "Reporting-only secondaries",
      ],
      correct: 0,
    },
    {
      q: "Snapshot replication is best when:",
      a: [
        "Data changes constantly with low tolerance for latency",
        "The dataset is small enough to ship periodically and latency is tolerated",
        "Disconnected subscribers need to update too",
        "You need second-by-second propagation",
      ],
      correct: 1,
    },
    {
      q: "A common 'gotcha' moving a published article's schema is:",
      a: [
        "DDL changes (ALTER TABLE ADD COLUMN) require careful coordination; some changes are unsupported by default",
        "DDL is always blocked",
        "DDL is automatically propagated to subscribers via merge",
        "Schema changes always force a snapshot reinitialization",
      ],
      correct: 0,
    },
    {
      q: "Latency between publisher and subscriber in transactional replication is most influenced by:",
      a: [
        "MAXDOP on the subscriber",
        "Log Reader and Distribution Agent throughput",
        "TempDB version store",
        "Number of nonclustered indexes on the publisher",
      ],
      correct: 1,
    },
    {
      q: "Which replication type adds rowguid columns to published tables and uses triggers?",
      a: [
        "Snapshot",
        "Transactional",
        "Merge",
        "Peer-to-peer",
      ],
      correct: 2,
    },
    {
      q: "tracer tokens are used to:",
      a: [
        "Encrypt replicated data",
        "Measure end-to-end latency through the replication topology",
        "Tag rows uniquely",
        "Force re-snapshot",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about replication and indexed views?",
      a: [
        "Indexed views can be replicated as articles",
        "Replication can rebuild indexes during snapshot",
        "Replication uses the indexed view's base tables transparently for subscribers",
        "Replication ignores nonclustered indexes entirely",
      ],
      correct: 3,
    },
  ],

  // Trinidad and Tobago — Database mirroring (legacy) and Log Shipping
  "780": [
    {
      q: "Database mirroring is configured at what level?",
      a: [
        "Server instance",
        "Database",
        "Filegroup",
        "Schema",
      ],
      correct: 1,
    },
    {
      q: "Log shipping is essentially:",
      a: [
        "Continuous block-level replication",
        "Scheduled .trn backup → copy → restore WITH STANDBY/NORECOVERY",
        "Streaming HTTP/2 replication",
        "Page-level mirroring",
      ],
      correct: 1,
    },
    {
      q: "A log-shipped secondary in STANDBY mode is:",
      a: [
        "Writable",
        "Read-only between restores; offline during a restore",
        "Identical to a snapshot replica",
        "Synchronously committed",
      ],
      correct: 1,
    },
    {
      q: "Mirroring with a 'witness' enables:",
      a: [
        "Automatic failover in high-safety mode",
        "Multi-database failover",
        "Asynchronous mode failover",
        "Snapshot isolation across replicas",
      ],
      correct: 0,
    },
    {
      q: "High-performance mode in mirroring means:",
      a: [
        "Synchronous, with witness",
        "Asynchronous, no witness, no automatic failover (Enterprise-only)",
        "Synchronous, no witness",
        "Read-only secondary",
      ],
      correct: 1,
    },
    {
      q: "Which is TRUE about log shipping vs. mirroring?",
      a: [
        "Log shipping has lower RPO than synchronous mirroring",
        "Log shipping is per-database, doesn't auto-failover, and supports multiple secondaries",
        "Mirroring supports multiple mirrors",
        "Both require a witness instance",
      ],
      correct: 1,
    },
    {
      q: "A common reason to keep log shipping today is:",
      a: [
        "It's the only DR option for Standard Edition without AGs",
        "It supports read-write secondaries",
        "It synchronously commits",
        "It requires no extra disk",
      ],
      correct: 0,
    },
    {
      q: "Mirroring's deprecation means:",
      a: [
        "Removed in SQL Server 2017",
        "Marked deprecated; Always On AGs are the recommended replacement",
        "Replaced by replication",
        "Replaced by log shipping",
      ],
      correct: 1,
    },
    {
      q: "A log shipping copy job runs on:",
      a: [
        "The primary",
        "The secondary (it pulls backups from the share)",
        "A monitor server only",
        "A central distributor",
      ],
      correct: 1,
    },
    {
      q: "Which break log shipping silently if mismanaged?",
      a: [
        "Out-of-band log backups on the primary breaking the log chain",
        "Index rebuilds",
        "FULL backups (they don't affect the log chain)",
        "DBCC CHECKDB",
      ],
      correct: 0,
    },
  ],

  // Bahamas — Backup/restore strategies
  "044": [
    {
      q: "A differential backup contains:",
      a: [
        "Everything since the last log backup",
        "Everything since the last full or differential base",
        "Only the changes since the last full backup",
        "Only the changes since the last differential",
      ],
      correct: 2,
    },
    {
      q: "Which backup type does NOT affect the differential base?",
      a: [
        "Full",
        "Differential",
        "Copy-only Full",
        "File",
      ],
      correct: 2,
    },
    {
      q: "Under SIMPLE recovery model:",
      a: [
        "You can take transaction-log backups",
        "Point-in-time recovery to any moment is supported",
        "Log truncation is automatic at checkpoint, so log backups are not supported",
        "Differential backups are unavailable",
      ],
      correct: 2,
    },
    {
      q: "Bulk-logged recovery model is best when:",
      a: [
        "You need second-precision PITR for all operations",
        "Running large bulk loads where minimal logging is desired but periodic log backups still occur",
        "You want zero log growth",
        "You're on Standard Edition only",
      ],
      correct: 1,
    },
    {
      q: "Backup compression in Enterprise/Standard primarily:",
      a: [
        "Encrypts the backup",
        "Reduces size and often speeds backup at the cost of CPU",
        "Requires TDE",
        "Disables checksums",
      ],
      correct: 1,
    },
    {
      q: "A copy-only log backup is mainly useful to:",
      a: [
        "Truncate the log",
        "Take an out-of-band capture without altering the log chain (no truncation effects beyond default)",
        "Re-base the differential",
        "Encrypt the log",
      ],
      correct: 1,
    },
    {
      q: "Restoring a database with NORECOVERY leaves it in:",
      a: [
        "ONLINE state",
        "RESTORING state, ready for further log/differential restores",
        "EMERGENCY state",
        "SUSPECT state",
      ],
      correct: 1,
    },
    {
      q: "RPO (recovery point objective) is most directly limited by:",
      a: [
        "Backup compression",
        "How often you take log backups (in FULL recovery) or full/diff cycle elsewhere",
        "TempDB size",
        "Use of CHECKSUM",
      ],
      correct: 1,
    },
    {
      q: "BACKUP DATABASE ... WITH CHECKSUM does what?",
      a: [
        "Verifies page checksums during the backup and adds backup-level checksum",
        "Encrypts the backup",
        "Forces TDE keys to rotate",
        "Splits backups across mirrors",
      ],
      correct: 0,
    },
    {
      q: "Tail-log backup is critical to:",
      a: [
        "Restore the database to the most recent committed transaction after a primary failure",
        "Speed up restore",
        "Re-base differentials",
        "Switch to SIMPLE recovery",
      ],
      correct: 0,
    },
  ],

  // Barbados — Point-in-time recovery
  "052": [
    {
      q: "Point-in-time recovery requires which recovery model (and continuous log backups)?",
      a: [
        "SIMPLE",
        "FULL (or BULK_LOGGED, with caveats)",
        "RAW",
        "BACKUP",
      ],
      correct: 1,
    },
    {
      q: "The correct restore sequence for PITR is:",
      a: [
        "Diff → Full → Logs",
        "Full → Logs → Diff",
        "Full → Latest diff → Subsequent logs WITH NORECOVERY → final STOPAT",
        "Tail → Full → Logs",
      ],
      correct: 2,
    },
    {
      q: "STOPAT is specified during:",
      a: [
        "RESTORE DATABASE only",
        "RESTORE LOG (or RESTORE DATABASE WITH STOPAT for the underlying tail)",
        "BACKUP LOG",
        "CHECKPOINT",
      ],
      correct: 1,
    },
    {
      q: "If a log backup file is missing in the chain:",
      a: [
        "The chain can be skipped automatically",
        "You can only restore up to the end of the last continuous chain segment",
        "PITR works regardless",
        "Differential covers the gap",
      ],
      correct: 1,
    },
    {
      q: "BULK_LOGGED's caveat for PITR is:",
      a: [
        "You cannot restore to a point in the middle of a minimally logged operation",
        "Logs are never restorable",
        "Tail log doesn't exist",
        "Only FULL recovery model exists",
      ],
      correct: 0,
    },
    {
      q: "What command performs a final restore step to bring the database online after PITR?",
      a: [
        "RESTORE DATABASE ... WITH RECOVERY",
        "DBCC CHECKDB",
        "ALTER DATABASE ... ONLINE",
        "BACKUP LOG ... WITH NORECOVERY",
      ],
      correct: 0,
    },
    {
      q: "Tail-log backup uses what option to handle a damaged data file?",
      a: [
        "WITH SKIP",
        "WITH NO_TRUNCATE",
        "WITH FORMAT",
        "WITH INIT",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about PITR?",
      a: [
        "You need an unbroken log chain back to the chosen full base",
        "You can pick any time between two log backups",
        "STOPATMARK lets you stop at a named transaction mark",
        "PITR works under SIMPLE recovery",
      ],
      correct: 3,
    },
    {
      q: "Marked transactions are useful for PITR when:",
      a: [
        "You want to stop just before a known logical change across databases",
        "You want to skip dirty pages",
        "You disable autocommit",
        "Logs are missing",
      ],
      correct: 0,
    },
    {
      q: "Restoring a differential before continuing with logs:",
      a: [
        "Speeds up the recovery to a closer base",
        "Is forbidden",
        "Resets the log chain",
        "Requires NOREDO",
      ],
      correct: 0,
    },
  ],

  // Saint Lucia — TDE and TLS
  "662": [
    {
      q: "TDE encrypts which artifacts at rest?",
      a: [
        "Only data pages, not the log",
        "Data and log files, plus tempdb (forced) and backups of the database",
        "Only backups",
        "Only the data file headers",
      ],
      correct: 1,
    },
    {
      q: "TDE's key hierarchy is:",
      a: [
        "Service master key → database master key → certificate → DEK",
        "DEK → certificate → DMK",
        "DEK only",
        "Windows DPAPI directly",
      ],
      correct: 0,
    },
    {
      q: "Losing the certificate protecting the DEK results in:",
      a: [
        "Read-only mode",
        "Backups become unrestorable on other instances",
        "Automatic regeneration",
        "Auto-decryption with a default key",
      ],
      correct: 1,
    },
    {
      q: "TDE protects against:",
      a: [
        "Stealing the .mdf/.ldf/.bak files",
        "A privileged DBA reading data via T-SQL",
        "SQL injection",
        "Network sniffing",
      ],
      correct: 0,
    },
    {
      q: "TLS in SQL Server protects:",
      a: [
        "Data at rest",
        "Connection wire (TDS) between client and server",
        "tempdb only",
        "Backups",
      ],
      correct: 1,
    },
    {
      q: "Force Encryption = Yes (server-side) means:",
      a: [
        "All client connections must use TLS, regardless of client setting",
        "Backups are TLS-encrypted",
        "Logins are hashed",
        "Database files are encrypted",
      ],
      correct: 0,
    },
    {
      q: "Enabling TDE on a database typically:",
      a: [
        "Encrypts pages immediately and atomically",
        "Runs a background encryption scan; queries continue to work meanwhile",
        "Requires the database to be offline for hours",
        "Forces a tempdb rebuild instantly",
      ],
      correct: 1,
    },
    {
      q: "Which is TRUE about TDE and backup compression historically?",
      a: [
        "TDE-encrypted backups compress poorly because of the encryption layer",
        "Compression always doubles backup size with TDE",
        "TDE forces backup to disk only, no tape",
        "TDE always requires backup encryption",
      ],
      correct: 0,
    },
    {
      q: "EKM/Azure Key Vault integration for TDE allows:",
      a: [
        "Storing the asymmetric key protecting the DEK in an external HSM/Key Vault",
        "Encrypting indexes only",
        "Encrypting tempdb without the user database",
        "Eliminating the need for TLS",
      ],
      correct: 0,
    },
    {
      q: "Always Encrypted differs from TDE in that:",
      a: [
        "TDE encrypts at rest server-side; Always Encrypted encrypts column values client-side so the server never sees plaintext",
        "Always Encrypted is the same as TDE",
        "Always Encrypted encrypts the network only",
        "Always Encrypted requires SIMPLE recovery",
      ],
      correct: 0,
    },
  ],

  // Grenada — DDM and RLS
  "308": [
    {
      q: "Dynamic Data Masking (DDM) hides values:",
      a: [
        "By encrypting them on disk",
        "By rewriting SELECT output for users without UNMASK permission",
        "By dropping the underlying columns",
        "By forcing TLS",
      ],
      correct: 1,
    },
    {
      q: "DDM is NOT a security boundary because:",
      a: [
        "It only obfuscates the SELECT projection; a creative WHERE/JOIN can infer values",
        "It actually encrypts the data poorly",
        "It applies to writes only",
        "It runs on the client",
      ],
      correct: 0,
    },
    {
      q: "RLS in SQL Server uses what mechanism to filter rows?",
      a: [
        "A trigger",
        "A predicate function attached to a security policy",
        "A computed column",
        "An indexed view",
      ],
      correct: 1,
    },
    {
      q: "Filter predicates in RLS apply on:",
      a: [
        "SELECT/UPDATE/DELETE silently (rows disappear)",
        "INSERT only",
        "Triggers only",
        "Schema operations",
      ],
      correct: 0,
    },
    {
      q: "Block predicates in RLS:",
      a: [
        "Silently filter rows",
        "Throw an error on AFTER INSERT/UPDATE/DELETE violating the predicate",
        "Are deprecated",
        "Apply only to SELECT",
      ],
      correct: 1,
    },
    {
      q: "Which is a typical RLS predicate function shape?",
      a: [
        "An inline TVF returning a single column (e.g., 1 if allowed)",
        "A scalar UDF",
        "A stored procedure",
        "A CLR aggregate",
      ],
      correct: 0,
    },
    {
      q: "DDM functions include all of the following EXCEPT:",
      a: [
        "default()",
        "email()",
        "encrypt()",
        "partial(prefix, padding, suffix)",
      ],
      correct: 2,
    },
    {
      q: "UNMASK permission is granted to:",
      a: [
        "Schemas only",
        "Principals to see actual values instead of masked output",
        "TLS-only connections",
        "Roles with VIEW DEFINITION",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about RLS performance?",
      a: [
        "RLS predicates are inlined into query plans",
        "Indexes that support the predicate columns matter for performance",
        "RLS always disables parallelism",
        "Complex predicate functions can hurt large scans",
      ],
      correct: 2,
    },
    {
      q: "DDM applies to a user with db_owner role:",
      a: [
        "They see the masked output by default",
        "They see actual values (db_owner sees unmasked)",
        "They cannot query the table",
        "They see only NULLs",
      ],
      correct: 1,
    },
  ],

  // Saint Vincent and the Grenadines — SSIS
  "670": [
    {
      q: "An SSIS package contains two top-level designers:",
      a: [
        "Control Flow and Data Flow",
        "Event Flow and Data Map",
        "Sequence Diagram and Pipeline",
        "ETL and ELT",
      ],
      correct: 0,
    },
    {
      q: "A Data Flow Task is composed of:",
      a: [
        "Containers and break points",
        "Sources, transformations, and destinations connected by paths",
        "Variables only",
        "Foreach loops",
      ],
      correct: 1,
    },
    {
      q: "Synchronous transformations in SSIS:",
      a: [
        "Pass rows one-by-one in the same buffer (e.g., Derived Column, Conditional Split)",
        "Reorder all rows",
        "Always block",
        "Require staging tables",
      ],
      correct: 0,
    },
    {
      q: "A 'fully blocking' transformation example is:",
      a: [
        "Sort or Aggregate",
        "Lookup",
        "Multicast",
        "Row Count",
      ],
      correct: 0,
    },
    {
      q: "SSIS catalog (SSISDB) stores:",
      a: [
        "Deployed projects, environments, parameters, and execution history",
        "Backups of packages",
        "User data of source systems",
        "Just connection strings",
      ],
      correct: 0,
    },
    {
      q: "Project deployment model differs from package deployment by:",
      a: [
        "Deploying an entire project (.ispac) with shared parameters/environments",
        "Being deprecated",
        "Only supporting single packages",
        "Working only on Azure",
      ],
      correct: 0,
    },
    {
      q: "Environments in SSISDB enable:",
      a: [
        "Switching connection strings/parameters without redeploying",
        "Cross-instance replication",
        "OAuth",
        "Schema validation",
      ],
      correct: 0,
    },
    {
      q: "Lookup transformation default cache mode is:",
      a: [
        "No cache",
        "Full cache (loads all reference rows up-front)",
        "Partial cache",
        "Distributed cache",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about SSIS performance tuning?",
      a: [
        "Adjusting DefaultBufferMaxRows and DefaultBufferSize matters",
        "Avoiding fully blocking transformations helps streaming",
        "Increasing MAXDOP in SQL has no effect on SSIS data flow",
        "Reducing logging verbosity can improve throughput",
      ],
      correct: 2,
    },
    {
      q: "SSIS package configurations were largely replaced by:",
      a: [
        "Parameters and environments in the project deployment model",
        "Excel files",
        "Group policy",
        "PowerShell DSC",
      ],
      correct: 0,
    },
  ],

  // Antigua and Barbuda — SSAS OLAP vs. Tabular
  "028": [
    {
      q: "SSAS Tabular's storage engine is based on:",
      a: [
        "xVelocity (VertiPaq) in-memory columnstore",
        "B-tree on disk",
        "Heap-only storage",
        "RAM-disk row store",
      ],
      correct: 0,
    },
    {
      q: "MDX is to multidimensional as ___ is to tabular:",
      a: [
        "T-SQL",
        "DAX",
        "MDX",
        "LINQ",
      ],
      correct: 1,
    },
    {
      q: "Which is TRUE about multidimensional cubes?",
      a: [
        "They aggregate data into measure groups along dimensions with hierarchies",
        "They use only DAX",
        "They are deprecated and unsupported",
        "They run only on Azure",
      ],
      correct: 0,
    },
    {
      q: "Tabular's DirectQuery mode:",
      a: [
        "Caches all data in memory",
        "Translates DAX into source-database queries at runtime (e.g., SQL)",
        "Pulls from blob only",
        "Is read-write",
      ],
      correct: 1,
    },
    {
      q: "Calculation groups in Tabular help with:",
      a: [
        "Authoring time-intelligence and KPI variations without duplicating measures",
        "Partitioning",
        "Securing rows",
        "Backup",
      ],
      correct: 0,
    },
    {
      q: "Aggregations in multidimensional cubes are:",
      a: [
        "Pre-computed roll-ups that satisfy queries faster",
        "Dynamic only",
        "Disabled in 2019+",
        "Same as partitions",
      ],
      correct: 0,
    },
    {
      q: "Row-level security in Tabular is enforced via:",
      a: [
        "RLS predicate functions in SQL Server",
        "Roles with DAX filters",
        "Active Directory groups only, no filters",
        "Permission lists in cubes",
      ],
      correct: 1,
    },
    {
      q: "Which is FALSE about Tabular vs. Multidimensional?",
      a: [
        "Tabular generally wins on developer productivity for modern BI",
        "Multidimensional handles parent-child hierarchies more naturally",
        "Tabular is mandatory for Power BI premium",
        "Multidimensional supports MDX cube scripts",
      ],
      correct: 2,
    },
    {
      q: "Tabular partitions are useful primarily for:",
      a: [
        "Faster incremental processing of newer data",
        "Reducing memory of cold data via DirectQuery",
        "Both A and B",
        "Encryption",
      ],
      correct: 2,
    },
    {
      q: "VertiPaq compresses columns best when:",
      a: [
        "Columns have high cardinality with random values",
        "Columns have low cardinality and are sorted for run-length encoding",
        "Data has many NULLs only",
        "Tables are heaps",
      ],
      correct: 1,
    },
  ],

  // Dominica — SSRS
  "212": [
    {
      q: "SSRS reports are authored in:",
      a: [
        ".rpt files via Crystal Reports",
        ".rdl files via Report Builder or SSDT",
        ".dbml files",
        ".pbix files",
      ],
      correct: 1,
    },
    {
      q: "SSRS rendering targets EXCEPT:",
      a: [
        "PDF",
        "Excel (xlsx)",
        "HTML",
        "PowerPoint .pptx",
      ],
      correct: 3,
    },
    {
      q: "Cascading parameters means:",
      a: [
        "A parameter's available values depend on another parameter's selection",
        "Parameters override one another",
        "Parameters are stored in cascading style sheets",
        "Parameters cascade across reports automatically",
      ],
      correct: 0,
    },
    {
      q: "Subscriptions in SSRS allow:",
      a: [
        "Scheduled or event-driven report delivery via email/file share",
        "User-driven web subscriptions only",
        "Real-time streaming",
        "OData feeds",
      ],
      correct: 0,
    },
    {
      q: "Snapshot reports differ from on-demand by:",
      a: [
        "Running the dataset at a scheduled time and storing the rendered content",
        "Being stored as PDFs only",
        "Running every request",
        "Skipping parameters",
      ],
      correct: 0,
    },
    {
      q: "Shared data sources are stored:",
      a: [
        "Inside each rdl",
        "On the report server, reusable across reports",
        "In the source database only",
        "In Active Directory",
      ],
      correct: 1,
    },
    {
      q: "Tablix is essentially:",
      a: [
        "A combined table/matrix region with row and column groups",
        "A chart type",
        "A pivot only",
        "A subreport",
      ],
      correct: 0,
    },
    {
      q: "Linked reports let you:",
      a: [
        "Reuse a deployed report with different default parameters/permissions",
        "Run reports on linked servers",
        "Drill-through into Excel",
        "Combine reports into one rdl",
      ],
      correct: 0,
    },
    {
      q: "Power BI Report Server is positioned as:",
      a: [
        "A drop-in replacement for SSRS with the same .rdl plus .pbix support",
        "An OLAP engine",
        "A cloud-only product",
        "An ETL tool",
      ],
      correct: 0,
    },
    {
      q: "SSRS expressions use which language flavor?",
      a: [
        "C#",
        "VB.NET",
        "Python",
        "DAX",
      ],
      correct: 1,
    },
  ],

  // Colombia — PolyBase
  "170": [
    {
      q: "PolyBase external tables allow T-SQL queries against:",
      a: [
        "Only Hadoop HDFS",
        "Remote sources like Hadoop, Azure Blob, ADLS, S3, and other JDBC/ODBC sources",
        "Only SQL Server linked servers",
        "Only CSV files on local disk",
      ],
      correct: 1,
    },
    {
      q: "Predicate pushdown in PolyBase means:",
      a: [
        "Filters are sent to the external source so less data is transferred",
        "Predicates are stored in the catalog",
        "Predicates are run twice for safety",
        "Filters are applied only on the server side",
      ],
      correct: 0,
    },
    {
      q: "Required objects to create an external table over Blob/ADLS:",
      a: [
        "EXTERNAL DATA SOURCE, EXTERNAL FILE FORMAT, and DATABASE SCOPED CREDENTIAL",
        "Linked server, login, and remote table",
        "TDE certificate and master key only",
        "Service broker queue",
      ],
      correct: 0,
    },
    {
      q: "EXTERNAL FILE FORMAT defines:",
      a: [
        "The credential",
        "The serializer (CSV/Parquet/ORC) and options like field terminator/compression",
        "The schedule",
        "Replication route",
      ],
      correct: 1,
    },
    {
      q: "Which is TRUE about PolyBase vs. linked servers?",
      a: [
        "Linked servers are best for analytical scans of huge external files",
        "PolyBase is generally better for large-scale parallelized queries to file/Big-Data sources",
        "PolyBase always uses MSDTC",
        "Linked servers support Parquet natively",
      ],
      correct: 1,
    },
    {
      q: "PolyBase scale-out group historically allows:",
      a: [
        "Multiple SQL Server compute nodes processing external data in parallel",
        "Only Azure-based scale-out",
        "Replication of master to subscribers",
        "Read-only secondaries",
      ],
      correct: 0,
    },
    {
      q: "Parquet pushdown benefits from:",
      a: [
        "Column pruning and predicate pushdown reducing I/O",
        "Always reading full files into tempdb",
        "Decompressing client-side",
        "Disabling statistics",
      ],
      correct: 0,
    },
    {
      q: "Which is FALSE about external tables?",
      a: [
        "You can join them with local tables in a single SELECT",
        "You can INSERT new files via CETAS (CREATE EXTERNAL TABLE AS SELECT) on supported platforms",
        "They auto-update statistics like local heaps",
        "They reference an EXTERNAL DATA SOURCE",
      ],
      correct: 2,
    },
    {
      q: "RESOURCE_MANAGER_LOCATION for Hadoop integration referred to:",
      a: [
        "The YARN ResourceManager URI",
        "Azure Resource Manager",
        "PolyBase Worker URI",
        "Kerberos KDC",
      ],
      correct: 0,
    },
    {
      q: "Hadoop connectivity in PolyBase was:",
      a: [
        "Removed/deprecated in modern releases in favor of object-store endpoints",
        "Always required",
        "Replaced by linked servers",
        "Required for Azure Blob",
      ],
      correct: 0,
    },
  ],

  // Venezuela — Query Store
  "862": [
    {
      q: "Query Store is enabled at:",
      a: [
        "Server level via sp_configure",
        "Database level via ALTER DATABASE ... SET QUERY_STORE = ON",
        "Table level via WITH (QUERY_STORE = ON)",
        "Login level",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT captured by Query Store?",
      a: [
        "Plan history per query",
        "Runtime stats (duration, CPU, logical reads) per plan",
        "Wait stats per query (in newer versions)",
        "Per-row deadlock graphs",
      ],
      correct: 3,
    },
    {
      q: "Force plan in Query Store:",
      a: [
        "Pins a known good plan so the optimizer reuses it for matching queries",
        "Disables the optimizer for the database",
        "Always rebuilds statistics",
        "Forces serial execution",
      ],
      correct: 0,
    },
    {
      q: "OPERATION_MODE = READ_ONLY happens when:",
      a: [
        "MAX_STORAGE_SIZE_MB is reached",
        "TempDB is full",
        "Filegroup is offline",
        "Snapshot isolation is enabled",
      ],
      correct: 0,
    },
    {
      q: "Query Store data is kept in which database?",
      a: [
        "tempdb",
        "msdb",
        "The user database itself (internal tables)",
        "master",
      ],
      correct: 2,
    },
    {
      q: "Automatic plan correction (SQL 2017+) uses Query Store to:",
      a: [
        "Detect regressions and re-force the previous plan automatically",
        "Drop indexes that aren't used",
        "Rebuild indexes nightly",
        "Auto-tune memory",
      ],
      correct: 0,
    },
    {
      q: "A typical 'Regressed Queries' view shows:",
      a: [
        "Queries whose recent execution metrics are worse than a baseline period",
        "All blocked queries",
        "Queries with missing indexes",
        "Queries that were canceled",
      ],
      correct: 0,
    },
    {
      q: "Forced plans survive what?",
      a: [
        "Restart of SQL Server",
        "DBCC FREEPROCCACHE",
        "Statistics update that invalidates the plan",
        "All of the above except invalidation that prevents reuse",
      ],
      correct: 3,
    },
    {
      q: "INTERVAL_LENGTH_MINUTES controls:",
      a: [
        "The runtime stats aggregation bucket size",
        "How long Query Store stays in READ_ONLY mode",
        "Backup frequency",
        "Snapshot retention",
      ],
      correct: 0,
    },
    {
      q: "DATA_FLUSH_INTERVAL_SECONDS sets:",
      a: [
        "How frequently in-memory stats persist to on-disk Query Store tables",
        "How often plans are recompiled",
        "Tempdb spill flush",
        "Log truncation interval",
      ],
      correct: 0,
    },
  ],

  // Ecuador — Resource Governor
  "218": [
    {
      q: "Resource Governor groups sessions into:",
      a: [
        "Server roles and database roles",
        "Workload groups within resource pools, assigned by a classifier UDF",
        "Audit specs and audits",
        "Schemas and filegroups",
      ],
      correct: 1,
    },
    {
      q: "A classifier function runs:",
      a: [
        "Once per query",
        "At login time to map sessions to workload groups",
        "When statistics update",
        "On every checkpoint",
      ],
      correct: 1,
    },
    {
      q: "Which can be limited by Resource Governor?",
      a: [
        "CPU (MIN/MAX, CAP), memory grant percent, MAX_DOP, I/O (IOPS), and request limits",
        "Storage tier",
        "TLS cipher suite",
        "Database collation",
      ],
      correct: 0,
    },
    {
      q: "The default pool's resources are:",
      a: [
        "Reserved exclusively for SA",
        "Used by sessions not classified into user pools",
        "Used only by SQL Agent",
        "Reserved for replication",
      ],
      correct: 1,
    },
    {
      q: "MAX_CPU_PERCENT is enforced when:",
      a: [
        "There is contention; otherwise pools can exceed their max",
        "Always strictly capped, including idle CPU",
        "Only on Azure SQL",
        "Never; it's a hint",
      ],
      correct: 0,
    },
    {
      q: "CAP_CPU_PERCENT differs from MAX_CPU_PERCENT by:",
      a: [
        "Being a hard cap even when there is no contention (SQL 2012+)",
        "Being soft only",
        "Applying to memory",
        "Being deprecated",
      ],
      correct: 0,
    },
    {
      q: "A workload group's REQUEST_MAX_MEMORY_GRANT_PERCENT controls:",
      a: [
        "The percent of pool memory any single query can request",
        "Total RAM of the server",
        "Buffer pool size",
        "Tempdb log size",
      ],
      correct: 0,
    },
    {
      q: "Which is TRUE about Resource Governor's internal pool?",
      a: [
        "It cannot be modified and is reserved for SQL Server itself",
        "It applies to dedicated admin connection only",
        "It controls Agent jobs",
        "It's a tempdb-only pool",
      ],
      correct: 0,
    },
    {
      q: "Setting affinity per resource pool requires:",
      a: [
        "Scheduler affinity per pool (SQL 2014+)",
        "Disabling NUMA",
        "TDE",
        "AGs to be configured",
      ],
      correct: 0,
    },
    {
      q: "A common use case is:",
      a: [
        "Capping ad-hoc reporting users so OLTP isn't starved",
        "Encrypting connections per pool",
        "Replicating per pool",
        "Sharding the catalog",
      ],
      correct: 0,
    },
  ],
};
