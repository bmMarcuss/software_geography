import type { QuestionPool } from "./types";

export const questions: QuestionPool = {
  // Guatemala — Clustered vs. nonclustered indexes
  "320": [
    {
      q: "What does the leaf level of a SQL Server clustered index actually store?",
      a: [
        "Only the clustered key values sorted in B-tree order",
        "A bitmap describing which columns are NULL per row",
        "A RID pointer that locates rows on the heap pages",
        "The full data row laid out in clustered key order",
      ],
      correct: 3,
    },
    {
      q: "On a clustered table, what does a nonclustered index leaf row contain as its row locator?",
      a: [
        "A heap RID expressed as file:page:slot triplet",
        "The clustered index key value(s) of the matching row",
        "A direct pointer to the buffer-pool page in memory",
        "An 8-byte uniquifier added to every leaf entry",
      ],
      correct: 1,
    },
    {
      q: "A query selects a column not covered by a narrow nonclustered index. What operation is typically added to the plan?",
      a: [
        "Halloween Protection spool to avoid scan corruption",
        "Key Lookup back to the clustered index for the row",
        "Hash Match Aggregate to consolidate the missing values",
        "Eager Spool that buffers all rows before the SELECT",
      ],
      correct: 1,
    },
    {
      q: "Which workload pattern most argues for putting the clustered index on a monotonically increasing identity column?",
      a: [
        "High-volume INSERTs where avoiding mid-page splits matters",
        "Reporting queries that scan large date ranges per batch",
        "Wide rows where every column is read together each time",
        "Tables that are mostly read by random GUID-based lookups",
      ],
      correct: 0,
    },
    {
      q: "Which statement about SQL Server clustered indexes is FALSE?",
      a: [
        "A table can have at most one clustered index defined on it",
        "If no clustered index is present, the table is stored as a heap",
        "The hidden uniquifier on non-unique clustered keys is a fixed 8 bytes per row",
        "Nonclustered index leaf rows embed the clustered key as their row locator value",
      ],
      correct: 2,
    },
    {
      q: "Why is a wide clustering key (e.g. a 200-byte composite) usually a bad idea?",
      a: [
        "It blocks the optimizer from generating any parallel plans",
        "It forces all reads to bypass the buffer pool and hit disk",
        "It silently disables page compression for the entire table",
        "Every nonclustered index leaf grows because it embeds the cluster key",
      ],
      correct: 3,
    },
    {
      q: "A heap table with several nonclustered indexes is updated so a row no longer fits on its page. What happens?",
      a: [
        "The nonclustered indexes are rebuilt fully and automatically",
        "Indexes keep the old RID; a forwarding pointer is added on the heap",
        "Indexes are invalidated until UPDATE STATISTICS is run on the table",
        "Nothing changes because heaps already store rows in fixed slots",
      ],
      correct: 1,
    },
    {
      q: "Which query pattern is most efficiently served by a nonclustered index versus the clustered one?",
      a: [
        "A range scan that returns roughly 80% of the table's rows",
        "An equality predicate returning a few rows containing only the indexed columns",
        "An UPDATE statement that modifies the table's clustering key value",
        "A SELECT * query reading every column over the entire table",
      ],
      correct: 1,
    },
    {
      q: "Why does SQL Server still call its index 'a B-tree' even though both flavors are technically B+ trees?",
      a: [
        "Because the storage layout is top-down, not bottom-up like real B+ trees",
        "Because the intermediate levels actually store full data rows like leaves",
        "Historical naming convention; intermediate levels hold keys and leaves are linked",
        "Because the leaf level is a hash table rather than a tree structure",
      ],
      correct: 2,
    },
    {
      q: "PRIMARY KEY NONCLUSTERED on a heap with no other clustered index produces what physical structure?",
      a: [
        "A heap with a nonclustered unique index that enforces the primary key",
        "A clustered index that is built silently on the primary key columns",
        "A compile error because primary keys are required to be clustered",
        "A clustered columnstore index created automatically for analytics use",
      ],
      correct: 0,
    },
  ],

  // Belize — Covering indexes
  "084": [
    {
      q: "What distinguishes a covering index from an ordinary nonclustered index?",
      a: [
        "It applies page-level compression to its leaf pages by default",
        "Its key plus INCLUDE columns satisfy a query without a base-table lookup",
        "It physically reorders the table data the way a clustered index would",
        "It is always built on top of a deterministic computed column",
      ],
      correct: 1,
    },
    {
      q: "Why prefer INCLUDE over extending the key with extra non-search columns?",
      a: [
        "INCLUDE columns survive index rebuilds while key columns are dropped",
        "INCLUDE columns are stored sorted, which lets queries seek directly on them",
        "INCLUDE columns live only at the leaf, keeping intermediate levels narrow",
        "INCLUDE columns may exceed the 900-byte limit while staying seekable as keys",
      ],
      correct: 2,
    },
    {
      q: "Which statement is NOT true about INCLUDE columns in a nonclustered index?",
      a: [
        "They do not count toward the 16-column / 900-byte key-size limit",
        "They can be of large types like varchar(max) under certain restrictions",
        "They can be seeked on directly the same way key columns are seeked",
        "They eliminate key lookups when used in the SELECT/WHERE/JOIN list",
      ],
      correct: 2,
    },
    {
      q: "Query is WHERE A = @a AND B > @b ORDER BY C. What is the best key order for a covering index?",
      a: [
        "(C, B, A) with the other SELECT columns added via INCLUDE",
        "(A) with B, C, and the remaining columns added via INCLUDE",
        "(B, A, C) with all SELECT projections promoted to keys",
        "(A, B, C) with remaining SELECT columns added via INCLUDE",
      ],
      correct: 3,
    },
    {
      q: "What is the main downside of overly wide covering indexes?",
      a: [
        "They invalidate column statistics overnight and require manual rebuilds",
        "Larger leaf pages increase buffer pressure and slow down DML operations",
        "They effectively prevent the optimizer from choosing a parallel plan",
        "They can no longer be rebuilt using the ONLINE = ON keyword",
      ],
      correct: 1,
    },
    {
      q: "Which operator typically disappears from the plan once a query is fully 'covered'?",
      a: [
        "The Hash Match join used between two unsorted inputs",
        "The Compute Scalar that materializes computed expressions",
        "The Sort operator that imposes ORDER BY on the result",
        "The Key Lookup back to the base table for missing columns",
      ],
      correct: 3,
    },
    {
      q: "Including a varchar(max) column in a nonclustered index is permitted under what condition?",
      a: [
        "Only if the column is never actually accessed at query runtime",
        "Only when it appears as part of a clustered columnstore definition",
        "Only at the leaf level via INCLUDE; using it as a key is forbidden",
        "Only after it has been implicitly converted to a varbinary value",
      ],
      correct: 2,
    },
    {
      q: "When is a filtered covering index most useful?",
      a: [
        "When the underlying base table contains fewer than 1000 rows total",
        "When most queries target a small well-known slice like WHERE Status='Active'",
        "When statistics on the table are out of date and rebuilding is too expensive",
        "When the table has no clustered index and is stored as a heap entirely",
      ],
      correct: 1,
    },
    {
      q: "How does the optimizer choose between two indexes that both cover a query?",
      a: [
        "It always picks whichever index was most recently created on the table",
        "It estimates I/O cost using selectivity, leaf size, and any required sort",
        "It picks the one whose statistics show the smaller average row count",
        "It picks indexes alphabetically by name to make the choice deterministic",
      ],
      correct: 1,
    },
    {
      q: "A plan shows a Key Lookup costing 70% but you can't change the SELECT list. Best fix?",
      a: [
        "Add the missing columns to the nonclustered index via INCLUDE",
        "Rebuild all table statistics with the FULLSCAN sample option",
        "Drop the clustered index and switch the table to a heap structure",
        "Remove the nonclustered index entirely so a scan is chosen instead",
      ],
      correct: 0,
    },
  ],

  // Mexico — Index fragmentation and maintenance
  "484": [
    {
      q: "What most directly causes index fragmentation in SQL Server over time?",
      a: [
        "Stale column statistics being used by the optimizer",
        "Excessive autogrow events on the tempdb data files",
        "Triggered checkpoints flushing dirty pages to disk too quickly",
        "Page splits from inserts/updates that no longer fit on a page",
      ],
      correct: 3,
    },
    {
      q: "What is Microsoft's classic guideline for choosing reorganize vs. rebuild based on fragmentation?",
      a: [
        "Reorganize above 50% fragmentation and rebuild below 5% fragmentation",
        "Rebuild in all cases because reorganize has been formally deprecated",
        "Reorganize between 5–30% fragmentation and rebuild above 30% fragmentation",
        "Reorganize for clustered indexes and rebuild for nonclustered indexes only",
      ],
      correct: 2,
    },
    {
      q: "Which statement is true about ALTER INDEX ... REORGANIZE?",
      a: [
        "It always fully rebuilds statistics at FULLSCAN sample rate afterwards",
        "It runs offline and acquires a schema modification (Sch-M) lock on the table",
        "It is online, single-threaded, and compacts pages incrementally as it runs",
        "It requires the database to be in FULL recovery model to execute at all",
      ],
      correct: 2,
    },
    {
      q: "After ALTER INDEX ... REBUILD (offline), which statistics are automatically updated?",
      a: [
        "Only the page-chain metadata for the clustered index leaves",
        "The statistics tied to the rebuilt index, equivalent to a FULLSCAN sample",
        "All statistics on every column of the table including manual ones",
        "Nothing is updated; you must explicitly run UPDATE STATISTICS yourself",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a real reason fragmentation matters for a buffer-pool-resident workload?",
      a: [
        "Logical fragmentation alone barely affects random in-memory I/O patterns",
        "Page density (low fullness) wastes RAM since pages cache half-empty",
        "Range scans get less efficient read-ahead because pages aren't contiguous",
        "It always escalates to page-level locking instead of row-level locking",
      ],
      correct: 3,
    },
    {
      q: "FILLFACTOR = 80 on an index means what at build time?",
      a: [
        "Leaf pages are filled to 80% during build/rebuild, leaving 20% free",
        "Pages will be auto-split once they reach 80% page fullness during DML",
        "80% of the nonclustered index pages are pinned in the buffer pool",
        "80% of the histogram buckets are reserved for future statistics use",
      ],
      correct: 0,
    },
    {
      q: "Which scenario most justifies a LOW FILLFACTOR (e.g., 70%) on a clustered index?",
      a: [
        "An ever-increasing identity key handling append-only inserts",
        "A read-only archive table that never sees updates or inserts",
        "A clustered index on a random GUID with frequent mid-page inserts",
        "A staging table that is truncated and reloaded every single night",
      ],
      correct: 2,
    },
    {
      q: "ALTER INDEX ... REBUILD WITH ONLINE = ON in Enterprise allows concurrent DML but has what classic caveat?",
      a: [
        "It cannot rebuild a clustered index that contains LOB columns prior to SQL 2012",
        "It always takes longer than offline rebuild and consumes about 2x more space",
        "Both A and B are correct caveats that apply to historical Enterprise versions",
        "It requires snapshot isolation to be enabled on the database first",
      ],
      correct: 2,
    },
    {
      q: "sys.dm_db_index_physical_stats with which mode is the cheapest but least precise?",
      a: [
        "DETAILED scans every index page and reports full leaf-level detail",
        "SAMPLED inspects a random sample of pages and extrapolates results",
        "LIMITED reads only the upper levels of the B-tree for a fast estimate",
        "FULLSCAN reads everything and is the most accurate, slowest mode",
      ],
      correct: 2,
    },
    {
      q: "After rebuilding a large index your queries perform worse. What is the most likely root cause?",
      a: [
        "Stats were resampled with fewer rows than the prior FULLSCAN sample used",
        "The default sample rate produced a different, less accurate histogram shape",
        "Both can apply, often after a separate UPDATE STATISTICS clobbered the rebuild stats",
        "The plan cache was automatically invalidated for every query in the database",
      ],
      correct: 2,
    },
  ],

  // Canada — Execution plan analysis
  "124": [
    {
      q: "How are SQL Server graphical execution plans traditionally read by humans?",
      a: [
        "Left-to-right on the screen, then bottom-to-top for nested branches",
        "Alphabetically by operator name starting from the root SELECT node",
        "Strictly top-to-bottom one operator at a time, ignoring branches",
        "Right-to-left, top-to-bottom following the direction of data flow",
      ],
      correct: 3,
    },
    {
      q: "What does a thick arrow between two plan operators primarily indicate?",
      a: [
        "High CPU cost being burned by the receiving operator on that edge",
        "A large estimated or actual number of rows flowing along that edge",
        "A network hop crossing into a remote linked server or distributed query",
        "A parallelism exchange happening at the boundary between operators",
      ],
      correct: 1,
    },
    {
      q: "Which observation is the strongest red flag when reviewing an execution plan?",
      a: [
        "A wide estimate-versus-actual row gap on an early operator in the tree",
        "A Hash Match operator that received a memory grant warning at runtime",
        "A nested-loops join whose inner side is driven by a covering Index Seek",
        "A parallel zone whose threads each processed a similar number of rows",
      ],
      correct: 0,
    },
    {
      q: "How is the difference between Index Scan and Index Seek best described?",
      a: [
        "Seek reads every page of the index while Scan jumps to specific key values",
        "Seek uses the B-tree to navigate to an equality/range, Scan reads leaf pages",
        "Scan is uniformly faster than Seek whenever the table contains few rows",
        "Seek can only operate on clustered indexes, never on nonclustered ones",
      ],
      correct: 1,
    },
    {
      q: "An Eager Spool placed above a Table Insert in a plan often signals what?",
      a: [
        "A parallelism deadlock between two worker threads at runtime",
        "Halloween protection for an INSERT/UPDATE reading the same target",
        "Tempdb allocation contention caused by GAM/SGAM page latches",
        "Missing column-level statistics on the destination table's columns",
      ],
      correct: 1,
    },
    {
      q: "Which two plan values, when diverging by orders of magnitude, indicate a cardinality-estimation problem?",
      a: [
        "Estimated CPU cost vs. estimated I/O cost on the same operator",
        "Memory grant requested vs. memory actually granted by the engine",
        "Estimated subtree cost vs. the total plan compile time spent",
        "Estimated number of rows vs. actual number of rows on the operator",
      ],
      correct: 3,
    },
    {
      q: "Which operator's presence indicates that SQL Server couldn't satisfy its memory grant and used tempdb?",
      a: [
        "A Compute Scalar that materializes intermediate computed values",
        "A Sequence operator coordinating multiple subordinate operations",
        "An Adaptive Join switching between hash and nested-loop strategies",
        "A Sort or Hash Match operator decorated with a Spill warning icon",
      ],
      correct: 3,
    },
    {
      q: "Where does the optimizer's join order primarily come from when building a plan?",
      a: [
        "The literal order the tables were written in the SQL statement text",
        "Cost-based optimization that searches alternatives using cardinality estimates",
        "The alphabetical order of the participating table names in the query",
        "The last successful plan found in the cache for any similar query",
      ],
      correct: 1,
    },
    {
      q: "A Nested Loops join is usually the best join physical operator when:",
      a: [
        "Both inputs are very large and neither has any useful sort order",
        "There is no join predicate at all between the two input streams",
        "You are aggregating across both inputs using GROUP BY on each side",
        "The outer input is small and the inner side has a useful index",
      ],
      correct: 3,
    },
    {
      q: "SET STATISTICS IO ON reports reads on 'Worktable'. Where does this Worktable physically live?",
      a: [
        "Inside the master database in a special internal system table",
        "On the user database's PRIMARY filegroup as an internal hidden file",
        "Inside the model database, copied to user databases on creation",
        "Inside tempdb, used for spools, hash joins, and sort overflow buffers",
      ],
      correct: 3,
    },
  ],

  // United States — Query optimization techniques (statistics, histograms)
  "840": [
    {
      q: "A SQL Server statistics histogram on a column physically contains what?",
      a: [
        "A bitmap that records which values are present in the underlying column",
        "Exactly one histogram bucket per distinct value found in the column",
        "Up to 200 ordered RANGE_HI_KEY steps with row/distinct/equal-rows counts",
        "The entire sampled key list stored sorted by ordinal column position",
      ],
      correct: 2,
    },
    {
      q: "What is the default sample percentage for UPDATE STATISTICS on a large table?",
      a: [
        "Always 100% effectively running an implicit FULLSCAN under the hood",
        "An algorithmically chosen sample percentage, often well under 10% of rows",
        "Exactly 25% of the rows chosen at random across the table's pages",
        "Whatever the latest setting of trace flag 2371 currently dictates",
      ],
      correct: 1,
    },
    {
      q: "Which OPTION hint forces a plan to be rebuilt on every execution and bypasses the cache?",
      a: [
        "OPTION (FORCE ORDER) which preserves the join order written in SQL",
        "OPTION (HASH JOIN) which forces hash join physical operators only",
        "OPTION (RECOMPILE) which builds a fresh plan on each statement run",
        "OPTION (KEEPFIXED PLAN) which pins the cached plan in memory",
      ],
      correct: 2,
    },
    {
      q: "What does the term 'parameter sniffing' refer to in SQL Server?",
      a: [
        "A trace flag that randomizes parameter values before they hit the optimizer",
        "Network-level sniffing of TDS packets to capture parameter values in transit",
        "The optimizer builds the plan based on the first parameter values seen on compile",
        "The optimizer's habit of always picking the average histogram bucket value",
      ],
      correct: 2,
    },
    {
      q: "Which is most likely to FIX a bad parameter-sniffed plan that only hurts one outlier value?",
      a: [
        "Rewrite the proc as dynamic SQL and execute it via the EXEC string syntax",
        "Run DBCC FREEPROCCACHE every minute via a SQL Agent job indefinitely",
        "Add OPTION (RECOMPILE) to the affected statement so each call compiles fresh",
        "Disable AUTO_UPDATE_STATISTICS to stop statistics from changing under load",
      ],
      correct: 2,
    },
    {
      q: "When are filtered statistics most useful?",
      a: [
        "When the column being filtered has a perfectly uniform distribution overall",
        "When queries target a small slice whose distribution differs from the whole",
        "When AUTO_UPDATE_STATISTICS is disabled on the database hosting the table",
        "When the underlying base table is a heap rather than a clustered structure",
      ],
      correct: 1,
    },
    {
      q: "What is the behavior of AUTO_UPDATE_STATISTICS_ASYNC = ON?",
      a: [
        "Queries wait for fresh stats to finish updating before they compile a plan",
        "Stats updates run in the background; queries use the stale stats until ready",
        "Statistics are never updated and must be refreshed by manual maintenance",
        "Statistics are updated only when the SQL Server service is restarted",
      ],
      correct: 1,
    },
    {
      q: "How does the 'new' cardinality estimator (SQL 2014+) differ most from the legacy CE?",
      a: [
        "It always assumes uniform value distribution across every queried column",
        "It forces every query to use nested-loop joins regardless of input sizes",
        "It disables histograms and relies purely on the density-vector summaries",
        "It uses different independence and correlation assumptions across predicates",
      ],
      correct: 3,
    },
    {
      q: "Which trace flag traditionally enables the decay-based auto-update threshold on large tables?",
      a: [
        "TF 9481 reverts the cardinality estimator to the legacy 2012 behavior",
        "TF 2371 lowers the auto-update threshold dynamically for large tables",
        "TF 4199 enables post-RTM query optimizer hotfixes across the board",
        "TF 1117 forces uniform autogrowth across all files in a filegroup",
      ],
      correct: 1,
    },
    {
      q: "A multi-column nonclustered index gives you statistics with what shape?",
      a: [
        "A separate full histogram on every column of the index independently",
        "A leading-column histogram plus a density vector across the full key",
        "Statistics only on the INCLUDE columns rather than the key columns",
        "Nothing at all; multi-column indexes never get statistics generated",
      ],
      correct: 1,
    },
  ],

  // Honduras — Temp tables vs. table variables vs. CTEs
  "340": [
    {
      q: "Which statement is TRUE about table variables (@t) versus temp tables (#t)?",
      a: [
        "Table variables support column statistics while temp tables do not",
        "Temp tables support statistics and indexes; @t historically does not",
        "Both behave identically since SQL Server 2014 made @t a synonym for #t",
        "Table variables are always faster regardless of the row counts involved",
      ],
      correct: 1,
    },
    {
      q: "A common table expression (WITH cte AS ...) is best described as:",
      a: [
        "An implicit temp table that is materialized exactly once on first use",
        "An indexed view subset stored as a persisted aggregate of its source",
        "A stored procedure shortcut for repeatedly executed SELECT statements",
        "A named inline view definition that may be expanded multiple times in the plan",
      ],
      correct: 3,
    },
    {
      q: "Referencing the same non-recursive CTE three times in an outer query usually leads to:",
      a: [
        "An error because non-recursive CTEs may not be referenced more than once",
        "Automatic caching of the CTE result for the rest of the batch run",
        "Three independent evaluations of the underlying CTE query expression",
        "Materialization of the CTE rows into a hidden tempdb worktable once",
      ],
      correct: 2,
    },
    {
      q: "Which statement is FALSE about table variables?",
      a: [
        "They are scoped to their declaring batch, procedure, or function only",
        "Cardinality is estimated as 1 row by default unless deferred compile applies",
        "They participate in user transactions and roll back together on ROLLBACK",
        "They live in the user database rather than in tempdb storage entirely",
      ],
      correct: 2,
    },
    {
      q: "Why does table-variable deferred compilation (SQL 2019+) improve plans?",
      a: [
        "It moves table-variable data into memory-optimized tempdb metadata tables",
        "It delays compilation of the consuming statement until @t is populated",
        "It silently rewrites every reference to @t into an equivalent #t reference",
        "It pins the most recently used plan in cache so it survives recompiles",
      ],
      correct: 1,
    },
    {
      q: "Best choice for 10 million rows of intermediate work that need indexed joins on multiple keys?",
      a: [
        "A CTE referenced multiple times in the surrounding outer query block",
        "A table variable with primary key indexes declared inline at create time",
        "A temp table with appropriate clustered and nonclustered indexes added",
        "A subquery inlined directly into the consuming statement's FROM clause",
      ],
      correct: 2,
    },
    {
      q: "A recursive CTE without a working anchor termination condition risks what failure?",
      a: [
        "An implicit deadlock between the anchor and the recursive member parts",
        "Stack overflow / hitting MAXRECURSION (default of 100 levels of recursion)",
        "Automatic conversion to a WHILE loop with an unbounded execution time",
        "A query optimizer crash that requires restarting the SQL Server service",
      ],
      correct: 1,
    },
    {
      q: "Which statement about tempdb usage is true?",
      a: [
        "Only #t uses tempdb; table variables and CTEs never touch tempdb at all",
        "Only ##t global temp tables use tempdb because of cross-session sharing",
        "CTEs always materialize results in tempdb regardless of plan choice",
        "Both #t and @t use tempdb, and CTEs may spill to tempdb if the plan needs to",
      ],
      correct: 3,
    },
    {
      q: "INSERT INTO @t with a SELECT can run with parallelism under what condition?",
      a: [
        "Always, because tempdb writes are inherently parallelizable in modern builds",
        "Only on Azure SQL Database where the engine ignores the serial restriction",
        "Only with trace flag 8649 forcing parallel plans for the entire statement",
        "Effectively never, because the INSERT side of @t historically forces serial",
      ],
      correct: 3,
    },
    {
      q: "A CTE used as the target of an UPDATE statement primarily provides what benefit?",
      a: [
        "Automatic indexing of the CTE rows during the update for faster execution",
        "A way to constrain which rows are updated via joins and filters first",
        "Snapshot isolation semantics for the duration of the entire UPDATE call",
        "Materialization of the CTE rows in tempdb for noticeable performance gain",
      ],
      correct: 1,
    },
  ],

  // El Salvador — Table and index partitioning
  "222": [
    {
      q: "What does a partition function define in SQL Server's partitioning model?",
      a: [
        "Which physical filegroup will store each individual partition's data",
        "The boundary values that split a column's domain into ordered partitions",
        "The data compression option that applies to each partition individually",
        "The data type of the partitioned table's clustered index key columns",
      ],
      correct: 1,
    },
    {
      q: "What does a partition scheme define in SQL Server's partitioning model?",
      a: [
        "It maps each partition produced by a function to a specific filegroup",
        "It stores the boundary values that split the column's domain into ranges",
        "It holds the per-partition statistics histograms for the partitioned table",
        "It defines a different collation for each partition of the same table",
      ],
      correct: 0,
    },
    {
      q: "RANGE RIGHT FOR VALUES (10, 20) creates how many partitions and where does '10' fall?",
      a: [
        "2 partitions, with the value 10 falling into the second partition's range",
        "3 partitions, with the value 10 falling on the right of its boundary",
        "3 partitions, with the value 10 falling on the left side of the boundary",
        "1 partition with the value 10 acting as the minimum row value stored",
      ],
      correct: 1,
    },
    {
      q: "Why is partition SWITCH so fast for bulk loading or archiving partitions?",
      a: [
        "It's a metadata-only operation that reassigns a staging table as a partition",
        "It rebuilds the index in parallel using all available processor cores",
        "It applies page-level compression to reduce I/O before swapping in data",
        "It avoids logging entirely by relying on minimal-logging trace flag tricks",
      ],
      correct: 0,
    },
    {
      q: "Which condition is required for ALTER TABLE ... SWITCH to succeed?",
      a: [
        "The target partition must be empty and aligned with matching indexes",
        "The database must be in FULL recovery model with no log gaps allowed",
        "The source and target tables must reside in different physical databases",
        "Snapshot isolation must be enabled on the database hosting the tables",
      ],
      correct: 0,
    },
    {
      q: "What does 'aligned indexes' mean in the context of partitioned tables?",
      a: [
        "Indexes that use the same partition scheme as the underlying base table",
        "Indexes that share an identical FILLFACTOR setting across all partitions",
        "Indexes that have been compressed using page-level compression options",
        "Filtered indexes whose filter predicate matches the partition key column",
      ],
      correct: 0,
    },
    {
      q: "When does partition elimination occur during query optimization?",
      a: [
        "Whenever the column statistics on the partitioning key are up to date",
        "When the query predicate restricts the partition column so few are read",
        "Whenever page-level compression is enabled on the partitioned table",
        "When the partitioned table contains fewer than 1000 partitions total",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical reason to partition a SQL Server table?",
      a: [
        "Sliding-window data lifecycle, loading and purging old months easily",
        "Per-partition compression strategies for hot vs. cold data ranges",
        "Aligned partition switching for ETL load and archive workflows",
        "Faster random single-row lookups by primary key on the table",
      ],
      correct: 3,
    },
    {
      q: "Adding a new boundary to a partition function with SPLIT can be expensive because:",
      a: [
        "It forces a complete rebuild of the underlying heap behind the partition",
        "If the affected partition contains data, rows must be physically moved",
        "It drops all the existing statistics histograms across the entire table",
        "It triggers TDE re-encryption of the partitioned table from scratch",
      ],
      correct: 1,
    },
    {
      q: "What is the maximum number of partitions per table in modern SQL Server?",
      a: [
        "256 partitions, matching the historical limit from earlier 2005/2008 builds",
        "1,000 partitions, a soft limit tied to the index sysobjvalues table",
        "15,000 partitions on supported versions with extended partition support",
        "Effectively unlimited subject only to the system's available metadata size",
      ],
      correct: 2,
    },
  ],

  // Nicaragua — Database normalization
  "558": [
    {
      q: "Which normal form forbids partial dependencies on a composite primary key?",
      a: [
        "1NF, the form requiring atomic attribute values for every tuple in the relation",
        "2NF, the form sitting between 1NF and 3NF in the standard normalization hierarchy",
        "3NF, the form most often cited as the practical baseline for OLTP schema designs",
        "BCNF, the form Codd later refined as a stricter sibling of an earlier normal form",
      ],
      correct: 1,
    },
    {
      q: "A relation is in 3NF but not BCNF when what condition holds?",
      a: [
        "Two distinct transitive dependencies between non-key columns exist together",
        "A non-trivial functional dependency has a non-superkey determinant on a prime attribute",
        "It contains a multi-valued attribute that violates first-normal-form atomicity",
        "It violates entity integrity by allowing NULLs in any primary key column",
      ],
      correct: 1,
    },
    {
      q: "What does 1NF formally require of a relation?",
      a: [
        "Primary keys must be composed of one single column and no more than that",
        "Every column of the relation must declare exactly the same data type",
        "No repeating groups; each attribute holds an atomic value per single row",
        "All columns must be marked NOT NULL to prevent missing-value scenarios",
      ],
      correct: 2,
    },
    {
      q: "A transitive dependency in normalization theory is best described as:",
      a: [
        "A non-key attribute determines another non-key attribute in the same relation",
        "Two distinct candidate keys functionally depend on each other in the relation",
        "An attribute determines itself trivially without any additional context",
        "A foreign key constraint references another foreign key in a different table",
      ],
      correct: 0,
    },
    {
      q: "Which is the strongest argument FOR selective denormalization?",
      a: [
        "Reads vastly outnumber writes and join cost dominates query response times",
        "Disk storage is expensive and denormalization reduces overall storage needs",
        "Avoiding NULL values in the database schema for cleaner data presentation",
        "Eliminating the need to maintain any nonclustered or filtered indexes",
      ],
      correct: 0,
    },
    {
      q: "What does fourth normal form (4NF) primarily address?",
      a: [
        "Partial dependencies of non-key columns on parts of a composite primary key",
        "Join dependencies that only emerge in lossless five-way decompositions",
        "Multi-valued dependencies between independent attribute sets in a relation",
        "Inclusion dependencies that span across multiple relations in the schema",
      ],
      correct: 2,
    },
    {
      q: "Which class of problem is most directly reduced by normalizing a schema to 3NF?",
      a: [
        "Update anomalies arising from redundant copies of the same logical fact",
        "Slow range scans caused by widely scattered clustered index page layouts",
        "Lock escalations on hot pages during high-concurrency write workloads",
        "Page splits caused by random GUID inserts on a clustered primary key",
      ],
      correct: 0,
    },
    {
      q: "Table {StudentID, CourseID, StudentName, Grade} with PK (StudentID, CourseID). StudentName violates which normal form?",
      a: [
        "1NF because StudentName itself is a non-atomic combined value attribute",
        "BCNF only, because StudentName forms a separate non-superkey determinant",
        "3NF because StudentName transitively depends through Grade on the primary key",
        "2NF because StudentName depends on only part of the composite primary key",
      ],
      correct: 3,
    },
    {
      q: "Why is BCNF sometimes difficult to achieve in practice?",
      a: [
        "BCNF conflicts with foreign-key declarations across normalized relations",
        "BCNF requires composite primary keys on every relation in the schema",
        "Decomposition to BCNF may not preserve all original functional dependencies",
        "BCNF always introduces dependency cycles between the decomposed tables",
      ],
      correct: 2,
    },
    {
      q: "Storing pre-computed totals on an Order header row (e.g., TotalAmount) is best characterized as:",
      a: [
        "A fatal violation of 3NF that breaks the relational model entirely",
        "Effectively equivalent to enforcing BCNF on the Order header relation",
        "Something permitted only by wrapping the totals inside an indexed view",
        "A pragmatic denormalization trading write complexity for faster read paths",
      ],
      correct: 3,
    },
  ],

  // Costa Rica — Denormalization strategies for read performance
  "188": [
    {
      q: "What is an indexed view in SQL Server, fundamentally?",
      a: [
        "A cached query plan that is reused whenever the view name is referenced",
        "A persisted, automatically maintained materialization of a SELECT statement",
        "A view definition that has row-level security predicates attached to it",
        "A view whose result rows are stored exclusively inside tempdb on demand",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a real requirement for creating an indexed (materialized) view?",
      a: [
        "WITH SCHEMABINDING must be specified on the view definition itself",
        "Expressions inside the view must be deterministic and well-formed types",
        "A unique clustered index must be created on the view as its first index",
        "An ORDER BY clause must appear inside the underlying SELECT definition",
      ],
      correct: 3,
    },
    {
      q: "Pre-joining frequently accessed lookup columns into a main fact table primarily helps with:",
      a: [
        "Write throughput by reducing the number of separate inserts per transaction",
        "Read queries that would otherwise join several small lookup tables every time",
        "Index fragmentation by spreading random inserts across more physical pages",
        "Tempdb contention by reducing the number of intermediate worktable allocations",
      ],
      correct: 1,
    },
    {
      q: "The main cost of storing derived aggregates (e.g., daily summaries) inline is:",
      a: [
        "A more fragile schema with extra write paths needed to keep totals correct",
        "The loss of the ability to create a clustered index on the affected table",
        "An inability to use parameterized queries against the affected columns",
        "Forced offline rebuilds of the table on every aggregate refresh action",
      ],
      correct: 0,
    },
    {
      q: "Which is TRUE about indexed views and query rewrites in Enterprise Edition?",
      a: [
        "The optimizer may use an indexed view even when the query references base tables",
        "You must always hint NOEXPAND for the optimizer to consider the indexed view",
        "Indexed views can only be used for queries containing COUNT_BIG aggregates",
        "Indexed views cannot be matched against parameterized application queries at all",
      ],
      correct: 0,
    },
    {
      q: "Computed PERSISTED columns support which denormalization scenario?",
      a: [
        "Indexing a derived value as if it were a real stored column of the table",
        "Adding row-versioning timestamps maintained automatically by the engine",
        "Enabling Always Encrypted on columns whose values must remain hidden server-side",
        "Replicating column values across multiple rows for redundant fast access",
      ],
      correct: 0,
    },
    {
      q: "Which 'denormalize for reads' decision is the riskiest in terms of data drift?",
      a: [
        "Adding an INCLUDE column to an existing nonclustered index for coverage",
        "Adding a computed PERSISTED column derived from other stable columns",
        "Adding an indexed view that aggregates several joined tables for reuse",
        "Storing a copy of the parent's current status column on every child row",
      ],
      correct: 3,
    },
    {
      q: "Indexed views must contain GROUP BY combined with which aggregate to be indexable?",
      a: [
        "COUNT(*) which materializes the per-group row count using a 32-bit integer",
        "COUNT_BIG(*) which produces a bigint result needed for the materialization",
        "SUM(DISTINCT col) which combines distinct elimination with summation logic",
        "AVG(col) which materializes the mean as a separate maintained quantity",
      ],
      correct: 1,
    },
    {
      q: "Denormalization aimed at OLAP workloads is most cleanly expressed by which design?",
      a: [
        "Star schemas with conformed dimensions reused across multiple fact tables",
        "Strict 3NF schemas with surrogate keys and well-decomposed lookup tables",
        "Heap tables with no indexes so that all queries fall back to full scans",
        "Vertical partitioning of every column into a separate physical narrow table",
      ],
      correct: 0,
    },
    {
      q: "When denormalized columns drift out of sync with their source rows, the typical fix is:",
      a: [
        "Add a trigger or batch job to reconcile drift, or use an indexed view to recompute",
        "Drop the clustered index so the rows are stored as a heap without ordering",
        "Set the database to READ_ONLY to prevent any future drift from occurring",
        "Disable AUTO_CREATE_STATISTICS to stop the optimizer from caching stale facts",
      ],
      correct: 0,
    },
  ],

  // Panama — Transaction isolation levels and locking
  "591": [
    {
      q: "Under READ COMMITTED (default, not RCSI), how do readers and writers interact?",
      a: [
        "They never block each other because reads always use the version store",
        "Only optimistic concurrency is used, with conflict checks at commit time",
        "Both readers and writers always use row versioning to avoid any blocking",
        "Readers acquire short shared locks that block writers' exclusive locks briefly",
      ],
      correct: 3,
    },
    {
      q: "Which isolation level prevents non-repeatable reads but still allows phantom reads?",
      a: [
        "READ UNCOMMITTED, which allows dirty reads as well as phantoms freely",
        "READ COMMITTED, which only prevents dirty reads but allows the rest",
        "REPEATABLE READ, which holds shared locks but doesn't prevent range inserts",
        "SERIALIZABLE, which prevents all three classical concurrency phenomena",
      ],
      correct: 2,
    },
    {
      q: "SNAPSHOT isolation in SQL Server stores its row versions in which location?",
      a: [
        "The buffer pool exclusively, evicting cached pages when version pressure rises",
        "Tempdb's row-version store, shared across all databases on the instance",
        "The transaction log file of the user database where the row originated",
        "An in-memory hash table allocated per user database for active versions",
      ],
      correct: 1,
    },
    {
      q: "How does READ_COMMITTED_SNAPSHOT (RCSI) differ from SNAPSHOT isolation?",
      a: [
        "RCSI gives a fresh snapshot per statement; SNAPSHOT gives one for the whole transaction",
        "RCSI applies to read-only sessions; SNAPSHOT applies to read/write sessions specifically",
        "RCSI uses tempdb row versions; SNAPSHOT uses an in-memory copy of the queried pages",
        "RCSI escalates to SERIALIZABLE on writes; SNAPSHOT stays at READ COMMITTED on writes",
      ],
      correct: 0,
    },
    {
      q: "Which classical concurrency anomaly CAN occur under SNAPSHOT but not under SERIALIZABLE?",
      a: [
        "Write skew, where two transactions read overlapping sets and update disjoint rows",
        "Dirty reads of uncommitted changes from another transaction's working set",
        "Lost updates that vanish because two transactions overwrite the same row",
        "Non-repeatable reads where the same row returns different values mid-transaction",
      ],
      correct: 0,
    },
    {
      q: "When does SQL Server typically perform lock escalation on a table?",
      a: [
        "When around 5000 row or page locks are acquired in one statement on one table",
        "When two sessions detect that they are part of a deadlock victim relationship",
        "When the tempdb data files fill up beyond their configured growth threshold",
        "When a query exceeds the MAXDOP setting and falls back to serial execution",
      ],
      correct: 0,
    },
    {
      q: "NOLOCK (READ UNCOMMITTED) can produce which surprising effect mid-scan?",
      a: [
        "Returns more recent data than READ COMMITTED would because it skips waiting",
        "Forces snapshot isolation semantics for the duration of the affected SELECT",
        "Acquires schema modification locks that conflict with DDL statements briefly",
        "Can read the same row twice or skip rows during a page split that runs in parallel",
      ],
      correct: 3,
    },
    {
      q: "A key-range lock is acquired by SQL Server in which isolation level?",
      a: [
        "READ COMMITTED, which uses short shared locks but no ranges for SELECTs",
        "SNAPSHOT, which relies on row versions rather than range locking entirely",
        "SERIALIZABLE, which uses key-range locks to prevent phantom row inserts",
        "READ UNCOMMITTED, which avoids most locks but still ranges via NOLOCK",
      ],
      correct: 2,
    },
    {
      q: "Which statement is FALSE about row versioning in SQL Server?",
      a: [
        "Row versioning adds 14 bytes of per-row overhead in some specific scenarios",
        "It can substantially increase tempdb size and I/O under heavy write workloads",
        "Updates still take a brief exclusive lock while writing the new row version",
        "Readers obtain shared locks on the latest row version rather than older ones",
      ],
      correct: 3,
    },
    {
      q: "An UPDATE under default READ COMMITTED with RCSI ON behaves how?",
      a: [
        "Reads via the row-version store but writes still acquire row/page X locks",
        "Reads and writes both use the version store with no locks held at any point",
        "Acquires only table-level intent locks and skips row-level locking entirely",
        "Falls back to SERIALIZABLE for the read portion of the UPDATE statement",
      ],
      correct: 0,
    },
  ],

  // Cuba — Deadlock detection and resolution
  "192": [
    {
      q: "What is SQL Server's default initial wake interval for the deadlock monitor thread?",
      a: [
        "100 milliseconds, ramping up only when many active locks are detected",
        "500 milliseconds, ramping down once deadlocks become frequent in the system",
        "5 seconds, ramping down when deadlocks are detected and back up when quiet",
        "30 seconds, configurable only through trace flag 1204 on older builds only",
      ],
      correct: 2,
    },
    {
      q: "How does SQL Server pick the deadlock 'victim' transaction by default?",
      a: [
        "Randomly chooses one transaction among the participants in the deadlock cycle",
        "Selects the session that currently holds the largest plan cache footprint",
        "Always selects the most recently started transaction so older work completes",
        "Picks the lowest DEADLOCK_PRIORITY, breaking ties by least estimated rollback cost",
      ],
      correct: 3,
    },
    {
      q: "How does the system_health extended events session capture deadlock graphs?",
      a: [
        "It enables trace flag 1222 globally and reads logs from the SQL error file",
        "It records the xml_deadlock_report event into the system_health ring buffer",
        "It reads sys.dm_db_index_usage_stats to infer which sessions were involved",
        "It runs a SQL Server Profiler trace in the background continuously per server",
      ],
      correct: 1,
    },
    {
      q: "Which is NOT a typical cause or pattern of SQL Server deadlocks?",
      a: [
        "Two sessions updating two different tables in opposite locking order",
        "A foreign-key lookup that lacks a supporting index on the referencing column",
        "Two readers under SERIALIZABLE acquiring range locks over overlapping keys",
        "Snapshot-isolation readers holding row versions while a writer adds new rows",
      ],
      correct: 3,
    },
    {
      q: "A common resolution for foreign-key-induced deadlocks is what action?",
      a: [
        "Switch the database to SERIALIZABLE so reads are blocked under all conditions",
        "Drop the foreign key entirely so locks no longer propagate between the tables",
        "Add a nonclustered index on the referencing foreign key column in the child table",
        "Enable NOLOCK on every SELECT statement to avoid acquiring any locks at all",
      ],
      correct: 2,
    },
    {
      q: "SET DEADLOCK_PRIORITY LOW means what for the current session?",
      a: [
        "The session is more likely to be chosen as the victim during deadlock detection",
        "The session releases its locks slightly faster than other competing sessions",
        "The session will never deadlock because it bypasses the deadlock detector entirely",
        "The session falls back to optimistic concurrency instead of pessimistic locking",
      ],
      correct: 0,
    },
    {
      q: "A lock-escalation-induced deadlock can sometimes be avoided by what action?",
      a: [
        "Using smaller transactions, or disabling escalation on that table as a last resort",
        "Switching the database recovery model to SIMPLE to truncate logs more aggressively",
        "Disabling AUTO_CREATE_STATISTICS so the optimizer stops generating fresh stats",
        "Increasing the server's MAXDOP setting so more cores work on every batch query",
      ],
      correct: 0,
    },
    {
      q: "Which is TRUE about deadlocks under SNAPSHOT isolation in SQL Server?",
      a: [
        "Deadlocks cannot occur under SNAPSHOT because all reads go through versions",
        "All snapshot conflicts surface as deadlock errors instead of update conflicts",
        "Update conflicts produce error 3960 instead of a deadlock victim being chosen",
        "Writer-writer conflicts can still produce deadlocks; readers don't block writers",
      ],
      correct: 3,
    },
    {
      q: "Trace flag 1222 (in workflows that predate system_health) outputs the deadlock graph where?",
      a: [
        "Only into SQL Server Profiler trace files that must be captured live during the event",
        "Nowhere meaningful, because the flag is deprecated and non-functional now",
        "Into a dedicated msdb system table that retains the events for later inspection",
        "Into the SQL Server error log in a structured text form suitable for parsing",
      ],
      correct: 3,
    },
    {
      q: "Among these, which is the BEST first response to a recurring deadlock between two stored procedures?",
      a: [
        "Shorten the transactions by moving validation work outside the BEGIN TRAN scope",
        "Lower the isolation level to READ COMMITTED SNAPSHOT for both procedures' sessions",
        "Reorder access so both procedures touch resources in the same canonical order",
        "Add a covering index that removes the Key Lookup currently driving the contention",
      ],
      correct: 2,
    },
  ],

  // Haiti — SQL Server Agent jobs and scheduling
  "332": [
    {
      q: "In which system database does SQL Server Agent store its jobs and history?",
      a: [
        "master, the system database holding server-wide configuration and logins",
        "model, the system database used as the template for newly created databases",
        "msdb, the system database used by SQL Server for management metadata",
        "tempdb, the system database used for temporary objects and worktables",
      ],
      correct: 2,
    },
    {
      q: "What is the primary purpose of a SQL Agent job 'proxy'?",
      a: [
        "Allow a non-sysadmin step to run under a specific Windows credential identity",
        "Send email notifications via Database Mail when a job completes or fails",
        "Connect to a linked server using credentials different from the caller's session",
        "Run job steps on a remote SQL Server Agent instance hosted on another machine",
      ],
      correct: 0,
    },
    {
      q: "Which SQL Agent job step subsystem executes an operating-system shell command line?",
      a: [
        "T-SQL, which runs queries directly against a SQL Server database engine",
        "PowerShell, which runs scripts using the SQL-aware sqlps host module",
        "CmdExec, which runs an arbitrary command line under the proxy or service account",
        "ActiveX scripting, the long-deprecated VBScript/JScript scripting subsystem",
      ],
      correct: 2,
    },
    {
      q: "What are 'operators' in SQL Server Agent?",
      a: [
        "Mathematical operators used inside T-SQL job step scripts at runtime",
        "Named recipients for notifications delivered by email, pager, or net send",
        "Database principals granted permissions to start and stop server agent jobs",
        "Permissions on jobs that restrict who can view or edit individual job steps",
      ],
      correct: 1,
    },
    {
      q: "A job step set to 'Quit reporting success' after step 3 means what at runtime?",
      a: [
        "Skip step 3 entirely and only report success based on earlier steps completing",
        "Mark the entire job failed if step 3 succeeds rather than continuing onward",
        "Skip subsequent steps numbered 4 and higher if step 3 completes successfully",
        "Always end execution on step 3 regardless of whether step 3 succeeded or failed",
      ],
      correct: 2,
    },
    {
      q: "How is SQL Agent job history purged in a typical SQL Server installation?",
      a: [
        "An automatic background task built into SQL Server cleans it up nightly",
        "Via sp_purge_jobhistory and configurable msdb job-history size limits per server",
        "By truncating the transaction log of the msdb database on a recurring schedule",
        "Only by restarting the SQL Server Agent service, which clears all old history",
      ],
      correct: 1,
    },
    {
      q: "A schedule of 'Every 5 minutes, daily' is internally stored in msdb as what?",
      a: [
        "A standard cron string that SQL Server interprets at each scheduled invocation",
        "A frequency type/interval/subday combination row in sysjobschedules table",
        "A SQL Agent-specific RFC 5545 calendar record stored as an XML blob value",
        "A Windows Task Scheduler entry that the SQL Agent service polls on each tick",
      ],
      correct: 1,
    },
    {
      q: "Which is TRUE about running SSIS packages as SQL Agent job steps?",
      a: [
        "They always run as the SQL Server service account, ignoring any proxy settings",
        "They can run under a proxy mapped to a credential for the SSIS subsystem type",
        "They require the CLR setting to be enabled at the server level to function at all",
        "They cannot pass parameters and require all values to be hard-coded in the package",
      ],
      correct: 1,
    },
    {
      q: "Two schedules attached to the same job firing simultaneously will behave how?",
      a: [
        "Both schedules start independent runs that execute concurrently to completion",
        "Both schedules raise SQL Server error 22022 about overlapping scheduled invocations",
        "Both schedules queue up and execute serially without any of them being skipped",
        "Only one schedule's run starts; the second is skipped if the job is already running",
      ],
      correct: 3,
    },
    {
      q: "Which SQL Agent permission role lets a user manage their own jobs but not those of other users?",
      a: [
        "SQLAgentReaderRole, which grants read access to all jobs but no modification rights",
        "SQLAgentUserRole, which lets users manage only the jobs they themselves own",
        "SQLAgentOperatorRole, which grants broader permissions across most jobs and operators",
        "sysadmin, which grants full server-wide control including every Agent operation",
      ],
      correct: 1,
    },
  ],

  // Dominican Republic — Always On Availability Groups
  "214": [
    {
      q: "At what level does an Always On Availability Group replicate data between replicas?",
      a: [
        "Per server instance, replicating every database hosted on the source instance",
        "Per filegroup, replicating only specific physical files between the replicas",
        "Per table, allowing fine-grained replication of just the busiest user tables",
        "Per database, with one or more databases grouped together into an AG unit",
      ],
      correct: 3,
    },
    {
      q: "What does synchronous commit mode mean in an Always On Availability Group?",
      a: [
        "The transaction commits on the primary before its log block hardens on the secondary",
        "The primary waits for the secondary to harden the log block before acknowledging commit",
        "Log blocks are batched and sent every 5 seconds rather than per individual transaction",
        "Read activity is automatically routed to the secondary replica for load balancing",
      ],
      correct: 1,
    },
    {
      q: "Automatic failover in an Always On AG requires what conditions to be met?",
      a: [
        "Asynchronous commit configured between at least three replicas in the topology",
        "Synchronous commit and SYNCHRONIZED state on the chosen failover target replica",
        "Read-intent routing enabled and tested between all configured replicas in the AG",
        "The Distributed Transaction Coordinator (MSDTC) running on every participating node",
      ],
      correct: 1,
    },
    {
      q: "What is the AG listener in an Always On Availability Group configuration?",
      a: [
        "A SQL Browser service plugin that translates AG names into individual replica names",
        "An equivalent of a client-side SQL alias defined in cliconfg on every workstation",
        "An audit logging feature that captures every replica role transition into msdb",
        "A virtual network name with one or more IPs that clients use instead of a node name",
      ],
      correct: 3,
    },
    {
      q: "Read-only routing requires the client connection string to contain what setting?",
      a: [
        "ApplicationName=Reader, used by the listener to detect read-intent connections",
        "MultiSubnetFailover=true only, which suffices for read-intent routing on its own",
        "Encrypt=true, which is required for any read-only routing to function at all",
        "ApplicationIntent=ReadOnly, which the listener checks before routing the connection",
      ],
      correct: 3,
    },
    {
      q: "When is MultiSubnetFailover=true recommended on an AG client connection?",
      a: [
        "Whenever the AG listener has IP addresses configured in multiple subnets",
        "Whenever transparent data encryption is enabled on databases in the AG",
        "Whenever the replicas use TDE certificates copied across the participating nodes",
        "Whenever encryption-at-rest is required by compliance for the listener traffic",
      ],
      correct: 0,
    },
    {
      q: "What is the maximum number of replicas allowed in an AG on modern SQL Enterprise?",
      a: [
        "2 replicas, one primary and one secondary used for synchronous failover only",
        "5 replicas, with one primary and four secondaries supporting various roles",
        "9 replicas, including the primary plus up to 8 secondaries across the cluster",
        "16 replicas, available only with distributed AG configurations across clusters",
      ],
      correct: 2,
    },
    {
      q: "Which underlying Windows feature does a traditional Always On AG depend on?",
      a: [
        "Windows Search Service, which indexes log file changes for replication purposes",
        "Windows Server Failover Clustering (WSFC), or cluster-less variants since 2017",
        "Hyper-V virtualization, providing the live-migration foundation under each node",
        "Active Directory Federation Services, which authenticates the replicas to each other",
      ],
      correct: 1,
    },
    {
      q: "A secondary replica in 'NOT SYNCHRONIZING' state usually indicates what condition?",
      a: [
        "The log shipping send queue has grown past the configured warning threshold",
        "Data movement is suspended on that database, either manually or due to error",
        "The TDE certificates are missing from the secondary and need to be reinstalled",
        "Synchronous commit has acknowledged and the secondary is now fully caught up",
      ],
      correct: 1,
    },
    {
      q: "Which statement is FALSE about backups on Always On AG secondaries?",
      a: [
        "COPY_ONLY full backups can be offloaded to a secondary replica to reduce primary load",
        "Backup preference is configurable per AG so backups land on a chosen replica",
        "Log backups can run on a secondary replica when the backup preference is configured",
        "Differential backups on a secondary replica are supported just like on the primary",
      ],
      correct: 3,
    },
  ],

  // Jamaica — Replication
  "388": [
    {
      q: "Transactional replication uses which agent to read the publisher's transaction log?",
      a: [
        "Snapshot Agent, which builds initial copies of the published articles only",
        "Log Reader Agent, which scans committed log records and writes to distribution",
        "Distribution Agent, which delivers commands from distribution to the subscribers",
        "Merge Agent, which reconciles changes between merge publishers and subscribers",
      ],
      correct: 1,
    },
    {
      q: "Which replication type best supports many disconnected subscribers that all make changes?",
      a: [
        "Snapshot replication, which periodically reapplies a full copy to each subscriber",
        "Transactional replication, which streams committed changes in near real time",
        "Merge replication, which uses triggers and a rowguid column to track local edits",
        "Peer-to-peer replication, which assumes mostly partitioned writes between nodes",
      ],
      correct: 2,
    },
    {
      q: "What does the Distributor database hold in a SQL Server replication topology?",
      a: [
        "User data only, acting as a hot standby copy of the publisher database content",
        "Audit logs of every changed row at every subscriber across the entire topology",
        "Backups of every subscriber, used to restore them when they fall too far behind",
        "Replication metadata, undelivered commands, and detailed agent history information",
      ],
      correct: 3,
    },
    {
      q: "Peer-to-peer transactional replication is primarily designed to provide what?",
      a: [
        "Low-latency near-real-time updates across multiple writable nodes with partitioned writes",
        "Conflict resolution using configurable priority columns at each peer replica node",
        "Bidirectional replication using the merge agent and trigger-based change tracking",
        "Reporting-only secondaries that aggregate data for read-mostly analytical workloads",
      ],
      correct: 0,
    },
    {
      q: "When is snapshot replication the best fit for a workload?",
      a: [
        "When data changes constantly and there is very low tolerance for latency between sites",
        "When you need second-by-second propagation of changes across a global topology",
        "When disconnected subscribers need to make updates that propagate back to the publisher",
        "When the dataset is small enough to periodically ship and latency is acceptable",
      ],
      correct: 3,
    },
    {
      q: "What is a common 'gotcha' when changing the schema of a published article?",
      a: [
        "DDL changes like ALTER TABLE ADD COLUMN require coordination; some are unsupported by default",
        "DDL changes are completely blocked once any article on the table is published anywhere",
        "DDL changes are automatically propagated to subscribers via the merge replication agent",
        "Any schema change always forces a full snapshot reinitialization for that publication",
      ],
      correct: 0,
    },
    {
      q: "Latency between publisher and subscriber in transactional replication is most influenced by:",
      a: [
        "The MAXDOP server setting configured on the subscriber-side SQL Server instance",
        "Log Reader Agent and Distribution Agent throughput along the replication path",
        "The size of the TempDB version store on the publisher during peak write activity",
        "The number of nonclustered indexes defined on the published article at the publisher",
      ],
      correct: 1,
    },
    {
      q: "Which replication type adds a rowguid column to published tables and uses triggers?",
      a: [
        "Snapshot replication, which depends on a full periodic copy and bcp-style load",
        "Transactional replication, which reads the log via the log reader agent only",
        "Merge replication, which adds rowguid columns and uses triggers for change tracking",
        "Peer-to-peer replication, which works similarly to transactional with extra metadata",
      ],
      correct: 2,
    },
    {
      q: "What are 'tracer tokens' used for in SQL Server replication?",
      a: [
        "Encrypting replicated commands as they travel between the publisher and subscriber",
        "Forcing the snapshot agent to re-snapshot a publication when subscribers fall behind",
        "Tagging individual rows uniquely so conflicts can be deterministically resolved later",
        "Measuring end-to-end latency through the replication topology from publisher to subscriber",
      ],
      correct: 3,
    },
    {
      q: "Which statement is FALSE about SQL Server replication and indexed views?",
      a: [
        "Indexed views can be published as articles in a transactional replication topology",
        "Replication can rebuild nonclustered indexes during the initial snapshot delivery",
        "Replication uses the indexed view's base tables transparently for the subscribers",
        "Replication ignores nonclustered indexes entirely on the published articles always",
      ],
      correct: 3,
    },
  ],

  // Trinidad and Tobago — Database mirroring (legacy) and Log Shipping
  "780": [
    {
      q: "At what level is SQL Server database mirroring configured?",
      a: [
        "At the server instance level, mirroring every user database on the instance",
        "At the database level, with each database mirrored individually to its partner",
        "At the filegroup level, mirroring only chosen filegroups across the partners",
        "At the schema level, mirroring only specific schemas inside a single database",
      ],
      correct: 1,
    },
    {
      q: "Log shipping is essentially which technique under the hood?",
      a: [
        "Continuous block-level disk replication of the data file pages across instances",
        "Scheduled .trn backup, file copy, and restore WITH STANDBY/NORECOVERY rotation",
        "Streaming HTTP/2-based replication of transaction log records over the network",
        "Page-level mirroring at the buffer-pool layer, similar to database mirroring",
      ],
      correct: 1,
    },
    {
      q: "A log-shipped secondary database in STANDBY mode behaves how between restores?",
      a: [
        "Writable, accepting application updates between successive log restores at the secondary",
        "Identical to a snapshot replica, exposing the data as a static point-in-time view",
        "Read-only between restores, and offline during each restore as logs are applied",
        "Synchronously committed, with the primary blocked until the secondary acknowledges",
      ],
      correct: 2,
    },
    {
      q: "Adding a 'witness' server to a mirroring session enables what behavior?",
      a: [
        "Asynchronous mode failover, enabling automatic failover without log block ack",
        "Multi-database failover so that several mirrored databases fail over together",
        "Automatic failover when the database is mirrored in high-safety synchronous mode",
        "Snapshot isolation semantics across both replicas for read-mostly workloads",
      ],
      correct: 2,
    },
    {
      q: "High-performance mode in database mirroring means which exact configuration?",
      a: [
        "Synchronous commit configured with a witness server arbitrating failover decisions",
        "Read-only secondary, with the mirror exposed for reporting and BI use cases",
        "Synchronous commit with no witness, allowing only manual failover by an administrator",
        "Asynchronous commit with no witness and no automatic failover, Enterprise-only feature",
      ],
      correct: 3,
    },
    {
      q: "Which statement is TRUE comparing log shipping to database mirroring?",
      a: [
        "Log shipping has a tighter RPO than synchronous database mirroring under heavy load",
        "Both technologies require a witness instance to operate in any supported mode",
        "Database mirroring supports multiple mirrors per principal in standard editions",
        "Log shipping is per-database, doesn't auto-failover, and supports multiple secondaries",
      ],
      correct: 3,
    },
    {
      q: "A common reason organizations still keep log shipping in production today is:",
      a: [
        "It synchronously commits with the primary, providing a zero RPO for committed work",
        "It supports read-write secondaries that accept user updates between log applies",
        "It's the only DR option available on Standard Edition without Always On AGs",
        "It requires no extra disk space because it shares the primary's storage directly",
      ],
      correct: 2,
    },
    {
      q: "Database mirroring's deprecation status in modern SQL Server means what exactly?",
      a: [
        "It is supported only on Standard edition now, with Enterprise customers steered toward FCIs",
        "It is still fully supported but limited to a single mirror running in high-safety mode only",
        "It is deprecated and slated for removal, with AlwaysOn Failover Cluster Instances as the path",
        "It is deprecated; Always On Availability Groups are the recommended replacement going forward",
      ],
      correct: 3,
    },
    {
      q: "Which server runs the 'copy' job in a typical SQL Server log shipping setup?",
      a: [
        "The primary server, pushing backup files to the secondary's local file share",
        "A central distributor instance shared across all log shipping configurations",
        "Only the monitor server, which centralizes all copy and restore job execution",
        "The secondary server, which pulls the backup files from the shared backup folder",
      ],
      correct: 3,
    },
    {
      q: "Which scenario can break log shipping silently if it isn't carefully managed?",
      a: [
        "An out-of-band log backup on the primary that interrupts the unbroken log chain",
        "Routine index rebuilds running on a maintenance schedule against the database",
        "FULL backups on the primary, since they do not affect the underlying log chain",
        "Running DBCC CHECKDB regularly to verify physical and logical database integrity",
      ],
      correct: 0,
    },
  ],

  // Bahamas — Backup/restore strategies
  "044": [
    {
      q: "What exactly does a differential backup contain in SQL Server?",
      a: [
        "Every change made since the last transaction-log backup completed successfully",
        "Every change made since the last full or last differential backup was taken",
        "Only the data extents changed since the most recent full backup base time",
        "Only the data extents changed since the most recent differential backup time",
      ],
      correct: 2,
    },
    {
      q: "Which backup type does NOT affect the differential base in SQL Server?",
      a: [
        "A standard full backup, which always resets the differential base going forward",
        "A standard differential backup, which captures changes since the prior base full",
        "A copy-only full backup, which captures data but leaves the differential base intact",
        "A file or filegroup backup, which affects the differential base for its scope",
      ],
      correct: 2,
    },
    {
      q: "Under the SIMPLE recovery model, which statement is TRUE about backups?",
      a: [
        "Copy-only log backups are still permitted as long as a full backup base exists",
        "Tail-log backups remain available so an in-flight failure can be recovered to crash time",
        "Log truncation is automatic at checkpoint, so log backups are not supported",
        "Differential backups must be taken under copy-only mode to avoid breaking the chain",
      ],
      correct: 2,
    },
    {
      q: "When is the BULK_LOGGED recovery model the best fit for a workload?",
      a: [
        "When you need second-precision point-in-time recovery for all DML operations equally",
        "When running large bulk loads with minimal logging while still taking log backups",
        "When you want the database to maintain zero log growth across heavy workloads",
        "When the SQL Server installation is on Standard Edition and lacks Enterprise features",
      ],
      correct: 1,
    },
    {
      q: "Backup compression in modern SQL Server Enterprise/Standard primarily does what?",
      a: [
        "Encrypts the backup data on disk using a randomly generated symmetric session key",
        "Reduces the backup file size and often speeds the backup at the cost of more CPU",
        "Requires Transparent Data Encryption to be enabled on the source user database",
        "Disables backup-level checksum validation to make the compression cheaper to run",
      ],
      correct: 1,
    },
    {
      q: "A copy-only log backup is mainly useful for what purpose?",
      a: [
        "Truncating the transaction log explicitly so it shrinks during quiet maintenance windows",
        "Encrypting the transaction log so a sysadmin cannot read the raw backup contents",
        "Re-basing the differential backup chain so the next differential is small and fast",
        "Taking an out-of-band log capture without altering the differential or log chain semantics",
      ],
      correct: 3,
    },
    {
      q: "Restoring a database WITH NORECOVERY leaves it in which state afterward?",
      a: [
        "ONLINE state, available for queries with no further restore steps required",
        "RESTORING state, ready for further log or differential restores to be applied",
        "EMERGENCY state, allowing only the database owner to query for repair purposes",
        "SUSPECT state, indicating that the engine could not bring the database online",
      ],
      correct: 1,
    },
    {
      q: "Recovery Point Objective (RPO) is most directly limited by what aspect of the backup plan?",
      a: [
        "Whether backup compression is enabled on the backups taken at the primary instance",
        "Whether BACKUP ... WITH CHECKSUM is being used to verify the integrity of pages",
        "The total size of the tempdb database on the SQL Server instance being protected",
        "How frequently log backups are taken (in FULL recovery) or full/diff cycles elsewhere",
      ],
      correct: 3,
    },
    {
      q: "BACKUP DATABASE ... WITH CHECKSUM does what during the backup operation?",
      a: [
        "Verifies page checksums while reading and adds a backup-level integrity checksum",
        "Encrypts the backup output file using the database master key transparently",
        "Forces TDE certificates and keys to rotate before each backup operation runs",
        "Splits the backup output across mirrored backup devices for parallel performance",
      ],
      correct: 0,
    },
    {
      q: "Why is a tail-log backup critical after a primary database failure?",
      a: [
        "It restores the database to the most recent committed transaction after a failure",
        "It speeds up the restore process by reducing how much log replay is required afterward",
        "It re-bases the differential backup chain so the next differential remains small",
        "It allows you to switch the failed database to the SIMPLE recovery model on restore",
      ],
      correct: 0,
    },
  ],

  // Barbados — Point-in-time recovery
  "052": [
    {
      q: "Point-in-time recovery requires which recovery model plus continuous log backups?",
      a: [
        "SIMPLE recovery model, which truncates the log automatically at every checkpoint event",
        "FULL recovery model (or BULK_LOGGED with caveats around minimally-logged ranges)",
        "RAW recovery model, intended for restoring physical disk images at the file level",
        "BACKUP recovery model, used internally during the active phase of a restore operation",
      ],
      correct: 1,
    },
    {
      q: "What is the correct sequence for performing a point-in-time recovery in SQL Server?",
      a: [
        "Differential backup first, followed by the full backup, then the transaction logs",
        "Full backup first, then all the transaction log backups, then the latest differential",
        "Full backup, then the latest differential, then subsequent logs WITH NORECOVERY, then STOPAT",
        "Tail-log backup first, then the full backup, then all subsequent logs in order",
      ],
      correct: 2,
    },
    {
      q: "The STOPAT option is specified during which operation in a PITR sequence?",
      a: [
        "On RESTORE DATABASE only, since the data file restore controls the stopping moment",
        "During CHECKPOINT, which marks the boundary at which subsequent logs can be applied",
        "On BACKUP LOG, which writes the stopping moment metadata into the log backup file",
        "On RESTORE LOG (or RESTORE DATABASE WITH STOPAT for the underlying tail-log restore)",
      ],
      correct: 3,
    },
    {
      q: "If a log backup file is missing in the middle of your backup chain, what happens?",
      a: [
        "The chain skips the missing file automatically and continues with the next available one",
        "You can only restore up to the end of the last continuous chain segment available",
        "Point-in-time recovery still works because differential backups cover any chain gap",
        "The differential backup automatically reconstructs the missing log file content",
      ],
      correct: 1,
    },
    {
      q: "What is the BULK_LOGGED recovery model's main caveat for point-in-time recovery?",
      a: [
        "Tail-log backups do not exist under BULK_LOGGED and cannot be taken at all",
        "Transaction log backups become entirely unrestorable under the BULK_LOGGED model",
        "You cannot restore to a point in the middle of a minimally-logged bulk operation",
        "Only FULL recovery model is supported for any kind of point-in-time restore at all",
      ],
      correct: 2,
    },
    {
      q: "Which command performs the final restore step that brings the database back online after PITR?",
      a: [
        "ALTER DATABASE ... SET ONLINE, which fails if recovery state hasn't completed first",
        "DBCC CHECKDB which validates physical integrity rather than completing recovery",
        "RESTORE DATABASE ... WITH RECOVERY rolls forward, rolls back, and brings it online",
        "BACKUP LOG ... WITH NORECOVERY, which is taken from the source rather than the target",
      ],
      correct: 2,
    },
    {
      q: "A tail-log backup uses which option to handle a damaged data file scenario?",
      a: [
        "WITH SKIP, which bypasses validation of the existing backup file headers entirely",
        "WITH NO_TRUNCATE, which allows the log to be backed up even when data files are damaged",
        "WITH FORMAT, which overwrites any existing backup media without preserving the old data",
        "WITH INIT, which initializes the backup device but doesn't help with damaged files",
      ],
      correct: 1,
    },
    {
      q: "Which statement is FALSE about SQL Server point-in-time recovery?",
      a: [
        "You need an unbroken transaction log chain back to the chosen full backup base point",
        "You can pick any specific time between two adjacent log backup files for the stop point",
        "STOPATMARK lets you stop recovery at a previously named transaction mark in the log",
        "The STOPAT clause rolls forward only fully checkpointed transactions before the stop time",
      ],
      correct: 3,
    },
    {
      q: "Marked transactions are useful in point-in-time recovery for what kind of scenario?",
      a: [
        "Stopping recovery just before a known logical change spanning multiple databases together",
        "Skipping dirty pages during recovery so the restore completes faster than usual",
        "Disabling autocommit on the user database during the recovery operation itself",
        "Recovering despite log files being missing from the middle of the backup chain",
      ],
      correct: 0,
    },
    {
      q: "What does restoring a differential before continuing with log restores accomplish?",
      a: [
        "Speeds up the recovery by starting from a closer base than the full backup alone",
        "Is forbidden, because differentials and logs cannot be combined in a single restore",
        "Resets the log chain, requiring you to start a new chain from the next full backup",
        "Requires the NOREDO option to skip redo phase processing during the restore step",
      ],
      correct: 0,
    },
  ],

  // Saint Lucia — TDE and TLS
  "662": [
    {
      q: "Which artifacts does Transparent Data Encryption (TDE) encrypt at rest?",
      a: [
        "Only the data pages of the user database, leaving the transaction log unencrypted",
        "Only the data file headers, which contain page maps and allocation metadata",
        "Only the backup files written from the database, leaving live files unprotected",
        "Data and log files, plus tempdb (forced) and backups of the protected database",
      ],
      correct: 3,
    },
    {
      q: "What is the correct key hierarchy that protects a TDE-encrypted database?",
      a: [
        "Database encryption key only, stored unencrypted in the data file header for performance",
        "Database encryption key → certificate → database master key, with no service-level root",
        "Service master key → database master key → certificate → database encryption key",
        "Windows DPAPI directly encrypts the DEK without any SQL Server key infrastructure",
      ],
      correct: 2,
    },
    {
      q: "Losing the certificate that protects the database encryption key results in what outcome?",
      a: [
        "The database falls back to read-only mode automatically until a new key is installed",
        "Backups become permanently unrestorable on other SQL Server instances without the certificate",
        "The keys regenerate automatically from the service master key during the next restart",
        "Auto-decryption kicks in using a built-in default key shipped with SQL Server itself",
      ],
      correct: 1,
    },
    {
      q: "What threat does Transparent Data Encryption (TDE) actually protect against?",
      a: [
        "An attacker stealing the .mdf, .ldf, or .bak files and reading them on another machine",
        "A privileged DBA reading sensitive data values through standard T-SQL SELECT statements",
        "SQL injection attacks that succeed by crafting malicious user-supplied input strings",
        "Network sniffing of TDS packets containing query results in transit between client and server",
      ],
      correct: 0,
    },
    {
      q: "What does TLS protect when used with a SQL Server connection?",
      a: [
        "The data at rest on the server's storage subsystem and any tape backup devices",
        "Only the backup files written to disk during the backup operation against the database",
        "Only the tempdb database, while user database queries remain unencrypted in transit",
        "The connection wire (TDS protocol traffic) between the client and the server endpoint",
      ],
      correct: 3,
    },
    {
      q: "Force Encryption = Yes (server-side) means what for incoming client connections?",
      a: [
        "Logins are hashed using a stronger algorithm than the default version of SQL Server uses",
        "Backups written by the SQL Server service are TLS-encrypted before being stored to disk",
        "All client connections must use TLS, regardless of the individual client's encryption setting",
        "Database files are encrypted at rest using the same key material that protects the connection",
      ],
      correct: 2,
    },
    {
      q: "What typically happens when you enable TDE on an existing user database?",
      a: [
        "Pages are encrypted immediately and atomically, with the database briefly offline during the process",
        "Tempdb is rebuilt instantly from scratch to accommodate the new encryption requirements",
        "The database must be taken offline for hours while every page is rewritten with encryption",
        "A background encryption scan runs while queries continue working against the database",
      ],
      correct: 3,
    },
    {
      q: "Which statement is TRUE about TDE-encrypted backups and backup compression historically?",
      a: [
        "TDE-encrypted backups compress poorly because the data is already pseudo-random after encryption",
        "Backup compression always doubles the size of TDE-encrypted backups compared to plaintext",
        "TDE forces backups to be written to disk only, with tape and URL targets being unsupported",
        "TDE always implies that backup encryption is enabled with the same TDE certificate by default",
      ],
      correct: 0,
    },
    {
      q: "EKM or Azure Key Vault integration for TDE allows what to happen?",
      a: [
        "Storing the asymmetric key that protects the DEK in an external HSM or Key Vault",
        "Encrypting only nonclustered indexes while leaving clustered indexes unencrypted",
        "Encrypting tempdb without enabling TDE on any user databases in the instance",
        "Eliminating the need for TLS by encrypting connections via the external key vault",
      ],
      correct: 0,
    },
    {
      q: "How does Always Encrypted differ fundamentally from Transparent Data Encryption?",
      a: [
        "Always Encrypted only protects the network connection rather than any stored or in-memory data",
        "Always Encrypted is just a friendly marketing name for TDE without any technical difference",
        "TDE encrypts at rest server-side; Always Encrypted encrypts column values client-side so the server never sees plaintext",
        "Always Encrypted requires the SIMPLE recovery model to function correctly on the database",
      ],
      correct: 2,
    },
  ],

  // Grenada — DDM and RLS
  "308": [
    {
      q: "How does Dynamic Data Masking (DDM) hide column values from unprivileged users?",
      a: [
        "By encrypting the stored column values on disk with a key controlled by the DBA team",
        "By forcing TLS so the data is only readable when the entire connection is encrypted",
        "By dropping the underlying columns from the table and replacing them with computed substitutes",
        "By rewriting the SELECT projection output for users who lack UNMASK permission",
      ],
      correct: 3,
    },
    {
      q: "Why is DDM NOT considered a hard security boundary in SQL Server?",
      a: [
        "It only obfuscates SELECT projections; a creative WHERE or JOIN can infer the underlying values",
        "It encrypts the data but uses a very weak symmetric algorithm that is easily broken in practice",
        "It applies only to writes, leaving reads of underlying data unprotected against any unprivileged user",
        "It runs entirely on the client driver, where any attacker can patch the binary to bypass it easily",
      ],
      correct: 0,
    },
    {
      q: "What mechanism does Row-Level Security (RLS) in SQL Server use to filter rows?",
      a: [
        "An AFTER SELECT trigger that removes unauthorized rows from the result set after retrieval",
        "A predicate function attached to a security policy bound to the underlying table object",
        "A computed column that evaluates per row and returns null for rows the user can't see",
        "An indexed view that pre-filters the rows the user can query for their session identity",
      ],
      correct: 1,
    },
    {
      q: "Filter predicates in Row-Level Security apply to which operations?",
      a: [
        "Triggers only, with the predicate firing once per row inside the trigger's execution context",
        "INSERT only, with the predicate evaluated against the candidate row before allowing the insert",
        "SELECT, UPDATE, and DELETE silently, with disallowed rows simply not appearing in the result",
        "Schema operations only, controlling who can ALTER objects on the protected base table itself",
      ],
      correct: 2,
    },
    {
      q: "What do block predicates in Row-Level Security do, in contrast to filter predicates?",
      a: [
        "Silently filter rows out of result sets just like filter predicates do but only for INSERT operations",
        "Apply only to SELECT statements, hiding rows from result sets without raising any error to the caller",
        "Are deprecated and replaced entirely by the newer policy-based security model in modern versions",
        "Throw an error on AFTER INSERT/UPDATE/DELETE when an affected row violates the predicate definition",
      ],
      correct: 3,
    },
    {
      q: "What is the typical shape of an RLS predicate function definition?",
      a: [
        "An inline table-valued function returning a single column (e.g., 1 if the row is allowed)",
        "A scalar UDF that returns a bit value indicating whether the row should be visible to the user",
        "A stored procedure that filters the result set inside its body and returns it to the caller",
        "A CLR aggregate function that combines all visible row values into a single allowed-rows mask",
      ],
      correct: 0,
    },
    {
      q: "Dynamic Data Masking includes all the following functions EXCEPT which one?",
      a: [
        "default(), which substitutes a fixed dummy value appropriate to the underlying column's type",
        "email(), which masks an email address while preserving the first letter and the domain suffix",
        "phone(), which masks a phone number while preserving the trailing four digits of the number",
        "partial(prefix, padding, suffix), which preserves a prefix and suffix with custom padding between",
      ],
      correct: 2,
    },
    {
      q: "To whom is UNMASK permission granted in a Dynamic Data Masking configuration?",
      a: [
        "Schemas only, granting the unmask permission collectively to every object under that schema",
        "Any role that already has the VIEW DEFINITION permission on the table's metadata definition",
        "TLS-encrypted connections only, with unmask granted dynamically when the connection is encrypted",
        "Principals (users or roles) so that they see the actual stored values rather than masked output",
      ],
      correct: 3,
    },
    {
      q: "Which statement is FALSE about Row-Level Security performance characteristics?",
      a: [
        "RLS predicate functions are inlined into the query plan rather than evaluated row-by-row in scalar form",
        "Indexes that support the predicate's filter columns matter substantially for overall query performance",
        "RLS always disables parallelism on any query that touches a table protected by a security policy",
        "Complex predicate functions can hurt large scans because they evaluate per row over many input rows",
      ],
      correct: 2,
    },
    {
      q: "How does Dynamic Data Masking apply to a user who is a member of the db_owner role?",
      a: [
        "They see the masked output by default, exactly as any unprivileged regular user would see it",
        "They see actual values because db_owner is treated as having UNMASK permission implicitly",
        "They cannot query the protected table at all because db_owner is excluded from DDM access",
        "They see only NULLs in the masked columns instead of either masked or unmasked actual values",
      ],
      correct: 1,
    },
  ],

  // Saint Vincent and the Grenadines — SSIS
  "670": [
    {
      q: "What are the two top-level designers inside an SSIS package?",
      a: [
        "Control Flow designer and Data Flow designer, each with its own toolbox of components",
        "Control Flow designer and Event Handlers designer, sharing a single component toolbox",
        "Package Explorer designer and Data Flow designer, used together to lay out the package",
        "Connection Manager designer and Pipeline designer, used to wire sources and transformations",
      ],
      correct: 0,
    },
    {
      q: "What does an SSIS Data Flow Task consist of internally?",
      a: [
        "Containers and break points that control the order of execution within the package itself",
        "Sources, transformations, and destinations connected by paths that carry buffers of rows along",
        "Variables and parameters only, used to drive expressions evaluated by the package at runtime",
        "Foreach loops over result sets, used to iterate over rows one at a time per loop iteration",
      ],
      correct: 1,
    },
    {
      q: "What characterizes a synchronous transformation in SSIS?",
      a: [
        "It always blocks the entire pipeline until every input row has arrived at the transformation",
        "It reorders all input rows according to a sort key supplied by the package configuration",
        "It passes rows one-by-one in the same buffer (e.g., Derived Column or Conditional Split)",
        "It requires a staging table on disk to materialize all rows before producing any output rows",
      ],
      correct: 2,
    },
    {
      q: "Which transformation is a classic example of a 'fully blocking' transformation in SSIS?",
      a: [
        "Sort or Aggregate, both of which must see all input rows before producing any output",
        "Lookup, which holds reference rows in cache but emits output row-by-row from inputs",
        "Multicast, which fans out the same input rows to several downstream output branches at once",
        "Row Count, which simply counts rows flowing through and passes them through unchanged",
      ],
      correct: 0,
    },
    {
      q: "What does the SSIS catalog (SSISDB) store on the server?",
      a: [
        "Deployed projects, environments, parameters, and the historical execution log entries",
        "Encrypted backups of the source packages stored separately from the runtime database",
        "User data copied from source systems, acting as a staging database for ETL transformations",
        "Connection strings only, with packages themselves continuing to be deployed to the file system",
      ],
      correct: 0,
    },
    {
      q: "How does the project deployment model differ from the older package deployment model in SSIS?",
      a: [
        "It supports only a single package per deployment, removing project-level grouping entirely",
        "It has been formally deprecated in favor of the older single-package deployment model",
        "It deploys an entire project (.ispac) with shared parameters and environments together",
        "It works only when SQL Server is hosted in Azure rather than on a self-managed server",
      ],
      correct: 2,
    },
    {
      q: "What capability do environments in SSISDB primarily provide?",
      a: [
        "Switching connection strings and parameters at runtime without redeploying packages",
        "Cross-instance replication of every package deployment to enable horizontal scale-out",
        "OAuth-based authentication of packages against external REST APIs accessed during execution",
        "Schema validation of every source row against an external schema registry at execution time",
      ],
      correct: 0,
    },
    {
      q: "What is the default cache mode for an SSIS Lookup transformation?",
      a: [
        "No cache: each input row triggers a fresh database round-trip via the connection at runtime",
        "Distributed cache: the reference set is held in an external store such as Redis or Memcached",
        "Partial cache: reference rows are cached lazily and evicted on demand as new ones arrive",
        "Full cache: all reference rows are loaded into memory up-front before the data flow starts",
      ],
      correct: 3,
    },
    {
      q: "Which statement is FALSE about SSIS performance tuning techniques?",
      a: [
        "Adjusting DefaultBufferMaxRows and DefaultBufferSize materially affects pipeline throughput",
        "Avoiding fully blocking transformations helps the pipeline stream rows rather than buffering them",
        "Increasing the SQL Server MAXDOP setting has no effect on the SSIS data flow runtime",
        "Reducing logging verbosity on the package execution can improve overall pipeline throughput",
      ],
      correct: 2,
    },
    {
      q: "Older SSIS package configurations were largely replaced by which feature in modern SSIS?",
      a: [
        "Windows group policy settings that override package values at the operating system level",
        "Excel-based parameter sheets stored on file shares alongside the deployed packages",
        "Parameters and environments under the project deployment model in modern SSIS releases",
        "PowerShell desired state configuration scripts that update parameters before each execution",
      ],
      correct: 2,
    },
  ],

  // Antigua and Barbuda — SSAS OLAP vs. Tabular
  "028": [
    {
      q: "Which storage engine technology underlies SSAS Tabular models in modern SQL Server?",
      a: [
        "xVelocity (VertiPaq) in-memory columnstore, compressing columns for fast aggregation",
        "B-tree on-disk storage similar to the SQL Server relational row-store engine internally",
        "Heap-only storage where rows are appended without any clustering or compression at all",
        "An in-RAM row-store using fixed-width slots optimized for transactional update patterns",
      ],
      correct: 0,
    },
    {
      q: "MDX is to SSAS Multidimensional as which language is to SSAS Tabular?",
      a: [
        "T-SQL, which queries the underlying relational source through DirectQuery exclusively",
        "LINQ, which is the standard query language for the Tabular processing layer at runtime",
        "MDX again, since SSAS Tabular silently translates MDX into Tabular operations internally",
        "DAX, which is the formula language used by Tabular models and Power BI alike",
      ],
      correct: 3,
    },
    {
      q: "Which statement is TRUE about classic SSAS Multidimensional cubes?",
      a: [
        "They aggregate data into measure groups along dimensions with hierarchies and members",
        "They use DAX exclusively for both calculated members and detailed querying needs",
        "They are deprecated and unsupported in any currently shipping SQL Server release line",
        "They run only when SSAS is hosted on Azure rather than on an on-premises Windows server",
      ],
      correct: 0,
    },
    {
      q: "What does DirectQuery mode in SSAS Tabular do at runtime?",
      a: [
        "Caches all data in memory using VertiPaq compression similar to import mode storage",
        "Operates in read-write mode, allowing user updates that propagate back to the source database",
        "Pulls all data from Azure Blob Storage on every query so the database is never touched",
        "Translates DAX expressions into source-database queries (e.g., T-SQL) at query time",
      ],
      correct: 3,
    },
    {
      q: "Calculation groups in Tabular help model authors with which kind of pattern?",
      a: [
        "Authoring time-intelligence and KPI variations without duplicating dozens of measures by hand",
        "Partitioning fact tables across multiple physical storage groups for horizontal scale-out",
        "Securing rows so different users see different subsets of the underlying detail data",
        "Backing up Tabular models incrementally so only changed partitions are written each time",
      ],
      correct: 0,
    },
    {
      q: "What exactly are aggregations in SSAS Multidimensional cubes?",
      a: [
        "Pre-computed roll-up values stored in the cube that satisfy queries faster than full scans",
        "Dynamic calculations only, recomputed from leaf measure values on every individual query",
        "A feature that was disabled in SQL Server 2019 and later versions of SSAS Multidimensional",
        "The exact same concept as partitions, just under a different name in newer documentation",
      ],
      correct: 0,
    },
    {
      q: "How is row-level security enforced in SSAS Tabular models?",
      a: [
        "Via RLS predicate functions defined inside the source SQL Server database directly",
        "Via roles that include DAX filter expressions over members of the Tabular model",
        "Via Active Directory group membership only, with no DAX filters allowed on roles",
        "Via fixed permission lists baked into the cube definition at deployment time only",
      ],
      correct: 1,
    },
    {
      q: "Which statement is FALSE comparing SSAS Tabular and SSAS Multidimensional?",
      a: [
        "Tabular generally wins on developer productivity for modern Power BI-style BI workloads",
        "Multidimensional handles deep parent-child hierarchies more naturally than Tabular does",
        "Tabular tends to outperform Multidimensional on distinct-count measures over large fact tables",
        "Multidimensional supports MDX cube scripts and named sets for advanced calculation work",
      ],
      correct: 2,
    },
    {
      q: "What are SSAS Tabular partitions primarily useful for?",
      a: [
        "Faster incremental processing of newer data ranges without reprocessing the entire table",
        "Reducing memory consumption of cold data by serving it via DirectQuery while hot stays in-memory",
        "Both of the above are valid drivers for partitioning a Tabular model in production",
        "Encrypting individual ranges of data with different keys for compliance separation",
      ],
      correct: 2,
    },
    {
      q: "VertiPaq column compression performs best on columns matching which characteristic?",
      a: [
        "Columns with high cardinality and random values that resist dictionary encoding entirely",
        "Columns stored inside heap tables without any sorted structure at the source level",
        "Columns containing many NULLs only, since NULL handling is independent of compression",
        "Columns with low cardinality and sort order that enables effective run-length encoding",
      ],
      correct: 3,
    },
  ],

  // Dominica — SSRS
  "212": [
    {
      q: "In which file format are SSRS reports authored and stored?",
      a: [
        ".rpt files via Crystal Reports, exported and deployed to the SSRS report server",
        ".rdl files via Report Builder or SSDT, deployed to the SQL Server Reporting Services catalog",
        ".dbml files generated by LINQ to SQL designer and consumed by the report server runtime",
        ".pbix files compiled from Power BI Desktop and deployed via the on-premises gateway",
      ],
      correct: 1,
    },
    {
      q: "SSRS supports rendering reports to all the following formats EXCEPT which one?",
      a: [
        "PDF, suitable for printing and archiving the rendered report content in a portable layout",
        "Excel (.xlsx) format, allowing the consumer to manipulate the data after report delivery",
        "Markdown (.md), produced by the report server's built-in plain-text rendering extension",
        "Word (.docx), allowing report consumers to edit the rendered output in a familiar editor",
      ],
      correct: 2,
    },
    {
      q: "What does 'cascading parameters' mean in SSRS report design?",
      a: [
        "Parameters are stored using cascading style sheets that determine which inputs are visible to users",
        "Parameters override one another based on cascading priority lists configured in the report header",
        "One parameter's available values dynamically depend on another parameter's selection at runtime",
        "Parameter values automatically cascade across all related reports deployed to the same SSRS folder",
      ],
      correct: 2,
    },
    {
      q: "What do SSRS subscriptions allow you to do?",
      a: [
        "Schedule or event-drive report delivery to recipients via email or file share destinations",
        "User-driven web subscriptions only, with no ability to deliver via email or file share targets",
        "Real-time streaming of report renderings to subscribed users as the data changes underneath",
        "Expose reports as OData feeds that downstream systems can consume programmatically over HTTP",
      ],
      correct: 0,
    },
    {
      q: "How do SSRS snapshot reports differ from on-demand reports?",
      a: [
        "They run the dataset on every individual request, the same way on-demand reports execute always",
        "They are stored exclusively as PDFs on disk, regardless of which renderer the client requests",
        "They execute the dataset at a scheduled time and store the rendered content for later retrieval",
        "They skip parameter prompts entirely because snapshot reports cannot accept parameters at all",
      ],
      correct: 2,
    },
    {
      q: "Where are shared data sources stored in SSRS?",
      a: [
        "Inside each individual .rdl file, alongside the report definition that uses the data source",
        "On the report server, where they can be reused by many reports across multiple folders",
        "Inside the source database itself, registered as linked-server style metadata at the source",
        "Inside Active Directory, alongside other identity-related metadata for the report server",
      ],
      correct: 1,
    },
    {
      q: "What is a Tablix in SSRS, essentially?",
      a: [
        "A combined table/matrix region with row groups and column groups, used as a flexible data region",
        "A chart type designed for time-series data, similar to a line chart but with grouped categories",
        "A pivot-only data region that aggregates rows into columns based on a single grouping key value",
        "A subreport object that is embedded inside another report and shares its parameter context",
      ],
      correct: 0,
    },
    {
      q: "What do 'linked reports' in SSRS let you do?",
      a: [
        "Reuse a deployed report with different default parameters or different permissions per link",
        "Run reports against linked servers configured at the source SQL Server level for cross-database joins",
        "Drill through into Excel workbooks that are stored separately from the SSRS report catalog itself",
        "Combine multiple reports into a single .rdl file deployment unit packaged together at build time",
      ],
      correct: 0,
    },
    {
      q: "Power BI Report Server is positioned in Microsoft's BI lineup as which kind of product?",
      a: [
        "A drop-in replacement for SSRS that supports both .rdl reports and Power BI .pbix files together",
        "A pure OLAP engine that replaces SSAS Multidimensional and Tabular both at once for analysts",
        "A cloud-only Microsoft service that has no on-premises installation option for any customer",
        "An ETL tool for moving data from operational systems into the BI semantic models for reporting",
      ],
      correct: 0,
    },
    {
      q: "Which language flavor do SSRS expressions use at runtime?",
      a: [
        "C# code that runs in a sandboxed app domain hosted inside the SSRS report processing engine",
        "DAX expressions evaluated against the same engine that powers SSAS Tabular and Power BI",
        "Python scripts embedded into expressions and evaluated by an embedded Python interpreter",
        "VB.NET syntax for expressions, with built-in functions and access to custom .NET assemblies",
      ],
      correct: 3,
    },
  ],

  // Colombia — PolyBase
  "170": [
    {
      q: "What kinds of sources can PolyBase external tables be defined over via T-SQL queries?",
      a: [
        "Hadoop HDFS clusters and Hive warehouses, accessed via a Java-based bridge per instance",
        "CSV and Parquet files staged on the SQL Server's local data directories at defined paths",
        "SQL Server linked-server endpoints, providing a T-SQL facade over remote SQL Server instances",
        "Hadoop, Azure Blob, ADLS, S3, and other generic JDBC or ODBC-accessible data sources",
      ],
      correct: 3,
    },
    {
      q: "What does predicate pushdown in PolyBase actually do during query execution?",
      a: [
        "Filters are sent to the external source so that less data needs to be transferred back",
        "Predicates are stored in the SQL Server catalog for later use by the query optimizer",
        "Predicates are evaluated twice for safety, once on the source and once on the SQL Server side",
        "Filters are evaluated only on the SQL Server side after the full external dataset has been read",
      ],
      correct: 0,
    },
    {
      q: "Which objects are required to create an external table over Azure Blob/ADLS storage?",
      a: [
        "EXTERNAL DATA SOURCE, EXTERNAL FILE FORMAT, and DATABASE SCOPED CREDENTIAL objects",
        "A linked server, a login with credentials, and a remote table mapped to the external file",
        "A TDE certificate and a database master key, both signed by an enterprise certificate authority",
        "A Service Broker queue for the external store and a corresponding contract definition",
      ],
      correct: 0,
    },
    {
      q: "What does an EXTERNAL FILE FORMAT object define in a PolyBase configuration?",
      a: [
        "The credential used to authenticate to the external data source storage account",
        "The serializer (CSV, Parquet, ORC) and options like field terminator and compression",
        "The schedule on which the external data source is refreshed from the source system",
        "The replication route by which data from the external source is moved into SQL Server",
      ],
      correct: 1,
    },
    {
      q: "Which statement is TRUE when comparing PolyBase to traditional SQL Server linked servers?",
      a: [
        "Linked servers are the best choice for parallelized scans across huge external file datasets",
        "Linked servers natively support Parquet files via a built-in OLEDB provider on every SQL Server",
        "PolyBase always uses Microsoft Distributed Transaction Coordinator under the hood for transactions",
        "PolyBase is generally better for large-scale parallelized queries against file/big-data sources",
      ],
      correct: 3,
    },
    {
      q: "What was the purpose of a PolyBase scale-out group historically?",
      a: [
        "Multiple SQL Server compute nodes processing external data in parallel against the same source",
        "Only Azure-based scale-out, available exclusively in Azure SQL Database deployments at the time",
        "Replication of a master database to multiple PolyBase subscriber instances for redundancy",
        "Read-only secondaries used as read replicas of a primary SQL Server instance with PolyBase",
      ],
      correct: 0,
    },
    {
      q: "Parquet pushdown in PolyBase delivers benefits primarily by:",
      a: [
        "Decompressing Parquet files on the client SQL Server side rather than at the source store",
        "Always reading full Parquet files into tempdb before any filtering or projection occurs",
        "Column pruning combined with predicate pushdown, both of which reduce I/O significantly",
        "Disabling the source-side statistics so the optimizer relies only on local statistics objects",
      ],
      correct: 2,
    },
    {
      q: "Which statement is FALSE about PolyBase external tables?",
      a: [
        "You can join external tables with local SQL Server tables in a single T-SQL SELECT statement",
        "You can write new files via CETAS (CREATE EXTERNAL TABLE AS SELECT) on supported platforms",
        "They automatically update column statistics on the external data exactly like local heaps would",
        "They are defined to reference an EXTERNAL DATA SOURCE object that names the underlying store",
      ],
      correct: 2,
    },
    {
      q: "What did RESOURCE_MANAGER_LOCATION refer to when configuring PolyBase for Hadoop integration?",
      a: [
        "The YARN ResourceManager URI used to submit MapReduce-style work to the Hadoop cluster",
        "Azure Resource Manager endpoints, used to provision storage accounts for the PolyBase service",
        "The PolyBase worker URI on the SQL Server side that coordinates external query execution",
        "The Kerberos KDC URL that authenticated the PolyBase service account against the Hadoop cluster",
      ],
      correct: 0,
    },
    {
      q: "What happened to PolyBase's Hadoop connectivity in modern SQL Server releases?",
      a: [
        "It was replaced internally by linked servers that wrap the Hadoop cluster as a remote OLE DB source",
        "It became a strict requirement for every PolyBase installation regardless of the data source",
        "It was removed or deprecated in modern releases in favor of cloud object-store endpoints",
        "It became required for accessing Azure Blob storage even when no Hadoop cluster was involved",
      ],
      correct: 2,
    },
  ],

  // Venezuela — Query Store
  "862": [
    {
      q: "At what scope is Query Store enabled in SQL Server?",
      a: [
        "At the server level via sp_configure, with a single global Query Store across every database",
        "At the database level via ALTER DATABASE ... SET QUERY_STORE = ON for each database individually",
        "At the table level via WITH (QUERY_STORE = ON), so only chosen tables have their queries captured",
        "At the login level so administrators can opt-in only the most important user identities for capture",
      ],
      correct: 1,
    },
    {
      q: "Which kind of information is NOT captured by Query Store?",
      a: [
        "Plan history per query, including each distinct plan generated over time for the same query",
        "Runtime statistics (duration, CPU, logical reads) aggregated per plan and per time interval",
        "Wait statistics per query, available in newer SQL Server versions as part of Query Store",
        "Per-row deadlock graphs that record exactly which rows were involved in each deadlock event",
      ],
      correct: 3,
    },
    {
      q: "What does 'force plan' do when issued against a query in Query Store?",
      a: [
        "Pins a known-good plan so the optimizer reuses it for matching queries going forward",
        "Disables the optimizer entirely for the affected database for the rest of the engine session",
        "Always triggers a fresh statistics rebuild on every table referenced by the affected query plan",
        "Forces serial execution of the affected query regardless of MAXDOP settings on the server",
      ],
      correct: 0,
    },
    {
      q: "When does Query Store automatically enter OPERATION_MODE = READ_ONLY state?",
      a: [
        "When MAX_STORAGE_SIZE_MB is reached and the older data cannot be cleaned up fast enough",
        "When the tempdb database fills up and Query Store can no longer write its background buffers",
        "When the primary filegroup of the user database goes offline for any reason during the run",
        "When SNAPSHOT isolation is enabled on the database, which conflicts with Query Store internals",
      ],
      correct: 0,
    },
    {
      q: "Where is Query Store data physically stored in SQL Server?",
      a: [
        "Inside tempdb, in a special schema that is recreated on every SQL Server service restart",
        "Inside msdb, alongside the agent job history and the rest of the management metadata content",
        "Inside the user database itself, as a set of internal tables managed by the engine directly",
        "Inside master, so that the data is centrally accessible across every user database on the instance",
      ],
      correct: 2,
    },
    {
      q: "Automatic plan correction (SQL 2017+) uses Query Store data to do what?",
      a: [
        "Rebuild all indexes nightly based on the per-query reads recorded by Query Store recently",
        "Drop indexes that have not been used recently to free storage and reduce maintenance overhead",
        "Detect query plan regressions and re-force the previous plan automatically when one is found",
        "Auto-tune the SQL Server memory settings based on observed query memory grant patterns",
      ],
      correct: 2,
    },
    {
      q: "What does the 'Regressed Queries' view in Query Store typically display to administrators?",
      a: [
        "Queries whose recent execution metrics are worse than the metrics from a chosen baseline period",
        "All queries that are currently being blocked by another long-running session at the time of viewing",
        "Queries that are missing indexes according to the missing index DMV recommendations on the server",
        "Queries that were canceled by their callers before they could finish executing successfully at runtime",
      ],
      correct: 0,
    },
    {
      q: "Forced plans in Query Store survive all of the following EXCEPT:",
      a: [
        "Restart of the SQL Server service, after which the forced plan is reloaded from Query Store",
        "DBCC FREEPROCCACHE, since Query Store reapplies the force as soon as the plan is recompiled",
        "Statistics updates that invalidate the plan and prevent it from being reused even when forced",
        "All of the above survive force; only invalidation that actually prevents reuse breaks the force",
      ],
      correct: 3,
    },
    {
      q: "What does the INTERVAL_LENGTH_MINUTES setting control in Query Store?",
      a: [
        "The runtime stats aggregation bucket size used when grouping metrics for storage and reporting",
        "How long Query Store stays in READ_ONLY mode after a storage overflow event has occurred",
        "Backup frequency for the database hosting the Query Store data and metadata structures",
        "Snapshot retention for the per-database internal Query Store metadata across server restarts",
      ],
      correct: 0,
    },
    {
      q: "What does DATA_FLUSH_INTERVAL_SECONDS control in Query Store?",
      a: [
        "How frequently in-memory stats persist to on-disk Query Store tables in the user database",
        "How often query plans are recompiled regardless of any plan-cache or statistics-driven triggers",
        "How often tempdb spill buffers are flushed back to data files after a query plan finishes execution",
        "The interval at which transaction logs are truncated after the most recent log backup completed",
      ],
      correct: 0,
    },
  ],

  // Ecuador — Resource Governor
  "218": [
    {
      q: "How does SQL Server Resource Governor group user sessions for resource allocation?",
      a: [
        "Sessions are grouped by their server roles and database roles using fixed system-defined buckets",
        "Sessions are grouped by their default schema and filegroup membership at user creation time",
        "Sessions are placed under audit specifications and audit objects tied to the security configuration",
        "Sessions are placed into workload groups within resource pools, assigned by a classifier UDF",
      ],
      correct: 3,
    },
    {
      q: "When does the Resource Governor classifier function execute during a session's lifetime?",
      a: [
        "Once per query so each statement can land in a different workload group at runtime entirely",
        "At login time, to assign the session to the right workload group for the rest of its lifetime",
        "When statistics are updated, allowing the classifier to react to changing data shapes over time",
        "On every checkpoint event, allowing periodic reassignment as the workload shape changes per minute",
      ],
      correct: 1,
    },
    {
      q: "Which resources can be limited by SQL Server Resource Governor?",
      a: [
        "Only TLS cipher suite selection, leaving all other compute and memory resources unrestricted",
        "Only storage tier and storage subsystem placement, with no ability to limit memory or CPU",
        "CPU (MIN/MAX/CAP), memory grant percent, MAX_DOP, I/O (IOPS), and request limits per group",
        "Only database collation and locale, leaving other resources to be managed at the server level",
      ],
      correct: 2,
    },
    {
      q: "What is the role of the default resource pool in Resource Governor?",
      a: [
        "It is reserved exclusively for the sa login and used only by elevated administrative sessions",
        "It is used by sessions that have not been classified into any user-defined workload group at login",
        "It is used only by SQL Server Agent jobs and never by any interactive user sessions on the server",
        "It is reserved for replication agents and consumed solely by the distribution agent workload",
      ],
      correct: 1,
    },
    {
      q: "When does the MAX_CPU_PERCENT setting actually enforce its limit in Resource Governor?",
      a: [
        "Only on Azure SQL Database deployments and not on box-product SQL Server installations on-premises",
        "Always strictly capped, even when the server is idle and the CPU would otherwise sit unused",
        "When there is CPU contention; otherwise pools are allowed to exceed their configured maximum",
        "Never; the MAX_CPU_PERCENT setting is treated as a soft hint by the engine and ignored at runtime",
      ],
      correct: 2,
    },
    {
      q: "How does CAP_CPU_PERCENT differ from MAX_CPU_PERCENT in Resource Governor?",
      a: [
        "It enforces a hard cap on CPU even when there is no contention (added in SQL Server 2012)",
        "It is a soft setting only, while MAX_CPU_PERCENT is the strict hard limit on usage at all times",
        "It applies to memory grants rather than to CPU consumption like MAX_CPU_PERCENT does",
        "It has been deprecated and is no longer available in any supported SQL Server release line",
      ],
      correct: 0,
    },
    {
      q: "What does REQUEST_MAX_MEMORY_GRANT_PERCENT control on a workload group?",
      a: [
        "The percent of the resource pool's memory that any single query can request as a grant",
        "The total amount of RAM that the SQL Server process may consume across all running sessions",
        "The total buffer pool size for the SQL Server instance, in megabytes, at the server level",
        "The tempdb log file maximum size, in megabytes, across the lifetime of each session connection",
      ],
      correct: 0,
    },
    {
      q: "Which statement is TRUE about the internal resource pool in Resource Governor?",
      a: [
        "It cannot be modified by the administrator and is reserved for SQL Server's own internal use",
        "It applies only to the dedicated administrator connection (DAC) and nothing else on the server",
        "It is the resource pool that controls SQL Server Agent jobs and SQL Server scheduler activity",
        "It is a tempdb-only pool whose configuration only affects tempdb activity from user sessions",
      ],
      correct: 0,
    },
    {
      q: "Setting scheduler affinity per resource pool requires which engine support level?",
      a: [
        "Per-pool scheduler affinity, a feature introduced in SQL Server 2014 Enterprise Edition only",
        "Disabling NUMA at the operating-system level before SQL Server is started for the first time",
        "Transparent Data Encryption to be enabled on every database hosted by the SQL Server instance",
        "Always On Availability Groups to be configured between the primary and at least one secondary",
      ],
      correct: 0,
    },
    {
      q: "What is a common production use case for Resource Governor in SQL Server?",
      a: [
        "Capping ad-hoc reporting users so the OLTP workload is not starved of CPU and memory grants",
        "Isolating an SSRS extract workload by limiting its maximum memory grant per query request",
        "Throttling background ETL jobs to a fixed share of CPU during peak business hours of the day",
        "Reserving I/O bandwidth per workload group so a noisy tenant cannot saturate the data drives",
      ],
      correct: 0,
    },
  ],
};
