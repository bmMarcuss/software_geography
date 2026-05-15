# Status-meta tell audit (round 2) — Backend Node.js + Architecture + DevOps & Cloud

Audited 500 questions across 3 files. Flagged 3 with clear status-meta tells.

Calibration note: lots of legacy/replacement language exists in these files (especially in architecture.ts's strangler/ACL/CQRS topics), but in nearly every case the "legacy" label is part of the question's frame (e.g. strangler-fig migration) rather than a distractor announcing its own irrelevance. The flags below are the cases where a distractor literally self-disqualifies in answer to a "what IS / which is canonical / why is this misused" stem.

## backend-node.ts

### iso 792 (Turkey — REST/HATEOAS), question 8
**Pattern:** hedge-giveaway / "legacy" self-label
**Question:** "Which header is the canonical way for a client to request a specific representation?"
**Options:**
- A) Content-Type, which describes the body the client is sending
- B) X-Format, a conventional custom header used by some **legacy** APIs
- C) Authorization, which carries the client's bearer or basic credentials
- D) Accept, which tells the server which media types the client wants  **(correct)**

**Tell:** The question asks for the *canonical* mechanism. Option B labels itself as something used by "legacy APIs," which is exactly the opposite of canonical. A player who doesn't know the answer can eliminate B purely on this self-demotion. The neighbouring distractors (A and C) describe other real headers without any status hedge, leaving B as the only one that announces its own non-currency.

**Suggestion:** Drop the "legacy APIs" qualifier; describe X-Format as a fictitious custom header on equal footing with the others, e.g. "X-Format, a custom header used to negotiate output format."

## architecture.ts

No clear status-meta tells found. The closest call was iso 478 Q10 (active/passive labelled as "used by older load balancers in legacy on-premise deployments"), but the question is asking how the two concepts differ rather than "which is the current best practice," so the self-demotion language does not actually disqualify the option from being a possible answer. iso 426 Q5 (ETL "is the newer pattern replacing the older ELT model") is similar — it's a factually-inverted claim rather than a self-disqualifying tell against the stem. Other "legacy/new" mentions throughout the strangler-fig, ACL, and modular-monolith pools are framed by the topic itself (the questions ARE about legacy/new boundaries), so they don't function as tells.

## devops-cloud.ts

### iso 598 (Papua New Guinea — Helm), question 3
**Pattern:** deprecated marker self-disqualifies a "what IS X?" stem
**Question:** "A 'subchart' is..."
**Options:**
- A) A **deprecated** chart format from Helm 2 that is **no longer supported** by the current Helm release branch
- B) A YAML alias used inside templates to refer to a shared block of manifest configuration in the chart
- C) A chart declared as a dependency in Chart.yaml that ships alongside the parent chart in releases  **(correct)**
- D) A Helm hook that runs exactly once before any other templates are rendered during the chart install process

**Tell:** The question presupposes subcharts are a *current* Helm concept ("A subchart IS..."). Option A announces "deprecated… no longer supported by the current Helm release branch," which contradicts the question's framing. Players can eliminate A without knowing the right answer because the stem and the distractor are at odds about whether subcharts are a live concept at all.

**Suggestion:** Reframe A as a confusable-but-current concept, e.g. "A library chart that ships only template helpers and is never installed directly." Removes the meta-tell, keeps the trap.

### iso 242 (Fiji — Terraform / IaC), question 10
**Pattern:** deprecated marker contradicts the stem's framing
**Question:** "Why are workspaces a sometimes-misused Terraform feature?"
**Options:**
- A) Workspaces have been **deprecated since Terraform 1.0** and produce a warning on every use of the command
- B) Treating workspaces as full environments hides per-env configuration behind a single state and config  **(correct)**
- C) Workspaces store all cloud credentials in clear text in a globally readable location on the local disk
- D) Workspaces cannot share modules between them, forcing every workspace to maintain its own module copy

**Tell:** The stem treats workspaces as a real, currently-supported feature whose problem is misuse. Option A asserts workspaces are deprecated entirely — if true, the question itself would be incoherent. The distractor announces its own irrelevance against the stem's framing.

**Suggestion:** Replace A with a plausible-but-wrong reason for misuse, e.g. "Workspaces re-evaluate every variable from scratch on each apply, making them slow for large configurations."

## Summary

- backend-node.ts: 1/100 flagged
- architecture.ts: 0/250 flagged
- devops-cloud.ts: 2/150 flagged
- Total: 3/500 flagged

Top recurring patterns observed (across the 3 flags):
- "Legacy" / "deprecated" / "no longer supported" labels attached to a distractor in questions whose stem asks for the *current* or *canonical* answer. All three flags share this shape.

Notes on coverage:
- The authors clearly knew about this anti-pattern. Where "legacy" / "deprecated" appears, it is almost always part of the question's topic (strangler fig, ACL, deprecation procedures, Helm 3's removal of Tiller, the Implicit OAuth flow's deprecation as the *subject* of the question) — not a self-demoting tell on a distractor.
- The "Implicit flow is deprecated mainly because…" stem (iso 275 Q3) is a fair question even though it contains the word "deprecated," because the stem owns the deprecation framing; no distractor self-disqualifies.
- The "Which is FALSE about Helm 3?" stem (devops iso 598 Q5) intentionally tests knowledge of Tiller's removal — that's a fact-recall question, not a status-meta tell.
- I deliberately did not flag distractors that are merely factually wrong (e.g. "ETL is the newer pattern replacing the older ELT model") unless their wrongness was specifically a self-announcement of being outdated relative to the question.
