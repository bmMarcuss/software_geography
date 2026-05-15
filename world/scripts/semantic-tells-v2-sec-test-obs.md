# Status-meta tell audit (round 2) — Security + Testing & QA + Observability

Audited 350 questions across 3 files. Flagged 4 with clear status-meta tells.

Criteria reminder: a status-meta tell is a distractor whose own text *announces* that it is outdated/deprecated/no-longer-the-current-answer relative to what the question asks (so the player can pick the answer by elimination without subject knowledge). Borderline cases were not flagged.

## security.ts

### iso 032 (Argentina — OWASP Top 10), question 2
**Pattern:** temporal self-demotion + explicit ranking + replacement-chain (canonical case)
**Question:** "What is the #1 risk in the OWASP Top 10 (2021)?"
**Options:**
- A) Injection — once #1, now demoted to a lower spot in the list
- B) Broken Access Control — most prevalent serious risk across tested apps  *(correct)*
- C) Cryptographic Failures — formerly known as Sensitive Data Exposure
- D) Server-Side Request Forgery — promoted in 2021 due to cloud metadata risks

**Tell:** A literally says "now demoted" — self-disqualifies for a "#1" question. C and D carry temporal/rename framing ("formerly known", "promoted in 2021") that nudges away from "the current #1" too. B is the only neutrally-described option. A player who knows nothing about OWASP can pick B by elimination.

**Suggestion:** describe each entry neutrally — one-line definition only (e.g., "Injection — untrusted input executed by an interpreter"; "Cryptographic Failures — flaws in encryption choice, key handling, or transport"; "SSRF — server fetches attacker-controlled URLs"). Let the player recall the 2021 ranking, not parse the meta-labels.

### iso 740 (Suriname — TLS lifecycle), question 7
**Pattern:** temporal self-demotion / deprecated-marker (three distractors all announce "deprecated/removed")
**Question:** "Which TLS version should new deployments START with?"
**Options:**
- A) TLS 1.0 — broadly compatible but deprecated due to known cryptographic weaknesses today
- B) TLS 1.2 as a minimum, preferring TLS 1.3 where the stack and clients both support it  *(correct)*
- C) TLS 1.1 — still seen in legacy stacks but considered deprecated by the IETF and major vendors
- D) SSL 3.0 — historical baseline removed from browsers more than a decade ago due to POODLE

**Tell:** all three distractors literally announce "deprecated" / "removed". The stem asks where *new* deployments should *start* — anything self-labeled "deprecated" or "removed" cannot be it. B is the only option that does not carry a deprecation marker. Pure elimination.

**Suggestion:** describe each version neutrally by its standardization year and a short technical fact (e.g., "TLS 1.0 — RFC 2246, 1999, CBC modes only"; "TLS 1.1 — RFC 4346, 2006, explicit IVs"; "SSL 3.0 — pre-TLS, RC4/CBC ciphers"). Force the player to know which is the current baseline rather than scan for the word "deprecated".

## testing-qa.ts

No clear status-meta tells of the canonical "self-disqualifying" form were found. The closest cases (all rejected on calibration):

- **iso 703 Q9** ("Strict vs. loose mocks differ in that strict mocks…"): distractor D says "Are deprecated everywhere in modern mocking libraries". This is more an absolute-claim tell than a status tell about the question's subject — flagged in the previous absolute-claim sweep, not re-flagging.
- **iso 504 Q6** ("Which tool is most strongly associated with BDD in .NET?"): the correct answer mentions "recently forked into Reqnroll". This is on the correct option, not a distractor, so does not self-disqualify anything.
- **iso 642 Q6** ("Cypress historically struggled with which scenario?"): stem invites a pre-vN framing and the correct option says "pre-v12". This is stem-driven framing matching, not a distractor self-disqualification.

## observability.ts

### iso 562 (Niger — Prometheus metrics), question 8
**Pattern:** deprecated-marker / self-disqualifying recommendation
**Question:** "Native histograms in Prometheus help because:"
**Options:**
- A) They are deprecated in favor of summaries and should not be adopted in new deployments
- B) They remove the need for labels entirely, simplifying the metric naming convention used
- C) They store exponential buckets dynamically to give high-resolution quantiles at low cost  *(correct)*
- D) They eliminate counters by absorbing all counter use cases into a single histogram type

**Tell:** option A literally says "should not be adopted in new deployments". A stem of the form "X helps because…" makes "X is deprecated and you should not adopt it" a self-contradiction the reader can detect without knowing native histograms exist. The other two distractors are fact-wrong but neutrally framed, leaving C as the standout positive option once A is eliminated.

**Suggestion:** rewrite A to a plausible-but-wrong technical claim (e.g., "They scrape targets faster by skipping label encoding entirely") rather than a deprecation announcement.

### iso 748 (Eswatini — Log sampling), question 8
**Pattern:** temporal/preference giveaway in stem matched only by one distractor's framing — weak; see notes
**Question:** "Tail-based sampling is preferred over head-based sampling when:"
**Options:**
- A) You sample 100% of traces and do not need any sampling decision at the collector at all
- B) You need the lowest possible infrastructure cost regardless of trace fidelity or completeness
- C) You cannot run a collector and must make sampling decisions entirely inside the SDK process
- D) You want to keep every error or slow trace in full while reducing the overall volume kept  *(correct)*

**Tell (mild):** this is **not** a strong status-meta tell — none of A/B/C self-disqualify by announcing "I'm outdated". Listed here only for transparency that it was considered and rejected. Each distractor is a plausible-but-wrong technical reason; the question is well-formed. **Not flagged.**

## Summary

- **security.ts: 2/100 flagged** (iso 032 Q2, iso 740 Q7) — both are textbook OWASP/TLS deprecation cases.
- **testing-qa.ts: 0/150 flagged** — no canonical status-meta tells. A handful of borderline framings exist but none meet the "distractor literally announces I'm not the current answer" bar.
- **observability.ts: 1/100 flagged** (iso 562 Q8) — native-histograms "deprecated, should not be adopted".

**Total: 3 questions across 350.**

### Top recurring patterns
1. **Deprecation marker on a distractor in a "current best" question** — strongest pattern, present in security iso 740 Q7 (three TLS distractors) and observability iso 562 Q8 (one distractor).
2. **Temporal self-demotion in a ranking question** — the canonical OWASP case, security iso 032 Q2 ("once #1, now demoted").
3. **Stem-side temporal framing** (e.g., "historically struggled", "absorbed the older label") that the correct answer matches — observed in security iso 032 Q1, testing-qa iso 642 Q6. This is *stem-side framing*, not a distractor self-disqualification, so it falls outside this audit's scope but is a related pattern worth noting for future passes.

### Calibration note
The two earlier OWASP-style fixes and the previous absolute-claim/length-bias sweeps appear to have removed most of the easy status-meta tells from these three files. What remains is concentrated in a small number of questions about ranked/versioned subjects (OWASP order, TLS versions, Prometheus metric types) where temporal status is intrinsic to the topic and hard to fully scrub. The TLS-version case (iso 740 Q7) is the most egregious of the three and should be prioritized for rewrite.
